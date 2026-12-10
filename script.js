/* =====================================================
   NOOVA — COMPLETE JAVASCRIPT
   24 Music Tracks
   44 Games
   Automatic Spotify Covers & Metadata
   Manual Local Game Covers
   Clean Game Covers — No Overlay Text
   Interactive 3D Profile Orb
   Liquid Glass Effects
   Smooth Animations
   Performance Optimizations
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";


    /* =================================================
       01. SETTINGS
    ================================================= */

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const hasFinePointer = window.matchMedia(
        "(pointer: fine)"
    ).matches;


    /* =================================================
       02. HELPER FUNCTIONS
    ================================================= */

    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, char => {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[char];

        });

    }


    /* =================================================
       03. MUSIC COLLECTION — 24 TRACKS
    ================================================= */

    const songs = [

        {
            title: "Young And Beautiful",
            artist: "Lana Del Rey",
            id: "2nMeu6UenVvwUktBCpLMK9"
        },

        {
            title: "Homecoming",
            artist: "Kanye West ft. Chris Martin",
            id: "4iz9lGMjU1lXS51oPmUmTe"
        },

        {
            title: "NUMBER 2",
            artist: "Lil Tecca",
            id: "3p1coqZaHyGvFVLb7EmmeE"
        },

        {
            title: "Dracula",
            artist: "Tame Impala",
            id: "709ZIqPHyFOpx2QdjmeWAM"
        },

        {
            title: "California Dreamin'",
            artist: "Hazel English",
            id: "6WmfxTHi246GagdOlVZiS9"
        },

        {
            title: "Swimming Pools (Drank)",
            artist: "Kendrick Lamar",
            id: "6REbwUNlppTfcnV4d4ZoZi"
        },

        {
            title: "luther",
            artist: "Kendrick Lamar & SZA",
            id: "45J4avUb9Ni0bnETYaYFVJ"
        },

        {
            title: "Stronger",
            artist: "Kanye West",
            id: "0j2T0R9dR9qdJYsB7ciXhf"
        },

        {
            title: "Cigarettes out the Window",
            artist: "TV Girl",
            id: "6QeYSvYqYUsfBzsApbjDHO"
        },

        {
            title: "Empty Out Your Pockets",
            artist: "Juice WRLD",
            id: "2QxekHjOYDnzNO5w8hu2D9"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "7oDbkGSI3IRzKmhrTiQdID"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "0Oqc0kKFsQ6MhFOLBNZIGX"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "2xql0pid3EUwW38AsywxhV"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "4RvWPyQ5RL0ao9LPZeSouE"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "1KGi9sZVMeszgZOWivFpxs"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "7Ks4VCY1wFebnOdJrM13t6"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "7uWVT3UkCAZyANvv0bdyQn"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "2skgIdeN7AwvnbRlgxPQKP"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "1UNEuG9DYOWiikf00ayr52"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "1gqkRc9WtOpnGIqxf2Hvzr"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "0nj9Bq5sHDiTxSHunhgkFb"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "12eAtj918bpsB4Vts8pCMu"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "5hM5arv9KDbCHS0k9uqwjr"
        },

        {
            title: "Loading...",
            artist: "Spotify",
            id: "3RmFPuTTAjSQ2pbEd2j9oA"
        }

    ];


    /* =================================================
       04. RENDER MUSIC COLLECTION
    ================================================= */

    const musicGrid = document.getElementById("musicGrid");

    if (musicGrid) {

        musicGrid.innerHTML = songs.map((song, index) => {

            const number = String(index + 1).padStart(2, "0");

            const spotifyURL =
                `https://open.spotify.com/track/${song.id}`;

            return `

                <article
                    class="collection-card music-card reveal"
                    data-song-id="${song.id}"
                >

                    <a
                        class="music-cover"
                        href="${spotifyURL}"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Listen to ${escapeHTML(song.title)} on Spotify"
                    >

                        <div class="music-cover-fallback">
                            ♫
                        </div>

                        <span class="music-play">
                            ▶
                        </span>

                        <span class="music-number">
                            ${number}
                        </span>

                    </a>

                    <div class="collection-info">

                        <span class="collection-tag">
                            MUSIC / ${number}
                        </span>

                        <h3 class="music-title">
                            ${escapeHTML(song.title)}
                        </h3>

                        <p class="music-artist">
                            ${escapeHTML(song.artist)}
                        </p>

                        <a
                            class="music-open"
                            href="${spotifyURL}"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            LISTEN ON SPOTIFY ↗
                        </a>

                    </div>

                </article>

            `;

        }).join("");


        /* SPOTIFY METADATA & COVER LOADER */

        async function loadSpotifyData(song, index) {

            const card = musicGrid.children[index];

            if (!card) return;

            const cover = card.querySelector(".music-cover");

            const titleElement = card.querySelector(".music-title");

            const artistElement = card.querySelector(".music-artist");

            if (!cover) return;

            try {

                const spotifyURL =
                    `https://open.spotify.com/track/${song.id}`;

                const oembedURL =
                    `https://open.spotify.com/oembed?url=${encodeURIComponent(spotifyURL)}`;

                const response = await fetch(oembedURL);

                if (!response.ok) {

                    throw new Error(
                        `Spotify HTTP error: ${response.status}`
                    );

                }

                const data = await response.json();

                if (data.title && titleElement) {

                    song.title = data.title.trim();

                    titleElement.textContent = song.title;

                }

                if (data.author_name && artistElement) {

                    song.artist = data.author_name.trim();

                    artistElement.textContent = song.artist;

                }

                if (!data.thumbnail_url) {

                    throw new Error("Spotify thumbnail not found");

                }

                const image = document.createElement("img");

                image.alt = `${song.title} cover`;

                image.decoding = "async";

                image.loading = "lazy";

                image.onload = () => {

                    cover.classList.add("has-cover");

                    cover.classList.remove("cover-missing");

                };

                image.onerror = () => {

                    image.remove();

                    cover.classList.remove("has-cover");

                    cover.classList.add("cover-missing");

                    console.warn(
                        `Spotify image failed: ${song.id}`
                    );

                };

                cover.insertBefore(image, cover.firstChild);

                image.src = data.thumbnail_url;

            } catch (error) {

                cover.classList.add("cover-missing");

                console.warn(
                    `Spotify data error: ${song.id}`,
                    error
                );

            }

        }

        songs.forEach((song, index) => {

            loadSpotifyData(song, index);

        });

    }


    /* =================================================
       05. GAME COLLECTION — 44 GAMES
    ================================================= */

    const games = [

        ["Resident Evil 2", "resident-evil-2.jpg"],
        ["Resident Evil 3", "resident-evil-3.jpg"],
        ["Resident Evil 4", "resident-evil-4.jpg"],
        ["Resident Evil 7", "resident-evil-7.jpg"],
        ["Resident Evil Village", "resident-evil-village.jpg"],
        ["Resident Evil Requiem", "resident-evil-requiem.jpg"],

        ["GTA III", "gta-3.jpg"],
        ["GTA Vice City", "gta-vice-city.jpg"],
        ["GTA San Andreas", "gta-san-andreas.jpg"],
        ["GTA IV", "gta-4.jpg"],
        ["GTA V", "gta-5.jpg"],

        ["Red Dead Redemption", "red-dead-redemption.jpg"],
        ["Red Dead Redemption 2", "red-dead-2.jpg"],

        ["Crash Bandicoot 2", "crash-2.jpg"],
        ["Crash Bandicoot 3", "crash-3.jpg"],
        ["Crash Bandicoot 4", "crash-4.jpg"],
        ["Crash Twinsanity", "crash-twinsanity.jpg"],

        ["Rayman", "rayman.jpg"],
        ["Rayman 2", "rayman-2.jpg"],
        ["Rayman 3", "rayman-3.jpg"],
        ["Rayman Origins", "rayman-origins.jpg"],
        ["Rayman Legends", "rayman-legends.jpg"],

        ["Phantom Blade Zero", "phantom-blade-zero.jpg"],
        ["Detroit: Become Human", "detroit.jpg"],

        ["Marvel's Spider-Man", "spider-man.jpg"],
        ["Spider-Man: Miles Morales", "miles-morales.jpg"],
        ["Marvel's Spider-Man 2", "spider-man-2.jpg"],

        ["Hello Neighbor", "hello-neighbor.jpg"],

        ["Uncharted 2", "uncharted-2.jpg"],
        ["Uncharted 4", "uncharted-4.jpg"],

        ["Call of Duty: Black Ops 3", "black-ops-3.jpg"],
        ["Black Myth: Wukong", "black-myth-wukong.jpg"],

        ["Minecraft", "minecraft.jpg"],
        ["Sekiro: Shadows Die Twice", "sekiro.jpg"],

        ["Dishonored", "dishonored.jpg"],
        ["Dishonored 2", "dishonored-2.jpg"],
        ["Dishonored: Death of the Outsider", "dishonored-death-of-the-outsider.jpg"],

        ["Fortnite", "fortnite.jpg"],
        ["Rocket League", "rocket-league.jpg"],

        ["Elden Ring", "elden-ring.jpg"],

        ["Assassin's Creed Unity", "assassins-creed-unity.jpg"],

        ["Forza Horizon 6", "forza-horizon-6.jpg"],

        ["Watch Dogs 2", "watch-dogs-2.jpg"]

    ];


    /* =================================================
       06. RENDER GAME COLLECTION
       NO TEXT OR NUMBERS INSIDE GAME COVERS
    ================================================= */

    const gamesGrid = document.getElementById("gamesGrid");

    if (gamesGrid) {

        gamesGrid.innerHTML = games.map((game) => {

            const gameName = game[0];

            const localImage = game[1];

            return `

                <article
                    class="game-card reveal"
                    data-game-name="${escapeHTML(gameName)}"
                >

                    <div class="game-cover">

                        <img
                            src="images/games/${localImage}"
                            alt="${escapeHTML(gameName)} cover"
                            loading="lazy"
                            decoding="async"
                        >

                    </div>

                    <div class="game-info">

                        <span class="game-tag">
                            GAME
                        </span>

                        <h3>
                            ${escapeHTML(gameName)}
                        </h3>

                    </div>

                </article>

            `;

        }).join("");


        /* MANUAL GAME IMAGE HANDLING */

        gamesGrid.querySelectorAll(".game-cover").forEach(cover => {

            const image = cover.querySelector("img");

            if (!image) return;

            image.addEventListener("load", () => {

                cover.classList.add("has-cover");

                cover.classList.remove("cover-missing");

            });

            image.addEventListener("error", () => {

                image.style.display = "none";

                cover.classList.remove("has-cover");

                cover.classList.add("cover-missing");

                console.warn(
                    `Missing game cover: ${image.getAttribute("src")}`
                );

            });

            /* HANDLE CACHED IMAGES */

            if (image.complete) {

                if (image.naturalWidth > 0) {

                    cover.classList.add("has-cover");

                } else {

                    image.style.display = "none";

                    cover.classList.add("cover-missing");

                }

            }

        });

        console.log("Game covers: Manual local images");

    }


    /* =================================================
       07. SCROLL REVEAL
    ================================================= */

    const revealElements =
        document.querySelectorAll(".reveal");

    if (
        "IntersectionObserver" in window &&
        !prefersReducedMotion
    ) {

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
                threshold: 0.05,
                rootMargin: "0px 0px -25px 0px"
            }

        );

        revealElements.forEach((element, index) => {

            element.style.transitionDelay =
                `${(index % 4) * 45}ms`;

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }


    /* =================================================
       08. INTERACTIVE 3D PROFILE ORB
    ================================================= */

    const orb = document.querySelector(".orb");

    if (
        orb &&
        hasFinePointer &&
        !prefersReducedMotion
    ) {

        const visual = orb.closest(".visual");

        if (visual) {

            let targetX = 0;
            let targetY = 0;

            let currentX = 0;
            let currentY = 0;

            let animationFrame = null;

            if (!orb.querySelector(".orb-light")) {

                const orbLight = document.createElement("div");

                orbLight.className = "orb-light";

                orb.appendChild(orbLight);

            }

            function animateOrb() {

                const easing = 0.09;

                currentX +=
                    (targetX - currentX) * easing;

                currentY +=
                    (targetY - currentY) * easing;

                orb.style.setProperty(
                    "--rotate-x",
                    `${currentX}deg`
                );

                orb.style.setProperty(
                    "--rotate-y",
                    `${currentY}deg`
                );

                const differenceX =
                    Math.abs(targetX - currentX);

                const differenceY =
                    Math.abs(targetY - currentY);

                if (
                    differenceX > 0.01 ||
                    differenceY > 0.01
                ) {

                    animationFrame =
                        requestAnimationFrame(animateOrb);

                } else {

                    currentX = targetX;

                    currentY = targetY;

                    animationFrame = null;

                }

            }

            function startOrbAnimation() {

                if (!animationFrame) {

                    animationFrame =
                        requestAnimationFrame(animateOrb);

                }

            }

            visual.addEventListener("mousemove", event => {

                const rect = orb.getBoundingClientRect();

                const centerX =
                    rect.left + rect.width / 2;

                const centerY =
                    rect.top + rect.height / 2;

                const mouseX =
                    (event.clientX - centerX) /
                    (rect.width / 2);

                const mouseY =
                    (event.clientY - centerY) /
                    (rect.height / 2);

                targetX = (0.5 - mouseY) * 24;

                targetY = (mouseX - 0.5) * 24;

                orb.style.setProperty(
                    "--light-x",
                    `${(mouseX + 1) * 50}%`
                );

                orb.style.setProperty(
                    "--light-y",
                    `${(mouseY + 1) * 50}%`
                );

                startOrbAnimation();

            }, { passive: true });

            visual.addEventListener("mouseleave", () => {

                targetX = 0;

                targetY = 0;

                startOrbAnimation();

            });

        }

    }


    /* =================================================
       09. CURSOR GLOW
    ================================================= */

    const cursorGlow =
        document.querySelector(".cursor-glow");

    if (cursorGlow && hasFinePointer) {

        let mouseX = 0;
        let mouseY = 0;

        let glowX = 0;
        let glowY = 0;

        let glowFrame = null;

        function animateGlow() {

            glowX += (mouseX - glowX) * 0.12;

            glowY += (mouseY - glowY) * 0.12;

            cursorGlow.style.left =
                `${glowX}px`;

            cursorGlow.style.top =
                `${glowY}px`;

            if (
                Math.abs(mouseX - glowX) > 0.5 ||
                Math.abs(mouseY - glowY) > 0.5
            ) {

                glowFrame =
                    requestAnimationFrame(animateGlow);

            } else {

                glowFrame = null;

            }

        }

        window.addEventListener("mousemove", event => {

            mouseX = event.clientX;

            mouseY = event.clientY;

            if (!glowFrame) {

                glowFrame =
                    requestAnimationFrame(animateGlow);

            }

        }, { passive: true });

    } else if (cursorGlow) {

        cursorGlow.style.display = "none";

    }


    /* =================================================
       10. SCROLL PROGRESS
    ================================================= */

    const progressBar =
        document.querySelector(".scroll-progress");

    if (progressBar) {

        let scrollFrame = null;

        function updateScrollProgress() {

            const scrollTop = window.scrollY;

            const documentHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const percentage = documentHeight > 0

                ? (scrollTop / documentHeight) * 100

                : 0;

            progressBar.style.width =
                `${percentage}%`;

            scrollFrame = null;

        }

        window.addEventListener("scroll", () => {

            if (!scrollFrame) {

                scrollFrame =
                    requestAnimationFrame(updateScrollProgress);

            }

        }, { passive: true });

        updateScrollProgress();

    }


    /* =================================================
       11. CURRENT YEAR
    ================================================= */

    const currentYear =
        document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }


    /* =================================================
       12. SMOOTH ANCHOR LINKS
    ================================================= */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            let target = null;

            try {

                target = document.querySelector(targetId);

            } catch (error) {

                return;

            }

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({

                behavior: prefersReducedMotion
                    ? "auto"
                    : "smooth",

                block: "start"

            });

        });

    });


    /* =================================================
       13. IMAGE OPTIMIZATION
    ================================================= */

    document.querySelectorAll("img").forEach(image => {

        if (!image.hasAttribute("loading")) {

            image.loading = "lazy";

        }

        if ("decoding" in image) {

            image.decoding = "async";

        }

    });


    /* =================================================
       14. PAGE VISIBILITY OPTIMIZATION
    ================================================= */

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            return;

        }

    });


    /* =================================================
       15. CONSOLE MESSAGE
    ================================================= */

    console.log(

        "%c NOOVA ",

        "background:#c99aff;color:#101010;font-size:20px;font-weight:bold;padding:10px;"

    );

    console.log(
        "Personal website loaded successfully."
    );

    console.log(
        `Music: ${songs.length} tracks`
    );

    console.log(
        `Games: ${games.length} games`
    );

    console.log(
        "Spotify Metadata: Automatic"
    );

    console.log(
        "Spotify Covers: Automatic"
    );

    console.log(
        "Game Covers: Manual Local Images"
    );

    console.log(
        "Game Cover Text: Disabled"
    );

    console.log(
        "Steam API: Disabled"
    );

    console.log(
        "Wikipedia API: Disabled"
    );

    console.log(
        "Liquid Glass: Active"
    );

    console.log(
        "Interactive 3D Orb: Ready"
    );

});
