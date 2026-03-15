const { createClient } = require("@supabase/supabase-js");

const SUPABASE_URL = "https://gtmzxmvwvnxasuikmfiv.supabase.co";
const SUPABASE_KEY = "sb_publishable_eYiTyyezJLkhtlskleHCVw_x5wevDBJ";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

module.exports = supabase;