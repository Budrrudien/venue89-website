// Paste your two values from the Supabase dashboard.
// The PUBLISHABLE key is safe here. NEVER paste the secret key.
const SUPABASE_URL = "https://xxmxslkroxonxnayyxsu.supabase.co";
const SUPABASE_KEY = "sb_publishable_Gi3TnnNwXoMG37xXEJNtsg_5_zS0RXP";
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const photoUrl = p => db.storage.from("gallery").getPublicUrl(p).data.publicUrl;
function figure(photo) {
  const f = document.createElement("figure");
  const img = document.createElement("img");
  img.src = photoUrl(photo.path);
  img.alt = photo.caption || "Catering photo";
  img.loading = "lazy";
  const c = document.createElement("figcaption");
  c.textContent = photo.caption || "";
  f.append(img, c);
  return f;
}
const listPhotos = () => db.from("photos").select("*").order("created_at", { ascending: false });
