const main = document.querySelector("main"),
  $ = (s) => document.querySelector(s),
  art = (i) => A[i - 1],
  eventBy = (i) => E.find((e) => e.id == i);
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const P = E.flatMap((e) =>
  e.program.map(([c, w, n, r], j) => ({
    c,
    w,
    n,
    r,
    e,
    clips: e.videos?.[j] || [],
  })),
);
const N = [...new Set(P.flatMap((p) => p.n))].sort((a, b) =>
  a.localeCompare(b, "zh"),
);
const nav = {
  home: "首页",
  concerts: "音乐会",
  works: "曲目",
  people: "演奏者",
  awards: "获奖荣誉",
  library: "馆藏文章",
};
const years = (items) => [...new Set(items.map((a) => a.date.slice(0, 4)))].sort().reverse();
const arrow =
  '<svg width="21" height="16" viewBox="0 0 21 16" stroke="currentColor" fill="none" stroke-width="1.3"><path d="M1 8h18m-6-6 6 6-6 6"/></svg>';
const keb = (en, zh, more = "") =>
  '<div class="heading row"><div><div class="kicker">' +
  en +
  "</div><h2>" +
  zh +
  "</h2></div>" +
  more +
  "</div>";
const wrap = (s) => '<section class="wrap">' + s + "</section>";
const path = (key, v) => "#" + key + "?q=" + encodeURIComponent(v);
const nameLinks = (ns) =>
  ns
    .map(
      (n) =>
        '<a class="link" href="' + path("person", n) + '">' + esc(n) + "</a>",
    )
    .join("");
const original = (a) =>
  '<a class="link" target="_blank" rel="noopener" href="' +
  esc(a.url) +
  '">微信原文 ↗</a>';
const photoURL = (pic) => window.embeddedPhotos?.[pic] || imagePaths[pic];
function cover(e) {
  const pic = e.poster || e.pic;
  if (!pic) return "";
  return (
    '<img loading="lazy" src="' +
    photoURL(pic) +
    '"  alt="' +
    esc(e.title) +
    ((e.pages ? "节目册" : e.photoNote) || (e.poster ? "海报" : e.group ? "演出合影" : "现场")) +
    '">'
  );
}
const card = (e) =>
  '<a class="card" href="#event/' +
  e.id +
  '"><div class="' +
  (e.poster ? "print" : "photo") +
  '">' +
  cover(e) +
  '</div><div class="meta">' +
  e.date.replaceAll("-", " . ") +
  "　 /　" +
  e.place +
  "</div><h3>" +
  e.title +
  "</h3></a>";
