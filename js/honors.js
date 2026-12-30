// Prize rows from a single announcement share a heading and article link.
function awardList(rows, person = "") {
  const entries = new Map();
  for (const row of rows) {
    if (!entries.has(row.ref)) entries.set(row.ref, []);
    entries.get(row.ref).push(row);
  }
  return [...entries].map(([ref, prizes]) => {
    const article = art(ref);
    const lines = prizes.map(({prize, names}) => {
      const winners = names.map(n => n === person ? esc(n) : nameLinks([n])).join("　");
      return `<div class="prize"><span>${esc(prize)}</span><span>${winners}</span></div>`;
    }).join("");
    return `<article class="honor"><time>${article.date.slice(0, 4)}</time>
      <div><h3>${esc(prizes[0].title)}</h3>${lines}</div>
      ${original(article)}</article>`;
  }).join("");
}

function awardsPage() {
  const dates = [...new Set(honors.map(h => art(h.ref).date.slice(0,4)))];
  main.innerHTML = wrap(keb("Honors", "获奖荣誉") +
    '<p class="muted">按喜报发布年份排列。点击姓名查看演出记录。</p>' +
    `<div class="tools"><input type="search" aria-label="搜索荣誉" placeholder="搜索赛事、奖项、姓名">
      <select aria-label="喜报年份"><option value="">全部年份</option>
      ${dates.map(y => '<option>'+y+'</option>').join("")}</select>
      <button class="link" id="clear">重置</button></div><div id="honorResults"></div>`);
  const search = main.querySelector("input"), year = main.querySelector("select");
  function refresh() {
    const terms = search.value.toLowerCase().trim().split(/\s+/);
    const rows = honors.filter(h => {
      const source = art(h.ref);
      const text = [h.title,h.prize,...h.names,source.date.slice(0,4)].join(" ").toLowerCase();
      return source.date.startsWith(year.value) && terms.every(t => text.includes(t));
    });
    $("#honorResults").innerHTML = awardList(rows) || '<p class="muted">没有符合条件的获奖记录。</p>';
  }
  search.oninput = year.onchange = refresh;
  $("#clear").onclick = () => {search.value = year.value = ""; refresh(); search.focus();};
  refresh();
}

function personalAwards(name) {
  const rows = honors.filter(h => h.names.includes(name));
  return rows.length ? '<h3 class="sub">获奖荣誉</h3>' + awardList(rows, name) : "";
}

function profileHeader(name) {
  const intro = keb("Performer　/　" + esc(roleOf.get(name)), esc(name)) + biography(name);
  if (!Object.hasOwn(portraits, name)) return intro;
  const [id, pic] = portraits[name], event = eventBy(id);
  const records = event.program.filter(([, , players]) => players.includes(name));
  const partners = records.length === 1 ? records[0][2].filter(n => n !== name) : [];
  const caption = partners.length ? " · 与" + partners.map(esc).join("、") + "同台" : "";
  return `<div class="profileIntro">
    <a href="#event/${id}"><img src="${photoURL(pic)}" alt="${esc(name)}参加《${esc(event.title)}》">
      <span>${event.date}　${esc(event.title)}${caption} ↗</span></a><div>${intro}</div></div>`;
}
