#!/usr/bin/env node
/* ===== 개별 공룡 페이지 생성 =====
 *
 *   node tools/build-pages.mjs
 *
 * 공룡 한 마리당 완성된 정적 페이지를 p/<id>.html 로 만든다 (티니핑 도감과 같은 방식).
 * 내용을 빌드 때 미리 그려 두므로 페이지가 자체 완결한다 — 한 마리를 보려고 전체 데이터를
 * 받지 않고, 자바스크립트를 실행하지 않는 메신저 미리보기에도 내용이 보인다.
 *
 * 공룡마다 다른 글(어떤 공룡일까요·이름 뜻·화석을 찾은 곳·먹이·그림에서 찾아보세요)은 tools/stories.js 에 있다.
 * 머리말·꼬리말은 index.html 에서 그대로 떼어다 쓴다 (같은 내용을 여러 번 적지 않으려고).
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT_DIR = path.join(ROOT, "p");
const UP = "../";                 // p/<id>.html 에서 루트로 올라가는 길이
/* og 태그·canonical 은 절대 주소여야 한다. 배포 주소가 바뀌면 여기와 index.html · quiz.html ·
   rank.html 의 og 태그를 함께 고친다 (메신저 미리보기 카드는 tools/build-og.py). */
const BASE = "https://elsewon.github.io/DinosaurCompendium";

/* ── 데이터 ───────────────────────────────────────────── */
globalThis.window = {};
await import(path.join(ROOT, "data/dinosaurs.js"));
const DATA = globalThis.window.DINOSAURS || [];
await import(path.join(ROOT, "tools/stories.js"));
const STORIES = globalThis.window.STORIES || {};

/* ── util.js 재사용 ───────────────────────────────────────
   그림 태그·태그칩·연대 글은 목록·퀴즈와 똑같이 보여야 하므로 같은 함수를 그대로 불러 쓴다
   (여기서 다시 구현하면 언젠가 어긋난다). */
const sandbox = {
  window: { DINOSAURS: DATA },
  document: { addEventListener() {} },
  location: { pathname: "/", search: "", href: "/" },
  navigator: {},
};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(ROOT, "js/util.js"), "utf8"), sandbox);
const { imageMarkup, speakBtnHTML, speakBlockBtnHTML, tagsHTML, rangeSentence } = sandbox;

/* ── index.html 의 머리말·꼬리말 ──────────────────────────── */
const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

/** 루트 기준 상대 경로를 p/ 기준으로 바꾼다 (외부 링크·앵커는 그대로) */
function reroot(html) {
  return html.replace(/(href|src)="([^"]*)"/g, (m, attr, url) =>
    /^(https?:|mailto:|#|data:|\/)/.test(url) ? m : `${attr}="${UP}${url}"`);
}
function section(tag) {
  const m = indexHtml.match(new RegExp(`  <${tag}[\\s\\S]*?</${tag}>`));
  if (!m) throw new Error(`index.html 에서 <${tag}> 를 찾지 못했습니다`);
  return reroot(m[0]);
}
const HEADER = section("header");
const FOOTER = section("footer");

/* ── 페이지 ──────────────────────────────────────────── */
const esc = (s) => String(s ?? "")
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* 먹이의 첫 줄. 무엇을 어떻게 먹었는지는 이야기의 food 가 잇는다.
   초식은 「풀」 이라 하지 않는다 — 풀이 퍼진 것은 공룡 시대 끝 무렵이다. */
const DIET_TEXT = {
  육식: "다른 동물을 잡아먹는 육식 공룡이었어요.",
  초식: "식물을 먹는 초식 공룡이었어요.",
  잡식: "식물도 동물도 먹는 잡식 공룡이었어요.",
};

/* 「백악기 후기」 → 「백악기 후기에」, 「쥐라기 중기~후기」 → 「쥐라기 중기부터 후기까지」 */
const when = (period) => (period.includes("~") ? period.replace(/ ?~ ?/, "부터 ") + "까지" : period + "에");

/* 그림 출처 한 줄 — 작가·라이선스·원본을 저마다 링크로 (SOURCES.md 의 표시 형식) */
function creditHTML(im) {
  const link = (href, text) => href
    ? `<a href="${esc(href)}" rel="noopener" target="_blank">${esc(text)}</a>` : esc(text);
  return `${link(im.artistUrl, im.artist)} · ${link(im.licenseUrl, im.license)} · ${link(im.page, "위키미디어 공용")}`;
}

function page(d) {
  const title = `공룡 도감 - ${d.nameKo}`;
  const s = STORIES[d.genus] || {}, lines = (key) => [].concat(s[key] || []);
  const lived = `${when(d.period)} 살았`;
  /* 검색 결과와 메신저 미리보기에 나오는 글 — 그 공룡만의 이야기를 앞세운다 */
  const desc = [...lines("intro"), `${lived}던 ${d.diet} 공룡이에요.`].join(" ");
  const url = `${BASE}/p/${encodeURIComponent(d.id)}.html`;
  const block = (head, body) => `<div class="info-block">\n          <h3>${head}</h3>\n          ${body}\n        </div>`;
  /* 읽어 주기 단추가 달린 칸 — 문장마다 한 줄. 글이 없으면 칸을 내지 않는다 */
  const told = (icon, head, label, lines) => (lines.length
    ? block(`${icon} ${head}${speakBlockBtnHTML(`${label} 듣기`)}`, lines.map((t) => `<p>${esc(t)}</p>`).join("\n          "))
    : "");
  const wiki = (lang, name, page) => `<p><a href="https://${lang}.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, "_"))}" rel="noopener" target="_blank">${name}: ${esc(page)}</a></p>`;
  const im = d.image || {};

  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="공룡 도감">
  <meta property="og:locale" content="ko_KR">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${BASE}/images/og/${encodeURIComponent(d.id)}.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(d.nameKo)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="${url}">
  <link rel="icon" type="image/svg+xml" href="${UP}images/favicon.svg">
  <link rel="stylesheet" href="${UP}css/styles.css">
</head>
<body>
${HEADER}

  <main class="wrap detail">
    <div class="detail-top">
      <!-- 목록 카드와 같은 짜임 — 그림 아래에 이름·학명·태그 -->
      <div class="detail-card">
        <div class="detail-image">${imageMarkup(d, 1920, UP, true)}</div>
        <div class="detail-head">
          <h1><span>${esc(d.nameKo)}</span>${speakBtnHTML(d.nameKo)}</h1>
          <div class="latin">${esc(d.genus)}</div>
          <div class="detail-tags">${tagsHTML(d)}</div>
        </div>
        <!-- 카드 맨 아래 띠 둘 — 인기 차트가 본 횟수·좋아요를 나란히 세우듯 여기서도 같은 차례로
             쌓는다. 본 횟수는 읽기만 하는 값이라 버튼이 아니고, 좋아요만 누른다.
             둘 다 숫자를 받아 온 뒤에 나타난다 (js/stats.js · js/page.js). -->
        <div class="view-bar" hidden>
          <span class="bar-icon" aria-hidden="true">🔎</span>
          <span class="bar-label">본 횟수</span>
          <b data-view>0</b>
        </div>
        <button class="like-btn" type="button" data-like hidden aria-pressed="false">
          <span class="bar-icon like-heart" aria-hidden="true">❤️</span>
          <span class="bar-label">좋아요</span>
          <b class="like-count">0</b>
        </button>
      </div>
      <div class="detail-info">
        ${[
    told("🦕", "어떤 공룡일까요?", "어떤 공룡인지", lines("intro")),
    told("🔍", "그림에서 찾아보세요", "그림에서 찾아볼 것", lines("look")),
    told("🏷️", "이름 뜻", "이름 뜻", s.name ? [s.name] : []),
    told("🕰️", "살았던 때", "살았던 때", [`${lived}어요.`, rangeSentence(d.range)]),
    told("🗺️", "화석을 찾은 곳", "화석을 찾은 곳", lines("found")),
    told("🍽️", "먹이", "먹이", [s.eats || DIET_TEXT[d.diet], ...(s.food ? [s.food] : [])]),
    block("🖼️ 그림을 그린 사람", `<p>${creditHTML(im)}</p>` + (im.speculative
      ? `\n          <p class="note">화석이 적어서 많은 부분을 짐작해 그린 그림이에요.</p>` : "")),
    block("📚 더 알아보기", [
      d.kowiki && wiki("ko", "위키백과", d.kowiki),
      d.enwiki && wiki("en", "영어 위키백과", d.enwiki),
      s.intro && `<p class="note">이야기는 영어 위키백과의 글을 바탕으로 새로 썼어요 (CC&nbsp;BY&#8209;SA&nbsp;4.0).</p>`,
    ].filter(Boolean).join("\n          ")),
  ].filter(Boolean).join("\n        ")}
      </div>
    </div>
  </main>

${FOOTER}

  <script src="${UP}data/dino-ids.js"></script>
  <script src="${UP}js/util.js"></script>
  <script src="${UP}js/stats.js"></script>
  <script src="${UP}js/page.js"></script>
</body>
</html>
`;
}

/* ── 쓰기 ──────────────────────────────────────────────
 * 폴더를 통째로 지우고 다시 쓰지 않는다. 이 저장소는 iCloud Drive 안에 있어, 지우고 같은
 * 이름으로 다시 만드는 사이 동기화가 끼면 아이클라우드가 양쪽을 다른 파일로 보고 충돌 사본을
 * 남긴다. 같은 이름에 덮어쓰고, 명단에서 빠진 것만 따로 지운다. 내용이 그대로인 파일은
 * 건드리지 않는다 — 손댄 시각만 바뀌어도 아이클라우드가 통째로 다시 올린다. */
function writeIfChanged(file, text) {
  let old = null;
  try { old = fs.readFileSync(file, "utf8"); } catch { /* 처음 만드는 파일 */ }
  if (old === text) return false;
  fs.writeFileSync(file, text, "utf8");
  return true;
}

fs.mkdirSync(OUT_DIR, { recursive: true });
const keep = new Set(DATA.map((d) => `${d.id}.html`));
let written = 0;
for (const d of DATA) if (writeIfChanged(path.join(OUT_DIR, `${d.id}.html`), page(d))) written++;

/* 명단에서 빠진 것 정리 — 이름이 바뀌어 남은 옛 페이지, 아이클라우드 충돌 사본 등 */
const stale = fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".html") && !keep.has(f));
for (const f of stale) fs.rmSync(path.join(OUT_DIR, f));

/* 「아무 공룡」용 id 목록 — 개별 페이지는 데이터 전체를 싣지 않으므로 이것만 받는다 */
writeIfChanged(path.join(ROOT, "data/dino-ids.js"),
  "/* 자동 생성 (node tools/build-pages.mjs) — 「아무 공룡」에 쓰는 id 목록 */\n" +
  `window.DINO_IDS = ${JSON.stringify(DATA.map((d) => d.id))};\n`);

/* ── 이야기 살피기 ─────────────────────────────────────
 * tools/stories.js 머리말의 규칙 가운데 기계가 볼 수 있는 것만 본다. 걸려도 페이지는 만든다. */
/* 먹거나 살던 곳으로 쓴 「풀」 — 「눈꺼풀」·「부풀어」·「풀어」·「풀쩍」 은 걸리지 않는다 */
const GRASS = /(^|[\s「])(들|마른|물)?풀(?!어|었|려|렸|릴|리|고|면|지|던|기|쩍|썩|풀|죽)/;
const wrong = [];
const seen = new Map();
for (const [genus, s] of Object.entries(STORIES)) {
  if (!DATA.some((d) => d.genus === genus)) wrong.push(`${genus}: 도감에 없는 공룡의 이야기`);
  if (["intro", "found", "look"].some((k) => !Array.isArray(s[k]) || !s[k].length))
    wrong.push(`${genus}: intro·found·look 가운데 빠졌거나 목록([…])이 아닌 것이 있다`);
  for (const k of ["name", "food", "eats"]) if (s[k] && typeof s[k] !== "string") wrong.push(`${genus}.${k}: 문장 하나여야 한다`);
  if (s.name && !(s.from && s.from.name)) wrong.push(`${genus}.name: 이름 뜻의 근거(from.name)가 없다`);
  for (const key of ["intro", "name", "found", "food", "eats", "look"]) for (const t of [].concat(s[key] || [])) {
    const says = (why) => wrong.push(`${genus}.${key}: ${why} — ${t}`);
    if (t.split(" ").length > 8 || t.length > 32) says("너무 길다");
    if (!/요[.?]$/.test(t)) says("「~요」 로 맺지 않았다");
    if (GRASS.test(t)) says("공룡 시대에는 풀이 거의 없었다");
    if (/가장|제일/.test(t)) says("신기록은 금방 바뀐다");
    if (/\d|미터|킬로그램|센티/.test(t)) says("숫자나 크기가 들어 있다");
    if (key === "intro") { if (seen.has(t)) says(`${seen.get(t)} 와 똑같다`); seen.set(t, genus); }
  }
}
const untold = DATA.filter((d) => !STORIES[d.genus]).map((d) => d.nameKo);
if (untold.length) console.log(`이야기 없는 공룡 ${untold.length}종: ${untold.join(", ")}`);
if (wrong.length) console.log(`이야기에서 확인할 것 ${wrong.length}개:\n  ${wrong.join("\n  ")}`);

console.log(`개별 페이지 ${DATA.length}개 → p/<id>.html (새로 쓴 것 ${written}개, 그대로 둔 것 ${DATA.length - written}개)`);
if (stale.length) console.log(`명단에 없어 지운 것 ${stale.length}개: ${stale.join(", ")}`);
