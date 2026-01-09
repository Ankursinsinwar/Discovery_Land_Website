document.getElementById("scroll").addEventListener("click", () => {
  window.scrollTo({
    top:window.innerHeight,
    behavior:"smooth"
  });
});


//////////////////////////////////////////////////////////////

const slider = document.getElementById("worldsSlider");
const prevBtn = document.getElementById("worldPrev");
const nextBtn = document.getElementById("worldNext");


/* ---------- LOAD JSON ---------- */
fetch("../assets/json/our_worlds.json")
    .then(res => res.json())
    .then(data => {
      const slider = document.getElementById("worldsSlider");

      data.our_worlds.forEach(world => {
        const card = document.createElement("div");
        card.className = "world-card";

        card.innerHTML = `
          <img src="${world.img}" alt="${world.h2}">
          <div class="world-text">
            <h4>${world.h2}</h4>
            <p>${world.h3}</p>
          </div>
        `;

        slider.appendChild(card);
      });
    })
    .catch(err => console.error("Worlds JSON error:", err));

//////////////////////////////////////////////////////////////////////////////////

(async function () {
  const res = await fetch("../assets/json/our_worlds.json");
  const worldData = await res.json();
  const worlds = worldData.our_worlds;

  const MAX_ID = worlds.length;

  if (!localStorage.getItem("our_world_id")) {
    localStorage.setItem("our_world_id", "1");
  }

  function getCurrentId() {
    return parseInt(localStorage.getItem("our_world_id"), 10);
  }

  function setCurrentId(id) {
    localStorage.setItem("our_world_id", id);
  }

 function updateId(id) {
  const worldData = worlds.find(w => Number(w.id) === id);
  if (!worldData) return;

  const h3 = document.getElementById("h3");
  const h2 = document.getElementById("h2");
  const img = document.getElementById("loc-img");

  if (h3) h3.textContent = worldData.h3;
  if (h2) h2.textContent = worldData.h2;

  if (img) {
    img.style.opacity = "0";
    setTimeout(() => {
      img.src = worldData.img;
      img.style.opacity = "1";
    }, 200);
  }
}


  document.getElementById("locNext").addEventListener("click", () => {
    let id = getCurrentId();
    id = id >= MAX_ID ? 1 : id + 1;
    setCurrentId(id);
    updateId(id);
  });

  document.getElementById("locPrev").addEventListener("click", () => {
    let id = getCurrentId();
    id = id <= 1 ? MAX_ID : id - 1;
    setCurrentId(id);
    updateId(id);
  });

  updateId(getCurrentId());
})();
