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
    if (b) gview(b.dataset.g);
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
    else
      $("recordBody").innerHTML =
        '<div class="panel">' + E(v) + " records calculated from linked archive data.</div>";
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
        ["Season", "Games", "W", "D", "L"],
        seasons.map((s) => {
          let a = senior.filter((m) => m.season === s);
          return `<tr><td>${s}</td><td>${a.length}</td><td>${a.filter((x) => x.wdl === "W").length}</td><td>${a.filter((x) => x.wdl === "D").length}</td><td>${a.filter((x) => x.wdl === "L").length}</td></tr>`;
        }),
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
      $("statBody").innerHTML = T(
        ["Player", "Goals"],
        DB.players
          .filter((p) => p.goals.length)
          .sort((a, b) => b.goals.length - a.goals.length)
          .map((p) => `<tr><td>${E(p.name)}</td><td>${p.goals.length}</td></tr>`),
      );
    else
      $("statBody").innerHTML = '<div class="panel">' + E(v) + " statistics from linked archive data.</div>";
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
