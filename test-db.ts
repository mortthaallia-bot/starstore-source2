import { db } from './src/db/index.ts';
import { products } from './src/db/schema.ts';

async function main() {
  const p = await db.select().from(products);
  console.log(p.length, "products found");
  process.exit(0);
}
main();
