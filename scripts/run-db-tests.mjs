import { spawnSync } from 'node:child_process';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import pg from 'pg';

const expectedRef = 'uhbavkztyvtqfngsgmji';

const guard = spawnSync(
  process.execPath,
  ['--env-file=.env.dev', 'scripts/assert-dev-project.ts'],
  { stdio: 'inherit' },
);
if (guard.status !== 0) process.exit(guard.status ?? 1);

const dbUrl = process.env.SUPABASE_DB_URL;
if (!dbUrl) {
  console.error('Set SUPABASE_DB_URL in .env.dev (Supabase dashboard > Connect > Session pooler).');
  process.exit(1);
}

let parsed;
try {
  parsed = new URL(dbUrl);
} catch {
  console.error('SUPABASE_DB_URL is not a valid URL.');
  process.exit(1);
}
if (!parsed.username.includes(expectedRef)) {
  console.error('Refusing to run: SUPABASE_DB_URL is not the approved development project.');
  process.exit(1);
}

const dir = 'supabase/tests';
const files = (await readdir(dir)).filter((name) => name.endsWith('.sql')).sort();
if (files.length === 0) {
  console.error('No SQL test files found in supabase/tests.');
  process.exit(1);
}

const client = new pg.Client({ connectionString: dbUrl, ssl: { rejectUnauthorized: false } });
let failed = false;
let installedHere = false;

await client.connect();
try {
  const existing = await client.query("select 1 from pg_extension where extname = 'pgtap'");
  if (existing.rowCount === 0) {
    await client.query('create extension pgtap with schema extensions');
    installedHere = true;
  }
  await client.query('set search_path to public, extensions');

  for (const file of files) {
    console.log(`\n# ${file}`);
    try {
      const sql = await readFile(join(dir, file), 'utf8');
      const results = await client.query(sql);
      const list = Array.isArray(results) ? results : [results];
      const lines = list.flatMap((r) => r.rows.map((row) => String(Object.values(row)[0])));
      for (const line of lines) console.log(line);
      const bad = lines.some((l) => /^not ok|^# Looks like you (failed|planned)/.test(l));
      const anyOk = lines.some((l) => /^ok /.test(l));
      if (bad || !anyOk) failed = true;
    } catch (error) {
      console.error(`Error in ${file}: ${error.message}`);
      failed = true;
      await client.query('rollback').catch(() => {});
    }
  }
} finally {
  if (installedHere) {
    await client.query('drop extension if exists pgtap').catch(() => {});
  }
  await client.end();
}

console.log(failed ? '\nDatabase tests FAILED.' : '\nDatabase tests passed.');
process.exit(failed ? 1 : 0);
