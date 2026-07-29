import { Client } from "pg";
const client = new Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
const res = await client.query("delete from submissions where email = 'test-customer@example.com'");
console.log(`Deleted ${res.rowCount} test row(s).`);
await client.end();
