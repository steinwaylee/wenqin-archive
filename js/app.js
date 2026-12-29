function route() {
  const [key, query] = location.hash.slice(1).split("?"),
    [k, id] = (key || "home").split("/"),
    params = new URLSearchParams(query);
  $("nav").innerHTML = Object.entries(nav)
    .map(
      ([v, t]) =>
        '<a class="' +
        (v === ({ event: "concerts", person: "people" }[k] || k) ? "on" : "") +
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
        keb("Performer　/　" + esc(roleOf.get(name)), esc(name)) +
        biography(name) +
        "<p>已选录 " +
        new Set(ps.map((p) => p.e.id)).size +
        " 场 · " +
        ps.length +
        ' 条演奏记录　<a class="link" href="' +
        path("library", name) +
        '">检索相关文章 ↗</a></p><br>' +
        ps.map((p) => piece(p, false, name)).join(""),
    );
  } else if (k === "timeline") {
    main.innerHTML = wrap(
      keb("Chronology", "乐团大事记") +
        '<p class="muted">从历年推文中选取的十二个片段。点击标题查看原始记录。</p>' +
        [
          [
            310,
            "中国作品专场",
            "从民歌改编到钢琴协奏曲，节目单还保留着每位演奏者的专业与年级。",
          ],
          [
            303,
            "电影走上音乐会舞台",
            "校庆多媒体钢琴音乐会把现场琴声与电影、动画放在一起。",
          ],
          [281, "同济来访", "两校学生以格里格的四手联弹开启「济琴于浙」。"],
          [
            252,
            "第一次在玉泉登台",
            "在永谦剧场，龚雨菁以贝多芬《暴风雨》第一乐章开场。",
          ],
          [
            242,
            "一次环球旅行",
            "校庆专场从波兰出发，沿着作曲家的足迹串联各地音乐。",
          ],
          [199, "纪念贝多芬诞辰 250 周年", "十三首奏鸣曲贯穿不同时期的创作。"],
          [
            175,
            "毕业生重返紫金港",
            "校友寄语先在大屏幕上播放，何愉舟和陈列随后奏响肖邦。",
          ],
          [
            121,
            "新反声罩的第一场音乐会",
            "十五首舞曲，从八手联弹的《骷髅之舞》到《自由探戈》。",
          ],
          [
            86,
            "琴键之外的声音",
            "中提琴、单簧管、男高音与钢琴共同构成室内乐专场。",
          ],
          [78, "循声入画", "一组围绕图画、自然与想象的钢琴作品。"],
          [52, "拉威尔诞辰 150 周年", "团员、校友与老师同台演绎拉威尔作品。"],
          [
            2,
            "六年后的双钢琴",
            "继 2020 年《黑白键的交响》之后，陈列与陈曦带来《余音与回望》。",
          ],
        ]
          .map(
            ([i, t, s]) =>
              '<div class="item"><span class="year">' +
              eventBy(i).date.slice(0, 4) +
              '</span><div><h3><a href="#event/' +
              i +
              '">' +
              t +
              " ↗</a></h3><p>" +
              s +
              "</p></div>" +
              original(art(i)) +
              "</div>",
          )
          .join(""),
    );
  } else if (k === "about") {
    main.innerHTML = wrap(
      keb("About", "关于馆藏") +
        '<div class="copy"><p>浙江大学文琴键盘乐团隶属于浙江大学文琴艺术总团，团员来自不同院系。本馆依照「浙大文琴键盘乐团」公众号的公开文章整理。</p><p>馆藏共 ' +
        A.length +
        " 条链接，按公开链接去重，同一内容的转载或不同发布版本可能同时收录。文章分类由标题关键词初分。" +
        (fullText
          ? "全文搜索使用本地文字索引，图片里的文字可能无法搜到。"
          : "文章按标题及演奏者、曲目等关键词检索，全文请查看微信原文。") +
        '</p><p>音乐会按推文整理，节目按组记录，部分作品分乐章列出。返场据演后回顾补入，个别场次的曲目或署名仍待核对。演出日期与推文发布日期分开记录，预告中的计划以实际举办情况为准。演奏者按原文姓名归集，同名者可能需要进一步区分。每条演奏记录均可从场次页查看依据。</p><p>浏览和检索可离线使用，查看微信原文需联网。照片来自对应场次的公众号推文，文字与图片归原作者所有。</p><a class="link" href="#library">查看馆藏文章 →</a></div>',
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
