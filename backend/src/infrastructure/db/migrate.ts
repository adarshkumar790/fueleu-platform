import { db } from "./connection";

async function run(){
await db.query(`
create table if not exists routes(
id serial primary key,
route_id text,
vessel_type text,
fuel_type text,
year int,
ghg_intensity float,
fuel_consumption float,
distance float,
total_emissions float,
is_baseline boolean default false
);

create table if not exists bank_entries(
id serial primary key,
ship_id text,
year int,
amount_gco2eq float
);

create table if not exists pools(
id serial primary key,
year int,
created_at timestamp default now()
);

create table if not exists pool_members(
id serial primary key,
pool_id int,
ship_id text,
cb_before float,
cb_after float
);
`);
process.exit();
}
run();
