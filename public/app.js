(async () => {
  try {
    const res = await fetch('/env');
    const keys = await res.json();
    const statusEl = document.getElementById('status');
    if (!keys.SUPABASE_URL || !keys.SUPABASE_ANON_KEY) {
      statusEl.textContent = 'Missing Supabase keys in environment (set SUPABASE_URL and SUPABASE_ANON_KEY).';
      return;
    }

    const supabase = window.supabase.createClient(keys.SUPABASE_URL, keys.SUPABASE_ANON_KEY);
    statusEl.textContent = 'Supabase client initialized.';

    // Example: fetch a simple RPC / table (uncomment and adapt as needed)
    // const { data, error } = await supabase.from('your_table').select('*').limit(5);
    // console.log({ data, error });
  } catch (err) {
    const statusEl = document.getElementById('status');
    statusEl.textContent = 'Error initializing app: ' + err.message;
  }
})();
