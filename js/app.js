function route() {
  const [key, query] = location.hash.slice(1).split("?"),
    [k, id] = (key || "home").split("/"),
    params = new URLSearchParams(query);
  $("nav").innerHTML = Object.entries(nav)
    .map(
      ([v, t]) =>
        '<a class="' +
        (v === ({ timeline: "awards", event: "concerts", person: "people" }[k] || k) ? "on" : "") +
        '" href="#' +
        v +
        '">' +
        t +
        "</a>",
    )
    .join("");
  if (k === "event" && eventBy(id)) detail(eventBy(id));
  else if (["library", "people", "works", "concerts"].includes(k))
    browse(k, params);
  else if (k === "person" && N.includes(params.get("q"))) {
    const name = params.get("q"),
      ps = P.filter((p) => p.n.includes(name));
    const from = new URLSearchParams(params.get("from") || "");
    main.innerHTML = wrap(
      '<a class="back" href="#people' +
        (from.size ? "?" + esc(from.toString()) : "") +
        '">← 演奏者索引</a>' +
        profileHeader(name) +
        personalAwards(name) +
        E.filter(e => e.speaker === name).map(e =>
          '<p><a class="link" href="#event/' + e.id + '">主讲 · ' + e.date + '　' + esc(e.title) + ' ↗</a></p>'
        ).join("") +
        '<h3 class="sub">演奏记录</h3>' +
        "<p>已选录 " +
        new Set(ps.map((p) => p.e.id)).size +
        " 场 · " +
        ps.length +
        ' 条演奏记录　<a class="link" href="' +
        path("library", name) +
        '">检索相关文章 ↗</a></p><br>' +
        ps.map((p) => piece(p, false, name)).join(""),
    );
  } else if (k === "awards" || k === "timeline") {
    awardsPage();
  } else if (k === "about") {
    main.innerHTML = wrap(
      keb("About", "关于馆藏") +
        '<div class="copy"><p>浙江大学文琴键盘乐团隶属于浙江大学文琴艺术总团，团员来自不同院系。本馆依据历年节目册、浙大公共体育与艺术部官网和乐团公众号整理。</p><p>公众号馆藏共 ' +
        A.length +
        " 条链接，按公开链接去重，同一内容的转载或不同发布版本可能同时收录。文章分类由标题关键词初分。" +
        (fullText
          ? "全文搜索使用本地文字索引，图片里的文字可能无法搜到。"
          : "文章按标题及演奏者、曲目等关键词检索，全文请查看微信原文。") +
        '</p><p>音乐会索引也收录陈列的独奏、合作专场及早期讲座。讲座不计入演奏记录。节目按组记录，部分作品分乐章列出。返场据演后回顾补入，个别场次的曲目或署名仍待核对。演出日期与推文发布日期分开记录，预告中的计划以实际举办情况为准。演奏者按原文姓名归集，同名者可能需要进一步区分。每条演奏记录均可从场次页查看依据。</p><p>浏览和检索可离线使用，查看微信原文需联网。图片来自节目册、体艺部官网及公众号推文，文字与图片归原作者所有。</p><a class="link" href="#library">查看馆藏文章 →</a></div>',
    );
  } else home();
  window.scrollTo(0, 0);
}
const backTop = $("#backTop");
function updateBackTop() {
  backTop.hidden = window.scrollY < 400;
}
window.addEventListener("scroll", updateBackTop, { passive: true });
window.addEventListener("pageshow", updateBackTop);
backTop.onclick = () => {
  window.scrollTo(0, 0);
  $(".brand").focus({ preventScroll: true });
  updateBackTop();
};
window.addEventListener("hashchange", route);
route();
