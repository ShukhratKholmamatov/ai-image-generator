const btn = document.getElementById("generateBtn");
const gallery = document.getElementById("gallery");

btn.onclick = async () => {
  const prompt = document.getElementById("prompt").value.trim();
  const count = Number(document.getElementById("count").value);

  if (!prompt) return alert("Please enter a prompt");

  gallery.innerHTML = "⏳ Generating images...";
  btn.disabled = true;
  btn.textContent = "Generating...";

  try {
    const res = await fetch("/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, count })
    });

    const data = await res.json();
    gallery.innerHTML = "";

    data.images.forEach(src => {
      if (!src) return;
      const img = document.createElement("img");
      img.src = src;   // ✅ correct
      gallery.appendChild(img);
    });
  } catch (err) {
    console.error(err);
    gallery.innerHTML = "❌ Failed to generate images";
  } finally {
    btn.disabled = false;
    btn.textContent = "Generate";
  }
};
