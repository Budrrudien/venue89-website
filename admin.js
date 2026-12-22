const $ = id => document.getElementById(id);
const say = t => { $("status").textContent = t; };

async function refresh() {
  const { data: { session } } = await db.auth.getSession();
  $("login").hidden = !!session;
  $("panel").hidden = !session;
  if (!session) return;
  const { data, error } = await listPhotos();
  if (error) return say(error.message);
  $("gallery").replaceChildren(...data.map(photo => {
    const f = figure(photo);
    const b = document.createElement("button");
    b.textContent = "Delete photo";
    b.onclick = async () => {
      if (b.textContent === "Delete photo") { b.textContent = "Tap again to delete"; return; }
      const removed = await db.storage.from("gallery").remove([photo.path]);
      if (removed.error) return say(removed.error.message);
      const { error } = await db.from("photos").delete().eq("id", photo.id);
      say(error ? error.message : "Photo deleted.");
      refresh();
    };
    f.append(b);
    return f;
  }));
}

$("login").onsubmit = async e => {
  e.preventDefault();
  const { error } = await db.auth.signInWithPassword({ email: $("email").value, password: $("password").value });
  say(error ? "Wrong email or password." : "");
  refresh();
};
$("logout").onclick = async () => { await db.auth.signOut(); say("Signed out."); refresh(); };
$("upload").onsubmit = async e => {
  e.preventDefault();
  const file = $("file").files[0];
  const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[file.type];
  if (!ext || file.size > 5 * 1024 * 1024) return say("Choose a JPG, PNG or WebP under 5 MB.");
  say("Uploading…");
  const path = `${crypto.randomUUID()}.${ext}`;
  const up = await db.storage.from("gallery").upload(path, file);
  if (up.error) return say(up.error.message);
  const { error } = await db.from("photos").insert({ path, caption: $("caption").value.trim() });
  say(error ? error.message : "Photo uploaded.");
  if (!error) e.target.reset();
  refresh();
};
refresh();
