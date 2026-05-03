-- ═══════════════════════════════════════════════
-- NORVA Furniture — Supabase Schema
-- ═══════════════════════════════════════════════

create extension if not exists "uuid-ossp";

-- ── profiles ──────────────────────────────────
create table public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  full_name     text,
  phone         text,
  avatar_url    text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── categories ────────────────────────────────
create table public.categories (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  slug        text not null unique,
  description text,
  image_url   text,
  position    int not null default 0,
  created_at  timestamptz not null default now()
);

-- ── products ──────────────────────────────────
create table public.products (
  id              uuid primary key default uuid_generate_v4(),
  category_id     uuid references public.categories(id) on delete set null,
  name            text not null,
  slug            text not null unique,
  description     text,
  base_price      bigint not null,
  compare_price   bigint,
  images          text[] not null default '{}',
  badge           text check (badge in ('new', 'sale', null)),
  is_featured     boolean not null default false,
  is_active       boolean not null default true,
  stock_count     int not null default 0,
  metadata        jsonb default '{}',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index products_category_idx on public.products(category_id);
create index products_featured_idx on public.products(is_featured) where is_active = true;
create index products_slug_idx on public.products(slug);

-- ── product_variants ──────────────────────────
create table public.product_variants (
  id           uuid primary key default uuid_generate_v4(),
  product_id   uuid not null references public.products(id) on delete cascade,
  name         text not null,
  color_hex    text,
  price_delta  bigint not null default 0,
  stock_count  int not null default 0,
  sku          text unique,
  position     int not null default 0,
  created_at   timestamptz not null default now()
);

create index variants_product_idx on public.product_variants(product_id);

-- ── addresses ─────────────────────────────────
create table public.addresses (
  id           uuid primary key default uuid_generate_v4(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  full_name    text not null,
  phone        text not null,
  address_line text not null,
  ward         text not null,
  district     text not null,
  province     text not null,
  is_default   boolean not null default false,
  created_at   timestamptz not null default now()
);

create index addresses_user_idx on public.addresses(user_id);

-- ── cart_items ────────────────────────────────
create table public.cart_items (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  product_id  uuid not null references public.products(id) on delete cascade,
  variant_id  uuid references public.product_variants(id) on delete set null,
  quantity    int not null default 1 check (quantity > 0),
  added_at    timestamptz not null default now(),
  unique (user_id, product_id, variant_id)
);

create index cart_user_idx on public.cart_items(user_id);

-- ── orders ────────────────────────────────────
create table public.orders (
  id               uuid primary key default uuid_generate_v4(),
  order_number     text not null unique,
  user_id          uuid references auth.users(id) on delete set null,
  shipping_name    text not null,
  shipping_phone   text not null,
  shipping_address text not null,
  shipping_ward    text not null,
  shipping_district text not null,
  shipping_province text not null,
  subtotal         bigint not null,
  shipping_fee     bigint not null default 0,
  discount         bigint not null default 0,
  total            bigint not null,
  payment_method   text not null check (payment_method in ('stripe', 'momo', 'vnpay', 'cod')),
  payment_status   text not null default 'pending' check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  payment_ref      text,
  status           text not null default 'pending' check (
    status in ('pending','confirmed','processing','shipped','delivered','cancelled')
  ),
  notes            text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index orders_user_idx on public.orders(user_id);
create index orders_status_idx on public.orders(status);
create index orders_number_idx on public.orders(order_number);

-- ── order_items ───────────────────────────────
create table public.order_items (
  id             uuid primary key default uuid_generate_v4(),
  order_id       uuid not null references public.orders(id) on delete cascade,
  product_id     uuid references public.products(id) on delete set null,
  variant_id     uuid references public.product_variants(id) on delete set null,
  product_name   text not null,
  variant_name   text,
  unit_price     bigint not null,
  quantity       int not null check (quantity > 0),
  subtotal       bigint not null,
  product_image  text
);

create index order_items_order_idx on public.order_items(order_id);

-- ── newsletter_subscribers ────────────────────
create table public.newsletter_subscribers (
  id           uuid primary key default uuid_generate_v4(),
  email        text not null unique,
  source       text default 'website',
  subscribed_at timestamptz not null default now()
);

-- ═══════════════════════════════════════════════
-- ROW LEVEL SECURITY POLICIES
-- ═══════════════════════════════════════════════

alter table public.profiles               enable row level security;
alter table public.categories             enable row level security;
alter table public.products               enable row level security;
alter table public.product_variants       enable row level security;
alter table public.addresses              enable row level security;
alter table public.cart_items             enable row level security;
alter table public.orders                 enable row level security;
alter table public.order_items            enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- profiles
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- categories & products: public read
create policy "Public can read categories"
  on public.categories for select using (true);
create policy "Public can read active products"
  on public.products for select using (is_active = true);
create policy "Public can read variants"
  on public.product_variants for select using (true);

-- addresses
create policy "Users manage own addresses"
  on public.addresses for all using (auth.uid() = user_id);

-- cart_items
create policy "Users manage own cart"
  on public.cart_items for all using (auth.uid() = user_id);

-- orders
create policy "Users can view own orders"
  on public.orders for select using (auth.uid() = user_id);
create policy "Service role manages orders"
  on public.orders for all using (auth.role() = 'service_role');

-- order_items
create policy "Users can view own order items"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = auth.uid()
    )
  );
create policy "Service role manages order items"
  on public.order_items for all using (auth.role() = 'service_role');

-- newsletter
create policy "Anyone can subscribe to newsletter"
  on public.newsletter_subscribers for insert with check (true);

-- ═══════════════════════════════════════════════
-- SEED DATA
-- ═══════════════════════════════════════════════

insert into public.categories (name, slug, image_url, position) values
  ('Phòng Khách', 'phong-khach', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80', 1),
  ('Phòng Ngủ', 'phong-ngu', 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600&q=80', 2),
  ('Phòng Ăn', 'phong-an', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80', 3),
  ('Văn Phòng', 'van-phong', 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80', 4);

-- Insert products (requires category IDs — use a DO block)
do $$
declare
  cat_phong_khach uuid;
  cat_phong_ngu   uuid;
  cat_phong_an    uuid;
  cat_van_phong   uuid;
  prod_sofa       uuid;
  prod_ban        uuid;
  prod_ghe        uuid;
  prod_tu         uuid;
begin
  select id into cat_phong_khach from public.categories where slug = 'phong-khach';
  select id into cat_phong_ngu   from public.categories where slug = 'phong-ngu';
  select id into cat_phong_an    from public.categories where slug = 'phong-an';
  select id into cat_van_phong   from public.categories where slug = 'van-phong';

  insert into public.products (id, category_id, name, slug, description, base_price, compare_price, images, badge, is_featured, stock_count)
  values
    (uuid_generate_v4(), cat_phong_khach, 'Sofa Oslo 3 Chỗ', 'sofa-oslo-3-cho',
     'Sofa Scandinavian với khung gỗ sồi tự nhiên và vải linen cao cấp. Thiết kế tối giản, bền vững.',
     18900000, null,
     array['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80'],
     'new', true, 15)
  returning id into prod_sofa;

  insert into public.products (id, category_id, name, slug, description, base_price, compare_price, images, badge, is_featured, stock_count)
  values
    (uuid_generate_v4(), cat_phong_khach, 'Bàn Cà Phê Bergen', 'ban-ca-phe-bergen',
     'Bàn cà phê gỗ sồi tự nhiên với thiết kế Scandinavian đơn giản, tinh tế.',
     7200000, 9000000,
     array['https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&q=80'],
     'sale', true, 22)
  returning id into prod_ban;

  insert into public.products (id, category_id, name, slug, description, base_price, compare_price, images, badge, is_featured, stock_count)
  values
    (uuid_generate_v4(), cat_phong_an, 'Ghế Ăn Stockholm', 'ghe-an-stockholm',
     'Ghế ăn gỗ sồi với thiết kế tối giản, phù hợp nhiều phong cách nội thất.',
     3600000, null,
     array['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80'],
     null, true, 40)
  returning id into prod_ghe;

  insert into public.products (id, category_id, name, slug, description, base_price, compare_price, images, badge, is_featured, stock_count)
  values
    (uuid_generate_v4(), cat_van_phong, 'Tủ Kệ Lund 3 Tầng', 'tu-ke-lund-3-tang',
     'Tủ kệ 3 tầng với gỗ tần bì tự nhiên. Lý tưởng cho văn phòng và phòng làm việc.',
     12400000, null,
     array['https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=500&q=80'],
     'new', true, 10)
  returning id into prod_tu;

  -- Variants for Sofa Oslo
  insert into public.product_variants (product_id, name, color_hex, price_delta, stock_count, position)
  values
    (prod_sofa, 'Linen Beige', '#C4B5A0', 0, 8, 1),
    (prod_sofa, 'Sage Green', '#7D8F8C', 500000, 4, 2),
    (prod_sofa, 'Charcoal', '#3D3D3D', 500000, 3, 3);

  -- Variants for Bàn Bergen
  insert into public.product_variants (product_id, name, color_hex, price_delta, stock_count, position)
  values
    (prod_ban, 'Walnut', '#A0785A', 0, 14, 1),
    (prod_ban, 'Oak Natural', '#E8D5B0', 0, 8, 2);

  -- Variants for Ghế Stockholm
  insert into public.product_variants (product_id, name, color_hex, price_delta, stock_count, position)
  values
    (prod_ghe, 'Oak Natural', '#E8D5B0', 0, 20, 1),
    (prod_ghe, 'Black', '#2D2D2D', 200000, 12, 2),
    (prod_ghe, 'White', '#F5F2ED', 0, 8, 3);

  -- Variants for Tủ Lund
  insert into public.product_variants (product_id, name, color_hex, price_delta, stock_count, position)
  values
    (prod_tu, 'Ash Wood', '#A0785A', 0, 7, 1),
    (prod_tu, 'Black', '#1C1C1C', 800000, 3, 2);
end;
$$;
