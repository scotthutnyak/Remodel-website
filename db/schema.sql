create extension if not exists pgcrypto;

create table if not exists submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new',

  -- 'estimate' | 'contractor' | 'contact' | 'kitchen_design'
  type text not null,
  audience text,

  name text not null,
  phone text not null,
  email text not null,
  preferred_contact text,

  property_address text,
  city text,
  zip text,
  property_type text,

  project_types text[],
  timeline text,
  customer_type text,
  preferred_date date,

  description text,
  measurements text,
  preferred_material text,

  files jsonb not null default '[]',
  design_data jsonb,

  notes text
);

create index if not exists submissions_created_at_idx on submissions (created_at desc);
create index if not exists submissions_type_idx on submissions (type);
create index if not exists submissions_status_idx on submissions (status);
