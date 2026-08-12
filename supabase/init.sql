-- Supabase schema for Nextlyf MVP

-- Businesses table stores public profile details and owns the testimonial wall.
create table if not exists businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  owner_id uuid,
  description text,
  logo_url text,
  website text,
  social_links jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Testimonials table stores customer feedback for a business.
create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  customer_name text,
  testimonial_text text not null,
  star_rating int not null check (star_rating between 1 and 5),
  social_profile text,
  social_platform text,
  show_name boolean not null default true,
  show_social_profile boolean not null default false,
  consent boolean not null default false,
  status text not null default 'submitted',
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
