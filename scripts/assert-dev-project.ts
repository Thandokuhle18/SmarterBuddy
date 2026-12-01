const expectedProjectRef = 'uhbavkztyvtqfngsgmji';
const projectRef = process.env.SUPABASE_PROJECT_REF;
const supabaseUrl = process.env.SUPABASE_URL;

if (projectRef !== expectedProjectRef || !supabaseUrl) {
  throw new Error(
    'Set SUPABASE_PROJECT_REF and SUPABASE_URL for the hosted development project in .env.dev.',
  );
}

let host: string;
try {
  host = new URL(supabaseUrl).hostname;
} catch {
  throw new Error('SUPABASE_URL in .env.dev must be a valid hosted project URL.');
}

if (host !== `${expectedProjectRef}.supabase.co`) {
  throw new Error(
    'Refusing database action: SUPABASE_URL is not the approved hosted development project.',
  );
}
