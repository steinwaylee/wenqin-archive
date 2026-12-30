function eventRow(e) {
  return (
    '<a class="item concert" href="#event/' +
    e.id +
    '"><div class="cover" data-scene="' + e.id + '">' +
    cover(e) +
    "</div><div><time>" +
    e.date +
    "</time><h3>" +
    e.title +
    '</h3><div class="muted"><span>' +
    e.place +
    "</span><span>" +
    e.status +
    "</span><span>" +
    (e.refs.length + Number(!!e.pages) + Number(!!e.official)) +
    ' 份资料</span></div></div><span class="more">→</span></a>'
  );
}
function article(a, q = "") {
  let t = "",
    j = q ? a.text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (j >= 0)
    t =
      '<div class="snip">…' +
      esc(a.text.slice(Math.max(0, j - 25), j)) +
      "<mark>" +
      esc(a.text.slice(j, j + q.length)) +
      "</mark>" +
      esc(a.text.slice(j + q.length, j + 80)) +
      "…</div>";
  return (
    '<div class="item"><time>' +
    a.date +
    '</time><div><h3><a target="_blank" rel="noopener" href="' +
    esc(a.url) +
    '">' +
    esc(a.title) +
    '</a></h3><div class="muted">' +
    a.kind +
    "</div>" +
    t +
    '</div><div><a class="link" target="_blank" rel="noopener" href="' +
    esc(a.url) +
    '">微信原文 ↗</a></div></div>'
  );
}
function piece(p, detail = false, person = "") {
  const videos = p.clips
    .filter((v) => !person || !v.player || v.player === person)
    .map(
      (v) =>
        '<a class="recording" href="https://www.bilibili.com/video/' +
        v.bvid +
        '/" target="_blank" rel="noopener noreferrer" title="' +
        esc(v.title) +
        '" aria-label="在 B 站观看' +
        esc(v.title) +
        '"><span aria-hidden="true">▶</span> B 站视频' +
        (v.label ? " · " + esc(v.label) : "") +
        " ↗</a>",
    )
    .join("");
  const work = p.w.replace(/^返场 · /, "");
  const composer = ["—", "原文未署名"].includes(p.c)
    ? '<span class="muted">作曲待考</span>'
    : '<a class="more" href="' + path("works", p.c) + '">' + esc(p.c) + "</a>";
  const title =
    work === "回顾未列曲名"
      ? work
      : '<a href="' +
        path("works", work.split(/[，·]/)[0].trim()) +
        '">' +
        esc(work) +
        "</a>";
  const concert = detail
    ? ""
    : '<br><a class="muted" href="#event/' +
      p.e.id +
      '">' +
      p.e.date +
      "　" +
      p.e.title +
      " ↗</a>";
  return (
    '<div class="piece">' +
    composer +
    "<div><strong>" +
    title +
    "</strong>" +
    (!detail && p.w.startsWith("返场") ? '<span class="tag">返场</span>' : "") +
    concert +
    videos +
    "</div><div>" +
    nameLinks(p.n) +
    "</div></div>"
  );
}
function program(e) {
  if (e.speaker) return '<h3 class="sub">主讲人</h3>' + nameLinks([e.speaker]);
  const rows = P.filter((p) => p.e === e),
    regular = rows.filter((p) => !p.w.startsWith("返场")),
    encore = rows.filter((p) => p.w.startsWith("返场"));
  const list = (items) => items.map((p) => piece(p, true)).join("");
  const full = e.fullVideo
    ? '<a class="fullConcert" href="https://www.bilibili.com/video/' +
      e.fullVideo +
      '/" target="_blank" rel="noopener noreferrer">▶ 观看整场录像 · B 站 ↗</a>'
    : "";
  return (
    full +
    '<h3 class="sub">曲目与演奏者</h3><div class="muted" style="margin-bottom:14px">收录 ' +
    regular.length +
    " 组节目" +
    (encore.length ? "，另有 " + encore.length + " 组返场" : "") +
    "　·　" +
    new Set(rows.flatMap((p) => p.n)).size +
    " 位演奏者</div>" +
    list(regular) +
    (encore.length ? '<h3 class="sub">返场</h3>' + list(encore) : "")
  );
}
function stage(e) {
  if (!e.pic) return "";
  const alt = {
    2: "两位钢琴家分坐两架三角钢琴前合奏",
    196: "两架钢琴对置的双钢琴演出",
    216: "钢琴演奏现场",
    78: "八手联弹现场",
  };
  const image = (pic) =>
    '<img src="' +
    photoURL(pic) +
    '"  alt="' +
    (pic === e.pair
      ? "小提琴演奏现场"
      : esc(e.photoNote || alt[e.id] || "") || esc(e.title) + (e.group ? "演出合影" : "现场")) +
    '">';
  return (
    '<div class="stage' +
    (e.pair ? " pair" : "") +
    '" data-scene="' +
    e.id +
    '">' +
    image(e.pic) +
    (e.pair ? image(e.pair) : "") +
    "</div>"
  );
}
function detail(e) {
  const poster = e.poster
    ? '<button class="posterButton" onclick="document.getElementById(&quot;zoom&quot;).showModal()">' +
      cover(e) +
      '放大' + (e.pages ? '节目册' : '海报') + ' ↗</button><dialog id="zoom" onclick="this.close()"><button>关闭 ×</button>' +
      cover(e) +
      "</dialog>"
    : "";
  main.innerHTML =
    '<section class="wrap detail"><a class="back" href="#concerts">← 音乐会索引</a><div class="' +
    (poster ? "posterHead" : "") +
    '"><div><time>' +
    e.date + (e.time ? " " + e.time : "") +
    "　 /　 " +
    e.place +
    "　 /　 " +
    e.status +
    "</time><h2>" +
    e.title +
    "</h2><p>" +
    e.desc +
    "</p></div>" +
    poster +
    "</div>" +
    stage(e) +
    (e.photoNote ? '<div class="muted">' + esc(e.photoNote) + "</div>" : "") +
    program(e) +
    '<h3 class="sub">相关资料</h3>' +
    (e.pages ? '<p>《文琴键盘 2013–2015 节目单》 · 第 ' + e.pages + ' 页</p>' : '') +
    (e.official ? '<p><a class="link" target="_blank" rel="noopener noreferrer" href="' +
      esc(e.official) + '">浙大公共体育与艺术部 · ' + (e.officialLabel || (e.pic ? '演出回顾' : '艺术周预告')) + ' ↗</a></p>' : '') +
    e.refs.map((i) => article(art(i))).join("") +
    "</section>";
}
