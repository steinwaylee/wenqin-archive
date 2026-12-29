const roleOf = new Map(
  Object.entries(G).flatMap(([role, names]) => names.map((n) => [n, role])),
);
function roster(names, query) {
  return Object.keys(G)
    .map((role) => {
      const members = names.filter((n) => roleOf.get(n) === role);
      if (!members.length) return "";
      const links = members.map((n) => {
        const href =
          path("person", n) +
          (query.size ? "&from=" + encodeURIComponent(query.toString()) : "");
        return (
          '<a href="' +
          href +
          '">' +
          esc(n) +
          '<span class="muted">' +
          P.filter((p) => p.n.includes(n)).length +
          " ↗</span></a>"
        );
      });
      return (
        '<section class="roster"><h3>' +
        esc(role) +
        '<span class="muted">' +
        members.length +
        ' 位</span></h3><div class="names">' +
        links.join("") +
        "</div></section>"
      );
    })
    .join("");
}
function browse(k, params) {
  const lib = k === "library",
    people = k === "people",
    music = k === "works";
  const opts = (all, list) =>
    '<option value="">' +
    all +
    "</option>" +
    list.map((x) => "<option>" + x + "</option>").join("");
  const titles = {
    concerts: ["Concerts", "音乐会", "搜索音乐会、场地、演奏者"],
    works: ["Repertoire", "曲目索引", "搜索作品、作曲家、演奏者"],
    people: ["Performers", "演奏者", "搜索姓名"],
    library: [
      "Article archive",
      "馆藏文章",
      fullText
        ? "搜索标题或正文，例如「肖邦」「纳新」"
        : "搜索标题、演奏者或曲目",
    ],
  };
  const [en, zh, hint] = titles[k];
  main.innerHTML = wrap(
    keb(en, zh) +
      '<p class="muted">' +
      (lib
        ? "按推文发布日期排列。点击标题，在新标签页打开微信原文。"
        : people
          ? "历届团员包括返校演出的团友。姓名旁的数字为收录的演奏记录数。"
          : music
            ? "按场次、作品或乐章选录。点击演奏者姓名查看演出记录。"
            : "按演出日期排列，只有预告依据的场次单独标注。") +
      '</p><div class="tools"><input type="search" aria-label="搜索" placeholder="' +
      hint +
      '">' +
      (!people
        ? '<select id="year" aria-label="年份">' +
          opts("全部年份", years) +
          "</select>"
        : "") +
      (lib
        ? '<select id="kind" aria-label="分类">' +
          opts("全部分类", [...new Set(A.map((a) => a.kind))]) +
          "</select>"
        : "") +
      '<button class="link" id="clear">重置</button></div><p id="count" class="muted"></p><div id="results"></div>',
  );
  let role =
    people && Object.hasOwn(G, params.get("role")) ? params.get("role") : "";
  if (people) {
    $(".tools").insertAdjacentHTML(
      "beforebegin",
      '<div class="roles" role="group" aria-label="演奏者分类">' +
        ["", ...Object.keys(G)]
          .map(
            (r) =>
              '<button data-role="' +
              r +
              '">' +
              (r || "全部") +
              "<small>" +
              (r ? G[r].length : N.length) +
              "</small></button>",
          )
          .join("") +
        "</div>",
    );
    document.querySelectorAll(".roles button").forEach(
      (b) =>
        (b.onclick = () => {
          role = b.dataset.role;
          refresh();
        }),
    );
  }
  const input = $("input");
  input.value = params.get("q") || "";
  if ($("#year")) $("#year").value = params.get("year") || "";
  if ($("#kind")) $("#kind").value = params.get("kind") || "";
  function refresh() {
    const q = input.value.trim(),
      year = $("#year")?.value || "",
      kind = $("#kind")?.value || "";
    const test = (s) => s.toLowerCase().includes(q.toLowerCase());
    const result = lib
      ? A.filter(
          (a) =>
            a.date.startsWith(year) &&
            (!kind || kind === a.kind) &&
            (test(a.title) || test(a.text)),
        ).sort((a, b) => b.date.localeCompare(a.date))
      : people
        ? N.filter((n) => test(n) && (!role || roleOf.get(n) === role))
        : music
          ? P.filter(
              (p) =>
                p.e.date.startsWith(year) &&
                test([p.c, p.w, ...p.n, p.e.title].join(" ")),
            )
          : E.filter(
              (e) =>
                e.date.startsWith(year) &&
                test(
                  [e.title, e.desc, e.place, ...e.program.flat(2)].join(" "),
                ),
            );
    const query = new URLSearchParams();
    for (const [name, value] of Object.entries({ q, year, kind, role }))
      if (value) query.set(name, value);
    if (people)
      document
        .querySelectorAll(".roles button")
        .forEach((b) =>
          b.setAttribute("aria-pressed", String(b.dataset.role === role)),
        );
    $("#count").textContent =
      "共 " + result.length + (people ? " 位演奏者" : " 条记录");
    $("#results").innerHTML =
      (people
        ? roster(result, query)
        : result
            .map((x) => (lib ? article(x, q) : music ? piece(x) : eventRow(x)))
            .join("")) ||
      '<p class="empty">没有匹配记录。试试缩短关键词或重置筛选。</p>';
    history.replaceState(null, "", "#" + k + (query.size ? "?" + query : ""));
  }
  input.oninput = refresh;
  document.querySelectorAll("select").forEach((s) => (s.onchange = refresh));
  $("#clear").onclick = () => {
    role = "";
    input.value = "";
    document.querySelectorAll("select").forEach((s) => (s.selectedIndex = 0));
    refresh();
    input.focus();
  };
  refresh();
  if (params.get("focus")) input.focus();
}
function biography(name) {
  if (!Object.hasOwn(B, name)) return "";
  return '<article class="bio"><p>' + esc(B[name]) + "</p></article>";
}
