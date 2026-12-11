// My Football History — site code.
// All figures come from data/football.json, which scripts/build_data.py
// builds from the Football KPI workbook. Nothing below is hard-coded data:
// re-run the script after updating the workbook and every page follows.
let DB;
const E = (x) => String(x ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]),
  $ = (x) => document.getElementById(x);
const ISO = {
  ENG: "eng",
  SCO: "sco",
  WAL: "wal",
  NIR: "nir",
  IRL: "ie",
  GRE: "gr",
  EST: "ee",
  FIN: "fi",
  ITA: "it",
  NED: "nl",
  TUR: "tr",
  GER: "de",
  NCY: "ncy",
  CYP: "cy",
  LTU: "lt",
  LUX: "lu",
  MLT: "mt",
  ARM: "am",
  BEL: "be",
  SVN: "si",
  ROU: "ro",
  LVA: "lv",
  FRA: "fr",
  CRO: "hr",
  DEN: "dk",
  POR: "pt",
  ESP: "es",
  JPN: "jp",
  HON: "hn",
  SEN: "sn",
  UAE: "ae",
  KOR: "kr",
  SUI: "ch",
  MEX: "mx",
  GAB: "ga",
};
const TRIC = {
  it: ["#009246", "#fff", "#ce2b37"],
  fr: ["#0055a4", "#fff", "#ef4135"],
  ie: ["#169b62", "#fff", "#ff883e"],
  be: ["#111", "#ffd90c", "#ef3340"],
  ro: ["#002b7f", "#fcd116", "#ce1126"],
  lt: ["#fdb913", "#006a44", "#c1272d"],
  ee: ["#4891d9", "#000", "#fff"],
  nl: ["#ae1c28", "#fff", "#21468b"],
  de: ["#000", "#dd0000", "#ffce00"],
  am: ["#d90012", "#0033a0", "#f2a800"],
  lu: ["#ed2939", "#fff", "#00a1de"],
  hr: ["#ff0000", "#fff", "#171796"],
  si: ["#fff", "#005da4", "#ed1c24"],
  lv: ["#9e3039", "#fff", "#9e3039"],
  mt: ["#fff", "#cf142b"],
  sn: ["#00853f", "#fdef42", "#e31b23"],
  ga: ["#009e60", "#fcd116", "#3a75c4"],
};
function svgFlag(c) {
  let body = "";
  if (TRIC[c]) {
    let a = TRIC[c],
      vertical = ["it", "fr", "ie", "be", "ro", "mt"].includes(c);
    body = vertical
      ? a
          .map(
            (x, i) =>
              `<rect x="${(i * 30) / a.length}" width="${30 / a.length + 0.1}" height="20" fill="${x}"/>`,
          )
          .join("")
      : a
          .map(
            (x, i) =>
              `<rect y="${(i * 20) / a.length}" width="30" height="${20 / a.length + 0.1}" fill="${x}"/>`,
          )
          .join("");
  } else if (c === "gr")
    body =
      '<rect width="30" height="20" fill="#0d5eaf"/><g fill="#fff"><rect y="4" width="30" height="2"/><rect y="9" width="30" height="2"/><rect y="14" width="30" height="2"/><rect y="18" width="30" height="2"/><rect width="12" height="11" fill="#0d5eaf"/><rect x="5" width="2" height="11"/><rect y="4.5" width="12" height="2"/></g>';
  else if (c === "fi")
    body =
      '<rect width="30" height="20" fill="#fff"/><rect x="8" width="4" height="20" fill="#003580"/><rect y="8" width="30" height="4" fill="#003580"/>';
  else if (c === "dk")
    body =
      '<rect width="30" height="20" fill="#c60c30"/><rect x="9" width="3" height="20" fill="#fff"/><rect y="8" width="30" height="3" fill="#fff"/>';
  else if (c === "eng")
    body =
      '<rect width="30" height="20" fill="#fff"/><rect x="12" width="6" height="20" fill="#cf081f"/><rect y="7" width="30" height="6" fill="#cf081f"/>';
  else if (c === "sco")
    body =
      '<rect width="30" height="20" fill="#0065bd"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/>';
  else if (c === "wal")
    body =
      '<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#00ab39"/><path d="M6 14l4-5 2 1 2-5 2 4 4-2-1 3 5 2-5 1 2 3-5-1-3 3-2-4-4 1 2-3-4 1z" fill="#d21034"/>';
  else if (c === "nir")
    body =
      '<rect width="30" height="20" fill="#fff"/><rect x="13" width="4" height="20" fill="#c8102e"/><rect y="8" width="30" height="4" fill="#c8102e"/><polygon points="15,5 16.2,8 19.5,8 16.8,10 18,13 15,11 12,13 13.2,10 10.5,8 13.8,8" fill="#fff" stroke="#c8102e" stroke-width=".5"/><circle cx="15" cy="10" r="1.4" fill="#c8102e"/>';
  else if (c === "ncy")
    body =
      '<rect width="30" height="20" fill="#fff"/><rect y="3" width="30" height="2" fill="#d40000"/><rect y="15" width="30" height="2" fill="#d40000"/><circle cx="14" cy="10" r="5" fill="#d40000"/><circle cx="16" cy="10" r="4" fill="#fff"/><circle cx="20" cy="10" r="1.2" fill="#d40000"/>';
  else if (c === "tr")
    body =
      '<rect width="30" height="20" fill="#e30a17"/><circle cx="12" cy="10" r="6" fill="#fff"/><circle cx="14" cy="10" r="5" fill="#e30a17"/><circle cx="19" cy="10" r="1.5" fill="#fff"/>';
  else if (c === "jp")
    body = '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>';
  else if (c === "ch")
    body =
      '<rect width="30" height="20" fill="#d52b1e"/><rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/>';
  else if (c === "es")
    body = '<rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/>';
  else if (c === "pt")
    body =
      '<rect width="12" height="20" fill="#046a38"/><rect x="12" width="18" height="20" fill="#da291c"/><circle cx="12" cy="10" r="3.2" fill="#ffcc00"/><rect x="10.5" y="7.5" width="3" height="5" fill="#fff" stroke="#c8102e" stroke-width=".5"/>';
  else if (c === "cy")
    body =
      '<rect width="30" height="20" fill="#fff"/><ellipse cx="15" cy="9" rx="6" ry="4" fill="#d57800"/><path d="M10 15Q15 11 20 15" stroke="#4e8b3a" fill="none"/>';
  else if (c === "ae")
    body =
      '<rect width="30" height="20" fill="#fff"/><rect width="7" height="20" fill="#ff0000"/><rect x="7" width="23" height="6.67" fill="#00732f"/><rect x="7" y="13.33" width="23" height="6.67" fill="#000"/>';
  else if (c === "mx")
    body =
      '<rect width="10" height="20" fill="#006847"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ce1126"/>';
  else if (c === "hn")
    body =
      '<rect width="30" height="20" fill="#00bce4"/><rect y="6.67" width="30" height="6.66" fill="#fff"/><g fill="#00bce4" font-size="3"><text x="8" y="9">★</text><text x="20" y="9">★</text><text x="14" y="11">★</text><text x="8" y="13">★</text><text x="20" y="13">★</text></g>';
  else if (c === "ga")
    body =
      '<rect width="10" height="20" fill="#009e60"/><rect x="10" width="10" height="20" fill="#fcd116"/><rect x="20" width="10" height="20" fill="#3a75c4"/>';
  else if (c === "sn")
    body =
      '<rect width="10" height="20" fill="#00853f"/><rect x="10" width="10" height="20" fill="#fdef42"/><rect x="20" width="10" height="20" fill="#e31b23"/><circle cx="15" cy="10" r="2.2" fill="#00853f"/>';
  else if (c === "kr")
    body =
      '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="4.5" fill="#cd2e3a"/><path d="M10.5 10a4.5 4.5 0 0 0 9 0a4.5 4.5 0 0 1-9 0" fill="#0047a0"/><g stroke="#000" stroke-width="1"><path d="M5 4l4 2M5 6l4 2M21 12l4 2M21 14l4 2"/></g>';
  else
    body =
      '<rect width="30" height="20" fill="#dfe8ed"/><text x="15" y="13" text-anchor="middle" font-size="7" fill="#20313b">' +
      c.toUpperCase() +
      "</text>";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="20" viewBox="0 0 30 20">${body}</svg>`;
}
function flag(code) {
  let c = ISO[String(code || "").toUpperCase()] || String(code || "").toLowerCase();
  if (!c) return "";
  return `<span class="flag-svg" aria-label="${c}">${svgFlag(c)}</span>`;
}
function T(h, r) {
  return `<table class="table"><thead><tr>${h.map((x) => `<th>${x}</th>`).join("")}</tr></thead><tbody>${r.join("")}</tbody></table>`;
}
function sort(root) {
  root.querySelectorAll("th").forEach(
    (th, i) =>
      (th.onclick = () => {
        let b = th.closest("table").tBodies[0],
          r = [...b.rows],
          a = th.dataset.d !== "a";
        th.dataset.d = a ? "a" : "d";
        r.sort(
          (x, y) =>
            (a ? 1 : -1) *
            (x.cells[i]?.textContent || "").localeCompare(y.cells[i]?.textContent || "", undefined, {
              numeric: true,
            }),
        );
        r.forEach((x) => b.appendChild(x));
      }),
  );
}
function mk(v) {
  let m = String(v).match(/(\d+)(?:\+(\d+))?/);
  return m ? +m[1] * 100 + +(m[2] || 0) : 99999;
}
function start() {
  const senior = DB.matches.filter((m) => m.category === "Coventry City game"),
    youth = DB.matches.filter((m) => m.category === "Coventry Youth"),
    other = DB.matches.filter((m) => m.category === "Other"),
    seasons = [...new Set(senior.map((m) => m.season))];
  function pLink(x) {
    return `<span class="link" data-player="${E(x.name)}">${E(x.name)}</span>`;
  }
  function ev(m, t) {
    return `<div class="box"><h3>${m.category === "Other" ? flag(t === m.home ? m.hc : m.ac) : ""}${E(t)}</h3>${
      m.events
        .filter((x) => x.team === t)
        .sort((a, b) => mk(a.min) - mk(b.min))
        .map(
          (x) =>
            `<div class="event"><span>${x.icon}</span><span>${E(x.player)}${x.pen ? " (pen)" : ""}${x.og ? " (OG)" : ""}</span><span>${E(x.min)}′</span></div>`,
        )
        .join("") || '<div class="event"><span></span><span>No recorded events</span></div>'
    }</div>`;
  }
  function lu(m, t, a) {
    let s = a.filter((x) => x.role === "Starter"),
      u = a.filter((x) => String(x.role).includes("Used")),
      n = a.filter((x) => String(x.role).includes("Unused"));
    return `<div class="teamline"><h3>${m.category === "Other" ? flag(t === m.home ? m.hc : m.ac) : ""}${E(t)}</h3><h4>Starting XI</h4>${s.map((x) => `<div class="player"><span>${pLink(x)}</span><span>${x.off ? "🔽 " + E(x.off) + "′" : x.kind === "cov" ? E(x.minutes) + " min" : "90 min"}</span></div>`).join("") || "<p>Lineup not recorded.</p>"}<h4>Substitutes</h4>${[...u, ...n].map((x) => `<div class="player"><span>${pLink(x)}</span><span>${String(x.role).includes("Used") ? "🔼 " + E(x.on || Math.max(0, 90 - (+x.minutes || 0))) + "′" : "Unused"}</span></div>`).join("") || "<p>No bench recorded.</p>"}</div>`;
  }
  function card(m) {
    return `<details class="match ${m.wdl}" id="${m.id}"><summary><span><b>${E(m.date)}</b><br><span class="sub">${E(m.competition)}</span></span><b>${m.category === "Other" ? flag(m.hc) : ""}${E(m.home)}</b><span class="score">${m.hs}–${m.as}</span><b>${m.category === "Other" ? flag(m.ac) : ""}${E(m.away)}</b></summary><div class="detail"><div class="events">${ev(m, m.home)}${ev(m, m.away)}</div><h3 style="margin-top:14px">Lineups</h3><div class="lineups">${lu(m, m.home, m.hp)}${lu(m, m.away, m.ap)}</div><table class="facts"><tr><th>Home team</th><td>${E(m.home)}</td></tr><tr><th>Away team</th><td>${E(m.away)}</td></tr><tr><th>Competition</th><td>${E(m.competition)}</td></tr><tr><th>Round / Stage</th><td>${E(m.round)}</td></tr><tr><th>Ground</th><td>${E(m.stadium)}</td></tr><tr><th>Location</th><td>${E(m.location)}</td></tr><tr><th>Attendance</th><td>${Number(m.attendance).toLocaleString()}</td></tr><tr><th>Referee</th><td>${E(m.referee) || "—"}</td></tr><tr><th>Kick-off</th><td>${E(m.kickoff)}</td></tr><tr><th>Match ID</th><td>${m.id}</td></tr></table></div></details>`;
  }
  const tabs = [
    ["home", "Overview"],
    ["seasons", "Seasons"],
    ["teams", "Teams"],
    ["grounds", "Teams & Grounds"],
    ["players", "All Players"],
    ["youth", "Youth"],
    ["other", "Other Games"],
    ["records", "Records"],
    ["stats", "Statistics"],
    ["add", "＋ Add Match"],
  ];
  $("nav").innerHTML = tabs
    .map(
      (x, i) =>
        `<button class="${i === 0 ? "on " : ""}${x[0] === "add" ? "add" : ""}" data-t="${x[0]}">${x[1]}</button>`,
    )
    .join("");
  $("main").innerHTML = tabs
    .map((x) => `<section id="${x[0]}" class="${x[0] === "home" ? "" : "hide"}"></section>`)
    .join("");
  function tab(x) {
    $("nav")
      .querySelectorAll("button")
      .forEach((b) => b.classList.toggle("on", b.dataset.t === x));
    document.querySelectorAll("main>section").forEach((s) => s.classList.toggle("hide", s.id !== x));
  }
  $("nav").onclick = (e) => {
    let b = e.target.closest("button");
    if (b) tab(b.dataset.t);
  };
  function overview() {
    return `<h2>Overview</h2><div class="cards">${[
      [senior.length, "Senior matches"],
      [DB.players.length, "Players"],
      [DB.teams.length, "Teams"],
      [DB.grounds.filter((g) => g.visited).length + "/92", "Grounds"],
      [DB.matches.length, "All matches"],
    ]
      .map((x) => `<div class="card"><div class="big">${x[0]}</div>${x[1]}</div>`)
      .join(
        "",
      )}</div><h2>Recent Coventry senior matches</h2>${senior.slice(0, 5).map(card).join("")}<p class="meta">Data updated ${E(DB.built || "")}${DB.source ? " from " + E(DB.source) : ""} · latest match ${E(DB.matches[0]?.date)}</p>`;
  }
  $("home").innerHTML = overview();
  $("seasons").innerHTML =
    `<div class="layout"><aside class="side">${seasons.map((s) => `<button data-season="${s}">${s}</button>`).join("")}</aside><div id="seasonBody"></div></div>`;
  function season(s) {
    $("seasons")
      .querySelectorAll("[data-season]")
      .forEach((b) => b.classList.toggle("on", b.dataset.season === s));
    $("seasonBody").innerHTML =
      `<h2>${s} Season</h2>` +
      senior
        .filter((m) => m.season === s)
        .map(card)
        .join("");
  }
  $("seasons").onclick = (e) => {
    let b = e.target.closest("[data-season]");
    if (b) season(b.dataset.season);
  };
  season(seasons[0]);
  $("teams").innerHTML =
    '<h2>Teams Seen</h2><div class="tools"><input id="tq" placeholder="Search team"><select id="td"><option value="">All divisions</option></select></div><div class="master"><div id="tt"></div><aside id="tp" class="profile">Click a team.</aside></div>';
  $("td").innerHTML += [...new Set(DB.teams.map((x) => x.league))]
    .sort()
    .map((x) => `<option>${E(x)}</option>`)
    .join("");
  function teams() {
    let q = $("tq").value.toLowerCase(),
      d = $("td").value,
      a = DB.teams.filter((t) => (!q || t.team.toLowerCase().includes(q)) && (!d || t.league === d));
    $("tt").innerHTML = T(
      ["Team", "Division", "Apps", "H2H", "W", "D", "L", "GF", "GA"],
      a.map(
        (t) =>
          `<tr data-team="${E(t.team)}"><td>${E(t.team)}</td><td>${E(t.league)}</td><td>${t.apps}</td><td>${t.h2h}</td><td>${t.w}</td><td>${t.d}</td><td>${t.l}</td><td>${t.gf}</td><td>${t.ga}</td></tr>`,
      ),
    );
    sort($("tt"));
  }
  $("tq").oninput = teams;
  $("td").onchange = teams;
  $("tt").onclick = (e) => {
    let r = e.target.closest("tr");
    if (!r?.dataset.team) return;
    let t = DB.teams.find((x) => x.team === r.dataset.team),
      ms = DB.matches.filter((m) => m.home === t.team || m.away === t.team);
    $("tp").innerHTML =
      `<h2>${E(t.team)}</h2><p>W${t.w} D${t.d} L${t.l} · ${t.gf}–${t.ga}</p>${ms.map((m) => `<p><a href="#${m.id}">${E(m.date)} · ${E(m.home)} ${m.hs}–${m.as} ${E(m.away)}</a></p>`).join("")}`;
  };
  teams();
  $("grounds").innerHTML =
    `<h2>Teams & Grounds</h2>${groundProgress()}<div class="tabs"><button class="on" data-g="clubs">Clubs</button><button data-g="grounds">Grounds</button><button data-g="historic">Historic</button><button data-g="upcoming">Upcoming</button></div><div id="gb"></div>`;
  function groundProgress() {
    let total = DB.grounds.length,
      done = DB.grounds.filter((g) => g.visited).length,
      rows = DB.clubrows.filter((c) => c.club !== "Coventry City"),
      ha = rows.filter((c) => c.h && c.a).length,
      pct = (a, b) => (b ? Math.round((1000 * a) / b) / 10 : 0);
    return `<h3>${total} Grounds · ${done}/${total}</h3><div class="progress"><div class="fill blue" style="width:${pct(done, total)}%">${done} / ${total} Grounds Complete</div></div><h3>Home & Away · ${ha}/${rows.length}</h3><div class="progress"><div class="fill green" style="width:${pct(ha, rows.length)}%">${ha} / ${rows.length} Complete</div></div>`;
  }
  function gview(v) {
    if (v === "clubs")
      $("gb").innerHTML =
        '<div class="league-grid">' +
        ["Premier League", "Championship", "League One", "League Two"]
          .map(
            (l) =>
              `<section><h3>${l}</h3>${T(
                ["Club", "H", "A", "Ground"],
                DB.clubrows
                  .filter((c) => c.league === l)
                  .map(
                    (c) =>
                      `<tr><td>${E(c.club)}</td><td>${c.h ? "✓" : "✕"}</td><td>${c.a ? "✓" : "✕"}</td><td>${c.g ? "✓" : "✕"}</td></tr>`,
                  ),
              )}</section>`,
          )
          .join("") +
        "</div>";
    else if (v === "grounds")
      $("gb").innerHTML = T(
        ["Club", "Ground", "City", "Capacity", "Visits"],
        DB.grounds.map(
          (g) =>
            `<tr><td>${E(g.club)}</td><td>${E(g.stadium)}</td><td>${E(g.city)}</td><td>${Number(g.capacity).toLocaleString()}</td><td>${g.visits}</td></tr>`,
        ),
      );
    else if (v === "historic")
      $("gb").innerHTML = DB.historic
        .map((x) => `<div class="panel"><h3>${E(x.ground)}</h3><p>${E(x.status)} · ${E(x.visits)}</p></div>`)
        .join("");
    else
      $("gb").innerHTML = T(
        ["Date", "Opponent", "Ground", "Status"],
        DB.upcoming.map(
          (x) =>
            `<tr><td>${E(x.date)}</td><td>${E(x.opp)}</td><td>${E(x.ground)}</td><td>${x.visited ? "Visited" : "New ground"}</td></tr>`,
        ),
      );
    sort($("gb"));
  }
  $("grounds").onclick = (e) => {
    let b = e.target.closest("[data-g]");
    if (b) (gview(b.dataset.g), onTab($("grounds"), "data-g", b.dataset.g));
  };
  gview("clubs");
  let pf = "all";
  $("players").innerHTML =
    '<h2>All Players Seen</h2><div class="filters"><button class="on" data-pf="all">All</button><button data-pf="cov">Coventry</button><button data-pf="opp">Opposition</button><button data-pf="both">Both</button></div><div class="tools"><input id="pq" placeholder="Search player"></div><div class="master"><div id="pt"></div><aside id="pp" class="profile">Click a player.</aside></div>';
  function played(p) {
    return (
      p.cov.filter((x) => x.role !== "Unused substitute").length +
      p.opp.filter((x) => !String(x.role).includes("Unused")).length
    );
  }
  function players() {
    let q = $("pq").value.toLowerCase(),
      a = DB.players.filter(
        (p) =>
          (!q || p.name.toLowerCase().includes(q)) &&
          (pf === "all" ||
            (pf === "cov" && p.cov.length) ||
            (pf === "opp" && p.opp.length) ||
            (pf === "both" && p.cov.length && p.opp.length)),
      );
    a.sort((x, y) => played(y) - played(x));
    $("pt").innerHTML = T(
      ["Player", "Games played", "Coventry", "Opposition", "Goals"],
      a.map(
        (p) =>
          `<tr data-p="${E(p.name)}"><td>${E(p.name)}</td><td>${played(p)}</td><td>${p.cov.filter((x) => x.role !== "Unused substitute").length}</td><td>${p.opp.filter((x) => !String(x.role).includes("Unused")).length}</td><td>${p.goals.length}</td></tr>`,
      ),
    );
    sort($("pt"));
  }
  $("pq").oninput = players;
  $("players").onclick = (e) => {
    let f = e.target.closest("[data-pf]");
    if (f) {
      pf = f.dataset.pf;
      $("players")
        .querySelectorAll("[data-pf]")
        .forEach((x) => x.classList.toggle("on", x === f));
      players();
      return;
    }
    let r = e.target.closest("tr");
    if (r?.dataset.p) showPlayer(r.dataset.p);
  };
  function showPlayer(n) {
    let p = DB.players.find((x) => x.name === n);
    $("pp").innerHTML =
      `<h2>${E(p.name)}</h2><p>${played(p)} games played</p><h3>Goals I've seen</h3>${p.goals.map((g) => `<p><a href="#${g.id}">⚽ ${E(g.date)} · ${E(g.team)} v ${E(g.opp)} · ${E(g.min)}′</a></p>`).join("") || "<p>None.</p>"}<h3>Coventry games</h3>${p.cov.map((x) => `<p><a href="#${x.id}">${E(x.date)} · ${E(x.opp)} · ${E(x.role)}</a></p>`).join("")}<h3>Other appearances</h3>${p.opp.map((x) => `<p><a href="#${x.id}">${E(x.date)} · ${E(x.team)} v ${E(x.opp)} · ${E(x.role)}</a></p>`).join("")}`;
  }
  players();
  $("youth").innerHTML = "<h2>Youth Games</h2>" + youth.map(card).join("");
  $("other").innerHTML = "<h2>Other Games</h2>" + other.map(card).join("");
  function records(v = "headline") {
    let wins = senior.filter((m) => m.wdl === "W"),
      losses = senior.filter((m) => m.wdl === "L"),
      big = [...wins].sort((a, b) => +b.cg - +b.og - (+a.cg - +a.og))[0],
      loss = [...losses].sort((a, b) => +b.og - +b.cg - (+a.og - +a.cg))[0],
      high = [...senior].sort((a, b) => +b.hs + +b.as - (+a.hs + +a.as))[0],
      ahi = [...senior].sort((a, b) => +b.attendance - +a.attendance)[0],
      alo = [...senior].filter((m) => +m.attendance).sort((a, b) => +a.attendance - +b.attendance)[0],
      top = [...DB.players].sort((a, b) => played(b) - played(a))[0],
      tg = [...DB.players].sort((a, b) => b.goals.length - a.goals.length)[0];
    if (v === "headline")
      $("recordBody").innerHTML =
        '<div class="records">' +
        [
          [
            "Biggest win",
            big,
            `${big.home} ${big.hs}–${big.as} ${big.away}`,
            `${big.date} · ${big.competition}`,
          ],
          [
            "Biggest loss",
            loss,
            `${loss.home} ${loss.hs}–${loss.as} ${loss.away}`,
            `${loss.date} · ${loss.competition}`,
          ],
          [
            "Highest scoring",
            high,
            `${high.home} ${high.hs}–${high.as} ${high.away}`,
            `${high.date} · ${high.competition}`,
          ],
          [
            "Highest attendance",
            ahi,
            Number(ahi.attendance).toLocaleString(),
            `${ahi.home} v ${ahi.away}<br>${ahi.stadium} · ${ahi.date}`,
          ],
          [
            "Lowest attendance",
            alo,
            Number(alo.attendance).toLocaleString(),
            `${alo.home} v ${alo.away}<br>${alo.stadium} · ${alo.date}`,
          ],
          ["Most watched player", null, top.name, `${played(top)} games played`],
          ["Most goals witnessed", null, tg.name, `${tg.goals.length} goals`],
        ]
          .map(
            (x) =>
              `<div class="record"><h3>${x[0]}</h3><p>${x[1] ? `<a href="#${x[1].id}">${E(x[2])}</a>` : E(x[2])}<span class="meta">${x[3]}</span></p></div>`,
          )
          .join("") +
        "</div>";
    else if (v === "players")
      $("recordBody").innerHTML =
        "<h3>Appearance records</h3>" +
        T(
          ["Record", "Player", "Games played"],
          [
            ["Most watched", top, played(top)],
            [
              "Most games against Coventry",
              [...DB.players].sort((a, b) => b.opp.length - a.opp.length)[0],
              [...DB.players].sort((a, b) => b.opp.length - a.opp.length)[0].opp.length,
            ],
          ].map((x) => `<tr><td>${x[0]}</td><td>${E(x[1].name)}</td><td>${x[2]}</td></tr>`),
        ) +
        "<h3>Goal records</h3>" +
        T(
          ["Record", "Player", "Goals"],
          [
            ["Most goals witnessed", tg, tg.goals.length],
            [
              "Highest-scoring opposition player",
              [...DB.players]
                .filter((p) => p.opp.length)
                .sort(
                  (a, b) =>
                    b.goals.filter((g) => g.team !== "Coventry City").length -
                    a.goals.filter((g) => g.team !== "Coventry City").length,
                )[0],
              0,
            ],
          ].map(
            (x) =>
              `<tr><td>${x[0]}</td><td>${E(x[1].name)}</td><td>${x[0].includes("opposition") ? x[1].goals.filter((g) => g.team !== "Coventry City").length : x[2]}</td></tr>`,
          ),
        );
    else $("recordBody").innerHTML = moreRecords(v);
    onTab($("records"), "data-r", v);
    sort($("recordBody"));
  }
  // ---- Extra Records and Statistics tabs, all worked out from DB.matches ----
  const byDate = (a, b) => (a.iso < b.iso ? -1 : a.iso > b.iso ? 1 : a.id < b.id ? -1 : 1);
  const chrono = [...DB.matches].sort(byDate),
    seniorAsc = chrono.filter((m) => m.category === "Coventry City game"),
    country = (m) =>
      String(m.location || "")
        .split(",")
        .pop()
        .trim() || "Unknown",
    num = (x) => Number(x || 0).toLocaleString(),
    line = (m) => `${m.home} ${m.hs}–${m.as} ${m.away}`,
    mlink = (m, t) => (m ? `<a href="#${m.id}">${E(t ?? line(m))}</a>` : "—"),
    pct = (a, b) => (b ? Math.round((100 * a) / b) + "%" : "—");
  // item with the highest score (the most recent one wins ties, as on the Headline tab)
  function best(list, score, filter = () => true) {
    let top = null,
      s = -Infinity;
    for (let x of list) if (filter(x) && score(x) >= s) ((s = score(x)), (top = x));
    return top;
  }
  // competition names grouped the way the workbook's Competition Analysis does
  function compName(m) {
    let c = String(m.competition || "");
    c = { "League Cup": "EFL Cup", "Football League Trophy": "EFL Trophy" }[c] || c;
    if (/play-?off/i.test(m.round || "") && ["Championship", "League One", "League Two"].includes(c))
      c += " Play-offs";
    return c;
  }
  const dayNo = (m) => Date.parse(m.iso) / 864e5;
  function tally(ms) {
    let r = { g: ms.length, w: 0, d: 0, l: 0, gf: 0, ga: 0 };
    ms.forEach((m) => {
      r[m.wdl === "W" ? "w" : m.wdl === "D" ? "d" : "l"]++;
      r.gf += +m.cg;
      r.ga += +m.og;
    });
    r.pct = r.g ? r.w / r.g : 0;
    return r;
  }
  function group(ms, key) {
    let g = new Map();
    ms.forEach((m) => {
      let k = key(m);
      if (!g.has(k)) g.set(k, []);
      g.get(k).push(m);
    });
    return g;
  }
  function cards(list) {
    return (
      '<div class="records">' +
      list
        .filter((x) => x[1] !== null && x[1] !== undefined)
        .map(
          (x) =>
            `<div class="record"><h3>${x[0]}</h3><p>${x[1]}<span class="meta">${x[2] || ""}</span></p></div>`,
        )
        .join("") +
      "</div>"
    );
  }
  const when = (m) => `${E(m.date)} · ${E(m.competition)}`;
  const matchCard = (title, m, extra) => [
    title,
    m ? mlink(m) : null,
    m ? (extra ? extra + " · " : "") + when(m) : "",
  ];
  const covMargin = (m) => +m.cg - +m.og;
  const opponents = [...group(seniorAsc, (m) => m.opponent)].map(([t, ms]) => ({ t, ms, ...tally(ms) }));
  const seasonRows = seasons.map((s) => ({ s, ...tally(senior.filter((m) => m.season === s)) }));
  const teamRow = (o) =>
    `<tr><td>${E(o.t)}</td><td>${o.g}</td><td>${o.w}</td><td>${o.d}</td><td>${o.l}</td><td>${o.gf}</td><td>${o.ga}</td><td>${pct(o.w, o.g)}</td></tr>`;
  const RECORD_HEAD = ["", "Games", "W", "D", "L", "GF", "GA", "Win %"];

  function moreRecords(v) {
    if (v === "matches") {
      let wins = seniorAsc.filter((m) => m.wdl === "W"),
        top10 = [...wins].sort((a, b) => covMargin(b) - covMargin(a) || +b.cg - +a.cg).slice(0, 10);
      return (
        cards([
          matchCard(
            "Biggest home win",
            best(wins, covMargin, (m) => m.home === "Coventry City"),
          ),
          matchCard(
            "Biggest away win",
            best(wins, covMargin, (m) => m.away === "Coventry City"),
          ),
          matchCard(
            "Heaviest defeat",
            best(
              seniorAsc,
              (m) => -covMargin(m),
              (m) => m.wdl === "L",
            ),
          ),
          matchCard(
            "Highest-scoring game",
            best(seniorAsc, (m) => +m.hs + +m.as),
          ),
          matchCard(
            "Highest-scoring draw",
            best(
              seniorAsc,
              (m) => +m.hs,
              (m) => m.wdl === "D",
            ),
          ),
          matchCard(
            "Most Coventry goals",
            best(seniorAsc, (m) => +m.cg),
          ),
          matchCard(
            "Longest trip (any game)",
            best(chrono, (m) => +m.miles),
            num(best(chrono, (m) => +m.miles)?.miles) + " miles round trip",
          ),
          matchCard(
            "Biggest crowd (any game)",
            best(chrono, (m) => +m.attendance),
            num(best(chrono, (m) => +m.attendance)?.attendance),
          ),
          matchCard(
            "Most cards in a game",
            best(seniorAsc, (m) => m.events.filter((e) => e.icon !== "⚽").length),
            best(seniorAsc, (m) => m.events.filter((e) => e.icon !== "⚽").length)?.events.filter(
              (e) => e.icon !== "⚽",
            ).length + " cards",
          ),
        ]) +
        "<h3>Ten biggest wins</h3>" +
        T(
          ["Date", "Match", "Competition", "Margin"],
          top10.map(
            (m) =>
              `<tr><td>${E(m.date)}</td><td>${mlink(m)}</td><td>${E(m.competition)}</td><td>+${covMargin(m)}</td></tr>`,
          ),
        )
      );
    }
    if (v === "teams") {
      let min3 = (o) => o.g >= 3,
        mp = best(opponents, (o) => o.g),
        mw = best(opponents, (o) => o.w),
        ml = best(opponents, (o) => o.l),
        bw = best(opponents, (o) => o.pct * 1000 + o.g, min3),
        ww = best(opponents, (o) => -o.pct * 1000 + o.g, min3),
        gs = best(opponents, (o) => o.gf),
        unbeaten = best(
          opponents,
          (o) => o.g,
          (o) => o.l === 0,
        ),
        seen = [
          ...group(
            chrono
              .flatMap((m) => [m.home, m.away])
              .filter((t) => t !== "Coventry City")
              .map((t) => ({ t })),
            (x) => x.t,
          ),
        ].map(([t, a]) => ({ t, n: a.length })),
        ms = best(seen, (x) => x.n);
      return (
        cards([
          ["Most played opponent", E(mp.t), `${mp.g} games · W${mp.w} D${mp.d} L${mp.l}`],
          ["Most wins against", E(mw.t), `${mw.w} wins from ${mw.g}`],
          ["Most defeats against", E(ml.t), `${ml.l} defeats from ${ml.g}`],
          [
            "Best record (3+ games)",
            bw && E(bw.t),
            bw && `${pct(bw.w, bw.g)} won · W${bw.w} D${bw.d} L${bw.l}`,
          ],
          [
            "Worst record (3+ games)",
            ww && E(ww.t),
            ww && `${pct(ww.w, ww.g)} won · W${ww.w} D${ww.d} L${ww.l}`,
          ],
          ["Most goals scored against", E(gs.t), `${gs.gf} Coventry goals in ${gs.g} games`],
          [
            "Most games unbeaten against",
            unbeaten && E(unbeaten.t),
            unbeaten && `${unbeaten.g} games, never lost`,
          ],
          ["Most seen opposition team", E(ms.t), `${ms.n} games (any match)`],
        ]) +
        "<h3>Every opponent</h3>" +
        T(
          ["Opponent", ...RECORD_HEAD.slice(1)],
          [...opponents].sort((a, b) => b.g - a.g || a.t.localeCompare(b.t)).map(teamRow),
        )
      );
    }
    if (v === "grounds") {
      let g = [...group(chrono, (m) => m.stadium)].map(([s, ms]) => ({ s, ms, n: ms.length })),
        away = [
          ...group(
            seniorAsc.filter((m) => m.away === "Coventry City"),
            (m) => m.stadium,
          ),
        ].map(([s, ms]) => ({ s, ms, n: ms.length })),
        mv = best(g, (x) => x.n),
        ma = best(away, (x) => x.n),
        newest = best(g, (x) => dayNo(x.ms[0])),
        gaps = g.flatMap((x) =>
          x.ms.slice(1).map((m, i) => ({ s: x.s, a: x.ms[i], b: m, d: dayNo(m) - dayNo(x.ms[i]) })),
        ),
        gap = best(gaps, (x) => x.d),
        miles = chrono.reduce((a, m) => a + +m.miles, 0),
        crowd = best(g, (x) => Math.max(...x.ms.map((m) => +m.attendance || 0))),
        countries = new Set(chrono.map(country));
      return (
        cards([
          ["Grounds visited", g.length, `in ${countries.size} countries`],
          ["Estimated miles travelled", num(miles), `round trips for all ${chrono.length} games (estimate)`],
          [
            "Longest gap between visits",
            gap && E(gap.s),
            gap && `${num(gap.d)} days · ${mlink(gap.a, gap.a.date)} to ${mlink(gap.b, gap.b.date)}`,
          ],
          ["Most visited ground", E(mv.s), `${mv.n} games`],
          ["Most visited away ground", ma && E(ma.s), ma && `${ma.n} Coventry away games`],
          ["Newest ground", E(newest.s), `first visit ${mlink(newest.ms[0], newest.ms[0].date)}`],
          ["First ground", E(chrono[0].stadium), mlink(chrono[0], chrono[0].date)],
          [
            "Biggest crowd at a ground",
            E(crowd.s),
            num(Math.max(...crowd.ms.map((m) => +m.attendance || 0))),
          ],
        ]) +
        "<h3>Every ground</h3>" +
        T(
          ["Ground", "Location", "Games", "First visit", "Last visit"],
          [...g]
            .sort((a, b) => b.n - a.n || a.s.localeCompare(b.s))
            .map(
              (x) =>
                `<tr><td>${E(x.s)}</td><td>${E(x.ms[0].location)}</td><td>${x.n}</td><td>${mlink(x.ms[0], x.ms[0].date)}</td><td>${mlink(x.ms[x.n - 1], x.ms[x.n - 1].date)}</td></tr>`,
            ),
        )
      );
    }
    if (v === "seasons") {
      let full = seasonRows.filter((r) => r.g >= 10),
        mg = best(seasonRows, (r) => r.g),
        mw = best(seasonRows, (r) => r.w),
        bp = best(full, (r) => r.pct),
        mgf = best(seasonRows, (r) => r.gf),
        ml = best(seasonRows, (r) => r.l),
        lc = best(full, (r) => -r.ga / r.g);
      return (
        cards([
          ["Most games in a season", mg.s, `${mg.g} games`],
          ["Most wins in a season", mw.s, `${mw.w} wins from ${mw.g}`],
          ["Best win rate (10+ games)", bp && bp.s, bp && `${pct(bp.w, bp.g)} · W${bp.w} D${bp.d} L${bp.l}`],
          ["Most Coventry goals seen", mgf.s, `${mgf.gf} goals in ${mgf.g} games`],
          ["Meanest defence (10+ games)", lc && lc.s, lc && `${lc.ga} conceded in ${lc.g} games`],
          ["Most defeats in a season", ml.s, `${ml.l} defeats from ${ml.g}`],
        ]) +
        "<h3>Season by season</h3>" +
        T(
          ["Season", ...RECORD_HEAD.slice(1)],
          seasonRows.map((r) => teamRow({ ...r, t: r.s })),
        )
      );
    }
    if (v === "milestones") {
      let rows = [],
        add = (label, m) => m && rows.push([label, m]);
      [1, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500].forEach((n) =>
        add(`${n === 1 ? "First" : n + "th"} match (any game)`, chrono[n - 1]),
      );
      [1, 50, 100, 150, 200, 250, 300, 350, 400].forEach((n) =>
        add(`${n === 1 ? "First" : n + "th"} Coventry senior match`, seniorAsc[n - 1]),
      );
      add(
        "First Coventry away game",
        seniorAsc.find((m) => m.away === "Coventry City"),
      );
      add(
        "First Coventry win",
        seniorAsc.find((m) => m.wdl === "W"),
      );
      add(
        "First game abroad",
        chrono.find((m) => !["England", "Wales", "Scotland"].includes(country(m))),
      );
      add(
        "First youth game",
        chrono.find((m) => m.category === "Coventry Youth"),
      );
      let goals = 0;
      const marks = [1, 100, 250, 500, 750, 1000];
      seniorAsc.forEach((m) => {
        let before = goals;
        goals += +m.cg;
        marks
          .filter((k) => before < k && goals >= k)
          .forEach((k) => add(`${k === 1 ? "First" : k + "th"} Coventry goal seen`, m));
      });
      rows.sort((a, b) => byDate(a[1], b[1]));
      return T(
        ["Milestone", "Date", "Match", "Competition"],
        rows.map(
          ([l, m]) =>
            `<tr><td>${l}</td><td>${E(m.date)}</td><td>${mlink(m)}</td><td>${E(m.competition)}</td></tr>`,
        ),
      );
    }
    return "";
  }

  function goalCards() {
    let ev = [];
    seniorAsc.forEach((m) =>
      m.events
        .filter((e) => e.icon === "⚽")
        .forEach((e) => ev.push({ ...e, m, cov: e.team === "Coventry City" })),
    );
    let cov = ev.filter((e) => e.cov),
      opp = ev.filter((e) => !e.cov),
      timed = ev.filter((e) => e.min !== ""),
      fastMk = Math.min(...timed.map((e) => mk(e.min))),
      lateMk = Math.max(...timed.map((e) => mk(e.min))),
      fast = timed.filter((e) => mk(e.min) === fastMk),
      late = timed.filter((e) => mk(e.min) === lateMk),
      hauls = [
        ...group(
          ev.filter((e) => !e.og),
          (e) => e.m.id + "|" + e.player,
        ),
      ].map(([k, a]) => ({ a, n: a.length })),
      haul = best(hauls, (x) => x.n),
      who = (e) => `${E(e.player)} (${E(e.team)}) · ${mlink(e.m, e.m.date)}`;
    return (
      `<p class="meta">Coventry senior games only, as in the workbook's Goal Analysis.</p>` +
      cards([
        ["Goals seen", ev.length, `${cov.length} Coventry · ${opp.length} opposition`],
        [
          "Penalties",
          ev.filter((e) => e.pen).length,
          `${cov.filter((e) => e.pen).length} Coventry · ${opp.filter((e) => e.pen).length} opposition`,
        ],
        [
          "Own goals",
          ev.filter((e) => e.og).length,
          `${cov.filter((e) => e.og).length} in Coventry's favour · ${opp.filter((e) => e.og).length} in the opposition's`,
        ],
        [
          "Fastest goal",
          fast.length ? `${E(fast[0].min)}′${fast.length > 1 ? ` (${fast.length} goals)` : ""}` : null,
          fast.map(who).join("<br>"),
        ],
        [
          "Latest goal",
          late.length ? `${E(late[0].min)}′${late.length > 1 ? ` (${late.length} goals)` : ""}` : null,
          late.map(who).join("<br>"),
        ],
        [
          "Most goals by one player in a game",
          haul && `${E(haul.a[0].player)} — ${haul.n}`,
          haul && mlink(haul.a[0].m),
        ],
      ]) +
      "<h3>Scorers (all games attended)</h3>"
    );
  }
  function moreStats(v) {
    if (v === "competitions")
      return T(
        ["Competition", ...RECORD_HEAD.slice(1)],
        [...group(seniorAsc, compName)]
          .map(([c, ms]) => ({ t: c, ...tally(ms) }))
          .sort((a, b) => b.g - a.g)
          .map(teamRow),
      );
    if (v === "grounds") {
      let g = [...group(chrono, (m) => m.stadium)].map(([s, ms]) => {
        let cov = ms.filter((m) => m.category === "Coventry City game"),
          t = tally(cov),
          att = ms.filter((m) => +m.attendance);
        return `<tr><td>${E(s)}</td><td>${E(country(ms[0]))}</td><td>${ms.length}</td><td>${cov.length ? `${t.w}-${t.d}-${t.l}` : "—"}</td><td>${ms.reduce((a, m) => a + +m.hs + +m.as, 0)}</td><td>${att.length ? num(Math.round(att.reduce((a, m) => a + +m.attendance, 0) / att.length)) : "—"}</td><td>${num(ms[0].miles)}</td></tr>`;
      });
      return T(
        ["Ground", "Country", "Games", "Coventry W-D-L", "Goals seen", "Avg crowd", "Round trip (miles)"],
        g,
      );
    }
    if (v === "other") {
      let o = chrono.filter((m) => m.category === "Other"),
        goals = o.reduce((a, m) => a + +m.hs + +m.as, 0),
        byC = [...group(o, country)];
      return (
        `<div class="cards">${[
          [o.length, "Other games"],
          [byC.length, "Countries"],
          [new Set(o.map((m) => m.stadium)).size, "Grounds"],
          [goals, "Goals seen"],
          [o.length ? (goals / o.length).toFixed(2) : "—", "Goals per game"],
        ]
          .map((x) => `<div class="card"><div class="big">${x[0]}</div>${x[1]}</div>`)
          .join("")}</div>` +
        T(
          ["Country", "Games", "Grounds", "Goals", "Competitions", "Latest"],
          byC
            .sort((a, b) => b[1].length - a[1].length)
            .map(
              ([c, ms]) =>
                `<tr><td>${flag(ms[0].hc)}${E(c)}</td><td>${ms.length}</td><td>${new Set(ms.map((m) => m.stadium)).size}</td><td>${ms.reduce((a, m) => a + +m.hs + +m.as, 0)}</td><td>${E([...new Set(ms.map((m) => m.competition))].join(", "))}</td><td>${mlink(ms[ms.length - 1], ms[ms.length - 1].date)}</td></tr>`,
            ),
        )
      );
    }
    return "";
  }
  // highlight the chosen tab button
  function onTab(root, attr, v) {
    root.querySelectorAll(`[${attr}]`).forEach((b) => b.classList.toggle("on", b.getAttribute(attr) === v));
  }
  $("records").innerHTML =
    '<h2>Records</h2><div class="tabs"><button class="on" data-r="headline">Headline</button><button data-r="matches">Matches</button><button data-r="players">Players</button><button data-r="teams">Teams</button><button data-r="grounds">Grounds</button><button data-r="seasons">Seasons</button><button data-r="milestones">Milestones</button></div><div id="recordBody"></div>';
  $("records").onclick = (e) => {
    let b = e.target.closest("[data-r]");
    if (b) records(b.dataset.r);
  };
  records();
  $("stats").innerHTML =
    '<h2>Statistics</h2><div class="tabs"><button class="on" data-s="overview">Overview</button><button data-s="seasons">Seasons</button><button data-s="players">Players</button><button data-s="teams">Teams</button><button data-s="goals">Goals</button><button data-s="competitions">Competitions</button><button data-s="grounds">Grounds</button><button data-s="other">Other Games</button></div><div id="statBody"></div>';
  function stats(v = "overview") {
    if (v === "overview") $("statBody").innerHTML = overview();
    else if (v === "seasons")
      $("statBody").innerHTML = T(
        ["Season", ...RECORD_HEAD.slice(1)],
        seasonRows.map((r) => teamRow({ ...r, t: r.s })),
      );
    else if (v === "players")
      $("statBody").innerHTML = T(
        ["Player", "Games played", "Goals"],
        [...DB.players]
          .sort((a, b) => played(b) - played(a))
          .map((p) => `<tr><td>${E(p.name)}</td><td>${played(p)}</td><td>${p.goals.length}</td></tr>`),
      );
    else if (v === "teams")
      $("statBody").innerHTML = T(
        ["Team", "Apps", "W", "D", "L", "GF", "GA"],
        DB.teams.map(
          (t) =>
            `<tr><td>${E(t.team)}</td><td>${t.apps}</td><td>${t.w}</td><td>${t.d}</td><td>${t.l}</td><td>${t.gf}</td><td>${t.ga}</td></tr>`,
        ),
      );
    else if (v === "goals")
      $("statBody").innerHTML =
        goalCards() +
        T(
          ["Player", "Goals"],
          DB.players
            .filter((p) => p.goals.length)
            .sort((a, b) => b.goals.length - a.goals.length)
            .map((p) => `<tr><td>${E(p.name)}</td><td>${p.goals.length}</td></tr>`),
        );
    else $("statBody").innerHTML = moreStats(v);
    onTab($("stats"), "data-s", v);
    sort($("statBody"));
  }
  $("stats").onclick = (e) => {
    let b = e.target.closest("[data-s]");
    if (b) stats(b.dataset.s);
  };
  stats();
  let next = Math.max(...DB.matches.map((m) => +m.id.slice(-6))) + 1;
  $("add").innerHTML =
    `<h2>＋ Add Match</h2><p class="meta">This builds a checked summary of a match. To add it to the site, add the match to the workbook (Visit Log and the event/line-up sheets), then run <code>scripts/build_data.py</code> and commit <code>data/football.json</code>.</p><div class="entry"><div class="entry-grid"><label>Match ID</label><input id="aid" readonly value="MATCH-${String(next).padStart(6, "0")}"><label>Category</label><select id="acat"><option>Coventry City game</option><option>Coventry Youth</option><option>Other</option></select><label>Date</label><input id="adate" type="date"><label>Kick-off</label><input id="akick" type="time"><label>Home team</label><input id="ahome"><label>Away team</label><input id="aaway"><label>Home score</label><input id="ahs" type="number"><label>Away score</label><input id="aas" type="number"><label>Competition</label><input id="acomp"><label>Round / Stage</label><input id="around"><label>Ground</label><input id="aground"><label>Location</label><input id="aloc"></div><h3>Goals</h3><textarea id="agoals" rows="5" placeholder="Team | Scorer | Minute | Penalty Yes/No | Own Goal Yes/No"></textarea><h3>Cards</h3><textarea id="acards" rows="5" placeholder="Team | Player | Minute | Card type"></textarea><h3>Home lineup</h3><textarea id="ahxi" rows="6" placeholder="Player | Starter/Used Substitute/Unused Substitute | On minute | Off minute"></textarea><h3>Away lineup</h3><textarea id="aaxi" rows="6" placeholder="Player | Starter/Used Substitute/Unused Substitute | On minute | Off minute"></textarea><div id="aval" class="valid">Complete required fields.</div><button id="build" type="button">Build validated package</button><pre id="package"></pre></div>`;
  function lines(x) {
    return x
      .split(/\n/)
      .map((x) => x.trim())
      .filter(Boolean)
      .map((x) => x.split("|").map((y) => y.trim()));
  }
  $("build").onclick = () => {
    let goals = lines($("agoals").value),
      ok =
        [
          $("adate").value,
          $("ahome").value,
          $("aaway").value,
          $("ahs").value,
          $("aas").value,
          $("acomp").value,
          $("aground").value,
        ].every(Boolean) &&
        goals.filter((x) => x[0] === $("ahome").value).length === +$("ahs").value &&
        goals.filter((x) => x[0] === $("aaway").value).length === +$("aas").value;
    $("aval").className = "valid " + (ok ? "ready" : "bad");
    $("aval").textContent = ok ? "READY TO IMPORT ✅" : "CHECK ENTRY";
    if (ok)
      $("package").textContent = JSON.stringify(
        {
          matchId: $("aid").value,
          validationStatus: "READY_TO_IMPORT",
          match: {
            category: $("acat").value,
            date: $("adate").value,
            kickoff: $("akick").value,
            homeTeam: $("ahome").value,
            awayTeam: $("aaway").value,
            homeScore: +$("ahs").value,
            awayScore: +$("aas").value,
            competition: $("acomp").value,
            round: $("around").value,
            ground: $("aground").value,
            location: $("aloc").value,
          },
          goals,
          cards: lines($("acards").value),
          homePlayers: lines($("ahxi").value),
          awayPlayers: lines($("aaxi").value),
        },
        null,
        2,
      );
  };
  document.addEventListener("click", (e) => {
    let p = e.target.closest("[data-player]");
    if (p) {
      tab("players");
      $("pq").value = p.dataset.player;
      players();
      setTimeout(() => showPlayer(p.dataset.player), 20);
      return;
    }
    let a = e.target.closest('a[href^="#MATCH-"]');
    if (a && openMatch(a.getAttribute("href").slice(1))) e.preventDefault();
  });
  // Open any match by its ID, wherever it lives (its season, Youth or Other Games),
  // so match links from teams, players and records always land on the right card.
  function openMatch(id) {
    let m = DB.matches.find((x) => x.id === id);
    if (!m) return false;
    let sec =
      m.category === "Coventry City game" ? "seasons" : m.category === "Coventry Youth" ? "youth" : "other";
    if (sec === "seasons") season(m.season);
    tab(sec);
    let d = $(sec).querySelector(`[id="${id}"]`);
    if (!d) return false;
    d.open = true;
    history.replaceState(null, "", "#" + id);
    setTimeout(() => d.scrollIntoView({ behavior: "smooth", block: "center" }), 20);
    return true;
  }
  if (location.hash.startsWith("#MATCH-")) openMatch(location.hash.slice(1));
}
$("main").innerHTML = "<p>Loading match data…</p>";
fetch("data/football.json", { cache: "no-cache" })
  .then((r) => {
    if (!r.ok) throw new Error(r.status + " " + r.statusText);
    return r.json();
  })
  .then((d) => {
    DB = d;
    start();
  })
  .catch((err) => {
    $("main").innerHTML =
      `<h2>Could not load data/football.json</h2><p>${E(err.message)}</p><p class="meta">If you opened index.html straight from your computer, run a local server instead (for example <code>python -m http.server</code> in this folder) and open http://localhost:8000.</p>`;
  });
