(() => {
  const d = document;
  d.documentElement.classList.add("js");
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Üst menü: kaydırınca dolgun, mobil çubuk görünür */
  const hdr = d.querySelector(".hdr");
  const mbar = d.querySelector(".mbar");
  const kaydir = () => {
    const y = scrollY;
    hdr.classList.toggle("is-dolu", y > 40);
    if (mbar) mbar.classList.toggle("is-gorunur", y > innerHeight * 0.6);
  };
  addEventListener("scroll", kaydir, { passive: true });
  kaydir();

  /* Mobil menü */
  const burger = d.querySelector(".burger");
  const nav = d.getElementById("nav");
  const menuKapat = () => {
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Menüyü aç");
    nav.classList.remove("is-acik");
    hdr.classList.remove("is-acik");
  };
  burger.addEventListener("click", () => {
    const acik = burger.getAttribute("aria-expanded") === "true";
    if (acik) return menuKapat();
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Menüyü kapat");
    nav.classList.add("is-acik");
    hdr.classList.add("is-acik");
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", menuKapat));
  d.addEventListener("keydown", e => { if (e.key === "Escape") menuKapat(); });

  /* Kaydırınca beliren öğeler — kardeşler arasında kademeli gecikme */
  const rv = [...d.querySelectorAll(".rv")];
  rv.forEach(el => {
    const kardes = [...el.parentElement.children].filter(c => c.classList.contains("rv"));
    const i = kardes.indexOf(el);
    if (i > 0) el.style.setProperty("--d", Math.min(i * 0.09, 0.45) + "s");
  });
  if ("IntersectionObserver" in window && !azHareket) {
    const io = new IntersectionObserver(girdiler => {
      girdiler.forEach(g => {
        if (!g.isIntersecting) return;
        g.target.classList.add("is-gorunur");
        io.unobserve(g.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    rv.forEach(el => io.observe(el));
  } else {
    rv.forEach(el => el.classList.add("is-gorunur"));
  }

  /* Süreç çizgisi: bölüm göründükçe büyür */
  const adimlar = d.querySelector(".adimlar");
  if (adimlar) {
    const sio = new IntersectionObserver(([g]) => {
      if (g.isIntersecting) { adimlar.style.setProperty("--ilerle", 1); sio.disconnect(); }
    }, { threshold: 0.35 });
    sio.observe(adimlar);
  }

  /* Aktif menü öğesi */
  const linkler = [...nav.querySelectorAll('a[href^="#"]')];
  const bolumler = linkler.map(a => d.querySelector(a.getAttribute("href"))).filter(Boolean);
  let bekle = false;
  const aktifBul = () => {
    bekle = false;
    const orta = innerHeight * 0.45;
    let aktif = null;
    bolumler.forEach(b => { if (b.getBoundingClientRect().top <= orta) aktif = b; });
    linkler.forEach(a => a.classList.toggle("is-aktif", !!aktif && a.getAttribute("href") === "#" + aktif.id));
  };
  addEventListener("scroll", () => { if (!bekle) { bekle = true; requestAnimationFrame(aktifBul); } }, { passive: true });
  aktifBul();

  /* Çalışmalar şeridi: fareyle sürükle */
  const serit = d.querySelector(".isler__serit");
  if (serit) {
    let basX = 0, basKay = 0, suruk = false;
    serit.addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse") return;
      suruk = true; basX = e.clientX; basKay = serit.scrollLeft;
      serit.classList.add("is-surukle");
    });
    addEventListener("pointermove", e => { if (suruk) serit.scrollLeft = basKay - (e.clientX - basX); });
    addEventListener("pointerup", () => { suruk = false; serit.classList.remove("is-surukle"); });
  }
})();
