// Ustawienia publiczne strony. Klucz "anon" Supabase jest PUBLICZNY z założenia –
// dane chronią reguły bezpieczeństwa (RLS) z pliku supabase/schema.sql.
// NIGDY nie wpisuj tu klucza service_role ani klucza Stripe.
window.OSEMKA_CONFIG = {
  supabaseUrl: 'https://tukdhcszqbzizdzgkimb.supabase.co',     // Supabase → Project Settings → API → Project URL
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR1a2RoY3N6cWJ6aXpkemdraW1iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczMjE4NjIsImV4cCI6MjExMjg5Nzg2Mn0.6MbBWgq38Ym2lSkadS580CC816xA1W1LbQgxm4fCnKc',                   // Supabase → Project Settings → API → anon public
  // Ceny w zł za JEDEN przedmiot i pakiet Komplet – muszą zgadzać się z PRICE_START / PRICE_FULL / PRICE_BUNDLE (w groszach) w Netlify
  prices: { start: 49, full: 99, bundle: 229, until: '31 sierpnia 2027' }
};
