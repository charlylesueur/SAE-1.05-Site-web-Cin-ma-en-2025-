const container = document.getElementById("timeline");

fetch("data.json")
    .then(response => response.json())
    .then(films => {
        films.forEach(film => createSection(film));
        enableZoom();
    });

function createSection(film) {
    const section = document.createElement("section");
    section.className = "film-section";
    section.style.borderColor = film.color;

    section.innerHTML = ` 
    <h2>${film.title}</h2>
    <p class="film-meta">${film.entries}</p>

    <div class="film-content">
      <img src="${film.small}" alt="${film.title}" data-large="${film.large}">
      <div class="film-text">
        <p><strong>Synopsis :</strong> ${film.why}</p>
        <p><strong>Anecdote :</strong> ${film.anecdote}</p>
        <p>Source image : <a href="${film.source}" target="_blank">Allociné</a></p>
      </div>
    </div>
  `;

    container.appendChild(section);
    
}

function enableZoom() {
    document.querySelectorAll("img[data-large]").forEach(img => {
        img.addEventListener("click", () => {
            const overlay = document.createElement("div");
            overlay.className = "modal";
            overlay.style.display = "flex";

            const big = document.createElement("img");
            big.src = img.dataset.large;
            big.style.maxWidth = "90%";
            big.style.maxHeight = "90%";

            overlay.appendChild(big);
            overlay.onclick = () => overlay.remove();
            document.body.appendChild(overlay);
        });
    });
}

// Mentions légales
const modal = document.getElementById("legalModal");
document.getElementById("openLegal").onclick = () => modal.style.display = "flex";
document.getElementById("closeLegal").onclick = () => modal.style.display = "none";

const form = document.getElementById("filmForm");
const preview = document.getElementById("preview");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const imageUrl = document.getElementById("imageUrl").value;
    const description = document.getElementById("description").value;
    const sourceUrl = document.getElementById("sourceUrl").value;

    preview.innerHTML = `
    <section class="film-section" style="border-color:#999">
      <h2>${title}</h2>
      <div class="film-content">
        <img src="${imageUrl}" alt="${title}">
        <div class="film-text">
          <p>${description}</p>
          <p>
            Source image :
            <a href="${sourceUrl}" target="_blank">Voir la source</a>
          </p>
        </div>
      </div>
    </section>
  `;
});
document.getElementById("filmForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const image = document.getElementById("image").value.trim();
  const description = document.getElementById("description").value.trim();

  if (!title || !image || !description) {
    alert("Merci de remplir tous les champs.");
    return;
  }

  document.getElementById("previewTitle").textContent = title;
  document.getElementById("previewImage").src = image;
  document.getElementById("previewImage").alt = title;
  document.getElementById("previewDescription").textContent = description;

  document.getElementById("previewContainer").style.display = "block";
});
document.getElementById("filmForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const image = document.getElementById("image").value.trim();
  const description = document.getElementById("description").value.trim();

  if (!title || !image || !description) {
    alert("Merci de remplir tous les champs.");
    return;
  }

  document.getElementById("previewTitle").textContent = title;
  document.getElementById("previewImage").src = image;
  document.getElementById("previewImage").alt = title;
  document.getElementById("previewDescription").textContent = description;

  document.getElementById("previewContainer").style.display = "block";
});

