create table leads (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now(),
  phone varchar(20) not null,
  name varchar(100),
  company varchar(100),
  company_size varchar(50),
  service_interest varchar(100),
  budget_range varchar(50),
  timeline varchar(50),
  pain_point text,
  email varchar(100),
  best_time_to_call varchar(100),
  status varchar(20) default 'new',
  raw_conversation jsonb
);

create index on leads (created_at desc);
create index on leads (status);
