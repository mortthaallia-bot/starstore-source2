import { db } from './src/db/index.ts';
import { sql } from 'drizzle-orm';

async function main() {
  try {
    await db.execute(sql`ALTER TABLE users ADD COLUMN password_hash text NOT NULL DEFAULT 'default_hash';`);
    await db.execute(sql`ALTER TABLE users ALTER COLUMN password_hash DROP DEFAULT;`);
    
    // Also drop the uid column since we don't use firebase auth anymore
    await db.execute(sql`ALTER TABLE users DROP COLUMN IF EXISTS uid;`);
    console.log("Migration complete");
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}
main();
