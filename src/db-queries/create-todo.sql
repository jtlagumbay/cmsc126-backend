create table todos (
  id uuid primary key,
  title text not null,
  description text,
  is_completed boolean default false,
  is_deleted boolean default false,
  created_at timestamp default now()
  updated_at timestamp default now()
);