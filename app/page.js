"use client";

import { useEffect, useMemo, useState } from "react";

const friends = [
  {
    name: "Raju",
    role: "Brother & Best Friend",
    symbol: "♛",
    color: "from-amber-200/20",
    message:
      "The brother by heart. The friend who stands beside you, no matter what.",
    quote: "Some bonds are chosen by the heart.",
  },
  {
    name: "Selvi",
    role: "The Memory Keeper",
    symbol: "✧",
    color: "from-rose-200/20",
    message:
      "The storyteller of this little universe — collecting every laugh, every lesson and every memory.",
    quote: "Every beautiful story deserves to be remembered.",
  },
  {
    name: "Vedha",
    role: "Our Heart",
    symbol: "♡",
    color: "from-sky-200/20",
    message: "A gentle heart that makes ordinary moments feel special.",
    quote: "The softest hearts often hold the strongest bonds.",
  },
  {
    name: "Ravi",
    role: "Fun Buddy",
    symbol: "✦",
    color: "from-violet-200/20",
    message:
      "The smile-maker, the mischief manager and the reason a quiet day never stays quiet.",
    quote: "A little madness makes the best memories.",
  },
];

const secretNotes = {
  Raju: "Thank you for being more than a friend — a brother, a safe place and a constant support. Our bond is one of life's rare gifts.",
  Selvi:
    "Keep collecting moments, keep dreaming big and never forget that you are part of the magic you are trying to preserve.",
  Vedha:
    "Your kindness brings warmth to this circle. May life always return the happiness you give to everyone around you.",
  Ravi: "Never stop making us laugh. The world needs your energy, and this circle would never be the same without you.",
};

const starterMemories = [
  {
    date: "THE BEGINNING",
    title: "Four paths, one circle",
    text: "Every forever story starts with a simple hello. This is where our little universe begins.",
  },
  {
    date: "THE LITTLE THINGS",
    title: "Laughing without a reason",
    text: "The random conversations, inside jokes and moments that become our favourite stories.",
  },
  {
    date: "ALWAYS",
    title: "Showing up for each other",
    text: "Through every new chapter, we choose support, kindness and togetherness.",
  },
];

function SectionHeading({ kicker, title, subtitle }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="eyebrow mb-4">{kicker}</p>
      <h2 className="font-display text-4xl font-normal tracking-tight sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm leading-7 text-white/50">{subtitle}</p>
      )}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  useEffect(() => {
    const close = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onClose]);
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="panel reveal relative w-full max-w-lg rounded-3xl p-7 sm:p-9">
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-5 top-5 text-xl text-white/50 hover:text-white"
        >
          ×
        </button>
        <p className="eyebrow mb-3">FOREVER CIRCLE</p>
        <h3 className="font-display text-3xl">{title}</h3>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeFriend, setActiveFriend] = useState(null);
  const [secretFriend, setSecretFriend] = useState(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryPhotos, setGalleryPhotos] = useState([
    {
      id: "cover",
      src: "/images/friends-forever.webp",
      title: "Our forever circle",
      category: "Moments",
    },
  ]);
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [galleryViewer, setGalleryViewer] = useState(null);
  const [uploadCategory, setUploadCategory] = useState("Moments");
  const [menuOpen, setMenuOpen] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [dateDraft, setDateDraft] = useState("");
  const [showDateModal, setShowDateModal] = useState(false);
  const [memories, setMemories] = useState(starterMemories);
  const [memoryTitle, setMemoryTitle] = useState("");
  const [memoryText, setMemoryText] = useState("");
  const [showMemoryForm, setShowMemoryForm] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const savedDate = localStorage.getItem("fc-start-date");
      const savedMemories = localStorage.getItem("fc-memories");
      const savedGallery = localStorage.getItem("fc-gallery");
      if (savedDate) {
        setStartDate(savedDate);
        setDateDraft(savedDate);
      }
      if (savedMemories) setMemories(JSON.parse(savedMemories));
      if (savedGallery) setGalleryPhotos(JSON.parse(savedGallery));
    } catch {}
  }, []);

  const duration = useMemo(() => {
    if (!startDate) return null;
    const start = new Date(`${startDate}T00:00:00`);
    const now = new Date();
    if (Number.isNaN(start.getTime()) || start > now) return null;
    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();
    if (days < 0) {
      months--;
      days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    const totalDays = Math.floor(
      (new Date(now.getFullYear(), now.getMonth(), now.getDate()) - start) /
        86400000,
    );
    return { years, months, days, totalDays };
  }, [startDate]);

  function saveDate() {
    if (!dateDraft || new Date(`${dateDraft}T00:00:00`) > new Date()) {
      setToast("Choose a valid date in the past.");
      return;
    }
    localStorage.setItem("fc-start-date", dateDraft);
    setStartDate(dateDraft);
    setShowDateModal(false);
    setToast("Your friendship date is saved.");
  }

  function addGalleryPhotos(event) {
    const files = Array.from(event.target.files || []).filter((file) =>
      file.type.startsWith("image/"),
    );
    if (!files.length) return;
    if (galleryPhotos.length + files.length > 100) {
      notify("Gallery limit is 16 photos. Remove a few before adding more.");
      event.target.value = "";
      return;
    }
    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve({
                id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                src: reader.result,
                title: file.name.replace(/\\.[^.]+$/, ""),
                category: uploadCategory,
              });
            reader.onerror = () => resolve(null);
            reader.readAsDataURL(file);
          }),
      ),
    ).then((results) => {
      const next = [...galleryPhotos, ...results.filter(Boolean)];
      try {
        localStorage.setItem("fc-gallery", JSON.stringify(next));
        setGalleryPhotos(next);
        notify(
          `${results.filter(Boolean).length} photo(s) added to your gallery.`,
        );
      } catch {
        notify(
          "These photos are too large for browser storage. Try smaller images.",
        );
      }
      event.target.value = "";
    });
  }

  function removeGalleryPhoto(id) {
    const next = galleryPhotos.filter((photo) => photo.id !== id);
    setGalleryPhotos(next);
    try {
      localStorage.setItem("fc-gallery", JSON.stringify(next));
    } catch {}
    if (galleryViewer?.id === id) setGalleryViewer(null);
    notify("Photo removed from this browser gallery.");
  }

  function addMemory(e) {
    e.preventDefault();
    if (!memoryTitle.trim() || !memoryText.trim()) return;
    const next = [
      {
        date: new Date()
          .toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
          .toUpperCase(),
        title: memoryTitle.trim(),
        text: memoryText.trim(),
      },
      ...memories,
    ];
    setMemories(next);
    localStorage.setItem("fc-memories", JSON.stringify(next));
    setMemoryTitle("");
    setMemoryText("");
    setShowMemoryForm(false);
    setToast("A new memory has joined your circle.");
  }

  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2800);
  }

  const nav = [
    ["The Circle", "#circle"],
    ["Our Story", "#story"],
    ["Gallery", "#gallery"],
    ["Memories", "#memories"],
    ["Letters", "#letters"],
  ];

  return (
    <main className="film-grain min-h-screen overflow-hidden bg-ink">
      <div className="pointer-events-none fixed -left-40 top-32 h-96 w-96 rounded-full bg-amber-500/10 blur-[120px] glow-orb" />
      <div className="pointer-events-none fixed -right-40 top-[45%] h-96 w-96 rounded-full bg-violet-500/10 blur-[130px] glow-orb" />

      <header className="relative z-40 mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/50 font-display text-xl text-gold">
            ∞
          </span>
          <span>
            <span className="block text-xs font-semibold tracking-[.28em]">
              FOREVER
            </span>
            <span className="block text-[9px] tracking-[.42em] text-gold">
              CIRCLE
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-[10px] uppercase tracking-[.2em] text-white/55 transition hover:text-gold"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#circle"
          className="hidden rounded-full border border-gold/40 px-5 py-2.5 text-[10px] uppercase tracking-[.18em] text-gold transition hover:bg-gold hover:text-black sm:block"
        >
          Enter our world ↗
        </a>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          className="text-2xl text-gold md:hidden"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </header>
      {menuOpen && (
        <nav className="relative z-40 mx-5 mb-3 grid gap-4 rounded-2xl border border-gold/20 bg-[#111218] p-5 md:hidden">
          {nav.map(([label, href]) => (
            <a
              onClick={() => setMenuOpen(false)}
              key={href}
              href={href}
              className="text-xs uppercase tracking-widest text-white/70"
            >
              {label}
            </a>
          ))}
        </nav>
      )}

      <section
        id="top"
        className="relative mx-auto flex min-h-[690px] max-w-7xl items-center px-5 pb-24 pt-12 sm:px-8 lg:min-h-[760px]"
      >
        <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
          <img
            src="/images/friends-forever.webp"
            alt="Illustrated portrait of Raju, Selvi, Vedha and Ravi together"
            className="absolute right-0 top-1/2 h-[78%] w-full -translate-y-1/2 object-cover object-center opacity-55 sm:h-[88%] sm:w-[76%] sm:opacity-70"
          />
          <div className="hero-vignette absolute inset-0" />
        </div>
        <div className="relative z-10 max-w-2xl py-16">
          <p className="eyebrow mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-gold" /> A STORY WRITTEN IN FOUR
            HEARTS
          </p>
          <h1 className="font-display text-6xl leading-[.98] tracking-tight sm:text-8xl">
            Not just
            <br />
            friends<span className="gold-text">.</span>
            <br />
            <em className="gold-text font-normal">A family.</em>
          </h1>
          <p className="mt-8 max-w-md text-sm leading-8 text-white/60">
            Four different souls. One unforgettable circle. A thousand little
            moments that make a forever kind of bond.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#circle"
              className="rounded-full bg-gold px-7 py-4 text-[10px] font-bold uppercase tracking-[.18em] text-black transition hover:-translate-y-1 hover:bg-[#f0d89f]"
            >
              Discover our circle <span className="ml-2">↗</span>
            </a>
            <a
              href="#story"
              className="px-4 py-3 text-[10px] uppercase tracking-[.18em] text-white/65 hover:text-gold"
            >
              Our little story ↓
            </a>
          </div>
          <div className="mt-16 flex items-center gap-4">
            <div className="flex -space-x-3">
              {["R", "S", "V", "R"].map((x, i) => (
                <span
                  key={i}
                  className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-[#25232a] font-display text-sm text-gold"
                >
                  {x}
                </span>
              ))}
            </div>
            <p className="text-[10px] uppercase tracking-[.17em] text-white/40">
              Raju · Selvi · Vedha · Ravi
            </p>
          </div>
        </div>
        <div className="absolute bottom-8 right-8 hidden text-right sm:block">
          <p className="font-display text-2xl italic text-white/70">
            Friends forever
          </p>
          <p className="eyebrow mt-2">Est. in our hearts ∞</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="gold-line" />
      </div>

      <section
        id="circle"
        className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8"
      >
        <SectionHeading
          kicker="The people who make it special"
          title={
            <>
              Meet the <span className="gold-text italic">circle.</span>
            </>
          }
          subtitle="Four personalities. Four beautiful energies. One bond that feels like home. Select a portrait to discover their place in our story."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {friends.map((friend, i) => (
            <button
              key={friend.name}
              onClick={() => setActiveFriend(friend)}
              className="panel group relative overflow-hidden rounded-2xl p-7 text-left transition duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-glow"
            >
              <div
                className={`absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br ${friend.color} to-transparent blur-2xl transition group-hover:scale-150`}
              />
              <div className="relative flex h-40 items-center justify-center">
                <div className="absolute h-32 w-32 rounded-full border border-gold/20 transition duration-700 group-hover:rotate-45 group-hover:scale-110" />
                <div className="absolute h-24 w-24 rounded-full border border-dashed border-white/20" />
                <span className="font-display text-6xl text-gold/90">
                  {friend.symbol}
                </span>
              </div>
              <p className="eyebrow mt-5">0{i + 1} / THE CIRCLE</p>
              <h3 className="mt-2 font-display text-3xl">{friend.name}</h3>
              <p className="mt-2 text-xs text-white/45">{friend.role}</p>
              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4 text-[9px] uppercase tracking-[.2em] text-gold/80">
                <span>Discover their story</span>
                <span className="text-lg transition group-hover:translate-x-1">
                  →
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section
        id="story"
        className="relative border-y border-white/5 bg-[#0d0e13] py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] border border-gold/15" />
            <button
              onClick={() => setGalleryOpen(true)}
              className="group relative block w-full overflow-hidden rounded-2xl text-left"
            >
              <img
                src="/images/friends-forever.webp"
                alt="The four friends together — friendship portrait"
                className="aspect-[4/5] w-full object-cover object-center transition duration-700 group-hover:scale-105 sm:aspect-[5/4]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
              <span className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[.22em] text-white">
                Open the portrait ↗
              </span>
            </button>
            <div className="panel float-slow absolute -bottom-7 -right-2 rounded-xl px-6 py-4 sm:-right-8">
              <p className="font-display text-2xl italic text-gold">
                One of a kind.
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-widest text-white/45">
                A forever kind of bond
              </p>
            </div>
          </div>
          <div className="lg:pl-8">
            <p className="eyebrow mb-5">More than a photograph</p>
            <h2 className="font-display text-5xl leading-tight sm:text-6xl">
              A thousand memories.
              <br />
              <span className="gold-text italic">One family.</span>
            </h2>
            <p className="mt-7 text-sm leading-8 text-white/55">
              Some people enter your life and quietly become your favourite
              chapter. This circle is made of laughter, support, silly moments,
              honest conversations and the promise to keep growing together.
            </p>
            <div className="mt-10 space-y-5">
              {[
                "Laugh together, even on ordinary days",
                "Support each other through every chapter",
                "Grow together without losing our own spark",
                "Choose this friendship, again and again",
              ].map((line, i) => (
                <div key={line} className="flex items-center gap-4">
                  <span className="font-display text-lg text-gold">
                    0{i + 1}
                  </span>
                  <span className="h-px w-8 bg-gold/40" />
                  <span className="text-xs tracking-wide text-white/70">
                    {line}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-10 font-display text-2xl italic text-white/65">
              “Not just friends… but a family.”
            </p>
          </div>
        </div>
      </section>

      <section
        id="gallery"
        className="relative overflow-hidden border-y border-white/5 bg-[#0c0d12] py-28"
      >
        <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-amber-300/10 blur-[110px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-violet-400/10 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            kicker="Captured, never forgotten"
            title={
              <>
                The <span className="gold-text italic">memory gallery.</span>
              </>
            }
            subtitle="Every picture holds a little piece of our story. Add your favourite photos and build a private gallery of your circle on this device."
          />
          <div className="mb-8 flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div className="flex flex-wrap justify-center gap-2">
              {["All", "Moments", "Fun", "Celebrations"].map(
                (category) => (
                  <button
                    key={category}
                    onClick={() => setGalleryFilter(category)}
                    className={`rounded-full border px-4 py-2 text-[9px] uppercase tracking-[.18em] transition ${galleryFilter === category ? "border-gold bg-gold text-black" : "border-white/15 bg-white/[.03] text-white/55 hover:border-gold/50 hover:text-gold"}`}
                  >
                    {category}
                  </button>
                ),
              )}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value)}
                className="rounded-full border border-white/15 bg-[#15151c] px-4 py-3 text-xs text-white/70 outline-none focus:border-gold"
              >
                {["Moments", "Fun", "Celebrations"].map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
              <label className="cursor-pointer rounded-full bg-gold px-6 py-3 text-[10px] font-bold uppercase tracking-[.16em] text-black transition hover:-translate-y-1 hover:bg-[#f2dda9]">
                ＋ Add photos
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={addGalleryPhotos}
                  className="hidden"
                />
              </label>
            </div>
          </div>
          <div className="mb-5 flex items-center justify-between text-[10px] uppercase tracking-[.18em] text-white/35">
            <span>
              {
                galleryPhotos.filter(
                  (photo) =>
                    galleryFilter === "All" || photo.category === galleryFilter,
                ).length
              }{" "}
              memories in view
            </span>
            <span>Tap a photo to open</span>
          </div>
          <div className="gallery-grid">
            {galleryPhotos
              .filter(
                (photo) =>
                  galleryFilter === "All" || photo.category === galleryFilter,
              )
              .map((photo, index) => (
                <article
                  key={photo.id}
                  className="gallery-card panel group relative overflow-hidden rounded-2xl"
                >
                  <button
                    onClick={() => setGalleryViewer(photo)}
                    className="block w-full text-left"
                  >
                    <img
                      src={photo.src}
                      alt={photo.title || "Friendship memory"}
                      loading="lazy"
                      className="gallery-image w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/5 opacity-80 transition group-hover:opacity-100" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-[9px] uppercase tracking-[.2em] text-gold">
                        {photo.category || "Moments"}
                      </p>
                      <h3 className="mt-1 truncate font-display text-xl text-white">
                        {photo.title || "A forever memory"}
                      </h3>
                    </div>
                    <span className="absolute right-4 top-4 rounded-full border border-white/30 bg-black/30 px-3 py-1 text-[9px] uppercase tracking-widest text-white backdrop-blur-md">
                      View ↗
                    </span>
                  </button>
                  {photo.id !== "cover" && (
                    <button
                      onClick={() => removeGalleryPhoto(photo.id)}
                      aria-label="Remove photo"
                      className="absolute left-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-black/50 text-white/80 opacity-0 backdrop-blur-md transition hover:bg-red-500/80 group-hover:opacity-100"
                    >
                      ×
                    </button>
                  )}
                </article>
              ))}
          </div>
          {galleryPhotos.filter(
            (photo) =>
              galleryFilter === "All" || photo.category === galleryFilter,
          ).length === 0 && (
            <div className="panel rounded-2xl p-12 text-center">
              <p className="font-display text-2xl text-white/70">
                No memories in this chapter yet.
              </p>
              <p className="mt-2 text-xs text-white/40">
                Add a photo and make this space yours.
              </p>
            </div>
          )}
          <p className="mt-7 text-center text-[10px] leading-6 text-white/30">
            Your uploaded photos are saved in this browser only. They are not
            uploaded to a server or shared online.
          </p>
        </div>
      </section>

      <section id="memories" className="mx-auto max-w-5xl px-5 py-28 sm:px-8">
        <SectionHeading
          kicker="The chapters we keep"
          title={
            <>
              Our <span className="gold-text italic">memory lane.</span>
            </>
          }
          subtitle="A living timeline for the little moments that deserve to stay forever. Add your own memories and keep this story growing."
        />
        <div className="relative ml-3 border-l border-gold/25 pl-8 sm:ml-0 sm:pl-12">
          {memories.map((memory, i) => (
            <article
              key={`${memory.title}-${i}`}
              className="relative mb-10 last:mb-0"
            >
              <span className="absolute -left-[2.48rem] top-1 h-3 w-3 rounded-full border-2 border-gold bg-ink shadow-[0_0_18px_rgba(215,181,109,.5)] sm:-left-[3.23rem]" />
              <div className="panel rounded-2xl p-6 sm:p-8">
                <p className="eyebrow">{memory.date}</p>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl">
                  {memory.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-white/50">
                  {memory.text}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <button
            onClick={() => setShowMemoryForm(true)}
            className="rounded-full border border-gold/40 px-7 py-3 text-[10px] uppercase tracking-[.2em] text-gold transition hover:bg-gold hover:text-black"
          >
            ＋ Add a memory
          </button>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-gold/10 bg-[#101016] py-24">
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[100px]" />
        <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
          <p className="eyebrow mb-5">A little time. A lifetime of memories.</p>
          <h2 className="font-display text-4xl sm:text-6xl">
            Our forever, <span className="gold-text italic">counting.</span>
          </h2>
          {duration ? (
            <>
              <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Years", duration.years],
                  ["Months", duration.months],
                  ["Days", duration.days],
                  ["Total days", duration.totalDays],
                ].map(([label, value]) => (
                  <div key={label} className="panel rounded-2xl px-3 py-7">
                    <p className="font-display text-4xl text-gold sm:text-5xl">
                      {value}
                    </p>
                    <p className="eyebrow mt-3">{label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-7 text-xs text-white/40">
                Counting from{" "}
                {new Date(`${startDate}T00:00:00`).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </>
          ) : (
            <div className="mx-auto mt-10 max-w-md panel rounded-2xl p-8">
              <p className="text-sm leading-7 text-white/55">
                Choose the date your friendship began to start your personal
                forever counter.
              </p>
              <button
                onClick={() => {
                  setDateDraft(startDate);
                  setShowDateModal(true);
                }}
                className="mt-6 rounded-full bg-gold px-7 py-3 text-[10px] font-bold uppercase tracking-widest text-black"
              >
                Set our date
              </button>
            </div>
          )}
          {duration && (
            <button
              onClick={() => {
                setDateDraft(startDate);
                setShowDateModal(true);
              }}
              className="mt-6 text-[10px] uppercase tracking-widest text-gold/70 hover:text-gold"
            >
              Edit friendship date
            </button>
          )}
        </div>
      </section>

      <section id="letters" className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
        <SectionHeading
          kicker="Words from the heart"
          title={
            <>
              A note, just <span className="gold-text italic">for you.</span>
            </>
          }
          subtitle="A small reminder for each member of this circle. Open a letter and keep the words close."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {friends.map((friend, i) => (
            <button
              key={friend.name}
              onClick={() => setSecretFriend(friend.name)}
              className="panel group rounded-2xl p-7 text-left transition hover:-translate-y-1 hover:border-gold/50"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-4xl text-gold/80">✉</span>
                <span className="text-xs text-gold/50 transition group-hover:rotate-12">
                  ↗
                </span>
              </div>
              <p className="eyebrow mt-8">A PRIVATE LITTLE LETTER</p>
              <h3 className="mt-2 font-display text-2xl">{friend.name}</h3>
              <p className="mt-4 text-xs leading-6 text-white/45">
                A few words to remind you how much you mean to this circle.
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="px-5 pb-28 sm:px-8">
        <div className="panel relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-16">
          <div className="absolute left-1/2 top-0 h-40 w-72 -translate-x-1/2 rounded-full bg-gold/10 blur-[70px]" />
          <p className="eyebrow relative">Raju + Selvi + Vedha + Ravi</p>
          <h2 className="relative mt-5 font-display text-5xl leading-tight sm:text-7xl">
            Four hearts.
            <br />
            <span className="gold-text italic">One forever.</span>
          </h2>
          <div className="relative mx-auto mt-7 h-px max-w-xs bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
          <p className="relative mt-7 text-xs uppercase tracking-[.25em] text-white/45">
            Laugh together · Support each other · Grow together
          </p>
          <p className="relative mt-8 font-display text-4xl text-gold">∞</p>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-[10px] uppercase tracking-[.2em] text-white/45">
            FOREVER CIRCLE <span className="text-gold">∞</span>
          </p>
          <p className="font-display text-lg italic text-white/50">
            Made of memories. Held by friendship.
          </p>
          <a
            href="#top"
            className="text-[10px] uppercase tracking-widest text-gold/70 hover:text-gold"
          >
            Back to top ↑
          </a>
        </div>
      </footer>

      {activeFriend && (
        <Modal title={activeFriend.name} onClose={() => setActiveFriend(null)}>
          <p className="eyebrow">{activeFriend.role}</p>
          <p className="mt-5 text-base leading-8 text-white/75">
            {activeFriend.message}
          </p>
          <p className="mt-7 border-l border-gold pl-4 font-display text-xl italic text-gold">
            “{activeFriend.quote}”
          </p>
          <button
            onClick={() => {
              setActiveFriend(null);
              setSecretFriend(activeFriend.name);
            }}
            className="mt-8 rounded-full bg-gold px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-black"
          >
            Read your letter ↗
          </button>
        </Modal>
      )}

      {secretFriend && (
        <Modal
          title={`For ${secretFriend}`}
          onClose={() => setSecretFriend(null)}
        >
          <p className="font-display text-2xl italic leading-relaxed text-white/80">
            “{secretNotes[secretFriend]}”
          </p>
          <p className="eyebrow mt-8">ALWAYS A PART OF THIS CIRCLE · ∞</p>
        </Modal>
      )}

      {galleryOpen && (
        <Modal
          title="Our circle, one frame"
          onClose={() => setGalleryOpen(false)}
        >
          <img
            src="/images/friends-forever.webp"
            alt="Raju, Selvi, Vedha and Ravi friendship artwork"
            className="w-full rounded-xl"
          />
          <p className="mt-4 text-xs leading-6 text-white/50">
            A portrait of four friends, and a reminder that the best bonds feel
            like family.
          </p>
        </Modal>
      )}

      {galleryViewer && (
        <Modal
          title={galleryViewer.title || "A forever memory"}
          onClose={() => setGalleryViewer(null)}
        >
          <img
            src={galleryViewer.src}
            alt={galleryViewer.title || "Friendship memory"}
            className="max-h-[65vh] w-full rounded-xl object-contain"
          />
          <div className="mt-4 flex items-center justify-between">
            <span className="eyebrow">
              {galleryViewer.category || "MEMORY"}
            </span>
            <button
              onClick={() => setGalleryViewer(null)}
              className="rounded-full border border-gold/40 px-4 py-2 text-[9px] uppercase tracking-widest text-gold"
            >
              Close viewer
            </button>
          </div>
        </Modal>
      )}

      {showDateModal && (
        <Modal
          title="When did forever begin?"
          onClose={() => setShowDateModal(false)}
        >
          <label
            className="mb-2 block text-xs text-white/55"
            htmlFor="friend-date"
          >
            Friendship start date
          </label>
          <input
            id="friend-date"
            type="date"
            max={new Date().toISOString().slice(0, 10)}
            value={dateDraft}
            onChange={(e) => setDateDraft(e.target.value)}
            className="w-full rounded-xl border border-gold/25 bg-black/40 px-4 py-3 text-white"
          />
          <button
            onClick={saveDate}
            className="mt-5 w-full rounded-full bg-gold px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-black"
          >
            Save our date
          </button>
        </Modal>
      )}

      {showMemoryForm && (
        <Modal
          title="Save a new memory"
          onClose={() => setShowMemoryForm(false)}
        >
          <form onSubmit={addMemory} className="space-y-4">
            <div>
              <label
                htmlFor="memory-title"
                className="mb-2 block text-xs text-white/55"
              >
                Memory title
              </label>
              <input
                id="memory-title"
                required
                maxLength={70}
                value={memoryTitle}
                onChange={(e) => setMemoryTitle(e.target.value)}
                placeholder="That unforgettable day..."
                className="w-full rounded-xl border border-gold/25 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/25"
              />
            </div>
            <div>
              <label
                htmlFor="memory-text"
                className="mb-2 block text-xs text-white/55"
              >
                What happened?
              </label>
              <textarea
                id="memory-text"
                required
                maxLength={400}
                rows={4}
                value={memoryText}
                onChange={(e) => setMemoryText(e.target.value)}
                placeholder="Write the moment you want to remember..."
                className="w-full resize-none rounded-xl border border-gold/25 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/25"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-gold px-6 py-3 text-[10px] font-bold uppercase tracking-widest text-black"
            >
              Add to our timeline
            </button>
          </form>
        </Modal>
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-gold/30 bg-[#17161a] px-5 py-3 text-xs text-gold shadow-glow"
        >
          {toast}
        </div>
      )}
    </main>
  );
}
