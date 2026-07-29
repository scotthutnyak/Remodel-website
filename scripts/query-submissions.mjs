import { Client } from "pg";
const client = new Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
const res = await client.query(
  "select id, type, name, phone, email, description, created_at from submissions order by created_at desc limit 5"
);
console.log(JSON.stringify(res.rows, null, 2));
await client.end();
