/* ===== 들은 말 → 공룡 이름 =====
   목록의 말해서 찾기(js/list.js)와 이름 맞히기의 말해서 맞히기(js/quiz.js)가 쓴다.
   그 두 페이지만 싣는다 — js/util.js 에 두면 개별 페이지 수백 장이 쓰지도 않을 표를 싣는다.
   data/dinosaurs.js 와 js/util.js(getAll) 뒤에 실어야 한다.

   공룡 이름은 사전에 없는 말이라 인식기는 제가 아는 낱말로 바꿔 놓는다. 「타르보사우루스」 를 「하루 보 사우루스」,
   「아파토사우루스」 를 「아빠도 사우루스」 로 적는다. 그래서 세 단계로 찾는다.

   1) 소리 열쇠(sayKey)    귀로 잘 안 갈리는 글자를 한자리에 모은 글. 열쇠가 같으면 그 이름이다.
   2) 앞부분(byStart)      「기가노토」 처럼 이름의 앞부분이고 그런 이름이 하나뿐이면 그 이름이다.
   3) 그럴듯함(nearNames)   이름마다, 그 이름을 말했을 때 이렇게 들릴 가망이 아무 말이나 했을 때 이렇게 들릴 가망의
                          몇 배인지 셈한다. 하나가 뚜렷하면 그 이름이다. 뚜렷하지 않으면 목록은 그럴듯한 공룡을
                          여섯까지 카드로 보여 주고 고르게 한다 — 엉뚱한 공룡이 나오느니 물어보는 것이 낫다.

   이름마다 손으로 적은 규칙은 없다. 모든 이름을 같은 규칙으로 견주므로 공룡이 늘어도 손볼 것이 없다.

   잰 방법(2026-12-25). 맥에 든 한국어 합성 목소리 아홉에게 이름 320가지를 읽히고(그대로, 음을 높여 아이처럼, 「이거 ○○야」
   같은 말 속에 넣어서) 맥의 받아쓰기에게 받아 적게 했다. 이름 4,800번에 공룡이 아닌 말 598번을 더했다. 다섯 목소리로
   값을 정하고, 나머지 네 목소리는 재는 데만 썼다. 그 넷으로 재면 (괄호는 유명한 공룡 51종)
                    바로 찾음      엉뚱한 공룡    카드에 들어 있음    이름 맞히기에서 정답으로 알아들음
     처음 방식         7% (14%)       1% ( 2%)        —                  7% (14%)
     이 방식          60% (67%)       3% ( 3%)      23% (22%)           77% (89%)
   진짜 아이 목소리나 아이폰으로 잰 것은 아니다. 여기서 「소리가 이렇게 바뀐다」 는 값은 HEARD_AS 표 하나에 모여 있어,
   나중에 진짜로 들은 말이 모이면 그 표만 다시 재어 바꾸면 된다. */
const { NAMES, fixHeard, heardAs, wordsHeard, similarNames, cleanHeard, sameName } = (() => {
/* ----- 1) 소리 열쇠 -----
     된소리·거센소리를 예사소리로   ㄲㅋ→ㄱ  ㄸㅌ→ㄷ  ㅃㅍ→ㅂ  ㅆ→ㅅ  ㅉㅊ→ㅈ
     비슷한 홀소리를 한 자리로      ㅒㅔㅖ→ㅐ  ㅑ→ㅏ  ㅕ→ㅓ  ㅛ→ㅗ  ㅠ→ㅜ  ㅡ→ㅜ
     받침은 실제 소리대로 중화      ㅅㅆㅈㅊㅌㅎ→ㄷ  ㅋㄲ→ㄱ  ㅍ→ㅂ … */
const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const JUNG = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const JONG = " ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ";
const FOLD = {
  ㄲ: "ㄱ", ㅋ: "ㄱ", ㄸ: "ㄷ", ㅌ: "ㄷ", ㅃ: "ㅂ", ㅍ: "ㅂ", ㅆ: "ㅅ", ㅉ: "ㅈ", ㅊ: "ㅈ",
  ㅒ: "ㅐ", ㅔ: "ㅐ", ㅖ: "ㅐ", ㅑ: "ㅏ", ㅕ: "ㅓ", ㅛ: "ㅗ", ㅠ: "ㅜ", ㅡ: "ㅜ",
  ㅙ: "ㅚ", ㅞ: "ㅚ", ㅢ: "ㅣ",
};
/* 받침은 초성과 접는 방향이 다르다 — 소리가 일곱으로 중화된다 */
const FOLD_JONG = {
  ㄲ: "ㄱ", ㅋ: "ㄱ", ㄳ: "ㄱ", ㄺ: "ㄱ",
  ㅅ: "ㄷ", ㅆ: "ㄷ", ㅈ: "ㄷ", ㅊ: "ㄷ", ㅌ: "ㄷ", ㅎ: "ㄷ",
  ㅍ: "ㅂ", ㅄ: "ㅂ", ㄿ: "ㅂ",
  ㄼ: "ㄹ", ㄽ: "ㄹ", ㄾ: "ㄹ", ㅀ: "ㄹ", ㄵ: "ㄴ", ㄶ: "ㄴ", ㄻ: "ㅁ",
};
/* 한글 한 글자를 [첫소리, 홀소리, 받침] 으로. 한글이 아니면 null */
function split(ch) {
  const code = ch.charCodeAt(0) - 0xac00;
  if (code < 0 || code > 11171) return null;
  return [CHO[Math.floor(code / 588)], JUNG[Math.floor((code % 588) / 28)], JONG[code % 28].trim()];
}
function sayKey(text) {
  let out = "";
  for (const ch of String(text).toLowerCase()) {
    const s = split(ch);
    if (s) out += (FOLD[s[0]] || s[0]) + (FOLD[s[1]] || s[1]) + (FOLD_JONG[s[2]] || s[2]);
    else if (/[a-z0-9]/.test(ch)) out += ch;     // 학명으로 말하는 어른도 있으므로 남긴다
  }
  return out;
}

/* 인식기는 「티렉스」 를 「T 렉스」, 「이구아노돈」 을 「2구아노돈」 으로도 적는다 — 읽는 소리로 돌린다.
   세 글자가 넘는 영어는 낱말이므로(Tyrannosaurus) 건드리지 않는다. */
const DIGIT = "공일이삼사오육칠팔구";
const LETTER = Object.fromEntries("a에이 b비 c시 d디 e이 f에프 g지 h에이치 i아이 j제이 k케이 l엘 m엠 n엔 o오 p피 q큐 r아르 s에스 t티 u유 v브이 w더블유 x엑스 y와이 z제트"
  .split(" ").map((s) => [s[0], s.slice(1)]));
function readOut(text) {
  return String(text).replace(/(t|티)[\s.-]*rex/gi, "티렉스").replace(/\d/g, (n) => DIGIT[n])
    .replace(/[a-z]+/gi, (w) => (w.length > 3 ? w : [...w.toLowerCase()].map((c) => LETTER[c]).join("")));
}

/* ----- 3) 글자를 소리로 -----
   적힌 글자가 아니라 나는 소리로 견준다. 받침이 뒤로 넘어가고(이음), ㅎ 과 만나 거세지고, 콧소리·흐름소리로
   바뀌는 것을 들은 말과 이름에 똑같이 옮긴다. 인식기가 이름을 여러 낱말로 쪼개 적으므로 띄어쓰기 너머로도 잇는다.
   소리는 스물일곱 가지로 본다 — 첫소리 열셋(된소리는 예사소리로), 받침 일곱, 홀소리 일곱(ㅑ 는 ㅏ, ㅔㅚ 는 ㅐ …).
     ph    낱소리 열. 받침은 대문자로 적는다 (K ㄱ, T ㄷ, P ㅂ, N ㄴ, M ㅁ, G ㅇ, L ㄹ). 소리 없는 첫 ㅇ 은 뺀다
     at    글자마다 시작하는 자리      word  낱말마다 시작하는 자리
     soft  넘어온 받침 바로 뒤 (여기도 글자의 머리로 친다) */
const KIN = { ㄲ: "ㄱ", ㄸ: "ㄷ", ㅃ: "ㅂ", ㅆ: "ㅅ", ㅉ: "ㅈ", ㅑ: "ㅏ", ㅘ: "ㅏ", ㅒ: "ㅐ", ㅔ: "ㅐ", ㅖ: "ㅐ", ㅙ: "ㅐ", ㅚ: "ㅐ", ㅞ: "ㅐ", ㅕ: "ㅓ", ㅝ: "ㅓ", ㅛ: "ㅗ", ㅠ: "ㅜ", ㅟ: "ㅣ", ㅢ: "ㅣ" };
const ASPIRATE = { ㄱ: "ㅋ", ㄷ: "ㅌ", ㅂ: "ㅍ", ㅈ: "ㅊ" };
const CODA = { ㄱ: "K", ㄲ: "K", ㅋ: "K", ㄴ: "N", ㄷ: "T", ㅅ: "T", ㅆ: "T", ㅈ: "T", ㅊ: "T", ㅌ: "T", ㅎ: "T", ㄹ: "L", ㅁ: "M", ㅂ: "P", ㅍ: "P", ㅇ: "G" };
const NASAL = { K: "G", T: "N", P: "M" };
const DOUBLE = { ㄳ: "ㄱㅅ", ㄵ: "ㄴㅈ", ㄶ: "ㄴㅎ", ㄺ: "ㄹㄱ", ㄻ: "ㄹㅁ", ㄼ: "ㄹㅂ", ㄽ: "ㄹㅅ", ㄾ: "ㄹㅌ", ㄿ: "ㄹㅍ", ㅀ: "ㄹㅎ", ㅄ: "ㅂㅅ" };
function sound(text) {
  const S = [];
  let gap = true;
  for (const ch of String(text)) {
    const s = split(ch);
    if (!s) { gap = true; continue; }
    S.push({ on: s[0], v: s[1], end: DOUBLE[s[2]] || s[2], first: gap });
    gap = false;
  }
  let ph = "";
  const at = [], word = [], soft = [];
  S.forEach((s, i) => {
    const next = S[i + 1];
    let end = s.end;
    if (end && next) {
      const last = end[end.length - 1], rest = end.slice(0, -1);
      if (next.on === "ㅇ" && end !== "ㅇ") {                         // 이음 — 목이 → 모기
        if (last === "ㅎ") { if (rest) next.on = rest; end = ""; }
        else { next.moved = true; next.on = last === "ㅌ" && next.v === "ㅣ" ? "ㅊ" : last; end = rest; }
      } else if (last === "ㅎ" && ASPIRATE[next.on]) { next.on = ASPIRATE[next.on]; end = rest; }
      else if (next.on === "ㅎ") {                                    // 거세짐 — 악하 → 아카
        const t = last === "ㅈ" ? "ㅊ" : { K: "ㅋ", T: "ㅌ", P: "ㅍ" }[CODA[last]];
        if (t) { next.on = t; end = rest; }
      }
    }
    let coda = end ? CODA[end.length === 1 ? end : { ㄹㄱ: "ㄱ", ㄹㅁ: "ㅁ", ㄹㅍ: "ㅍ" }[end] || end[0]] : "";
    if (coda && next) {
      if (next.on === "ㄹ") { if (coda === "N") coda = "L"; else if (coda !== "L") { next.on = "ㄴ"; coda = NASAL[coda] || coda; } }
      else if (next.on === "ㄴ" && coda === "L") next.on = "ㄹ";
      else if (next.on === "ㄴ" || next.on === "ㅁ") coda = NASAL[coda] || coda;   // 힙노 → 힘노
    }
    at.push(ph.length);
    if (s.first) word.push(ph.length);
    if (s.moved) { soft.push(ph.length + 1); if (s.first) word.push(ph.length + 1); }
    ph += (s.on === "ㅇ" ? "" : KIN[s.on] || s.on) + (KIN[s.v] || s.v) + coda;
  });
  at.push(ph.length);
  word.push(ph.length);
  return { ph, at, word, soft };
}

/* ----- 이름의 소리가 무엇으로 적히나 -----
   진짜 인식기로 잰 백분율이다(머리말의 「잰 방법」). 「ㅋ: ㅋ36 ㄱ27 … -15」 는 이름에 ㅋ 이 있을 때 인식기가
   ㅋ 으로 적은 것이 36%, ㄱ 으로 적은 것이 27%, 아예 빠뜨린 것이 15% 라는 뜻이다. 여기 없는 짝은 RARELY 로 친다.
   아이 발음에서 흔하다는 짝(ㅅ→ㄷㅌㅊ, ㄹ→ㄴ, ㅋ→ㅌ, ㅈ→ㄷ)은 잰 것보다 조금 올려 두었다 — 합성 목소리는 아이처럼 말하지 않는다.
   뒤의 = 는 여느 말에서 그 소리가 나오는 비율이다. 드문 소리(ㅍ)가 맞으면 크게 믿고, 흔한 소리(ㅏ)가 맞으면 조금만 믿는다. */
const HEARD_AS = `
  ㄱ: ㄱ61 ㅋ4 ㄷ3 ㅂ3 ㅎ2 ㄹ2 ㅍ1 -21 =7.0     ㅋ: ㅋ36 ㄱ27 ㅍ8 ㅌ3 ㅂ3 ㄷ2 ㅈ2 ㅎ1 ㅅ1 ㄹ1 -15 =1.5
  ㄷ: ㄷ53 ㅈ11 ㄴ7 ㅅ3 ㄹ2 ㅌ2 ㄱ2 ㅍ1 -19 =3.0   ㅌ: ㅌ38 ㄷ16 ㅈ11 ㅅ9 ㅊ2 ㅋ2 ㅍ2 ㄱ1 ㄴ1 ㅎ1 ㅂ1 -16 =1.5
  ㅂ: ㅂ52 ㅁ14 ㄱ8 ㅍ4 ㅋ2 ㄹ2 ㄷ1 ㅌ1 ㅎ1 ㅅ1 -15 =2.7   ㅍ: ㅍ39 ㅂ32 ㅋ6 ㄱ6 ㅌ2 ㄷ1 ㅁ1 -12 =1.2
  ㅈ: ㅈ62 ㅅ10 ㅊ7 ㄷ4 ㅁ3 ㄱ1 ㅋ1 ㄹ1 -11 =3.6    ㅊ: ㅅ33 ㅊ18 ㅍ9 ㅋ7 ㅈ7 ㅎ3 ㅌ2 ㄷ1 -20 =.4
  ㅅ: ㅅ77 ㅈ2 ㅊ1 ㄷ2 ㅌ1 ㄱ1 ㅁ1 -14 =5.0       ㅎ: ㅎ20 ㄱ10 ㅂ8 ㅋ8 ㅈ4 ㅅ3 ㅍ2 ㅁ2 ㅌ1 ㄴ1 -38 =1.7
  ㄴ: ㄴ75 ㄹ3 ㅁ3 ㄷ2 N1 -16 =3.4              ㅁ: ㅁ75 ㄴ6 ㅂ4 ㄱ1 -14 =4.1       ㄹ: ㄹ80 ㄴ4 ㄷ1 -14 =6.1
  K: K62 ㄱ1 ㅋ1 P1 T1 G1 -33 =1.1    T: T50 K4 P3 N3 ㄷ2 ㅅ2 -36 =.5     P: P45 K20 M7 ㅍ6 ㅂ2 T2 -18 =.3
  N: N52 M5 G2 ㄴ2 L1 T1 -37 =3.0     M: M30 ㅁ15 N7 G2 P1 -45 =1.1      G: G30 M15 N9 K2 -44 =2.0     L: L62 N2 ㄹ1 -35 =2.5
  ㅏ: ㅏ82 ㅓ3 ㅐ2 ㅗ1 -12 =13.9       ㅐ: ㅐ61 ㅣ20 ㅡ2 ㅓ1 ㅏ1 -15 =4.3     ㅓ: ㅓ61 ㅏ4 ㅗ4 ㅡ2 ㅜ1 ㅐ2 -26 =6.0
  ㅗ: ㅗ70 ㅓ6 ㅜ4 ㅡ2 ㅏ1 -17 =7.5     ㅜ: ㅜ42 ㅗ27 ㅡ7 ㅣ2 ㅓ1 -21 =3.1     ㅡ: ㅡ72 ㅜ10 ㅣ4 ㅗ1 ㅓ1 -12 =3.7     ㅣ: ㅣ83 ㅡ1 ㅐ1 -15 =10.7`;
const RARELY = .6, NEVER = .01;           // 표에 없는 짝 — 닿소리끼리·홀소리끼리, 닿소리와 홀소리
const SYMBOLS = [...HEARD_AS.matchAll(/(\S):/g)].map((m) => m[1]).join(""), SIZE = SYMBOLS.length;
const FIRST_FINAL = SYMBOLS.indexOf("K"), FIRST_VOWEL = SYMBOLS.indexOf("ㅏ");
const ID = Object.fromEntries([...SYMBOLS].map((s, i) => [s, i]));
/* 셈은 모두 로그다 — 곱할 것을 더하면 된다. 0.7 이 두 배, 2.3 이 열 배.
     SWAP  이름의 소리 a 가 b 로 적혔을 때: 이름을 말했다면 이럴 가망 ÷ 여느 말이라도 이럴 가망
     DROP  이름의 소리가 빠졌을 때 (빼는 값) */
const SWAP = new Float32Array(SIZE * SIZE), DROP = new Float32Array(SIZE);
(() => {
  const common = new Float32Array(SIZE), rows = [];
  for (const [, a, cells] of HEARD_AS.matchAll(/(\S): ([^:]*?)(?=\s+\S:|$)/g)) {
    const i = ID[a];
    rows[i] = cells;
    common[i] = +/=([\d.]+)/.exec(cells)[1];
    DROP[i] = -Math.log(+/-([\d.]+)/.exec(cells)[1] / 100);
  }
  for (let a = 0; a < SIZE; a++) {
    for (let b = 0; b < SIZE; b++) SWAP[a * SIZE + b] = Math.log(((a < FIRST_VOWEL) === (b < FIRST_VOWEL) ? RARELY : NEVER) / common[b]);
    for (const [, b, share] of rows[a].matchAll(/([^\s\d.=-])([\d.]+)/g)) SWAP[a * SIZE + ID[b]] = Math.log(share / common[ID[b]]);
  }
})();
const DROP_MORE = 1;                      // 바로 앞 소리도 빠졌을 때 — 인식기는 소리 하나가 아니라 글자를 통째로 빠뜨린다
const EXTRA = 4, EXTRA_FINAL = 1;         // 이름에 없는 소리가 사이에 끼었을 때. 받침은 곧잘 덧난다 (아로 → 알로)
const CUT = 2;                            // 낱말 가운데를 잘라 이름을 찾았을 때
const encode = (ph) => Uint8Array.from(ph, (c) => ID[c]);

/* ----- 이름표 ----- */
/* 이름인지 곧바로 가리려고 따로 담아 둔다 (말해서 찾기의 후보 고르기에 쓴다) */
const NAMES = new Set(getAll().map((d) => d.nameKo));
/* 열쇠 → 이름. 별명(tools/details.js)과 학명의 열쇠도 그 공룡의 이름으로 바꾼다. 두 이름이 같은 열쇠를 가지면
   아무것도 고르지 않고 null 을 넣어 둔다 — 어느 쪽인지 모르는데 하나를 골라 주면 엉뚱한 것을 찾게 된다. */
const NAME_BY_KEY = new Map(), SAID = [];
for (const d of getAll())
  for (const said of [d.nameKo, ...(d.aliases || []), d.genus || ""]) {
    const key = sayKey(said);
    if (!key) continue;
    NAME_BY_KEY.set(key, NAME_BY_KEY.has(key) && NAME_BY_KEY.get(key) !== d.nameKo ? null : d.nameKo);
    SAID.push({ name: d.nameKo, said, key });
  }

/* 영화·장난감·영어책에서 듣는 영어식 읽기. 이름마다 이렇게 바꾼 꼴도 함께 견준다 —
   「랩터」, 「세라톱스」, 「소러스」, 「시타코사우루스」(Psittaco- 의 p 는 소리가 없다), 「드로메오」(ae), 「앨버토」(er), 「카노타우루스」(ar) */
const join = (cho, jung, jong) => String.fromCharCode(0xac00 + CHO.indexOf(cho) * 588 + JUNG.indexOf(jung) * 28 + Math.max(0, JONG.indexOf(jong || " ")));
/* 받침 없는 글자 + next 를 한 글자로 — 마에 → 메, 베르 → 버 (뒤에 소리 있는 첫소리가 올 때만) */
const squeeze = (name, vowels, next, to) => [...name].reduce((out, ch, i, all) => {
  const s = split(ch), prev = out.length ? split(out[out.length - 1]) : null, after = all[i + 1] && split(all[i + 1]);
  if (s && ch === next && prev && !prev[2] && vowels.includes(prev[1]) && (next === "에" || (after && after[0] !== "ㅇ")))
    out[out.length - 1] = join(prev[0], to || prev[1]);
  else out.push(ch);
  return out;
}, []).join("");
const ENGLISH = [
  (n) => n.replace(/랍토르$/, "랩터"), (n) => n.replace(/케라/, "세라").replace(/케팔/, "세팔"), (n) => n.replace(/티탄$/, "타이탄"),
  (n) => n.replace(/사우루스$/, "소러스").replace(/사우라$/, "사우루스"), (n) => n.replace(/^프(?=[시테])/, ""), (n) => n.replace(/코엘/, "실"),
  (n) => n.replace(/미크로/, "마이크로").replace(/^트리/, "트라이").replace(/티라노/, "타이라노").replace(/^에오/, "이오"),
  (n) => squeeze(n, "ㅏ", "에", "ㅔ"), (n) => squeeze(squeeze(n, "ㅔ", "르", "ㅓ"), "ㅏㅗㅜㅣ", "르"),
];
/* 도감에 없지만 아이들이 자주 말하는 옛 동물. 이것이 가장 가까우면 아무 공룡으로도 바꾸지 않는다 —
   「프테라노돈」 이 엉뚱한 공룡이 되지 않게. 나중에 도감에 실리면 저절로 빠진다. */
const STRANGERS = ("프테라노돈 프테로닥틸루스 케찰코아틀루스 람포린쿠스 모사사우루스 플레시오사우루스 엘라스모사우루스 이크티오사우루스 틸로사우루스 "
  + "크로노사우루스 리오플레우로돈 디메트로돈 메갈로돈 스밀로돈 티타노사우루스 데이노수쿠스 사르코수쿠스 갈리미무스 미크로랍토르 카스모사우루스 "
  + "센트로사우루스 고르고사우루스 유타랍토르 아마르가사우루스 코리아노사우루스 코리아케라톱스 부경고사우루스 친타오사우루스 수코미무스 "
  + "오우라노사우루스 스트루티오미무스 스티기몰로크 드라코렉스 투오지앙고사우루스 힙실로포돈").split(" ").concat(ERAS).filter((n) => !NAMES.has(n));

/* 견줄 꼴마다 하나씩 — 이름, 별명, 영어식 끝말, 「사우루스」 를 뗀 줄기(「브라키오」).
   base  미리 빼 두는 값. 덜 알려진 공룡일수록 크다(실린 위키 수) — 「티나노사우루스」 는 티라노사우루스일 것이다.
   tail  여러 이름이 함께 쓰는 꼬리(「…사우루스」)도 이름 하나인 셈 친다. 꼬리만 들렸으면 이것이 첫째가 되어
         아무 이름도 고르지 않는다. 손으로 적지 않고 이름들에서 센다 (다섯 이름 이상이 쓰는 두 글자 이상의 꼬리). */
const BASE = { rare: .35, stem: 3, stranger: 1, tail: .7 };
const ENTRIES = [];
(() => {
  const all = getAll(), names = all.map((d) => d.nameKo), most = Math.max(...all.map((d) => d.sitelinks || 1)), seen = new Set();
  const add = (name, form, base, extra) => {
    const said = form.replace(/\s/g, "");
    if (!/^[가-힣]+$/.test(said) || seen.has(name + said)) return;
    seen.add(name + said);
    ENTRIES.push({ name, code: encode(sound(said).ph), base, short: said.length <= 2, ...extra });
  };
  for (const d of all) {
    const rare = BASE.rare * Math.log2(most / Math.max(1, d.sitelinks || 1));
    for (const said of [d.nameKo, ...(d.aliases || [])]) {
      add(d.nameKo, said, rare);
      for (const read of ENGLISH) add(d.nameKo, read(said), rare);
      add(d.nameKo, ENGLISH.reduce((n, read) => read(n), said), rare);          // 모두 영어식으로
    }
    const stem = d.nameKo.replace(/(사우루스|케라톱스|랍토르)$/, (e) => (e === "케라톱스" ? "케라" : ""));
    if (stem !== d.nameKo && stem.length >= 3) add(d.nameKo, stem, rare + BASE.stem, { stem: true });
  }
  for (const n of STRANGERS) add(n, n, BASE.stranger, { stranger: true });
  const shared = new Map();
  for (const n of names) for (let k = 2; k < n.length; k++) { const e = n.slice(-k); shared.set(e, (shared.get(e) || 0) + 1); }
  for (const [t, count] of shared) if (count >= 5) add("…" + t, t, BASE.tail, { tail: true });
})();

/* ----- 이름 하나를 들은 말 안에서 찾는다 -----
   들은 말의 어디에서 시작하고 끝나도 된다. 낱말의 머리에서 시작해 낱말 끝에서 끝나면 그냥, 낱말 가운데서 자르면
   값을 문다 — 낱말 속을 마음대로 자르면 「파키케팔로사우루스」 안에서 알로사우루스가 들린다. 이름 뒤에 붙는
   「야」·「예요」 는 그냥 자른다. */
const TAIL = /^(야|이야|요|이요|예요|이에요|에요|이예요|입니다|이다|다|지|이지|죠|이죠|맞아|맞지|맞죠|맞아요|같아|같아요|인가|인가봐|는|은|이|가|도|를|을|랑|이랑|하고|라고|이라고|라는|이라는|래|이래|공룡|보여줘|보여줘요|보여주세요|찾아줘|찾아줘요|찾아주세요|알려줘|나와라)*$/;
const HEAD = /^(이거|이건|이게|저거|저건|그거|그건|얘|얘는|쟤|쟤는|음|어|아|응|네|나|나는|엄마|아빠|정답|정답은|답은|공룡|여기)*$/;
const MAX = 160;
let X = new Float32Array(MAX), Y = new Float32Array(MAX), GONE = new Float32Array(MAX), XS = new Int16Array(MAX), YS = new Int16Array(MAX), GS = new Int16Array(MAX);

function prepare(text) {
  const clean = readOut(text).replace(/[^가-힣 ]/g, " ").replace(/\s+/g, " ").trim().slice(-40).trim();
  const { ph, at, word, soft } = sound(clean), code = encode(ph), n = code.length;
  const isWord = new Set(word), isHead = new Set([...at, ...soft]);
  const lead = new Float32Array(n + 1), tail = new Float32Array(n + 1);
  const cut = (j, passed) => CUT * (Math.min(1, passed / 3) + (isHead.has(j) ? 0 : .3));
  for (let j = 0, c = 0; j <= n; j++, c++) { if (isWord.has(j)) c = 0; lead[j] = cut(j, c); }
  for (let j = n, c = 0; j >= 0; j--, c++) { if (isWord.has(j)) c = 0; tail[j] = cut(j, c); }
  let k = 0;
  for (const w of clean.split(" ")) {
    for (let i = Math.max(1, w.length - 6); i < w.length; i++)
      if (TAIL.test(w.slice(i))) { const a = at[k + i]; tail[a] = 0; if (soft.includes(a + 1)) tail[a + 1] = 0; }
    k += w.length;
  }
  return { glued: clean.replace(/ /g, ""), code, at, lead, tail, n };
}

/* 돌려주는 값: d 모자란 만큼(클수록 멀다. 잘 맞으면 0 아래로 내려간다), from·to 들은 말에서 이름이 놓인 자리 */
function align(e, heard) {
  const H = heard.code, n = heard.n;
  for (let j = 0; j <= n; j++) { X[j] = heard.lead[j]; XS[j] = j; GONE[j] = 1e9; }
  for (let i = 0; i < e.code.length; i++) {
    const row = e.code[i] * SIZE, drop = DROP[e.code[i]];
    for (let j = 0; j <= n; j++) {
      // 빠졌다 — 방금 빠지기 시작했거나, 앞에서부터 이어 빠지고 있거나
      let c = X[j] + drop, s = XS[j];
      if (GONE[j] + DROP_MORE < c) { c = GONE[j] + DROP_MORE; s = GS[j]; }
      GONE[j] = c; GS[j] = s;
      if (j) {
        const b = H[j - 1], same = X[j - 1] - SWAP[row + b], more = Y[j - 1] + (b >= FIRST_FINAL && b < FIRST_VOWEL ? EXTRA_FINAL : EXTRA);
        if (same < c) { c = same; s = XS[j - 1]; }
        if (more < c) { c = more; s = YS[j - 1]; }
      }
      Y[j] = c; YS[j] = s;
    }
    let t = X; X = Y; Y = t;
    t = XS; XS = YS; YS = t;
  }
  let d = Infinity, to = 0;
  for (let j = 0; j <= n; j++) if (X[j] + heard.tail[j] < d) { d = X[j] + heard.tail[j]; to = j; }
  return { d, from: XS[to], to };
}

/* 이름 앞뒤에 군말·조사만 있나 — 한두 글자 이름(「이」·「안주」)은 아무 말에나 들어 있어 이때만 받는다 */
function alone(heard, from, to) {
  const near = (x) => { const k = heard.at.indexOf(x); return k < 0 ? heard.at.indexOf(x - 1) : k; };
  const a = near(from), b = near(to);
  return a >= 0 && b >= 0 && HEAD.test(heard.glued.slice(0, a)) && TAIL.test(heard.glued.slice(b));
}

/* 그럴듯한 이름 차례. texts 는 인식기가 준 후보들(앞이 더 그럴듯하다). score 는 그 이름을 말했을 가망이 아무 말이나
   했을 가망의 몇 배인가(로그). 이름이 320가지이니 하나하나가 처음부터 나올 가망은 1/320, 곧 ANY 만큼 넘어야 반반이다.
   sure 는 그것까지 셈한 「이 이름이 맞을 가망」 (0–1, 모든 이름과 「아무 말」 을 합해 1). */
const ANY = 7, NEXT_ALT = .7;             // NEXT_ALT 는 인식기의 뒤 후보 하나에 깎는 값
const LEFT = .35, LEFT_MOST = 12;         // 이름 밖에 남은 소리 하나에 깎는 값 (군말·조사는 빼고)
/* 이름 맞히기는 결과가 올 때마다 앞의 말까지 다시 훑는다 — 방금 잰 말은 적어 두고 다시 재지 않는다 */
const MEMO = new Map();
function nearNames(texts) {
  const memo = texts.join("|");
  if (MEMO.has(memo)) return MEMO.get(memo);
  const best = new Map();
  texts.forEach((text, i) => {
    const heard = prepare(text);
    if (!heard.n || heard.n >= MAX) return;
    for (const e of ENTRIES) {
      const r = align(e, heard), score = -r.d - e.base - NEXT_ALT * i, old = best.get(e.name);
      if (score < 0 || (old && old.score >= score)) continue;
      const free = alone(heard, r.from, r.to);
      if ((e.short || e.stem) && !free) continue;                      // 「우리 아파트」 가 아파토사우루스가 되었다
      /* 이름 말고 다른 말이 많을수록 우연히 닮은 자리도 많다 */
      const fair = free ? score : score - LEFT * Math.min(LEFT_MOST, heard.n - r.to + r.from);
      if (fair < 0 || (old && old.score >= fair)) continue;
      best.set(e.name, { name: e.name, e, score: fair, i });
    }
  });
  const near = [...best.values()].sort((a, b) => b.score - a.score);
  const all = near.reduce((sum, x) => sum + Math.exp(x.score - ANY), 1);
  for (const x of near) x.sure = Math.exp(x.score - ANY) / all;
  if (MEMO.size > 40) MEMO.clear();
  MEMO.set(memo, near);
  return near;
}
const isDino = (x) => !x.e.tail && !x.e.stranger;

/* 이름 하나로 정할 만큼 뚜렷하면 그 이름, 아니면 null. soon 은 말하는 도중의 중간 결과다 — 「스테고」 까지만 듣고
   스테고사우루스로 정하면 뒤에 「케라스」 가 올 수 있으므로, 더 깐깐하게 보고 줄기만으로는 고르지 않는다. */
const SURE = .7, SURE_SOON = .9;
function closest(texts, soon) {
  const a = nearNames(texts)[0];
  return a && isDino(a) && !(soon && a.e.stem) && a.sure >= (soon ? SURE_SOON : SURE) ? a.name : null;
}

/* 열쇠가 같은 이름, 없으면 앞부분이 걸리는 단 하나의 이름 */
function exactName(text) {
  return NAME_BY_KEY.get(sayKey(text)) || NAME_BY_KEY.get(sayKey(readOut(text))) || null;
}
function byStart(text) {
  const plain = String(text).replace(/\s+/g, ""), key = sayKey(plain), n = plain.replace(/[^가-힣]/g, "").length;
  /* 두 글자로는 고르지 않는다 — 「아파」 가 아파토사우루스가 되었다. 목록은 두 글자로도 글자 그대로 찾아 준다 */
  if (n < 3 || n !== plain.length) return null;
  const hits = new Set();
  for (const x of SAID) if (x.key.startsWith(key)) hits.add(x.name);
  return hits.size === 1 ? [...hits][0] : null;
}

/* 들은 말을 이름으로 고친다. 인식기의 후보를 여럿 받으면 함께 본다. 못 고치면 첫 후보를 들은 그대로 돌려준다 —
   「백악기」·「초식」 처럼 이름이 아닌 낱말로 찾는 길도 열어 두어야 한다. */
function fixHeard(said, soon) {
  const texts = [].concat(said).filter(Boolean);
  /* 뒤 후보에서는 세 글자부터만 믿는다 — 「이 돈」 의 셋째 후보 「이」 때문에 이구아노돈이 이(Yi)가 되었다 */
  for (const t of texts) { const hit = exactName(t); if (hit && (t === texts[0] || t.length >= 3)) return hit; }
  return (texts.length && byStart(texts[0])) || closest(texts, soon) || texts[0] || "";
}

/* 이름 맞히기 — 정답(name)을 말한 것으로 볼 수 있나. 무엇을 말했는지 고르는 것이 아니라 정답이 맞는지만 보므로
   조금 더 너그럽다. 다만 문제로 나오는 다른 공룡(pool, 이름의 Set)이나 도감에 없는 동물에 더 가까우면 아니다. */
const QUIZ_LEAST = 5, QUIZ_NEAR = 1.5;
/* 문제를 풀며 흔히 하는 말 — 「모르겠어」 가 무루스랍토르로, 「정답 알려 줘」 가 자바케팔레로 맞은 것이 되었다.
   말 전체가 그것일 때만 거른다 — 이름을 「몰라 사우루스」 처럼 받아 적는 일도 있다. */
const NOT_ANSWER = new RegExp("^(잘|난|나|나는|나도|진짜|정말|아직|하나도|전혀|엄마|아빠)*(모르|모르겠|몰라)(어|요|다|네|는데)*$"
  + "|^정답.{0,2}알려|^(이거|이|저|무슨|다음|다른|큰)*공(룡(이야|이에요|이지|일까)?)?$");
function heardAs(said, name, pool, soon) {
  if (soon && name.length < 3) return false;          // 「이거 뭐야」 의 「이」 만 듣고 이(Yi)를 열지 않게
  const texts = [].concat(said).filter((t) => t && !NOT_ANSWER.test(t.replace(/\s/g, "")));
  const hits = texts.map((t) => exactName(t) || (soon ? null : byStart(t)));   // 말하는 도중에 앞부분만 듣고 정답을 열지 않는다
  if (hits.some((hit) => sameName(hit, name))) return true;
  if (hits.some((hit, i) => hit && (!i || texts[i].length >= 3) && (!pool || pool.has(hit)))) return false;
  const near = nearNames(texts), a = near.find((x) => x.name === name);
  if (!a || (soon && a.e.stem) || a.score < QUIZ_LEAST) return false;
  const b = near.find((x) => x !== a && (!isDino(x) || !pool || pool.has(x.name)));
  return !b || a.score >= b.score - QUIZ_NEAR;
}

/* 들은 말에서 검색창에 넣을 글 (js/list.js 의 말해서 찾기). 공룡 이름으로 고치고, 이름이 아니면 「백악기 공룡
   보여 줘」·「고기 먹는 공룡」 에서 목록이 찾을 수 있는 낱말만 남긴다. 그것도 없으면 들은 그대로다. */
const WORDS = [
  // 「고기 안 먹는」. 사이에 다른 먹이나 「먹」 이 끼면 딴 이야기다 (「고기 먹고 풀 안 먹는」)
  [/고기((?!풀|잎|식물|먹).){0,3}([안못]먹|먹지[않못안])/, "초식"],
  [/(풀|잎|식물)((?!고기|먹).){0,3}([안못]먹|먹지[않못안])/, "육식"],
  // 「고기도 먹고 풀도 먹는」. 「고기 말고 풀 먹는」 은 아니다
  [/^(?!.*말고).*(고기.*(풀|잎|식물)|(풀|잎|식물).*고기).*먹/, "잡식"],
  [/트라이아스/, "트라이아스기"], [/[쥐쥬주]라기/, "쥐라기"], [/백악/, "백악기"],
  [/초식|(풀|잎|식물).{0,3}먹/, "초식"], [/육식|고기.{0,3}먹/, "육식"], [/잡식/, "잡식"],
];
function wordsHeard(said, soon) {
  const texts = [].concat(said).filter(Boolean), guess = fixHeard(texts, soon);
  if (NAMES.has(guess)) return guess;
  for (const t of texts) {
    const hit = WORDS.find(([re]) => re.test(t.replace(/\s/g, "")));
    if (hit) return hit[1];
  }
  return (!soon && similarNames(texts).word) || guess;
}

/* 하나로 정하지 못했을 때 보여 줄 그럴듯한 이름들 (js/list.js). said 가 배열이면 들은 말의 후보들, 글 하나면 자판으로
   친 것이다 — 친 글은 들은 말보다 훨씬 덜 틀리므로 더 깐깐하게 보고 셋까지만 낸다.
   도감에 없는 옛 동물을 찾은 것 같으면 stranger 에 그 이름을, 시대 이름을 잘못 적은 것(「트라야스기」)이면 word 에
   바른 말을 담는다. */
const SIMILAR = { heard: { least: 3, count: 6 }, typed: { least: 8, count: 3 } }, SIMILAR_NEAR = 5;
function similarNames(said) {
  const { least, count } = Array.isArray(said) ? SIMILAR.heard : SIMILAR.typed;
  const texts = [].concat(said).filter((t) => /[가-힣]{2}/.test(String(t).replace(/\s/g, "")));
  if (!texts.length) return { names: [] };
  const near = nearNames(texts), a = near[0];
  const stranger = a && a.e.stranger && a.sure >= .5 ? a.name : "";
  if (ERAS.includes(stranger)) return { names: [], word: stranger };
  const dinos = near.filter(isDino), top = stranger ? a.score : dinos.length ? dinos[0].score : 0;
  return { stranger, names: dinos.filter((x) => x.score >= least && x.score >= top - SIMILAR_NEAR).slice(0, count).map((x) => x.name) };
}

/* 인식기는 문장 끝에 마침표를 붙이곤 한다 — 검색어에도 이름에도 군더더기다 */
function cleanHeard(s) {
  return String(s || "").replace(/[.。]\s*$/, "").trim();
}

/* 같은 이름으로 치나. 글자가 같거나 소리 열쇠가 같으면 같다고 본다 — 귀로 못 가르는 짝은 어느 쪽을
   말했든 맞힌 것이다. */
function sameName(a, b) {
  return !!a && !!b && (a === b || sayKey(a) === sayKey(b));
}

return { NAMES, fixHeard, heardAs, wordsHeard, similarNames, cleanHeard, sameName };
})();


/* ===== 브라우저의 음성 인식기 =====
   두 페이지가 함께 쓰는 것 — 인식기 찾기, 아이폰 버그 피하기, 오류의 뜻.
   인식기 클래스는 부를 때마다 window 에서 찾는다 — 시험할 때 가짜를 끼워 넣기 쉽게. */
const recognitionClass = () => window.SpeechRecognition || window.webkitSpeechRecognition;

/* 인식기에게 받을 후보 수. 공룡 이름은 사전에 없는 말이라 첫 후보가 어긋나도 뒤 후보가 이름으로 풀리는 일이 잦다.
   아이폰은 말하는 도중에는 하나만 주고, 다 듣고 나서 여럿을 준다. */
const HEAR_ALTERNATIVES = 5;

/* 아이폰 iOS 27 의 버그 — 사파리를 켠 뒤 첫 번째 듣기만 들리고, 그다음부터는 마이크가 켜진 것처럼 보여도 아무것도
   들리지 않는다. 새로 고쳐도 그대로이고 사파리를 완전히 닫아야 풀린다 (bugs.webkit.org 321436 · 326069.
   2026-12-14 에 WebKit 본류에서는 고쳐졌지만 27.3 까지의 사파리에는 들어 있지 않다).
   겪은 사람들이 찾아낸 길은 하나다: 듣기 직전에 무엇이든 소리 내어 읽고, 그 읽기가 끝날 때 start() 를 부르고,
   한마디씩만 듣고(continuous=false), 듣는 도중에 stop()·abort() 로 끊지 않는다. 어쩔 수 없이 끊을 때는(다음 문제로
   넘어가기) 말을 걸기 전에 끊는다. 그래서 이 기기에서만 「말을 걸고 → 듣는다」. 실제 아이폰으로 시험한 것은
   아니고 그 보고를 따른 것이다. 고친 사파리가 퍼지면 이 함수가 false 를 주게 하면 된다.
   아이폰의 크롬 등도 속은 사파리라 함께 본다 — 그쪽은 Version/ 이 없고 OS 27_ 로 적는다. */
function goesDeaf() {
  const ua = navigator.userAgent || "";
  const touch = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  return touch && /Version\/27\.| OS 27_/.test(ua);
}

/* 마이크가 이미 허락됐는지 — 브라우저가 알려 주면(Permissions API) 받아 둔다. 사파리는 이 이름을 모를 수 있는데
   (throw 나 reject), 그러면 모른다고 본다. */
const micState = { granted: false };
if (navigator.permissions && navigator.permissions.query) {
  try {
    navigator.permissions.query({ name: "microphone" })
      .then((st) => {
        micState.granted = st.state === "granted";
        st.onchange = () => { micState.granted = st.state === "granted"; };
      })
      .catch(() => { /* 이름을 모르는 브라우저 */ });
  } catch { /* 위와 같다 */ }
}

/* 말을 걸고 나서 들을 것인가. 허락 창이 뜰 첫 번째만은 누른 흐름 안에서 곧바로 켠다 — 말을 거느라 흐름을 벗어나면
   창이 안 뜰 수 있다. 이 탭에서 한 번이라도 들었으면(목록에서 듣고 이름 맞히기로 온 것도) 그다음부터는 말을 건다. */
const HEARD_KEY = "dino:mic-opened";
function micOpened() {
  try { sessionStorage.setItem(HEARD_KEY, "1"); } catch { /* 막혀 있으면 허락 상태만 본다 */ }
}
function askFirst() {
  if (!goesDeaf() || !window.speechSynthesis) return false;
  try { return micState.granted || sessionStorage.getItem(HEARD_KEY) === "1"; } catch { return micState.granted; }
}

/* 오류가 뜻하는 것
     deny   허락하지 않았다            off    이 기기의 음성 인식이 꺼져 있다 (메신저 안에서 연 창도 여기에 든다)
     quiet  말소리를 못 들었다          later  잠깐 안 된다 — 다른 앱이 마이크를 쓰는 중, 인터넷 끊김, 화면이 가려짐
   아이폰은 조용했을 때 no-speech 가 아니라 aborted 를 준다. */
function hearTrouble(code) {
  if (code === "not-allowed") return document.visibilityState === "hidden" ? "later" : "deny";
  if (code === "service-not-allowed" || code === "language-not-supported") return "off";
  return code === "no-speech" || code === "aborted" ? "quiet" : "later";
}
const HEAR_SAYS = {
  deny: "마이크를 쓸 수 없어요 🥲",
  off: "음성 인식을 쓸 수 없어요. 사파리에서 열거나 설정에서 받아쓰기를 켜 주세요.",
  quiet: "잘 못 들었어요. 다시 말해 볼까요?",
  later: "마이크가 잠깐 쉬고 있어요. 다시 눌러 볼까요?",
  deaf: "말이 안 들리면 사파리를 완전히 닫았다가 다시 열어 주세요.",
};
/* 이만큼 듣고도 아무것도 안 들리면 못 들은 것으로 본다 — 위의 버그로 귀가 먹으면 오류도 끝도 오지 않는다.
   크롬이 스스로 쓰는 값과 같다. */
const HEAR_QUIET_MS = 8000;
