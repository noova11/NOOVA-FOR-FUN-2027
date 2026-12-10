/* =====================================================
   NOOVA — COMPLETE JAVASCRIPT
   Music • Games • Covers • Animations
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* =====================================================
     1. MUSIC
  ===================================================== */

  const songs = [
    ["Young And Beautiful", "Lana Del Rey", "2nMeu6UenVvwUktBCpLMK9"],
    ["Homecoming", "Kanye West ft. Chris Martin", "4iz9lGMjU1lXS51oPmUmTe"],
    ["NUMBER 2", "Lil Tecca", "3p1coqZaHyGvFVLb7EmmeE"],
    ["Dracula", "Tame Impala", "709ZIqPHyFOpx2QdjmeWAM"],
    ["California Dreamin'", "Hazel English", "6WmfxTHi246GagdOlVZiS9"],
    ["Swimming Pools (Drank)", "Kendrick Lamar", "6REbwUNlppTfcnV4d4ZoZi"],
    ["luther", "Kendrick Lamar & SZA", "45J4avUb9Ni0bnETYaYFVJ"],
    ["Stronger", "Kanye West", "0j2T0R9dR9qdJYsB7ciXhf"],
    ["Cigarettes out the Window", "TV Girl", "6QeYSvYqYUsfBzsApbjDHO"],
    ["Empty Out Your Pockets", "Juice WRLD", "2QxekHjOYDnzNO5w8hu2D9"]
  ];

  const musicGrid = document.getElementById("musicGrid");

  if (musicGrid) {
    musicGrid.innerHTML = songs.map((song, index) => `
      <article class="music-card reveal">

        <a class="music-cover"
           href="https://open.spotify.com/track/${song[2]}"
           target="_blank"
           rel="noopener noreferrer">

          <img
            src=""
            alt="${song[0]} cover"
            loading="lazy">

          <span class="music-play">▶</span>
        </a>

        <div class="music-info">

          <span class="music-number">
            ${String(index + 1).padStart(2, "0")}
          </span>

          <div>
            <h3>${song[0]}</h3>
            <p>${song[1]}</p>
          </div>

        </div>
      </article>
    `).join("");

    songs.forEach(async (song, index) => {
      const image = musicGrid.querySelectorAll("img")[index];

      try {
        const response = await fetch(
          `https://open.spotify.com/oembed?url=${encodeURIComponent(
            `https://open.spotify.com/track/${song[2]}`
          )}`
        );

        if (!response.ok) return;

        const data = await response.json();

        if (data.thumbnail_url) {
          image.src = data.thumbnail_url;
        }
      } catch (error) {
        console.warn("NOOVA: Spotify cover unavailable:", song[0]);
      }
    });
  }


  /* =====================================================
     2. GAMES — 42 GAMES
  ===================================================== */

  const games = [
    ["Resident Evil 2", "resident-evil-2.jpg", "883710"],
    ["Resident Evil 3", "resident-evil-3.jpg", "952060"],
    ["Resident Evil 4", "resident-evil-4.jpg", "2050650"],
    ["Resident Evil 7", "resident-evil-7.jpg", "418370"],
    ["Resident Evil Village", "resident-evil-village.jpg", "1196590"],
    ["Resident Evil Requiem", "resident-evil-requiem.jpg", null],

    ["GTA III", "gta-3.jpg", "12100"],
    ["GTA Vice City", "gta-vice-city.jpg", "12110"],
    ["GTA San Andreas", "gta-san-andreas.jpg", "12120"],
    ["GTA IV", "gta-4.jpg", "12210"],
    ["GTA V", "gta-5.jpg", "271590"],

    ["Red Dead Redemption", "red-dead-redemption.jpg", "2668510"],
    ["Red Dead Redemption 2", "red-dead-2.jpg", "1174180"],

    ["Crash Bandicoot 2", "crash-2.jpg", null],
    ["Crash Bandicoot 3", "crash-3.jpg", null],
    ["Crash Bandicoot 4", "crash-4.jpg", "1378990"],
    ["Crash Twinsanity", "crash-twinsanity.jpg", null],

    ["Rayman", "rayman.jpg", null],
    ["Rayman 2", "rayman-2.jpg", null],
    ["Rayman 3", "rayman-3.jpg", null],
    ["Rayman Origins", "rayman-origins.jpg", "207490"],
    ["Rayman Legends", "rayman-legends.jpg", "242550"],

    ["Phantom Blade Zero", "phantom-blade-zero.jpg", "2215430"],
    ["Detroit: Become Human", "detroit.jpg", "1222140"],

    ["Marvel's Spider-Man", "spider-man.jpg", "1817070"],
    ["Spider-Man: Miles Morales", "miles-morales.jpg", "1817190"],
    ["Marvel's Spider-Man 2", "spider-man-2.jpg", "2651280"],

    ["Hello Neighbor", "hello-neighbor.jpg", "521890"],

    ["Uncharted 2", "uncharted-2.jpg", null],
    ["Uncharted 4", "uncharted-4.jpg", "1659420"],

    ["Call of Duty: Black Ops 3", "black-ops-3.jpg", "311210"],
    ["Black Myth: Wukong", "black-myth-wukong.jpg", "2358720"],

    ["Minecraft", "minecraft.jpg", null],
    ["Sekiro: Shadows Die Twice", "sekiro.jpg", "814380"],

    ["Dishonored", "dishonored.jpg", "205100"],
    ["Dishonored 2", "dishonored-2.jpg", "403640"],
    ["Dishonored: Death of the Outsider", "dishonored-death-of-the-outsider.jpg", "614570"],

    ["Fortnite", "fortnite.jpg", null],
    ["Rocket League", "rocket-league.jpg", "252950"],
    ["Elden Ring", "elden-ring.jpg", "1245620"],
    ["EA SPORTS FC 26", "fc-26.jpg", "3405690"],
    ["Silent Hill 2", "silent-hill-2.jpg", "2124490"]
  ];


  /* =====================================================
     3. CREATE GAME CARDS
  ===================================================== */

  const gamesGrid = document.getElementById("gamesGrid");

  if (gamesGrid) {
    gamesGrid.innerHTML = games.map((game, index) => `
      <article class="collection-card game-card reveal">

        <div class="collection-cover game-cover">

          <img
            src="images/games/${game[1]}"
            alt="${game[0]}"
            loading="lazy"
            data-local="images/games/${game[1]}"
            data-steam="${game[2] || ""}">

          <span class="game-number">
            ${String(index + 1).padStart(2, "0")}
          </span>

        </div>

        <div class="collection-info">
          <h3>${game[0]}</h3>
        </div>

      </article>
    `).join("");


    /* =================================================
       4. AUTOMATIC COVER LOADER
    ================================================= */

    function loadGameCover(image) {
      const steamID = image.dataset.steam;
      const localCover = image.dataset.local;

      if (!steamID) {
        image.src = localCover;
        return;
      }

      const remoteSources = [
        `https://cdn.cloudflare.steamstatic.com/steam/apps/${steamID}/library_600x900.jpg`,
        `https://cdn.cloudflare.steamstatic.com/steam/apps/${steamID}/header.jpg`
      ];

      let currentSource = 0;

      function tryNextSource() {
        if (currentSource >= remoteSources.length) {
          image.onerror = null;
          image.src = localCover;
          return;
        }

        image.onerror = tryNextSource;
        image.src = remoteSources[currentSource];
        currentSource++;
      }

      image.onerror = () => {
        image.onerror = null;
        tryNextSource();
      };

      tryNextSource();
    }

    gamesGrid.querySelectorAll(".game-card img").forEach(loadGameCover);
  }


  /* =====================================================
     5. REVEAL ANIMATION
  ===================================================== */

  const revealElements = document.querySelectorAll(`
    .about,
    .interests,
    .interest-card,
    .socials,
    .collection-section,
    #music .music-card,
    #games .game-card
  `);

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty(
        "--reveal-delay",
        `${(index % 4) * 100}ms`
      );
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  /* =====================================================
     6. ORB MOVEMENT
  ===================================================== */

  const orb = document.querySelector(".orb");

  if (orb && matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", event => {
      const rect = orb.getBoundingClientRect();

      const x = (event.clientX - rect.left - rect.width / 2) * 0.025;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.025;

      orb.style.setProperty(
        "--move-x",
        `${Math.max(-12, Math.min(12, x))}px`
      );

      orb.style.setProperty(
        "--move-y",
        `${Math.max(-12, Math.min(12, y))}px`
      );
    });
  }


  /* =====================================================
     7. SCROLL PROGRESS
  ===================================================== */

  const progressBar = document.querySelector(".scroll-progress");

  function updateProgress() {
    if (!progressBar) return;

    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = maxScroll > 0
      ? (window.scrollY / maxScroll) * 100
      : 0;

    progressBar.style.width = `${progress}%`;
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();


  /* =====================================================
     8. CURSOR GLOW
  ===================================================== */

  const cursorGlow = document.querySelector(".cursor-glow");

  if (cursorGlow && matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", event => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    });
  }


  /* =====================================================
     9. SMOOTH SCROLL
  ===================================================== */

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });


  /* =====================================================
     10. FOOTER YEAR
  ===================================================== */

  const footerYear = document.querySelector("footer .year");

  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }


  /* =====================================================
     11. CONSOLE
  ===================================================== */

  console.log(
    "%c NOOVA ",
    "background:#c99aff;color:#08080d;font-size:22px;font-weight:900;padding:10px 20px;border-radius:8px;"
  );

  console.log("NOOVA website loaded successfully.");

});
