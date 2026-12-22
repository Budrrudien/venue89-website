(async () => {
  const status = document.getElementById("status");
  const gallery = document.getElementById("gallery");
  if (!status || !gallery) return;

  const { data, error } = await listPhotos();
  if (error) {
    status.textContent = "Photos couldn’t load. Please refresh.";
    return;
  }

  status.textContent = data.length ? "" : "Photos are coming soon.";
  gallery.replaceChildren(...data.map(figure));
})();