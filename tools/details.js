/* ===== 손으로 고친 값 =====
 *
 * 자동으로 모은 값(tools/fetched.json)이 틀렸거나 비었을 때 여기서 덮어씁니다.
 * 키는 속 이름이고, 적은 칸만 덮어씁니다. 고친 근거를 주석으로 꼭 남깁니다.
 *
 * 덮어쓸 수 있는 칸: nameKo, diet, range({ start, end } 백만 년 전)
 * 더할 수 있는 칸: aliases — 아이들이 실제로 부르는 별명과 다르게 적은 이름. 검색(글자·말)이 이 이름으로도 찾는다.
 *                          위키데이터에 있는 한국어 별칭은 저절로 들어가므로 적지 않는다(tools/build-data.mjs).
 *                famous — true 면 위키 수와 상관없이 「유명한 공룡」에 넣는다(이름 맞히기의 쉬움·보통).
 */

/* PBDB 에 식성이 없는 초기 용각형류. TotalDino 도 큰 무리(Dinosauria)에만 넣어 두어 무리로
   짐작할 수 없다. 영어 위키백과 첫머리로 용각형류임을 확인했다 — 목이 긴 초식 공룡의 조상 무리다. */
const EARLY_SAUROPODOMORPHS = ["Aardonyx", "Ahvaytum", "Huayracursor", "Lishulong", "Massospondylus",
  "Musango", "Musankwa", "Nyana", "Qianlong", "Wudingloong", "Xiangyunloong"];

/* 다르게 적은 이름 — 공룡 이름에는 정해진 한국어 표기가 없어 박물관·신문마다 다르다. 다른 데서 본 이름으로도
   찾을 수 있게 모아 둔다(2026년 12월). 화면에는 늘 우리 이름만 나온다. */
const ALSO_WRITTEN = {
  // 국립중앙과학관 공룡 자료와 우리말샘
  Caudipteryx: ["카우딥테릭스"], Cryolophosaurus: ["크리욜로포사우루스"], Dacentrurus: ["다센트루루스"],
  Argentinosaurus: ["아르젠티노사우루스"], Huayangosaurus: ["휴양고사우루스", "화양고사우루스"],
  // 신문 기사 — 스푸트니크 코리아, 나우뉴스. 야쿨리니쿠스는 j 를 라틴어대로 읽은 것
  Jaculinykus: ["야쿠리니쿠스", "야쿨리니쿠스"], Alpkarakush: ["알프카라쿠쉬"], Platytholus: ["플라티소루스"],
  Equijubus: ["에퀴유부스"],                            // 이것도 j 를 라틴어대로
  // 중국 이름을 국립국어원의 중국어 한글 표기표대로 적은 것. 끝의 「룽(龍)」 은 「롱」 으로도 많이 적는다
  Jinchuanloong: ["진촨룽", "진촨롱"],                  // 진촨롱은 조선일보 2025년 6월 20일
  Qianlong: ["첸룽", "첸롱"], Yanbeilong: ["옌베이룽", "옌베이롱"], Tongnanlong: ["퉁난룽", "퉁난롱"],
  Gongshuilong: ["궁수이룽", "궁수이롱"], Huaxiazhoulong: ["화샤저우룽", "화샤저우롱"],
  Lingwulong: ["링우룽"], Wudingloong: ["우딩룽"], Bolong: ["보룽"],
  Huashanosaurus: ["화샤노사우루스"], Yuanmouraptor: ["위안머우랍토르"], Kunpengornis: ["쿤펑고르니스"],
};

window.DETAILS = {
  ...Object.fromEntries(EARLY_SAUROPODOMORPHS.map((g) => [g, { diet: "초식" }])),

  /* 별명 — 책·영화·장난감에서 굳어진 부름말. 공식 이름과 달라 이름으로는 못 찾는다. */
  Tyrannosaurus: { aliases: ["티렉스", "티라노", "T렉스", "T-Rex"] },
  Velociraptor: { aliases: ["벨로시랩터", "랩터"] },     // 영화 「쥬라기 공원」 의 영어식 발음
  Deinonychus: { aliases: ["디노니쿠스"] },
  Triceratops: { aliases: ["트리세라톱스"] },           // 영어식 발음
  Archaeopteryx: { aliases: ["아르케옵테릭스", "아르카이옵테릭스"] },   // 이름은 「시조새」

  Doolysaurus: {
    // 한국 공룡이고 아기공룡 둘리에서 이름을 땄다. 2026년에 이름이 붙어 실린 위키 수로는 하위권이지만
    // 한국 아이들은 아는 공룡이라 「유명한 공룡」에 넣는다.
    famous: true,
    // PBDB 는 초식으로 적지만, 이는 상위 분류에서 물려받은 기본값이다.
    // 기재 논문(Jung et al. 2026)은 화석과 함께 나온 위석 40~50개를 근거로
    // 잡식 또는 기회주의적 식성이었을 수 있다고 본다.
    diet: "잡식",
  },
  Australovenator: {
    // 위키데이터의 한국어 이름이 「드워프알로사우어」 — 영어 별명(dwarf allosaur)을 옮긴 것이다.
    // 한국어 위키백과 문서 제목을 쓴다.
    nameKo: "아우스트랄로베나토르",
  },
  Yantaloong: {
    // PBDB 에 아직 없고, 위키미디어 공용에서도 무리 분류가 붙기 전이다(2026년 10월).
    // 영어 위키백과: 중기 쥐라기의 진용각류(eusauropod) — 목이 긴 초식 공룡이다.
    diet: "초식",
  },
  /* 식성 — PBDB 는 그 공룡의 값이 없으면 위 무리의 값을 물려준다. 이름을 지은 논문이 다르게 말하는 셋을 고친다
     (2026년 12월에 원문을 찾아 읽고, 따로 한 번 더 맞춰 보았다). */
  Kayrasaurus: {
    // 테리지노사우루스류. PBDB 의 육식은 코엘루로사우루스류에서 물려받은 값이다. 이름을 지은 이들은 턱과 이빨이
    // 「초식 공룡 무리를 더 닮았다」 고 했다 — popsci.com/science/new-dinosaur-big-claws-therizinosaurus/
    // (논문 doi 10.1080/14772019.2026.2710287 은 초록만 읽었고, 초록에는 먹이 이야기가 없다).
    diet: "초식",
  },
  Anchiornis: {
    // PBDB 의 잡식은 트로오돈류의 기본값이다. 뱉은 덩어리에서 도마뱀 뼈와 물고기 비늘이 나왔고, 논문은 「기회가 되는
    // 대로 여러 동물을 잡아먹는 사냥꾼」 이라 했다(Zheng et al. 2018, PMC6155034). 식물을 먹은 흔적은 없다.
    diet: "육식",
  },
  Infernogallus: {
    // PBDB 에 없어 오비랍토르류(잡식)로 짐작했는데, 이름을 지은 논문은 부드러운 식물과 열매를 먹는 데 맞춰진
    // 초식이라 했다(Funston et al. 2026, doi 10.1038/s41467-026-78343-w).
    diet: "초식",
  },
  Paludohadros: {
    // PBDB 에 식성이 없고 그림도 큰 무리(Dinosauria)에만 들어 있다(2026년 12월).
    // 영어 위키백과: 하드로사우루스상과(hadrosauroid)의 조각류 — 식물을 먹은 무리다.
    diet: "초식",
  },
  Paulodon: {
    // 영어 위키백과에 문서가 없고(이구아노돈 문서로 넘어간다) PBDB 에도 새 이름이 없다.
    // 옛 이름 Iguanodon galvensis 의 PBDB 기록: 바렘절(1억 2,577만~1억 2,140만 년 전).
    range: { start: 125.77, end: 121.4 },
  },
  /* 시기 — 위키백과 정보상자의 숫자가 까닭 없이 고쳐졌거나, 시대 이름만 적혀 그 시대 전체로 넓게 잡힌 것을 고친다
     (2026년 12월에 미심쩍은 것을 추려 논문과 위키백과 본문을 읽고, 따로 한 번 더 맞춰 보았다).
     확인하고 그대로 둔 것: 이구아노돈·플라테오사우루스·크리올로포사우루스·애팔래치오사우루스·칠레사우루스·루소티탄·
     이스티오라키스·오릭토드로메우스·곤코켄(본문의 70.5 는 뼈보다 위층을 잰 값이고 오차가 5.0 이다. 이름을 지은 논문도
     부록에서 끝을 66 으로 잡았다 — Alarcón-Muñoz et al. 2023, PMC10275600 의 표 S7).
     아르헨티노사우루스·기가노토사우루스·부이트레랍토르·메락세스가 백악기 전기인 것도 맞다 — 2026년에 화석이 나온 지층의
     화산재를 다시 재어 알바절로 올라갔다(Maniel et al. 2026, doi 10.1016/j.gr.2026.06.020). 그 앞에 나온 책에는 백악기
     후기로 적혀 있다. */
  Coelophysis: {
    // 정보상자에는 노리아절이라고만 적혀 있어 그 절 전체(2억 2,730만~2억 570만 년 전)로 읽혔다. 그러면 가장 유명한
    // 고스트랜치의 화석(래티아절)이 빠진다. 첫머리: 「approximately 215 to 201.4 million years ago … from the
    // middle Norian to Rhaetian age」. 더 이른 화석은 2억 1,190만 년 전 지층에서 나왔다(같은 문서).
    range: { start: 215, end: 201.4 },
  },
  Ankylosaurus: {
    // 정보상자와 첫머리의 시작이 2026년 2월 27일에 설명도 근거도 없이 68 에서 70 으로 바뀌었다. 본문은 그대로 「between
    // 68 and 66 million years ago」 이고, 화석은 모두 백악기 맨 끝 지층(헬크릭·랜스·스콜라드)에서 나왔다.
    range: { start: 68, end: 66 },
  },
  Dromaeosaurus: {
    // 정보상자의 83.6~68 은 캄파니아절의 시작과 다른 지층의 낱개 이빨까지 넣은 것이다. 이빨 1,183개를 견준 연구는
    // 올드먼층(「77-76 Ma」, 표 S1)과 다이너소어파크층에만 있었다고 본다(Larson & Currie 2013,
    // doi 10.1371/journal.pone.0054329). 다이너소어파크층의 맨 위는 7,444만 년 전이다(doi 10.1038/s41598-022-19896-w).
    range: { start: 77, end: 74.4 },
  },
  Patagotitan: {
    // 하나뿐인 발굴 자리를 잰 값이 1억 162만 년 전이다 — 이름을 지은 논문의 「latest Albian (101.62 ± 0.18 Ma」
    // (Carballido et al. 2017, doi 10.1098/rspb.2017.1219). 정보상자에는 2026년 7월 31일에 110.78 이 붙었는데, 그것은
    // 같은 지층의 훨씬 아래쪽, 다른 곳에 있는 화산재의 나이다.
    range: { start: 101.62, end: 101.62 },
  },
  Muttaburrasaurus: {
    // 정보상자에는 알바절~세노마눔절이라고만 적혀 있어 알바절의 시작부터로 읽혔다. 화석은 알바절 후기부터 나온다 —
    // 「from the upper Albian of the Allaru Formation」 (Herne et al. 2026, doi 10.7717/peerj.20794). 숫자는 PBDB 의 것이다.
    range: { start: 106.3, end: 93.9 },
  },
  Pterolestes: {
    // 위키백과에 나이가 없어 백악기 후기 끝 전체로 잡혔다. 자도흐타층에서 나왔고, 같은 지층의 키티파티·벨로키랍토르가
    // 7,500만~7,100만 년 전이다(위키백과 Citipati).
    range: { start: 75, end: 71 },
  },
  Gravitholus: {
    // 영어 위키백과가 스테고케라스 문서로 넘어가 나이를 읽을 수 없고, PBDB 에 물으면 스테고케라스의 넓은 범위가 온다.
    // 하나뿐인 화석이 캐나다 앨버타주 올드먼층에서 나왔고(Dyer et al. 2023, doi 10.18435/vamp29388 — 위의
    // 다이너소어파크층이 아님을 확인했다), 그 지층이 7,750만~7,650만 년 전이다(위키백과 Oldman Formation).
    // 같은 논문은 이 공룡을 늙은 스테고케라스로 본다. 이름이 없어질 수도 있다.
    range: { start: 77.5, end: 76.5 },
  },
  Mamenchisaurus: {
    // 정보상자의 끝 114.4 는 안유에엔시스 종 하나가 나온 쑤이닝층을 2019년에 잰 값인데, 그 종은 「it is unlikely that
    // M. anyuensis is actually a member of the genus」 라고 본문에 적혀 있다. 쑤이닝층도 쥐라기 후기로 보는 쪽이 많다
    // (Wei et al. 2025, doi 10.1038/s41598-025-09796-0 · Huang 2018, doi 10.1007/s11430-017-9268-7).
    range: { start: 161, end: 145 },
  },
  Udelartitan: {
    // 정보상자는 백악기 후기 앞쪽 전체다. 화석이 나온 기촌층은 「Evidence favors a younger age for the unit (i.e.,
    // Santonian or early Campanian)」 (Soto et al. 2026, doi 10.5710/AMGH.19.06.2026.3689). 아래 메세타사우루스도 같은 지층.
    range: { start: 85.7, end: 81 },
  },
  Mesetasaurus: {
    // 정보상자의 89.8~66 은 이 공룡이 든 무리(아이올로사우루스족) 전체의 범위다. 이름을 지은 논문의 판단은 위와 같다.
    range: { start: 85.7, end: 81 },
  },
  Comptonatus: {
    // 이름을 지은 논문은 웨식스층 바렘절 중기라 했다(Lockwood et al. 2024, doi 10.1080/14772019.2024.2346573). 정보상자에는
    // 그다음 압트절까지 적혀 있다. 같은 지층의 이스티오라키스와 같게 바렘절로 적는다.
    range: { start: 125.77, end: 121.4 },
  },
  Huashanosaurus: {
    // 「known from the Early–Middle Jurassic Wangmen Formation of China」 — 정보상자에는 쥐라기 중기가 물음표와 함께
    // 따로 적혀 있어 읽히지 않았다. PBDB 도 201.4~161.5.
    range: { start: 201.4, end: 161.5 },
  },
};

/* 다르게 적은 이름을 더한다 — 위에 따로 적은 공룡이면 그 칸들에 보탠다 */
for (const [g, names] of Object.entries(ALSO_WRITTEN)) {
  const d = window.DETAILS[g] || {};
  window.DETAILS[g] = { ...d, aliases: [...(d.aliases || []), ...names] };
}
