/* ======================================================================
   TOOL ARTIST  -  SETTINGS FILE
   This is the ONLY file you ever need to edit. Open it in Notepad.

   1) Change the two lines marked  <== CHANGE ME  (keep the quote marks ' ' and the comma)
   2) Save, then upload this file to GitHub together with index.html and privacy.html
   ====================================================================== */

const CONFIG = {

  // From Supabase -> Project Settings -> API Keys.   Example:  'https://abcdxyz.supabase.co'
  SUPABASE_URL:      'https://fiumvdlbcwrmdnbbinjo.supabase.co',          // <== CHANGE ME

  // The "publishable" key (starts with sb_publishable_) or the older "anon" key. NEVER the secret/service_role key.
  SUPABASE_ANON_KEY: 'sb_publishable_3HAbgYyXb7yzmhd_ANlXSQ_m1oyLUn4',      // <== CHANGE ME


  /* ---- already filled in for you ---- */

  UPI_ID:     '9900000009@psw',
  PAYEE_NAME: 'Tool Artist',
  WHATSAPP:   '919900000009',          // country code + number, digits only (91 = India)

  PACKS: [
    { name: 'Welcome / Starter',  price: 49,  credits: 50,  hint: '50 Shift calculations OR 3 Salary calculations',   best: 'Casual users or people testing the water.' },
    { name: 'Pro / Monthly',      price: 99,  credits: 120, hint: '120 Shift calculations OR 8 Salary calculations',  best: 'Regular shift workers who also need monthly salary.', popular: true },
    { name: 'Power / Heavy User', price: 199, credits: 300, hint: '300 Shift calculations OR 20 Salary calculations', best: 'Power users or team leads.' }
  ],

  // Only the text shown on the login page. The real number (10) is set in schema.sql.
  STARTER_CREDITS_TEXT: '10'
};
