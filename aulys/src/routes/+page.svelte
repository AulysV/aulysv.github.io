<script>
  import { onMount } from "svelte";
  import skin from "$lib/images/skin.png";
  import BikepackingMap from "$lib/BikepackingMap.svelte";
  import cvEnglishUrl from "$lib/cvwebeng.pdf?url";
  import cvFrenchUrl from "$lib/cvwebfr.pdf?url";
  import ImageGallery from "$lib/ImageGallery.svelte";

  import velo from "$lib/images/velo.jpg";

  import drawing1 from "$lib/images/draw/20260404_190936.jpg";
  import drawing1Preview from "$lib/images/draw/min/20260404_190936.jpg";
  import drawing2 from "$lib/images/draw/20260417_160724~2.jpg";
  import drawing2Preview from "$lib/images/draw/min/20260417_160724~2.jpg";
  import drawing3 from "$lib/images/draw/20260617_192949.jpg";
  import drawing3Preview from "$lib/images/draw/min/20260617_192949.jpg";
  import drawing4 from "$lib/images/draw/20260831_013116.jpg";
  import drawing4Preview from "$lib/images/draw/min/20260831_013116.jpg";
  import drawing5 from "$lib/images/draw/20260901_143445~2.jpg";
  import drawing5Preview from "$lib/images/draw/min/20260901_143445~2.jpg";
  import drawing6 from "$lib/images/draw/20260925_001546.jpg";
  import drawing6Preview from "$lib/images/draw/min/20260925_001546.jpg";
  import drawing7 from "$lib/images/draw/20261015_205209.jpg";
  import drawing7Preview from "$lib/images/draw/min/20261015_205209.jpg";

  import photo1 from "$lib/images/box/img (1).jpg";
  import photo1Preview from "$lib/images/box/min/img (1).jpg";
  import photo2 from "$lib/images/box/img (2).jpg";
  import photo2Preview from "$lib/images/box/min/img (2).jpg";
  import photo3 from "$lib/images/box/img (3).jpg";
  import photo3Preview from "$lib/images/box/min/img (3).jpg";
  import photo4 from "$lib/images/box/img (4).jpg";
  import photo4Preview from "$lib/images/box/min/img (4).jpg";
  import photo5 from "$lib/images/box/img (5).jpg";
  import photo5Preview from "$lib/images/box/min/img (5).jpg";
  import photo6 from "$lib/images/box/img (6).jpg";
  import photo6Preview from "$lib/images/box/min/img (6).jpg";
  import photo7 from "$lib/images/box/img (7).jpg";
  import photo7Preview from "$lib/images/box/min/img (7).jpg";
  import photo8 from "$lib/images/box/img (8).jpg";
  import photo8Preview from "$lib/images/box/min/img (8).jpg";
  import photo9 from "$lib/images/box/img (9).jpg";
  import photo9Preview from "$lib/images/box/min/img (9).jpg";
  import photo10 from "$lib/images/box/img (10).jpg";
  import photo10Preview from "$lib/images/box/min/img (10).jpg";
  import photo11 from "$lib/images/box/img (11).jpg";
  import photo11Preview from "$lib/images/box/min/img (11).jpg";
  import photo12 from "$lib/images/box/img (12).jpg";
  import photo12Preview from "$lib/images/box/min/img (12).jpg";
  import photo13 from "$lib/images/box/img (13).jpg";
  import photo13Preview from "$lib/images/box/min/img (13).jpg";
  import photo14 from "$lib/images/box/img (14).jpg";
  import photo14Preview from "$lib/images/box/min/img (14).jpg";

  const drawings = [
    {
      src: drawing1,
      preview: drawing1Preview,
      caption:
        "In the Court of the Crimson King from King Crimson (album cover), colour pencils",
      width: 4080,
      height: 3060,
    },
    {
      src: drawing2,
      preview: drawing2Preview,
      caption: "Aqua by Asia (album cover), colour pencils",
      width: 2419,
      height: 2359,
    },
    {
      src: drawing3,
      preview: drawing3Preview,
      caption: "My wall of album covers",
      width: 8160,
      height: 6120,
    },
    {
      src: drawing4,
      preview: drawing4Preview,
      caption: "Rebecca from Cyberpunk Edgerunners (anime), gouache",
      width: 4592,
      height: 8160,
    },
    {
      src: drawing5,
      preview: drawing5Preview,
      caption: "Wamuu from Jojo's bizarre adventure (japanese anime), gouache",
      width: 2296,
      height: 4080,
    },
    {
      src: drawing6,
      preview: drawing6Preview,
      caption: "A tarot card from Cyberpunk 2077 (video game), gouache",
      width: 3060,
      height: 4080,
    },
    {
      src: drawing7,
      preview: drawing7Preview,
      caption: "Another tarot card from Cyberpunk 2077 (video game), gouache",
      width: 3060,
      height: 4080,
    },
  ];

  const photographs = [
    {
      src: photo1,
      preview: photo1Preview,
      caption: "Landmannalaugar, Iceland",
      width: 5120,
      height: 3840,
    },
    {
      src: photo2,
      preview: photo2Preview,
      caption: "Iceland",
      width: 5120,
      height: 3840,
    },
    {
      src: photo3,
      preview: photo3Preview,
      caption: "Switzerland",
      width: 5120,
      height: 3840,
    },
    {
      src: photo4,
      preview: photo4Preview,
      caption: "Switzerland",
      width: 5120,
      height: 3840,
    },
    {
      src: photo5,
      preview: photo5Preview,
      caption: "Iceland",
      width: 5120,
      height: 3840,
    },
    {
      src: photo6,
      preview: photo6Preview,
      caption: "Iceland",
      width: 5120,
      height: 3840,
    },
    {
      src: photo7,
      preview: photo7Preview,
      caption: "Switzerland",
      width: 5120,
      height: 3840,
    },
    {
      src: photo8,
      preview: photo8Preview,
      caption: "Champagne, France",
      width: 5120,
      height: 3840,
    },
    {
      src: photo9,
      preview: photo9Preview,
      caption: "Rocky limestone peaks above a grassy trail.",
      width: 5120,
      height: 3840,
    },
    {
      src: photo10,
      preview: photo10Preview,
      caption: "A loaded bike parked beside a garden wall.",
      width: 2048,
      height: 1536,
    },
    {
      src: photo11,
      preview: photo11Preview,
      caption: "A river winding through a steep green gorge.",
      width: 5120,
      height: 3840,
    },
    {
      src: photo12,
      preview: photo12Preview,
      caption: "A trail descending toward the Mont Blanc valley.",
      width: 5120,
      height: 3840,
    },
    {
      src: photo13,
      preview: photo13Preview,
      caption: "Sunset seen through the branches above the sea.",
      width: 5120,
      height: 3840,
    },
    {
      src: photo14,
      preview: photo14Preview,
      caption: "Clouds drifting through a forested mountain valley.",
      width: 5120,
      height: 3840,
    },
  ];

  let greeting = "Good morning";
  const currentHour = new Date().getHours();

  if (currentHour >= 18 || currentHour < 6) {
    greeting = "Good evening";
  }

  onMount(() => {
    const canvas = document.getElementById("skin_container");
    if (!(canvas instanceof HTMLCanvasElement)) return;

    let disposed = false;
    /** @type {import("skinview3d").SkinViewer | undefined} */
    let skinViewer;
    /** @type {IntersectionObserver} */
    let observer;
    observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();

      void (async () => {
        try {
          const skinview3d = await import("skinview3d");
          if (disposed) return;

          skinViewer = new skinview3d.SkinViewer({
            canvas,
            width: 400,
            height: 400,
            skin,
          });
          skinViewer.loadCape(null);
          skinViewer.fov = 60;
          skinViewer.zoom = 0.8;
          skinViewer.autoRotate = true;
          skinViewer.animation = new skinview3d.IdleAnimation();
          skinViewer.animation.speed = 1;
        } catch (error) {
          console.error("Could not initialize the animated avatar.", error);
        }
      })();
    });
    observer.observe(canvas);

    return () => {
      disposed = true;
      observer.disconnect();
      skinViewer?.dispose();
    };
  });

  onMount(() => {
    const CONFIG = {
      username: "Aulys",
      startTimestamp: Date.UTC(2026, 0, 19) / 1000,
      limit: 10,
      pageSize: 1000,
      maxPages: 10,
      pollIntervalMs: 30000,
    };

    const FALLBACK_COVER =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23888'%3E%3Crect width='24' height='24' fill='%23222'/%3E%3Cpath d='M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z'/%3E%3C/svg%3E";
    const tracksList = document.getElementById("lb-tracks-list");
    const tracksStatus = document.getElementById("lb-tracks-status");
    const nowPlaying = document.getElementById("lb-now-playing");
    const nowPlayingRow = document.getElementById("lb-now-playing-row");
    const musicWidget = document.getElementById("lb-widget");

    if (
      !(tracksList instanceof HTMLOListElement) ||
      !(tracksStatus instanceof HTMLElement) ||
      !(nowPlaying instanceof HTMLElement) ||
      !(nowPlayingRow instanceof HTMLElement) ||
      !(musicWidget instanceof HTMLElement)
    ) {
      console.error("Music widget elements are missing from the page.");
      return;
    }

    const trackList = tracksList;
    const statusElement = tracksStatus;
    const nowPlayingElement = nowPlaying;
    const nowPlayingTrackRow = nowPlayingRow;

    /**
     * @typedef {object} MusicTrack
     * @property {string} title
     * @property {string} artist
     * @property {number} [count]
     * @property {number} [rank]
     * @property {string} [caa_release_mbid]
     * @property {string} [caa_id]
     */

    /** @param {MusicTrack} track */
    async function getCoverArt(track) {
      if (track.caa_release_mbid && track.caa_id) {
        return `https://coverartarchive.org/release/${encodeURIComponent(track.caa_release_mbid)}/${encodeURIComponent(track.caa_id)}-250.jpg`;
      }

      try {
        const query = encodeURIComponent(`${track.artist} ${track.title}`);
        const res = await fetch(
          `https://itunes.apple.com/search?term=${query}&entity=song&limit=1`,
        );
        if (!res.ok) throw new Error(`iTunes returned HTTP ${res.status}`);
        const data = await res.json();
        if (data.results && data.results.length > 0) {
          return data.results[0].artworkUrl100.replace("100x100", "250x250");
        }
      } catch (error) {
        console.warn("Could not load music cover art.", error);
      }

      return FALLBACK_COVER;
    }

    /**
     * @param {MusicTrack} track
     * @param {string} coverUrl
     * @param {boolean} [isNowPlaying]
     */
    function createTrackRow(track, coverUrl, isNowPlaying = false) {
      const item = document.createElement("li");
      item.className = "music-track";

      const rank = document.createElement("span");
      rank.className = "music-track-rank";
      rank.textContent = isNowPlaying ? "" : `${track.rank}.`;
      rank.setAttribute("aria-hidden", "true");

      const coverWrapper = document.createElement("div");
      coverWrapper.className = "music-cover";
      const cover = document.createElement("img");
      cover.alt = `Pochette de ${track.title}`;
      cover.src = coverUrl;
      cover.addEventListener(
        "error",
        () => {
          cover.src = FALLBACK_COVER;
        },
        { once: true },
      );
      coverWrapper.append(cover);

      const details = document.createElement("div");
      details.className = "music-track-details";
      const title = document.createElement("div");
      title.className = "music-track-title";
      title.textContent = track.title;
      const artist = document.createElement("div");
      artist.className = "music-track-artist";
      artist.textContent = track.artist;
      details.append(title, artist);

      const actions = document.createElement("div");
      actions.className = "music-track-actions";
      if (isNowPlaying) {
        const badge = document.createElement("span");
        badge.className = "music-live-badge";
        badge.textContent = "En cours";
        actions.append(badge);
      }

      const searchUrl = new URL("https://music.youtube.com/search");
      searchUrl.searchParams.set("q", `${track.artist} ${track.title}`);
      const listenLink = document.createElement("a");
      listenLink.href = searchUrl.toString();
      listenLink.target = "_blank";
      listenLink.rel = "noopener noreferrer";
      listenLink.className = "music-listen-link";
      listenLink.title = "Écouter sur YouTube Music";
      listenLink.setAttribute(
        "aria-label",
        `Écouter ${track.title} sur YouTube Music`,
      );
      const playIcon = document.createElement("i");
      playIcon.className = "fa-solid fa-arrow-up-right-from-square";
      playIcon.setAttribute("aria-hidden", "true");
      listenLink.append(playIcon);
      actions.append(listenLink);

      item.append(rank, coverWrapper, details, actions);
      return item;
    }

    /** @param {HTMLElement} container */
    async function waitForImages(container) {
      await Promise.all(
        Array.from(container.querySelectorAll("img"), (image) =>
          image.decode().catch(() => undefined),
        ),
      );
    }

    async function loadTopTracks() {
      try {
        /** @type {Map<string, MusicTrack>} */
        const tracks = new Map();
        let cursor = CONFIG.startTimestamp;
        let pageCount = 0;
        let hasMorePages = false;

        while (pageCount < CONFIG.maxPages) {
          const url = new URL(
            `https://api.listenbrainz.org/1/user/${encodeURIComponent(CONFIG.username)}/listens`,
          );
          url.searchParams.set("min_ts", String(cursor));
          url.searchParams.set("count", String(CONFIG.pageSize));

          const res = await fetch(url);
          if (!res.ok)
            throw new Error(`ListenBrainz returned HTTP ${res.status}`);
          const data = await res.json();
          /** @type {Array<{listened_at?: number; recording_msid?: string; track_metadata?: {track_name?: string; artist_name?: string; mbid_mapping?: {caa_release_mbid?: string; caa_id?: string}}}>} */
          const listens = data.payload?.listens || [];
          pageCount += 1;

          if (listens.length === 0) {
            hasMorePages = false;
            break;
          }

          let latestTimestamp = cursor;
          let oldestTimestamp = Number.POSITIVE_INFINITY;
          for (const listen of listens) {
            const timestamp = Number(listen.listened_at);
            if (!Number.isFinite(timestamp)) continue;
            latestTimestamp = Math.max(latestTimestamp, timestamp);
            oldestTimestamp = Math.min(oldestTimestamp, timestamp);

            if (timestamp <= CONFIG.startTimestamp) continue;

            const metadata = listen.track_metadata;
            const title = metadata?.track_name?.trim();
            const artist = metadata?.artist_name?.trim();
            if (!title || !artist) continue;

            const key = `${artist.normalize("NFKC").toLowerCase()}|${title.normalize("NFKC").toLowerCase()}`;
            const existing = tracks.get(key);
            if (existing) {
              existing.count = (existing.count ?? 0) + 1;
            } else {
              tracks.set(key, {
                title,
                artist,
                count: 1,
                caa_release_mbid: metadata?.mbid_mapping?.caa_release_mbid,
                caa_id: metadata?.mbid_mapping?.caa_id,
              });
            }
          }

          if (
            oldestTimestamp <= CONFIG.startTimestamp ||
            listens.length < CONFIG.pageSize ||
            latestTimestamp <= cursor
          ) {
            hasMorePages = false;
            break;
          }

          cursor = latestTimestamp;
          hasMorePages = true;
        }

        const topTracks = [...tracks.values()]
          .sort(
            (a, b) =>
              (b.count ?? 0) - (a.count ?? 0) ||
              a.artist.localeCompare(b.artist) ||
              a.title.localeCompare(b.title),
          )
          .slice(0, CONFIG.limit)
          .map((track, index) => ({ ...track, rank: index + 1 }));

        trackList.replaceChildren();
        if (topTracks.length === 0) {
          const emptyMessage = document.createElement("li");
          emptyMessage.className = "music-message";
          emptyMessage.textContent =
            "Aucune écoute trouvée depuis le 19 janvier 2026.";
          trackList.append(emptyMessage);
          statusElement.textContent = "Aucune écoute trouvée.";
          return;
        }

        const rows = await Promise.all(
          topTracks.map(async (track) => {
            const cover = await getCoverArt(track);
            return createTrackRow(track, cover);
          }),
        );

        trackList.replaceChildren(...rows);
        await waitForImages(trackList);
        const capReached = pageCount === CONFIG.maxPages && hasMorePages;
        statusElement.textContent = capReached
          ? "Classement partiel : limite de récupération atteinte."
          : "Top 10 of my most listened to songs from January 2026.";
      } catch (error) {
        console.error("Could not load ListenBrainz top tracks.", error);
        const errorMessage = document.createElement("li");
        errorMessage.className = "music-message music-message-error";
        errorMessage.textContent =
          error instanceof Error && error.message.includes("HTTP")
            ? `ListenBrainz a répondu avec une erreur (${error.message}).`
            : "Impossible de joindre ListenBrainz.";
        trackList.replaceChildren(errorMessage);
        statusElement.textContent = "Statistiques indisponibles.";
      }
    }

    async function checkNowPlaying() {
      try {
        const url = `https://api.listenbrainz.org/1/user/${CONFIG.username}/playing-now`;
        const res = await fetch(url);
        if (!res.ok)
          throw new Error(`ListenBrainz returned HTTP ${res.status}`);
        const data = await res.json();
        const listens = data.payload?.listens || [];

        if (listens.length === 0) {
          nowPlayingElement.classList.add("is-hidden");
          return;
        }

        const meta = listens[0].track_metadata;
        const mbidMapping = meta.mbid_mapping || {};
        const track = {
          title: meta.track_name,
          artist: meta.artist_name,
          caa_release_mbid: mbidMapping.caa_release_mbid,
          caa_id: mbidMapping.caa_id,
        };

        const cover = await getCoverArt(track);
        nowPlayingTrackRow.replaceChildren(createTrackRow(track, cover, true));
        nowPlayingElement.classList.remove("is-hidden");
        await waitForImages(nowPlayingTrackRow);
      } catch (error) {
        console.error("Could not check ListenBrainz now playing.", error);
        nowPlayingElement.classList.add("is-hidden");
      }
    }

    let hasLoaded = false;
    let isWidgetVisible = false;
    /** @type {number | undefined} */
    let startTimer;
    const startLoading = () => {
      if (hasLoaded) return;
      hasLoaded = true;
      void loadTopTracks();
      void checkNowPlaying();
    };
    const observer = new IntersectionObserver((entries) => {
      isWidgetVisible = entries.some((entry) => entry.isIntersecting);
      if (isWidgetVisible && hasLoaded) void checkNowPlaying();
    });
    observer.observe(musicWidget);

    const scheduleLoading = () => {
      startTimer = window.setTimeout(startLoading, 0);
    };
    if (document.readyState === "complete") {
      scheduleLoading();
    } else {
      window.addEventListener("load", scheduleLoading, { once: true });
    }

    const pollTimer = window.setInterval(() => {
      if (
        hasLoaded &&
        isWidgetVisible &&
        document.visibilityState === "visible"
      ) {
        void checkNowPlaying();
      }
    }, CONFIG.pollIntervalMs);
    return () => {
      observer.disconnect();
      window.removeEventListener("load", scheduleLoading);
      if (startTimer !== undefined) window.clearTimeout(startTimer);
      window.clearInterval(pollTimer);
    };
  });
</script>

<div class="pat-bg"></div>

<header id="hero" class="hero">
  <div class="hero-content flex-col gap-8 text-center lg:flex-row lg:text-left">
    <canvas id="skin_container" aria-label="Animated avatar"></canvas>
    <div class="hero-copy">
      <h1 class="font-bold">{greeting}</h1>
      <p class="hero-lead">
        Aulys VINAY, fourth-year engineering student at Mines of Albi, France
      </p>
      <p class="hero-description">
        I am following a five-year master's-level programme in general
        engineering, with a focus on data science and mechanics
      </p>
    </div>
  </div>
  <nav class="section-nav" aria-label="Page sections">
    <ul class="menu menu-horizontal">
      <li><a href="#opportunities">Looking for</a></li>
      <li><a href="#profile">Profile</a></li>
      <li><a href="#experience">Experience</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#bikepacking">Bikepacking</a></li>
      <li><a href="#interests">Interests</a></li>
      <li><a href="#music">Music</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>

<main id="boiboites">
  <section id="opportunities" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">🎯</span> What I’m looking for</h2>
    </div>
    <div class="opportunity-grid">
      <article class="subcard card rounded-box">
        <p class="card-label">Internship opportunities</p>
        <p>
          I’m looking for an internship in engineering. I am specialised in
          mechanical engineering and data science.
        </p>
        <p>
          I’m available for a four-month internship from 12 April to 20 August
          2027, or for a gap-year internship during either semester (S1 or S2)
          of the 2027–2028 academic year.
        </p>
        <a class="link link-primary card-link" href="#contact">
          Get in touch
        </a>
      </article>
      <article class="subcard card rounded-box">
        <p class="card-label">CV</p>
        <p>Download my CV for more details about my experience and skills.</p>
        <p>This web version omits some information for privacy.</p>
        <div class="cv-downloads">
          <a
            class="btn btn-primary cv-download"
            href={cvEnglishUrl}
            download="cvwebeng.pdf"
          >
            <i class="fa-solid fa-download" aria-hidden="true"></i>
            English CV
          </a>
          <a
            class="btn btn-primary cv-download"
            href={cvFrenchUrl}
            download="cvwebfr.pdf"
          >
            <i class="fa-solid fa-download" aria-hidden="true"></i>
            CV en français
          </a>
        </div>
      </article>
    </div>
  </section>

  <section id="profile" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">👤</span> Profile</h2>
    </div>
    <div class="profile-grid">
      <article class="subcard card rounded-box">
        <p class="card-label">Programme</p>
        <h3>General engineering</h3>
        <p>
          I am in my fourth year of a five-year master's-level general
          engineering programme at Mines Albi (2025–2028), in the south of
          France. My coursework covers mechanics, thermodynamics, chemistry,
          numerical computing, production and project management, and
          innovation.
        </p>
        <p>
          Before engineering school, two years of preparatory classes in
          fundamental sciences gave me a solid foundation in mathematics,
          physics, mechanics, and computer science. I also take university-level
          physics courses in optics, relativistic mechanics, plasma physics,
          electronics, filtering, and C programming.
        </p>
      </article>
      <article class="subcard card rounded-box">
        <p class="card-label">Focus</p>
        <h3>Data science & mechanics</h3>
        <p>
          During my fourth year, I spent an exchange semester at IIT Madras in
          India, ranked #1 engineering institute in the country in the
          <a
            class="link link-primary"
            href="https://www.nirfindia.org/Rankings/2025/EngineeringRanking.html"
            target="_blank"
            rel="noopener noreferrer">NIRF 2025 Engineering rankings</a
          >. This experience deepened my focus on data science, machine
          learning, and mechanics.
        </p>
        <p>
          At IIT Madras, I studied machine learning (PCA, clustering,
          regression, and classification), finite element analysis (Abaqus,
          MATLAB, and Python), general astrophysics, and Indian Knowledge
          Systems leadership. These courses gave me a complementary perspective
          to my engineering studies in France.
        </p>
      </article>
    </div>
  </section>

  <section id="experience" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">🧰</span>Work experience</h2>
    </div>
    <article class="subcard experience-card card rounded-box">
      <p class="card-label">Industrial internship · February 2026</p>
      <h3>RATP — RER A electrical maintenance</h3>
      <p>
        Worked with overhead-line and low-voltage maintenance teams on the RER
        A. Gained experience in preventive and corrective maintenance,
        electrical and railway safety procedures, and night-shift work.
      </p>
    </article>
  </section>

  <section id="projects" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">🛠️</span> Projects</h2>
    </div>
    <div class="project-grid">
      <article class="subcard project-card card rounded-box">
        <p class="card-label">Research project</p>
        <h3>TIPE</h3>
        <p>
          TIPE stands for "Travail d'initiative personnelle encadré". It is a
          preparation class oral exam based on a research project.
        </p>
        <p>
          I chose to pursue mine on the analog solving of ordinary differential
          equations, using electronic circuits (and LEGOs).
        </p>
        <div class="project-tags" aria-label="Technologies and topics">
          <span>Python</span>
          <span>LEGO</span>
          <span>Electric circuits</span>
          <span>Signal sampling</span>
        </div>
        <a class="link link-primary card-link" href="/tipe">
          Visit the TIPE page
        </a>
      </article>

      <article class="subcard project-card card rounded-box">
        <p class="card-label">Machine learning</p>
        <h3>Spam filter</h3>
        <p>
          As a last assignment for the Machine Learning course at IIT Madras, I
          trained two simple algorithms (Perceptron and Naive Bayes) written
          from scratch in Python, to classify mails as spam or non-spam.
        </p>
        <p>
          On the test dataset, Perceptron had 98.85% accuracy and Bayes 97.04%.
        </p>
        <div class="project-tags" aria-label="Technologies and topics">
          <span>Python</span>
          <span>NumPy</span>
          <span>Data preprocessing</span>
        </div>
        <a
          class="link link-primary card-link"
          href="https://github.com/AulysV/spam"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"
          ></i> Visit the GitHub
        </a>
      </article>

      <article class="subcard project-card card rounded-box">
        <p class="card-label">Web development</p>
        <h3>This website</h3>
        <p>
          A personal website built with Svelte (JS framework), with interactive
          pages and a responsive layout.
        </p>
        <p>This project started as a draft to explore web development.</p>
        <div class="project-tags" aria-label="Technologies">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>Svelte</span>
        </div>
        <a
          class="link link-primary card-link"
          href="https://github.com/AulysV/aulysv.github.io"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"
          ></i> Visit the GitHub
        </a>
      </article>

      <article class="subcard project-card in-progress card rounded-box">
        <p class="card-label">Work in progress</p>
        <h3>NASA's CMAPSS data</h3>
        <p>
          Exploring NASA's CMAPSS simulated turbofan-engine data to predict
          remaining useful life from sensor readings.
        </p>
        <div class="project-tags" aria-label="Technologies and topics">
          <span>Python</span>
          <span>NumPy</span>
          <span>Sensor data</span>
          <span>Predictive maintenance</span>
        </div>
        <a
          class="link link-primary card-link"
          href="https://data.nasa.gov/dataset/cmapss-jet-engine-simulated-data"
          target="_blank"
          rel="noopener noreferrer"
        >
          Dataset: NASA CMAPSS <i
            class="fa-solid fa-arrow-up-right-from-square"
            aria-hidden="true"
          ></i>
        </a>
      </article>
    </div>
  </section>

  <!-- <section id="background" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">🧭</span> Background</h2>
    </div>
    <ul
      class="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical"
    >
      <li>
        <div class="timeline-middle">
          <i class="fa-solid fa-circle-dot"></i>
        </div>
        <div class="timeline-start mb-8 md:text-end">
          <p class="card-label">2026 - Exchange semester</p>
          <h3>Indian Institute of Technology Madras</h3>
          <p></p>
        </div>
        <hr />
      </li>
      <li>
        <hr />
        <div class="timeline-middle">
          <i class="fa-solid fa-circle-dot"></i>
        </div>
        <div class="timeline-end mb-8">
          <p class="card-label">2025 to 2028 - Engineering school</p>
          <h3>Mines Albi</h3>
          <p>General engineering · Dates and details to be added</p>
        </div>
        <hr />
      </li>
      <li>
        <hr />
        <div class="timeline-middle">
          <i class="fa-solid fa-circle-dot"></i>
        </div>
        <div class="timeline-start mb-8 md:text-end">
          <p class="card-label">2022 to 2024 - Preparatory classes</p>
          <h3>Classe préparatoire</h3>
          <p>School, track and dates to be added</p>
        </div>
        <hr />
      </li>
      <li>
        <hr />
        <div class="timeline-middle">
          <i class="fa-solid fa-circle-dot"></i>
        </div>
        <div class="timeline-end mb-8">
          <p class="card-label">2010 to 2021 - School</p>
          <h3>Experiences & activities</h3>
          <p>Add internships, work experience and other milestones here.</p>
        </div>
      </li>
    </ul>
  </section> -->

  <section id="skills" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">🧰</span> Skills</h2>
    </div>
    <div class="skills-grid">
      <article class="subcard card rounded-box">
        <p class="card-label">Engineering & computing</p>
        <h3>Technical skills</h3>
        <ul class="technical-skills">
          <li class="technical-skill-row">
            Data & computing
            <div class="skill-tags">
              <span>Python</span><span>NumPy</span><span>SciPy</span>
              <span>Matplotlib</span><span>MATLAB</span><span>SQL</span>
              <span>Finite element analysis</span><span>Abaqus</span>
            </div>
          </li>
          <li class="technical-skill-row">
            Engineering & development
            <div class="skill-tags">
              <span>C</span><span>HTML</span><span>CSS</span><span
                >JavaScript</span
              >
              <span>Git/GitHub</span><span>Linux</span><span>Bash</span>
              <span>SSH</span><span>Docker</span><span>Red Hat</span>
              <span>Debian</span>
            </div>
          </li>
          <li class="technical-skill-row">
            Writing & tools
            <div class="skill-tags">
              <span>Typst</span><span>Markdown</span><span>LaTeX</span>
              <span>VS Code</span>
            </div>
          </li>
          <li class="technical-skill-row">
            Design & creation
            <div class="skill-tags">
              <span>3D modeling</span><span>Blender</span>
              <span>Music notation & editing</span><span>MuseScore</span>
              <span>Graphic design</span>
            </div>
          </li>
        </ul>
      </article>
      <article class="subcard card rounded-box">
        <p class="card-label">Communication</p>
        <h3>Languages</h3>
        <div class="language-list">
          <div>
            <span>French</span><span class="level-placeholder">Native</span>
          </div>
          <div>
            <span>English</span><span class="level-placeholder">Fluent</span>
          </div>
          <div>
            <span>Tamil</span><span class="level-placeholder"
              >Native language</span
            >
          </div>
          <div>
            <span>German, Arabic</span><span class="level-placeholder"
              >Beginner</span
            >
          </div>
        </div>
      </article>
    </div>
  </section>

  <section id="bikepacking" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">🚲</span> Bikepacking</h2>
    </div>
    <div class="bikepacking-content">
      <div class="bike-photo-placeholder">
        <img
          src={velo}
          alt="A bicycle used for bikepacking"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="bike-details">
        <p>
          During my free time, I take my mountain bike to explore around.
          Usually, I go on small trips from 2 to 5 days, sleep in campsites or
          in the wild. I always end up being physically exhausted because of
          high elevation gains
        </p>
        <BikepackingMap />
      </div>
    </div>
  </section>

  <section id="interests" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">✨</span> Other interests</h2>
    </div>
    <div class="interest-grid">
      <article class="interest-card text-interest-card card rounded-box">
        <h3>🎼 Music</h3>
        <p>
          I like to play the oboe, piano, and saxophone and have around 12 years
          practice alongside music school experience in France.
        </p>
        <p>
          In my free time, I also like arranging music songs for ensembles
          (mostly classical and rock songs).
        </p>
      </article>
      <article class="interest-card card rounded-box">
        <h3>✏️ Drawing</h3>
        <ImageGallery images={drawings} />
      </article>
      <article class="interest-card text-interest-card card rounded-box">
        <h3>📚 Reading</h3>
        <p>
          When I was younger, I used to enjoy XIXth century french adventure
          novels. My favourate book is <em>Le Comte de Monte-Cristo</em> by
          Alexandre Dumas. I also loved reading <em>L'Île Mystérieuse</em> or
          <em>Cinq Semaines en Ballon</em> by Jules Verne.
        </p>
        <p>
          More recently, I tried other genres. During my exchange semester in
          India, I read the <em>Mahabharata</em> (the longest poem ever written
          and one of the greatest epics of ancient India). I read the French
          adaptation by Jean-Claude Carrière. I am currently reading
          <em>Il nome della rosa</em> from Umberto Eco.
        </p>
      </article>
      <article class="interest-card card rounded-box">
        <h3>📷 Photography</h3>
        <ImageGallery images={photographs} showCaptions={false} />
      </article>
    </div>
  </section>

  <section id="music" class="panel card rounded-box">
    <div id="lb-widget" class="music-widget">
      <div id="lb-now-playing" class="music-now-playing is-hidden">
        <p class="music-now-playing-label">
          <span class="music-live-indicator" aria-hidden="true"></span>
          Playing right now!
        </p>
        <ul id="lb-now-playing-row" class="music-track-list"></ul>
      </div>

      <header class="music-header">
        <div class="section-heading">
          <h2><span aria-hidden="true">🎧</span> Music</h2>
        </div>
        <a
          class="music-profile-link"
          href="https://listenbrainz.org/user/Aulys/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"
          ></i>
          Profile on ListenBrainz
        </a>
      </header>

      <p id="lb-tracks-status" class="music-status" aria-live="polite">
        Loading your top tracks…
      </p>

      <ol id="lb-tracks-list" class="music-track-list">
        <li class="music-message">Loading tracks…</li>
      </ol>
    </div>
  </section>

  <section id="contact" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">✉️</span> Contact</h2>
    </div>
    <p class="contact-intro">
      A question, an idea, or an opportunity to work together? Get in touch.
    </p>
    <div class="contact-links">
      <a class="contact-card" href="mailto:contact@aulysv.fr">
        <span class="contact-icon" aria-hidden="true">
          <i class="fa-solid fa-envelope"></i>
        </span>
        <span class="contact-card-copy">
          <span class="contact-label">Email</span>
          <span class="contact-value">contact@aulysv.fr</span>
        </span>
        <i
          class="fa-solid fa-arrow-up-right-from-square contact-arrow"
          aria-hidden="true"
        ></i>
      </a>
      <a
        class="contact-card"
        href="https://www.linkedin.com/in/aulys-vinay-03807938a/?locale=en-US"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View Aulys Vinay's LinkedIn profile"
      >
        <span class="contact-icon" aria-hidden="true">
          <i class="fa-brands fa-linkedin-in"></i>
        </span>
        <span class="contact-card-copy">
          <span class="contact-label">LinkedIn</span>
        </span>
        <i
          class="fa-solid fa-arrow-up-right-from-square contact-arrow"
          aria-hidden="true"
        ></i>
      </a>
      <a
        class="contact-card"
        href="https://github.com/AulysV"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View Aulys Vinay's GitHub profile"
      >
        <span class="contact-icon" aria-hidden="true">
          <i class="fa-brands fa-github"></i>
        </span>
        <span class="contact-card-copy">
          <span class="contact-label">GitHub</span>
        </span>
        <i
          class="fa-solid fa-arrow-up-right-from-square contact-arrow"
          aria-hidden="true"
        ></i>
      </a>
    </div>
    <div class="cv-preview">
      <h3>English CV preview</h3>
      <iframe
        src={`${cvEnglishUrl}#toolbar=1&navpanes=0&view=FitH`}
        title="English CV PDF preview"
        loading="lazy"
      >
        <a href={cvEnglishUrl}>Open the English CV PDF</a>
      </iframe>
    </div>
  </section>
</main>

<style>
  #hero {
    min-height: 100svh;
    padding: 3rem 0 5rem;
    position: relative;
  }

  #hero h1 {
    margin: 0;
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    line-height: 1.1;
  }

  .hero-content {
    width: min(100%, 1100px);
    box-sizing: border-box;
    min-width: 0;
    padding-inline: 1.5rem;
  }

  #skin_container {
    display: block;
    width: min(100%, 400px) !important;
    max-width: 100%;
    min-width: 0;
    height: auto !important;
  }

  .hero-copy {
    max-width: 650px;
  }

  .hero-lead {
    margin: 1.2rem 0 0.5rem;
    font-size: 1.25rem;
    font-weight: 600;
  }

  .hero-description {
    max-width: 58ch;
    opacity: 0.82;
  }

  .card-label {
    margin: 0;
    color: oklch(var(--bc) / 0.7);
    font-size: 1rem;
    font-weight: 500;
  }

  .section-nav {
    display: flex;
    width: min(calc(100% - 3rem), 1400px);
    box-sizing: border-box;
    position: absolute;
    bottom: 1.25rem;
    left: 50%;
    z-index: 1;
    min-height: 4rem;
    height: 4rem;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 3px solid rgba(0, 0, 0, 0.4);
    border-radius: 0.6rem;
    background: rgba(43, 43, 43, 0.137);
    transform: translateX(-50%);
  }

  .section-nav :global(.menu) {
    display: flex;
    width: 100%;
    height: 100%;
    min-height: 100%;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    align-content: center;
    justify-content: center;
    gap: 0.25rem;
    padding: 0;
    margin: 0 auto;
  }

  .section-nav :global(.menu li > a) {
    display: flex;
    min-height: 0;
    height: 2.5rem;
    align-items: center;
    justify-content: center;
    line-height: 1;
  }

  #boiboites {
    display: grid;
    width: min(calc(100% - 3rem), 1400px);
    gap: 1.15rem;
    margin: 0 auto 3rem;
  }

  .panel {
    display: block;
    min-width: 0;
    padding: clamp(1.25rem, 3vw, 2.5rem);
    border: 3px solid rgba(0, 0, 0, 0.4);
    border-radius: 0.6rem;
    background: rgba(43, 43, 43, 0.137);
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.08);
    scroll-margin-top: 5rem;
  }

  .subcard,
  .interest-card {
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 0.5rem;
    background: rgba(0, 0, 0, 0.12);
  }

  .section-heading {
    margin-bottom: 1rem;
  }

  .section-heading h2 {
    margin: 0;
    font-size: 2rem;
    font-weight: 700;
  }

  .section-heading h2 span {
    margin-right: 0.35rem;
    font-size: 1.65rem;
  }

  .profile-grid,
  .project-grid,
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }

  .opportunity-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .profile-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .project-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .skills-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .subcard {
    min-width: 0;
    padding: 1.25rem;
  }

  .subcard h3,
  .interest-card h3 {
    margin: 0.3rem 0 0.65rem;
    font-size: 1.2rem;
    font-weight: 600;
  }

  .subcard p:not(.card-label),
  .interest-card p,
  .bike-details > p {
    opacity: 0.8;
  }

  .panel p + p {
    margin-top: 0.75rem;
  }

  .subcard p:not(.card-label) + p:not(.card-label) {
    margin-top: 0.75rem;
  }

  .project-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.65rem;
  }

  .project-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }

  .cv-downloads {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;
    margin-top: auto;
  }

  .cv-download {
    display: inline-flex;
    width: fit-content;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
  }

  .cv-preview {
    margin-top: 1.5rem;
  }

  .cv-preview h3 {
    margin: 0 0 0.75rem;
  }

  .cv-preview iframe {
    display: block;
    width: 100%;
    min-height: 32rem;
    height: min(75vh, 56rem);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 0.65rem;
    background: rgba(0, 0, 0, 0.12);
  }

  .card-link {
    margin-top: auto;
    padding-top: 0.5rem;
    text-underline-offset: 0.2em;
  }

  .project-card.in-progress {
    border-style: dashed;
    border-width: 0.5px;
    border-color: rgba(220, 220, 220, 0.55);
  }

  #hero,
  #boiboites,
  .section-nav {
    font-family: "Fira Sans", "Inter", sans-serif;
  }

  #hero :global(h1),
  #boiboites :global(h2),
  #boiboites :global(h3) {
    font-family: "Fira Sans", "Inter", sans-serif;
  }

  .language-list {
    display: grid;
    gap: 0.75rem;
    margin-top: 1rem;
  }

  .technical-skills {
    display: grid;
    gap: 0.8rem;
    margin: 1rem 0 0;
    padding: 0;
    list-style: none;
  }

  .technical-skill-row {
    display: grid;
    grid-template-columns: minmax(9rem, 0.8fr) minmax(0, 1.5fr);
    align-items: start;
    gap: 0.75rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .skill-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }

  .project-tags span,
  .skill-tags span {
    display: inline-flex;
    align-items: center;
    min-height: 1.65rem;
    padding: 0.2rem 0.6rem;
    border: none;
    border-radius: 0.35rem;
    background-color: rgba(255, 255, 255, 0.14);
    color: rgba(255, 255, 255, 0.94);
    font-size: 0.8rem;
    line-height: 1.4;
  }

  .language-list > div {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 0.6rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .level-placeholder {
    color: oklch(var(--bc) / 0.6);
    font-size: 0.9rem;
  }

  .bikepacking-content {
    display: grid;
    grid-template-columns: minmax(180px, 0.8fr) minmax(0, 2fr);
    gap: 1.25rem;
  }

  .bike-photo-placeholder {
    min-height: 220px;
    overflow: hidden;
    border: 1px solid oklch(var(--bc) / 0.12);
    border-radius: 0.5rem;
    background: rgba(43, 43, 43, 0.2);
  }

  .bike-photo-placeholder img {
    width: 100%;
    height: 100%;
    min-height: 220px;
    display: block;
    object-fit: cover;
  }

  .bike-details {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .interest-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: auto;
    gap: 1rem;
  }

  .interest-card {
    display: flex;
    min-height: 16rem;
    flex-direction: column;
    overflow: hidden;
    padding: 1.25rem;
  }

  .interest-card:nth-child(2),
  .interest-card:nth-child(4) {
    contain: size;
    min-height: 0;
  }

  .interest-card.text-interest-card {
    height: auto;
    overflow: visible;
  }

  .interest-card :global(.gallery-grid) {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding-right: 0.25rem;
  }

  .interest-card h3 {
    margin-top: 0.8rem;
  }

  .contact-intro {
    margin: 0 0 1rem;
    color: oklch(var(--bc) / 0.75);
  }

  .contact-links {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.85rem;
  }

  .contact-card {
    display: flex;
    min-width: 0;
    align-items: center;
    gap: 0.85rem;
    padding: 1rem;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 0.65rem;
    background: rgba(0, 0, 0, 0.12);
    color: inherit;
    text-decoration: none;
    transition:
      background 160ms ease,
      border-color 160ms ease,
      transform 160ms ease;
  }

  .contact-card:hover {
    transform: translateY(-2px);
    border-color: oklch(var(--p) / 0.45);
    background: rgba(255, 255, 255, 0.045);
  }

  .contact-icon {
    display: grid;
    width: 2.75rem;
    height: 2.75rem;
    flex: 0 0 auto;
    place-items: center;
    border: 1px solid oklch(var(--p) / 0.25);
    border-radius: 0.55rem;
    background: oklch(var(--p) / 0.12);
    color: oklch(var(--p));
    font-size: 1.15rem;
  }

  .contact-card-copy {
    display: grid;
    min-width: 0;
    gap: 0.2rem;
  }

  .contact-label {
    font-weight: 700;
  }

  .contact-value {
    overflow: hidden;
    color: oklch(var(--bc) / 0.65);
    font-size: 0.83rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .contact-arrow {
    margin-left: auto;
    color: oklch(var(--bc) / 0.45);
    font-size: 0.8rem;
  }

  .music-widget {
    min-width: 0;
  }

  .music-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
  }

  .music-header h2 {
    margin-bottom: 0.35rem;
  }

  .music-profile-link {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    gap: 0.55rem;
    padding: 0.45rem 0;
    color: oklch(var(--p));
    font-size: 0.85rem;
    text-underline-offset: 0.2em;
  }

  .music-status {
    margin: 0.25rem 0 0;
    color: oklch(var(--bc) / 0.75);
    font-size: 0.88rem;
  }

  .music-track-list {
    display: grid;
    gap: 0;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .music-now-playing {
    margin-bottom: 1rem;
    padding: 0.85rem 1rem;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 0.5rem;
    background: rgba(0, 0, 0, 0.12);
  }

  .music-now-playing.is-hidden {
    display: none;
  }

  .music-now-playing-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin: 0 0 0.65rem;
    color: oklch(var(--bc) / 0.7);
    font-size: 0.78rem;
    font-weight: 700;
    text-transform: uppercase;
  }

  .music-live-indicator {
    width: 0.55rem;
    height: 0.55rem;
    border-radius: 50%;
    background: #55b86a;
  }

  #music :global(.music-track) {
    display: grid;
    grid-template-columns: 2rem 3.25rem minmax(0, 1fr) auto;
    align-items: center;
    gap: 0.85rem;
    min-width: 0;
    padding: 0.7rem 0.5rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    transition: background 160ms ease;
  }

  #lb-now-playing :global(.music-track) {
    border-bottom: 0;
  }

  #music :global(.music-track:hover) {
    background: rgba(255, 255, 255, 0.04);
  }

  #music :global(.music-track-rank) {
    color: oklch(var(--bc) / 0.5);
    font-size: 0.95rem;
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    text-align: center;
  }

  #music :global(.music-cover img) {
    display: block;
    width: 3.25rem;
    height: 3.25rem;
    border: 1px solid oklch(var(--bc) / 0.12);
    border-radius: 0.35rem;
    object-fit: cover;
  }

  #music :global(.music-track-details) {
    min-width: 0;
  }

  #music :global(.music-track-title) {
    overflow: hidden;
    color: oklch(var(--bc));
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  #music :global(.music-track-artist) {
    overflow: hidden;
    margin-top: 0.2rem;
    color: oklch(var(--bc) / 0.62);
    font-size: 0.8rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  #music :global(.music-track-actions) {
    display: flex;
    align-items: center;
    gap: 0.85rem;
  }

  #music :global(.music-live-badge) {
    color: #38854a;
    font-size: 0.78rem;
    font-weight: 700;
  }

  #music :global(.music-listen-link) {
    display: grid;
    width: 2rem;
    height: 2rem;
    place-items: center;
    border: 1px solid oklch(var(--bc) / 0.18);
    border-radius: 50%;
    color: oklch(var(--bc) / 0.75);
    text-decoration: none;
    transition: background 160ms ease;
  }

  #music :global(.music-listen-link:hover) {
    background: oklch(var(--p) / 0.15);
    color: oklch(var(--p));
  }

  #music :global(.music-message) {
    padding: 0.9rem 0.5rem;
    color: oklch(var(--bc) / 0.65);
    font-size: 0.9rem;
  }

  #music :global(.music-message-error) {
    color: #c3423f;
  }

  @media (max-width: 1100px) {
    .project-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .profile-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .interest-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .contact-links {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @media (max-width: 700px) {
    #boiboites {
      width: min(calc(100% - 1rem), 1400px);
      gap: 0.75rem;
    }

    #hero {
      padding: 3rem 0 5rem;
    }

    .hero-content {
      padding-inline: 1rem;
    }

    #skin_container {
      width: min(72vw, 280px) !important;
    }

    .section-nav {
      display: none;
    }

    .panel {
      scroll-margin-top: 1rem;
    }

    .opportunity-grid,
    .profile-grid,
    .project-grid,
    .skills-grid,
    .bikepacking-content,
    .interest-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .interest-grid {
      grid-auto-rows: auto;
    }

    .interest-card {
      position: static;
      inset: auto;
      height: auto;
      overflow: visible;
    }

    .interest-card:nth-child(2),
    .interest-card:nth-child(4) {
      contain: none;
      min-height: 16rem;
    }

    .interest-card :global(.gallery-grid) {
      flex: initial;
      overflow: visible;
      padding-right: 0;
    }

    .cv-downloads {
      flex-direction: column;
      align-items: stretch;
    }

    .cv-download {
      width: 100%;
    }

    .cv-preview iframe {
      min-height: 28rem;
      height: 70vh;
    }

    .technical-skill-row {
      grid-template-columns: minmax(0, 1fr);
      gap: 0.4rem;
    }

    .bike-photo-placeholder {
      min-height: 180px;
    }

    .music-header {
      align-items: flex-start;
      flex-direction: column;
      gap: 0;
    }

    #music :global(.music-track) {
      grid-template-columns: 1.5rem 2.75rem minmax(0, 1fr);
      gap: 0.6rem;
    }

    #music :global(.music-cover img) {
      width: 2.75rem;
      height: 2.75rem;
    }

    #music :global(.music-track-actions) {
      grid-column: 3;
      justify-content: space-between;
    }
  }
</style>
