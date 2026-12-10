
import { createClient } from
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const supabaseUrl = "https://yvpmhkovldgvbnkkbdfg.supabase.co";

// Paste your Supabase Publishable key between the quotes.
const supabaseKey = "sb_publishable_3W0bRU0DOsDT0d4iGeOS_w_We6lHxtI";

export const supabase = createClient(
    supabaseUrl,
    supabaseKey
);
