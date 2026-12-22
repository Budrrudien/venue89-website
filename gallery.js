(async () => {
  const status = document.getElementById("status");
  const { data, error } = await listPhotos();
  if (error) { status.textContent = "Photos couldn’t load. Please refresh."; return; }
  status.textContent = data.length ? "" : "Photos are coming soon.";
  document.getElementById("gallery").append(...data.map(figure));
})();
