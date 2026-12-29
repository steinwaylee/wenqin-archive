const slides = featuredSlides.map((s) => ({
  ...s,
  pic: s.pic ?? eventBy(s.id).pic,
}));
let slide = 0;
function hero() {
  const { id: i, pic, title } = slides[slide],
    e = i ? eventBy(i) : null;
  const caption = e ? e.date.replaceAll("-", ".") + "　" + e.title : title;
  const href = e ? "#event/" + i : "#people";
  $(".hero").dataset.scene = i || "group";
  $(".hero").innerHTML =
    '<img src="' +
    photoURL(pic) +
    '"  alt="' +
    esc(e ? e.title + "现场" : title) +
    '"><div class="wrap"><div class="kicker">Wenqin Archives　 /　2015 — 2026</div><h1>文琴键盘乐团<br>数字档案馆</h1><p>浙江大学 · 杭州　 /　 十二年琴声与记忆</p><div class="heroActions"><a class="cta" href="#library">浏览馆藏 ' +
    arrow +
    '</a><a class="film" href="https://www.bilibili.com/video/BV1Q54y1G7Qq/" target="_blank" rel="noopener noreferrer" aria-label="在 B 站观看乐团宣传片《心声》"><svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="13" fill="none" stroke="currentColor"/><path d="M11 8.5 20 14 11 19.5Z" fill="currentColor"/></svg>宣传片《心声》</a></div><div class="row base"><div class="arrows"><button aria-label="上一张" onclick="move(-1)">←</button><button aria-label="下一张" onclick="move(1)">→</button><span>　0' +
    (slide + 1) +
    '</span><span class="scale"><i style="width:' +
    ((slide + 1) * 100) / slides.length +
    '%"></i></span><span>' +
    String(slides.length).padStart(2, "0") +
    '</span></div><a class="cap" href="' +
    href +
    '">' +
    esc(caption) +
    " ↗</a></div></div>";
}
function move(n) {
  slide = (slide + n + slides.length) % slides.length;
  hero();
}
function home() {
  main.innerHTML =
    '<div class="hero"></div>' +
    wrap(
      keb(
        "Selected concerts",
        "演出精选",
        '<a class="more" href="#concerts">全部音乐会　' + arrow + "</a>",
      ) +
        '<div class="gallery">' +
        [2, 36, 52].map((i) => card(eventBy(i))).join("") +
        "</div>",
    ) +
    '<div class="band">' +
    wrap(
      keb("Explore", "馆藏索引") +
        '<div class="indexGrid">' +
        [
          ["concerts", E.length, "场演出与预告"],
          ["works", P.length, "条演奏记录"],
          ["people", N.length, "个演奏署名"],
          ["library", A.length, "篇公众号推文"],
        ]
          .map(
            ([k, n, u]) =>
              '<a href="#' +
              k +
              '"><b>' +
              n +
              "</b><h3>" +
              nav[k] +
              ' ↗</h3><div class="muted">' +
              n +
              " " +
              u +
              "</div></a>",
          )
          .join("") +
        "</div>",
    ) +
    "</div>" +
    wrap(
      keb(
        "From the archive",
        "乐团往事",
        '<a class="more" href="#timeline">大事记 →</a>',
      ) + [175, 252, 303].map((i) => eventRow(eventBy(i))).join(""),
    );
  hero();
}
