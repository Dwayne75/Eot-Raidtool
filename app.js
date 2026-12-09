const CLASS_COLOR = {
  Warrior: "#C69B6D",
  Paladin: "#F48CBA",
  Hunter: "#AAD372",
  Rogue: "#FFF468",
  Priest: "#F4F4F4",
  Shaman: "#0070DD",
  Mage: "#3FC7EB",
  Warlock: "#8788EE",
  Druid: "#FF7C0A",
};

const PLAYERS = {
  recon: { name: "Recon (Sev)", char: "Sev Dawnfallen", cls: "Paladin", ilvl: 60.5, signed: "Tank", when: "Both nights" },
  fujiwara: { name: "Fujiwara", char: "Fujiwara Bunta", cls: "Warrior", ilvl: 59.1, signed: "Tank", when: "Both nights" },
  lightwaves: { name: "Lightwaves", char: "Lightwaves Deathsinger", cls: "Paladin", ilvl: 60.9, signed: "Healer", when: "Both nights" },
  voxfini: { name: "Voxfini", char: "Vox Fini", cls: "Paladin", ilvl: 60.8, signed: "Healer", when: "Both nights" },
  skrip: { name: "Skrip1NA", char: "Skripsteak Hollowhorn", cls: "Shaman", ilvl: 61.5, signed: "DPS", when: "Both nights" },
  gajj: { name: "Gajj", char: "Gajj Shadewalker", cls: "Priest", ilvl: 61.1, signed: "DPS", when: "Both nights" },
  zaiv: { name: "Zaiv", char: "Zaiv Zaladur", cls: "Warrior", ilvl: 60.2, signed: "DPS", when: "Both nights" },
  phil: { name: "Phil (Vilyarquen)", char: "Vilyarquen Rúmenel", cls: "Warrior", ilvl: 59.9, signed: "DPS", when: "Both nights" },
  rudius: { name: "Rudius", char: "Rudius Pudifoot", cls: "Paladin", ilvl: 59.5, signed: "DPS", when: "Both nights" },
  henry: { name: "Henryhiggins", char: "Henry Higginz", cls: "Rogue", ilvl: 58.8, signed: "DPS", when: "Both early nights" },
  zundak: { name: "Zundak Prowltusk", cls: "Warrior", ilvl: 58.4, signed: "Tank", when: "Both nights" },
  kain: { name: "Kain Blightborn", cls: "Paladin", ilvl: 57.7, signed: "Tank", when: "Both nights" },
  ultra: { name: "Ultra", char: "Ultra Healz", cls: "Priest", ilvl: 57.4, signed: "Healer", when: "Both nights" },
  arriane: { name: "Arriane Darkhært", cls: "Priest", ilvl: 56.9, signed: "Healer", when: "Both nights" },
  ashbourn: { name: "Ashbourn", char: "Ash Bourn", cls: "Hunter", ilvl: 58.9, signed: "DPS", when: "Night 1" },
  mysra: { name: "Mysra", char: "Mysra Neko", cls: "Hunter", ilvl: 58.4, signed: "DPS", when: "Both nights" },
  ploot: { name: "Ploot Zi", cls: "Paladin", ilvl: 57.5, signed: "DPS", when: "Night 1" },
  ashtar: { name: "Ashtar Darkhært", cls: "Warrior", ilvl: 55.6, signed: "Tank", when: "Both nights" },
  callow: { name: "Callow One", cls: "Druid", ilvl: 52.7, signed: "DPS", when: "Both nights" },
  vincent: { name: "Vincent S", cls: "Warlock", ilvl: null, signed: "DPS", when: "Both nights" },
  tiar: { name: "Tiar", char: "Grakka Shadowblade", cls: "Rogue", ilvl: 58.1, signed: "DPS", when: "Night 2" },
  stroodle: { name: "Stroodle", char: "Stroodle Swifthoof", cls: "Hunter", ilvl: 55.2, signed: "DPS", when: "Night 2 early, both late" },
  raika: { name: "Raika", char: "Raika Ironspine", cls: "Warrior", ilvl: 60.5, signed: "Tank", when: "Both nights" },
  tyliam: { name: "Tyliam Threapwood", cls: "Warrior", ilvl: 59.8, signed: "Tank", when: "Both nights" },
  cabilis: { name: "Cabilis East", cls: "Priest", ilvl: 61.9, signed: "Healer", when: "Both nights" },
  luddite: { name: "Luddite Embergrace", cls: "Priest", ilvl: 59.2, signed: "Healer", when: "Both nights" },
  vergolas: { name: "Vergolas", char: "Vergolas Greenleaf", cls: "Hunter", ilvl: 60.9, signed: "DPS", when: "Both nights" },
  lynara: { name: "Lynara", char: "Lynara Ashengale", cls: "Shaman", ilvl: 60.7, signed: "DPS", when: "Both nights" },
  grumpy: { name: "Grumpy", char: "Grumpy Grumpster", cls: "Warlock", ilvl: 59.4, signed: "DPS", when: "Both nights" },
  infernalz: { name: "Infernalz", char: "Mr Infernalz", cls: "Warlock", ilvl: 59.2, signed: "DPS", when: "Both nights" },
  wizzex: { name: "Wizzex", char: "Zulikdu Dunebark", cls: "Shaman", ilvl: 59.1, signed: "Healer", when: "Both nights" },
  radha: { name: "Radha", char: "Radha Keld", cls: "Warrior", ilvl: 58.4, signed: "Tank", when: "Both nights" },
  bash: { name: "Dr.Bash", char: "Bash Boulderhide", cls: "Warrior", ilvl: 55.2, signed: "Tank", when: "Both nights" },
  hrodgeir: { name: "Hrodgeir", char: "Alaran Dreadmar", cls: "Paladin", ilvl: 54.9, signed: "Tank", when: "Both nights" },
  lavache: { name: "lavache folle", cls: "Druid", ilvl: 58.2, signed: "Healer", when: "Both nights" },
  riven: { name: "Riven Ashveil", cls: "Priest", ilvl: 55.8, signed: "Healer", when: "Night 1" },
  diabla: { name: "Diabla (Snarls)", char: "Diabla Deadblade", cls: "Rogue", ilvl: 57.9, signed: "DPS", when: "Both nights" },
  vanilla: { name: "VanillaPudden", char: "Vanilla Pudden", cls: "Mage", ilvl: 57.2, signed: "DPS", when: "Both late nights" },
  dyzz: { name: "Dyzz", char: "Moist Pillows", cls: "Paladin", ilvl: 55.0, signed: "DPS", when: "Both nights" },
  hazard: { name: "Hazard", char: "Void Cheque", cls: "Warlock", ilvl: 55.0, signed: "DPS", when: "Both nights" },
  sukemoto: { name: "Sukemoto", char: "Sukemoto Vanishes", cls: "Rogue", ilvl: 54.4, signed: "DPS", when: "Both nights" },
  damomo: { name: "Damomo", char: "Damomo Purified", cls: "Priest", ilvl: 48.2, signed: "DPS", when: "Both nights" },
  dolabra: { name: "Dolabra Lothbrok", cls: "Shaman", ilvl: 59.1, signed: "Healer", when: "Night 2" },
  baelog: { name: "Baelog", char: "Baelog Lothbrok", cls: "Warrior", ilvl: 58.1, signed: "Tank", when: "Night 2" },
  benjaben: { name: "Benjaben", char: "Benjaben Silvo", cls: "Shaman", ilvl: 52.1, signed: "DPS", when: "Night 2" },
  jiana: { name: "Mastahtao", char: "Jiana Tuska", cls: "Priest", ilvl: 54.3, signed: "Healer", when: "Night 2" },
  kemplar: { name: "Kemplar", cls: "Mage", ilvl: null, signed: "DPS", when: "Both late nights" },
  tatum: { name: "Tatum Xoxo", cls: "Druid", ilvl: 53.0, signed: "Healer", when: "Tentative, both late nights" },
};

const GROUPS = [
  ["early1", "Early group 1"],
  ["early2", "Early group 2"],
  ["late1", "Late group 1"],
  ["late2", "Late group 2"],
];

const LANES = ["tank", "healer", "dps"];
const LANE_LABEL = { tank: "Tanks", healer: "Healers", dps: "DPS" };

function emptyBoard() {
  const board = { standby: [] };
  GROUPS.forEach(([id]) => {
    board[id] = { tank: [], healer: [], dps: [] };
  });
  return board;
}

function seed() {
  const n1 = emptyBoard();
  const n2 = emptyBoard();
  const put = (board, group, lane, ids) => { board[group][lane] = ids.slice(); };

  put(n1, "early1", "tank", ["recon", "fujiwara"]);
  put(n1, "early1", "healer", ["lightwaves", "voxfini"]);
  put(n1, "early1", "dps", ["skrip", "gajj", "zaiv", "phil", "rudius", "henry"]);
  put(n2, "early1", "tank", ["recon", "fujiwara"]);
  put(n2, "early1", "healer", ["lightwaves", "voxfini"]);
  put(n2, "early1", "dps", ["skrip", "gajj", "zaiv", "phil", "rudius", "henry"]);

  put(n1, "early2", "tank", ["zundak", "kain"]);
  put(n1, "early2", "healer", ["ultra", "arriane"]);
  put(n1, "early2", "dps", ["ashbourn", "mysra", "ploot", "ashtar", "callow", "vincent"]);
  put(n2, "early2", "tank", ["zundak", "kain"]);
  put(n2, "early2", "healer", ["ultra", "arriane"]);
  put(n2, "early2", "dps", ["tiar", "mysra", "stroodle", "ashtar", "callow", "vincent"]);

  put(n1, "late1", "tank", ["raika", "tyliam"]);
  put(n1, "late1", "healer", ["cabilis", "luddite"]);
  put(n1, "late1", "dps", ["vergolas", "lynara", "grumpy", "infernalz", "wizzex", "radha"]);
  put(n2, "late1", "tank", ["raika", "tyliam"]);
  put(n2, "late1", "healer", ["cabilis", "luddite"]);
  put(n2, "late1", "dps", ["vergolas", "lynara", "grumpy", "infernalz", "wizzex", "radha"]);

  put(n1, "late2", "tank", ["bash", "hrodgeir"]);
  put(n1, "late2", "healer", ["lavache", "riven"]);
  put(n1, "late2", "dps", ["diabla", "vanilla", "dyzz", "hazard", "sukemoto", "damomo"]);
  put(n2, "late2", "tank", ["bash", "hrodgeir"]);
  put(n2, "late2", "healer", ["lavache", "dolabra"]);
  put(n2, "late2", "dps", ["diabla", "vanilla", "dyzz", "hazard", "sukemoto", "damomo"]);

  const placed = (board) => {
    const ids = new Set(board.standby);
    GROUPS.forEach(([id]) => LANES.forEach((lane) => board[id][lane].forEach((pid) => ids.add(pid))));
    return ids;
  };
  const fillStandby = (board) => {
    const ids = placed(board);
    board.standby = Object.keys(PLAYERS)
      .filter((id) => !ids.has(id))
      .sort((a, b) => (PLAYERS[b].ilvl || 0) - (PLAYERS[a].ilvl || 0));
  };
  fillStandby(n1);
  fillStandby(n2);
  return { n1, n2 };
}

const STORAGE_KEY = "eot-barrow-deeps-v1";
let state = load();
let night = "n1";
let dragId = null;

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && saved.n1 && saved.n2 && saved.n1.early1) return saved;
  } catch (err) {
    /* keep the seeded groups */
  }
  return seed();
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    /* the board still works for this visit */
  }
}

function removeFromNight(board, id) {
  const index = board.standby.indexOf(id);
  if (index >= 0) board.standby.splice(index, 1);
  GROUPS.forEach(([group]) => {
    LANES.forEach((lane) => {
      const at = board[group][lane].indexOf(id);
      if (at >= 0) board[group][lane].splice(at, 1);
    });
  });
}

function ilvlText(player) {
  return player.ilvl == null ? "—" : player.ilvl.toFixed(1);
}

function average(ids) {
  const nums = ids.map((id) => PLAYERS[id].ilvl).filter((n) => n != null);
  if (!nums.length) return "—";
  return (nums.reduce((sum, n) => sum + n, 0) / nums.length).toFixed(1);
}

function render() {
  const board = state[night];
  const root = document.getElementById("board");
  root.replaceChildren();

  GROUPS.forEach(([id, title]) => {
    const group = board[id];
    const ids = LANES.flatMap((lane) => group[lane]);
    const counts = { tank: group.tank.length, healer: group.healer.length, dps: group.dps.length };
    const ok = counts.tank === 2 && counts.healer === 2 && counts.dps === 6;
    const section = document.createElement("section");
    section.className = "group";
    const header = document.createElement("header");
    const h2 = document.createElement("h2");
    h2.textContent = title;
    const stats = document.createElement("p");
    stats.className = "stats " + (ok ? "good" : "warn");
    stats.textContent = counts.tank + " tanks · " + counts.healer + " healers · " + counts.dps + " DPS · avg " + average(ids);
    header.append(h2, stats);
    section.append(header);
    LANES.forEach((lane) => section.append(laneBlock(id, lane, group[lane])));
    root.append(section);
  });

  const aside = document.createElement("section");
  aside.className = "standby";
  const header = document.createElement("header");
  const h2 = document.createElement("h2");
  h2.textContent = "Standby";
  const stats = document.createElement("p");
  stats.className = "stats";
  stats.textContent = board.standby.length + " not in a group";
  header.append(h2, stats);
  aside.append(header);
  aside.append(dropList("standby", null, board.standby));
  root.append(aside);

  document.getElementById("night1").classList.toggle("on", night === "n1");
  document.getElementById("night2").classList.toggle("on", night === "n2");
}

function laneBlock(group, lane, ids) {
  const wrap = document.createElement("div");
  wrap.className = "lane";
  const h3 = document.createElement("h3");
  h3.textContent = LANE_LABEL[lane] + " " + ids.length;
  wrap.append(h3, dropList(group, lane, ids));
  return wrap;
}

function dropList(group, lane, ids) {
  const list = document.createElement("div");
  list.className = "drop";
  list.dataset.group = group;
  list.dataset.lane = lane || "";
  ids.forEach((id) => list.append(card(id, lane)));
  list.addEventListener("dragover", (event) => {
    event.preventDefault();
    list.classList.add("over");
  });
  list.addEventListener("dragleave", () => list.classList.remove("over"));
  list.addEventListener("drop", (event) => {
    event.preventDefault();
    list.classList.remove("over");
    if (!dragId) return;
    const board = state[night];
    removeFromNight(board, dragId);
    const before = event.target.closest(".card");
    const dest = group === "standby" ? board.standby : board[group][lane];
    if (before && dest.includes(before.dataset.id)) dest.splice(dest.indexOf(before.dataset.id), 0, dragId);
    else dest.push(dragId);
    dragId = null;
    save();
    render();
  });
  return list;
}

function card(id, lane) {
  const player = PLAYERS[id];
  const el = document.createElement("article");
  el.className = "card";
  el.draggable = true;
  el.dataset.id = id;
  el.title = (player.char ? player.char + " · " : "") + "Signed " + player.signed.toLowerCase() + " · " + player.when;
  const swatch = document.createElement("span");
  swatch.className = "swatch";
  swatch.style.background = CLASS_COLOR[player.cls] || "#888";
  const text = document.createElement("div");
  const name = document.createElement("div");
  name.className = "name";
  name.textContent = player.name;
  const meta = document.createElement("div");
  meta.className = "meta";
  const offrole = lane && lane !== player.signed.toLowerCase();
  meta.textContent = player.cls + (offrole ? " · signed " + player.signed.toLowerCase() : "") + " · " + player.when;
  text.append(name, meta);
  const ilvl = document.createElement("div");
  ilvl.className = "ilvl";
  ilvl.textContent = ilvlText(player);
  el.append(swatch, text, ilvl);
  el.addEventListener("dragstart", () => {
    dragId = id;
    el.classList.add("dragging");
  });
  el.addEventListener("dragend", () => el.classList.remove("dragging"));
  return el;
}

document.getElementById("night1").addEventListener("click", () => { night = "n1"; render(); });
document.getElementById("night2").addEventListener("click", () => { night = "n2"; render(); });
document.getElementById("reset").addEventListener("click", () => {
  state = seed();
  save();
  render();
});

render();
