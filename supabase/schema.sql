-- Habilitar extensão UUID
create extension if not exists "uuid-ossp";

-- Tabela de transações
create table public.transactions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  description text not null,
  amount decimal(10,2) not null check (amount > 0),
  date date not null,
  type text check (type in ('income', 'expense')) not null,
  category text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Índices para melhorar performance
create index transactions_user_id_idx on public.transactions(user_id);
create index transactions_date_idx on public.transactions(date);

-- Habilitar Row Level Security
alter table public.transactions enable row level security;

-- Políticas RLS
create policy "Usuários visualizam apenas suas transações"
  on public.transactions for select
  using (auth.uid() = user_id);

create policy "Usuários inserem apenas suas transações"
  on public.transactions for insert
  with check (auth.uid() = user_id);

create policy "Usuários atualizam apenas suas transações"
  on public.transactions for update
  using (auth.uid() = user_id);

create policy "Usuários excluem apenas suas transações"
  on public.transactions for delete
  using (auth.uid() = user_id);
