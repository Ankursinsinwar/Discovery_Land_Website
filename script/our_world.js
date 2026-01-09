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
            <h2>${world.h2}</h2>
            <h3>${world.h3}</h3>
          </div>
        `;

      slider.appendChild(card);
    });
    
  const card1 = document.createElement("div");
      card1.className = "world-card";
card1.innerHTML = `
          <div class="world-text">
  
          </div>
        `;
        const card2 = document.createElement("div");
      card2.className = "world-card";
card2.innerHTML = `
          <div class="world-text">
          </div>
        `;

slider.appendChild(card1);
slider.appendChild(card2);

  })
  .catch(err => console.error("Worlds JSON error:", err));
