/* =========================================================
   SURI – Our Little Memory Book
   EASY PHOTO & TIMELINE CONFIGURATION (NO DATABASE NEEDED)
   
   CARA MASUKKAN GAMBAR SENDIRI:
   1. Letakkan fail gambar anda ke dalam folder yang betul:
      - image/hiking/
      - image/food/
      - image/random/
      - image/favourite/
      - image/panda/
   2. Senaraikan nama fail gambar dan caption di bawah.
   3. Jika fail gambar belum wujud di dalam folder, website akan
      memaparkan kad placeholder comel secara automatik!
========================================================= */

const MEMORY_CONFIG = {
  // -------------------------------------------------------
  // A. HIKING TOGETHER (Boleh tambah 10 gambar atau lebih)
  // -------------------------------------------------------
  hiking: {
    id: "hiking",
    badge: "Category A • Hiking",
    title: "Hobi kita",
    folder: "image/hiking/",
    icon: "🥾",
    items: [
      { file: "hiking-01.jpg", caption: "First time hiking bersama " },
      { file: "hiking-02.jpg", caption: "Pemandangan cantik, tapi penat sikit hehe"},
      { file: "hiking-03.jpg", caption: "2 bukit kita tapau huhu"},
      { file: "hiking-04.jpg", caption: "Best view ever, tasiknya cantik"},
      { file: "hiking-05.jpg", caption: "Angin pagi yang tenang"},
      { file: "hiking-06.jpg", caption: "First hiking jauh hehe"},
     
      // Tambah lagi baris di sini bila-bila masa:
      // { file: "hiking-11.jpg", caption: "Caption baru...", date: "Tarikh" },
    ]
  },

  // -------------------------------------------------------
  // B. FOOD DATES (Boleh masukkan gambar tanpa had)
  // -------------------------------------------------------
  food: {
    id: "food",
    badge: "Category B • Makan-Makan",
    title: "Wajib Makan",
    folder: "image/food/",
    icon: "🍜",
    items: [
      { file: "food-01.jpg", caption: "Makan ikan bakar hahaha"},
      { file: "food-02.jpg", caption: "Yeay! Bihun sup"},
      { file: "food-03.jpg", caption: "Dodododo" },
      { file: "food-04.jpg", caption: "Tempat Suri Lunch"},
      { file: "food-05.jpg", caption: "First time try Malatang" },
      { file: "food-06.jpg", caption: "Tiba-tiba Sukiya haha"}
    ]
  },

  // -------------------------------------------------------
  // C. RANDOM MOMENTS (Selfie, candid, lucu & spontan)
  // -------------------------------------------------------
  random: {
    id: "random",
    badge: "Category C • Kecomelan Suri",
    title: "Lihatlah telatah comel awak ni",
    folder: "image/random/",
    icon: "📷",
    items: [
      { file: "random-01.jpg", caption: "Comelnyaaaa"},
      { file: "random-02.jpg", caption: "Tengoklah tu hahaha"},
      { file: "random-03.jpg", caption: "Jadi princess jap"},
      { file: "random-04.jpg", caption: "Dengan seluar kain pelikatnya haha"},
      { file: "random-05.jpg", caption: "Nyum-nyum"},
      { file: "random-06.jpg", caption: "Si Lego"}
    ]
  },

  // -------------------------------------------------------
  // D. OUR FAVOURITE MEMORIES (Galeri khas paling bermakna)
  // -------------------------------------------------------
  favourite: {
    id: "favourite",
    badge: "Category D • Chef Suri",
    title: "Bekal oleh Si Comel ♡",
    folder: "image/favourite/",
    icon: "💖",
    items: [
      { file: "fav-01.jpg"},
      { file: "fav-02.jpg"},
      { file: "fav-03.jpg"},
      { file: "fav-04.jpg"}
    ]
  }
};

// ---------------------------------------------------------
// TIMELINE PERJALANAN 8 BULAN (Edit tarikh, tajuk, caption & gambar)
// ---------------------------------------------------------
const TIMELINE_DATA = [
  {
    date: "[Bulan 5]",
    title: "The Day We Met",
    caption: "Permulaan yang saya ambil untuk mengenali awak.",
    image: "image/panda/panda1.jpeg"
  },
  {
    date: "[Bulan 6]",
    title: "Our First Memories",
    caption: "Mula meluangkan masa bersama dan mencipta kenangan awal.",
    image: "image/panda/panda2.jpeg"
  },
  {
    date: "[Bulan 7]",
    title: "Getting Closer",
    caption: "Semakin selesa berkongsi cerita, gelak tawa, dan lakukan hobi bersama.",
    image: "image/panda/panda3.jpeg"
  },
  {
    date: "[Bulan 8]",
    title: "Hiking",
    caption: "Setiap langkah mendaki bersama mengajar kita nikmati proses dan menghargai pemandangan di puncak.",
    image: "image/panda/panda4.jpeg"
  },
  {
    date: "[Bulan 9]",
    title: "Food Adventures",
    caption: "Mencuba pelbagai tempat makan bersama.",
    image: "image/panda/panda5.jpeg"
  },
  {
    date: "[Bulan 10]",
    title: "Countless Random Moments",
    caption: "Gambar candid, borak tanpa henti, dan detik kecil yang paling dirindui.",
    image: "image/panda/panda6.jpeg"
  },
   {
    date: "[Bulan 11]",
    title: "Learning Each Other",
    caption: "Kita belajar mengenali antara satu sama lain.",
    image: "image/panda/panda7.jpeg"
  },
  {
    date: "[Bulan 12]",
    title: "Today, and The Story Continues",
    caption: "8 bulan yang penuh rasa syukur. Berehat seketika bukan pengakhiran — cerita kita masih diteruskan, In Sya Allah. ♡",
    image: "image/panda/panda8.jpeg"
  }
];

// ---------------------------------------------------------
// OPTIONAL: GAMBAR PANDA TAMBAHAN DARI FOLDER image/panda/
// ---------------------------------------------------------
const CUSTOM_PANDA_FILES = [
  // Contoh jika anda mahu letak gambar/stiker panda tambahan dalam folder image/panda/:
  // { file: "panda-1.png", caption: "Cute Panda For Suri 🐼" }
];

// ---------------------------------------------------------
// PANDA CHEER MESSAGES
// ---------------------------------------------------------
const PANDA_MESSAGES = [
  "Jaga diri Suuuuu♡",
  "Hati-hati, bila jalan tengok depan!🐼✨",
  "Semangat, cantik!♡",
  "Jumpa lagiii🐼🤍",
  "Take things slow, enjoy the journey, and take good care of yourself ♡"
];

// =========================================================
// APPLICATION LOGIC (DO NOT NEED TO EDIT BELOW THIS LINE)
// =========================================================

let activeLightboxList = [];
let activeLightboxIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
  renderGallery("all");
  renderTimeline();
  renderCustomPandas();
  setupTabs();
  setupPandaCheer();
  setupMusicPlayer();
  setupLightbox();
  setupScrollEffects();
  startFloatingHearts();
});

// Create safe image element with graceful, pretty scrapbook fallback
function createMemoryImage(src, altText, placeholderTitle, placeholderHint, icon = "🐼") {
  const wrapper = document.createElement("div");
  wrapper.style.width = "100%";
  wrapper.style.height = "100%";

  const img = document.createElement("img");
  img.src = src;
  img.alt = altText;
  img.loading = "lazy";

  img.onerror = () => {
    wrapper.innerHTML = `
      <div class="photo-placeholder">
        <span class="ph-icon">${icon}</span>
        <span class="ph-title">${placeholderTitle}</span>
        <span class="ph-hint">${placeholderHint}</span>
      </div>
    `;
  };

  wrapper.appendChild(img);
  return wrapper;
}

// Render Gallery Sections
function renderGallery(selectedCategory) {
  const container = document.getElementById("gallery-container");
  container.innerHTML = "";
  activeLightboxList = [];

  const categories = Object.values(MEMORY_CONFIG).filter(
    (cat) => selectedCategory === "all" || cat.id === selectedCategory
  );

  categories.forEach((cat) => {
    const block = document.createElement("div");
    block.className = "gallery-category-block";
    if (cat.id === "favourite") {
      block.classList.add("favourite-showcase");
    }

    const banner = document.createElement("div");
    banner.className = "category-banner";
    banner.innerHTML = `
      <h3>${cat.icon} ${cat.badge.split("•")[1].trim()}</h3>
      <p>“${cat.title}”</p>
    `;
    block.appendChild(banner);

    const grid = document.createElement("div");
    grid.className = cat.id === "favourite" ? "favourite-grid" : "polaroid-grid";

    cat.items.forEach((item) => {
      const fullPath = `${cat.folder}${item.file}`;
      const lightboxIndex = activeLightboxList.length;

      activeLightboxList.push({
        src: fullPath,
        caption: item.caption,
        date: item.date,
        tag: cat.badge,
        icon: cat.icon,
        fileName: item.file
      });

      const card = document.createElement("article");
      card.className = "polaroid-card";
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Buka gambar: ${item.caption}`);

      const tape = document.createElement("div");
      tape.className = "polaroid-tape";
      card.appendChild(tape);

      const frame = document.createElement("div");
      frame.className = "polaroid-frame";
      const imgNode = createMemoryImage(
        fullPath,
        item.caption,
        "Ruang Gambar Kenangan",
        fullPath,
        cat.icon
      );
      frame.appendChild(imgNode);
      card.appendChild(frame);

      const captionEl = document.createElement("p");
      captionEl.className = "polaroid-caption";
      captionEl.textContent = item.caption;
      card.appendChild(captionEl);

      if (item.date) {
        const subEl = document.createElement("span");
        subEl.className = "polaroid-sub";
        subEl.textContent = item.date;
        card.appendChild(subEl);
      }

      if (cat.id === "favourite") {
        const heart = document.createElement("span");
        heart.className = "fav-heart-badge";
        heart.textContent = "♡";
        card.appendChild(heart);
      }

      card.addEventListener("click", () => openLightbox(lightboxIndex));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(lightboxIndex);
        }
      });

      grid.appendChild(card);
    });

    block.appendChild(grid);
    container.appendChild(block);
  });
}

// Category Tabs
function setupTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderGallery(btn.dataset.category);
    });
  });
}

// Render Timeline
function renderTimeline() {
  const container = document.getElementById("timeline-container");
  container.innerHTML = "";

  TIMELINE_DATA.forEach((entry) => {
    const item = document.createElement("article");
    item.className = "timeline-item";

    const dot = document.createElement("div");
    dot.className = "timeline-dot";
    item.appendChild(dot);

    const grid = document.createElement("div");
    grid.className = "timeline-content-grid";

    const textCol = document.createElement("div");
    textCol.innerHTML = `
      <span class="timeline-date">${entry.date}</span>
      <h3 class="timeline-title">${entry.title}</h3>
      <p class="timeline-caption">${entry.caption}</p>
    `;

    const photoCol = document.createElement("div");
    photoCol.className = "timeline-photo-box";
    const imgNode = createMemoryImage(
      entry.image,
      entry.title,
      entry.title,
      entry.image,
      "🌿"
    );
    photoCol.appendChild(imgNode);

    grid.appendChild(textCol);
    grid.appendChild(photoCol);
    item.appendChild(grid);
    container.appendChild(item);
  });
}

// Optional Custom Panda Images from image/panda/
function renderCustomPandas() {
  const strip = document.getElementById("custom-panda-strip");
  if (!CUSTOM_PANDA_FILES.length) return;

  CUSTOM_PANDA_FILES.forEach((p) => {
    const path = `image/panda/${p.file}`;
    const card = document.createElement("div");
    card.className = "polaroid-card";

    const frame = document.createElement("div");
    frame.className = "polaroid-frame";
    frame.appendChild(createMemoryImage(path, p.caption, "Panda Corner", path, "🐼"));

    const cap = document.createElement("p");
    cap.className = "polaroid-caption";
    cap.textContent = p.caption;

    card.appendChild(frame);
    card.appendChild(cap);
    strip.appendChild(card);
  });
}

// Panda Cheer Button
function setupPandaCheer() {
  const btn = document.getElementById("panda-cheer-btn");
  const text = document.getElementById("panda-cheer-text");
  let idx = 0;

  btn.addEventListener("click", () => {
    idx = (idx + 1) % PANDA_MESSAGES.length;
    text.style.opacity = "0";
    setTimeout(() => {
      text.textContent = PANDA_MESSAGES[idx];
      text.style.opacity = "1";
    }, 160);
  });
}

// Lightbox Controls
function setupLightbox() {
  const modal = document.getElementById("lightbox-modal");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => navigateLightbox(-1));
  nextBtn.addEventListener("click", () => navigateLightbox(1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") navigateLightbox(-1);
    if (e.key === "ArrowRight") navigateLightbox(1);
  });
}

function openLightbox(index) {
  if (!activeLightboxList.length) return;
  activeLightboxIndex = index;
  updateLightboxView();
  const modal = document.getElementById("lightbox-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const modal = document.getElementById("lightbox-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function navigateLightbox(step) {
  if (!activeLightboxList.length) return;
  activeLightboxIndex =
    (activeLightboxIndex + step + activeLightboxList.length) % activeLightboxList.length;
  updateLightboxView();
}

function updateLightboxView() {
  const item = activeLightboxList[activeLightboxIndex];
  const mediaBox = document.getElementById("lightbox-media-box");
  const tagEl = document.getElementById("lightbox-tag");
  const capEl = document.getElementById("lightbox-caption");
  const dateEl = document.getElementById("lightbox-date");

  mediaBox.innerHTML = "";
  const img = document.createElement("img");
  img.src = item.src;
  img.alt = item.caption;
  img.onerror = () => {
    mediaBox.innerHTML = `
      <div class="photo-placeholder" style="min-height: 260px;">
        <span class="ph-icon">${item.icon}</span>
        <span class="ph-title">Letakkan gambar anda di folder:</span>
        <span class="ph-hint">${item.src}</span>
      </div>
    `;
  };
  mediaBox.appendChild(img);

  tagEl.textContent = item.tag;
  capEl.textContent = item.caption;
  dateEl.textContent = item.date || "";
}

// Optional Music Player (Never Autoplays; uses local bgm.mp3 if present, or gentle built-in music box melody offline!)
function setupMusicPlayer() {
  const btn = document.getElementById("music-toggle");
  const label = document.getElementById("music-label");
  const icon = document.getElementById("music-icon");
  const audio = document.getElementById("bg-audio");

  let isPlaying = false;
  let synthInterval = null;
  let audioCtx = null;

  // Gentle offline music-box fallback notes (C major pentatonic lullaby)
  const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46];
  let noteStep = 0;

  function startMusicBoxSynth() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    playSingleNote();
    synthInterval = setInterval(playSingleNote, 950);
  }

  function playSingleNote() {
    if (!audioCtx || !isPlaying) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = melody[noteStep % melody.length];
    noteStep++;

    const now = audioCtx.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.88);
  }

  function stopAllMusic() {
    audio.pause();
    if (synthInterval) {
      clearInterval(synthInterval);
      synthInterval = null;
    }
  }

  btn.addEventListener("click", async () => {
    if (!isPlaying) {
      isPlaying = true;
      btn.classList.add("playing");
      btn.setAttribute("aria-pressed", "true");
      label.textContent = "Pause Music";
      icon.textContent = "🎶";

      try {
        await audio.play();
      } catch (err) {
        // Jika fail bgm.mp3 tiada, mainkan melodi kotak muzik lembut secara offline
        startMusicBoxSynth();
      }
    } else {
      isPlaying = false;
      btn.classList.remove("playing");
      btn.setAttribute("aria-pressed", "false");
      label.textContent = "Play Music";
      icon.textContent = "🎵";
      stopAllMusic();
    }
  });
}

// Smooth Reveal & Back to Top
function setupScrollEffects() {
  const reveals = document.querySelectorAll(".section-reveal");
  const backToTop = document.getElementById("back-to-top");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  reveals.forEach((sec) => observer.observe(sec));

  window.addEventListener("scroll", () => {
    if (window.scrollY > 360) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Minimal Subtle Floating Hearts
function startFloatingHearts() {
  const container = document.getElementById("floating-hearts");
  const symbols = ["♡", "♥", "✦"];

  setInterval(() => {
    if (document.hidden) return;
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 96 + 2}%`;
    heart.style.fontSize = `${Math.random() * 10 + 12}px`;
    const duration = Math.random() * 5 + 8;
    heart.style.animationDuration = `${duration}s`;

    container.appendChild(heart);
    setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  }, 2400);
}
