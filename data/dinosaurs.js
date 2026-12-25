/* ===== 공룡 데이터 (자동 생성) =====
 * 생성: node tools/build-data.mjs
 * 원본: tools/roster.js (명단) + tools/fetched.json (수집 결과) + tools/names-ko.js (우리가 붙인 이름)
 *       + tools/details.js (손으로 고친 값)
 * ⚠️ 이 파일을 직접 고치지 마세요. 원본을 고친 뒤 다시 빌드하세요.
 *
 * 차례: 유명한 공룡(famous) 먼저, 무리마다 유명한 차례 (sitelinks = 그 공룡이 실린 위키 수, 많은 것부터)
 * famous: 유명한 공룡 — 앞 50종과 tools/details.js 에서 더한 것 (이름 맞히기의 쉬움·보통이 낸다)
 * range: 살았던 시기, 백만 년 전 { start, end } (영어 위키백과 정보상자, 없으면 PBDB)
 * period: range 로 계산한 시대 이름 · diet: 초식 | 육식 | 잡식 (details.js > PBDB > TotalDino 의 무리)
 * 그림: images/<id>.webp (상세·퀴즈) · images/thumb/<id>.webp (목록) — 출처는 image 칸, 기준은 SOURCES.md
 */
window.DINOSAURS = [
  {
    "id": "tyrannosaurus",
    "genus": "Tyrannosaurus",
    "nameKo": "티라노사우루스",
    "aliases": [
      "티렉스",
      "티라노",
      "T렉스",
      "T-Rex"
    ],
    "range": {
      "start": 69.4,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 116,
    "wikidata": "Q14332",
    "kowiki": "티라노사우루스",
    "enwiki": "Tyrannosaurus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tyrannosaurus_TD.png",
      "speculative": false
    },
    "imgv": "1e8b5fe0",
    "famous": true
  },
  {
    "id": "archaeopteryx",
    "genus": "Archaeopteryx",
    "nameKo": "시조새",
    "aliases": [
      "아르케옵테릭스",
      "아르카이옵테릭스"
    ],
    "range": {
      "start": 150.8,
      "end": 148.5
    },
    "period": "쥐라기 후기",
    "diet": "육식",
    "sitelinks": 93,
    "wikidata": "Q100196",
    "kowiki": "시조새",
    "enwiki": "Archaeopteryx",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Archaeopteryx_TD.png",
      "speculative": false
    },
    "imgv": "a19b60ef",
    "famous": true
  },
  {
    "id": "triceratops",
    "genus": "Triceratops",
    "nameKo": "트리케라톱스",
    "aliases": [
      "트리세라톱스"
    ],
    "range": {
      "start": 69,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 81,
    "wikidata": "Q14384",
    "kowiki": "트리케라톱스",
    "enwiki": "Triceratops",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Triceratops_TD.png",
      "speculative": false
    },
    "imgv": "2e280c24",
    "famous": true
  },
  {
    "id": "velociraptor",
    "genus": "Velociraptor",
    "nameKo": "벨로키랍토르",
    "aliases": [
      "벨로시랩터",
      "랩터"
    ],
    "range": {
      "start": 75,
      "end": 71
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 79,
    "wikidata": "Q14403",
    "kowiki": "벨로키랍토르",
    "enwiki": "Velociraptor",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Velociraptor_TD.png",
      "speculative": false
    },
    "imgv": "87fc1c6f",
    "famous": true
  },
  {
    "id": "stegosaurus",
    "genus": "Stegosaurus",
    "nameKo": "스테고사우루스",
    "range": {
      "start": 155,
      "end": 145
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 78,
    "wikidata": "Q14388",
    "kowiki": "스테고사우루스",
    "enwiki": "Stegosaurus",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Stegosaurus_TD.png",
      "speculative": false
    },
    "imgv": "acdddfb4",
    "famous": true
  },
  {
    "id": "diplodocus",
    "genus": "Diplodocus",
    "nameKo": "디플로도쿠스",
    "range": {
      "start": 152.07,
      "end": 149.1
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 77,
    "wikidata": "Q14330",
    "kowiki": "디플로도쿠스",
    "enwiki": "Diplodocus",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Diplodocus_TD.png",
      "speculative": false
    },
    "imgv": "ec3d4689",
    "famous": true
  },
  {
    "id": "spinosaurus",
    "genus": "Spinosaurus",
    "nameKo": "스피노사우루스",
    "range": {
      "start": 100.5,
      "end": 93.9
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 77,
    "wikidata": "Q130966",
    "kowiki": "스피노사우루스",
    "enwiki": "Spinosaurus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Spinosaurus_TD.png",
      "speculative": false
    },
    "imgv": "7798ee15",
    "famous": true
  },
  {
    "id": "brachiosaurus",
    "genus": "Brachiosaurus",
    "nameKo": "브라키오사우루스",
    "range": {
      "start": 155.6,
      "end": 145.5
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 75,
    "wikidata": "Q14397",
    "kowiki": "브라키오사우루스",
    "enwiki": "Brachiosaurus",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Brachiosaurus_TD.png",
      "speculative": false
    },
    "imgv": "c57dd6d5",
    "famous": true
  },
  {
    "id": "apatosaurus",
    "genus": "Apatosaurus",
    "nameKo": "아파토사우루스",
    "range": {
      "start": 152,
      "end": 151
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 74,
    "wikidata": "Q14326",
    "kowiki": "아파토사우루스",
    "enwiki": "Apatosaurus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Apatosaurus_TD.png",
      "speculative": false
    },
    "imgv": "6635ae89",
    "famous": true
  },
  {
    "id": "allosaurus",
    "genus": "Allosaurus",
    "nameKo": "알로사우루스",
    "range": {
      "start": 155,
      "end": 143.1
    },
    "period": "쥐라기 후기",
    "diet": "육식",
    "sitelinks": 69,
    "wikidata": "Q14400",
    "kowiki": "알로사우루스",
    "enwiki": "Allosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Allosaurus_TD.png",
      "speculative": false
    },
    "imgv": "230338b0",
    "famous": true
  },
  {
    "id": "iguanodon",
    "genus": "Iguanodon",
    "nameKo": "이구아노돈",
    "range": {
      "start": 126,
      "end": 122
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 68,
    "wikidata": "Q130980",
    "kowiki": "이구아노돈",
    "enwiki": "Iguanodon",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Iguanodon_TD.png",
      "speculative": false
    },
    "imgv": "09e09b80",
    "famous": true
  },
  {
    "id": "ankylosaurus",
    "genus": "Ankylosaurus",
    "nameKo": "안킬로사우루스",
    "range": {
      "start": 68,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 67,
    "wikidata": "Q40621",
    "kowiki": "안킬로사우루스",
    "enwiki": "Ankylosaurus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ankylosaurus_TD.png",
      "speculative": false
    },
    "imgv": "07266656",
    "famous": true
  },
  {
    "id": "ceratosaurus",
    "genus": "Ceratosaurus",
    "nameKo": "케라토사우루스",
    "aliases": [
      "세라토사우루스"
    ],
    "range": {
      "start": 154.8,
      "end": 143.1
    },
    "period": "쥐라기 후기",
    "diet": "육식",
    "sitelinks": 57,
    "wikidata": "Q130902",
    "kowiki": "케라토사우루스",
    "enwiki": "Ceratosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ceratosaurus_TD.png",
      "speculative": false
    },
    "imgv": "322b8dbd",
    "famous": true
  },
  {
    "id": "carnotaurus",
    "genus": "Carnotaurus",
    "nameKo": "카르노타우루스",
    "range": {
      "start": 69,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 54,
    "wikidata": "Q18510948",
    "kowiki": "카르노타우루스",
    "enwiki": "Carnotaurus",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Carnotaurus_TD.png",
      "speculative": false
    },
    "imgv": "41de0332",
    "famous": true
  },
  {
    "id": "parasaurolophus",
    "genus": "Parasaurolophus",
    "nameKo": "파라사우롤로푸스",
    "range": {
      "start": 76.5,
      "end": 73
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 54,
    "wikidata": "Q203583",
    "kowiki": "파라사우롤로푸스",
    "enwiki": "Parasaurolophus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Parasaurolophus_TD.png",
      "speculative": false
    },
    "imgv": "28d7fc0b",
    "famous": true
  },
  {
    "id": "argentinosaurus",
    "genus": "Argentinosaurus",
    "nameKo": "아르헨티노사우루스",
    "aliases": [
      "아르젠티노사우루스"
    ],
    "range": {
      "start": 106,
      "end": 106
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 53,
    "wikidata": "Q130859",
    "kowiki": "아르헨티노사우루스",
    "enwiki": "Argentinosaurus",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Argentinosaurus_TD.png",
      "speculative": false
    },
    "imgv": "c4c7e762",
    "famous": true
  },
  {
    "id": "albertosaurus",
    "genus": "Albertosaurus",
    "nameKo": "알베르토사우루스",
    "range": {
      "start": 73,
      "end": 68
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 52,
    "wikidata": "Q40751",
    "kowiki": "알베르토사우루스",
    "enwiki": "Albertosaurus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Albertosaurus_TD.png",
      "speculative": false
    },
    "imgv": "3b449d7a",
    "famous": true
  },
  {
    "id": "compsognathus",
    "genus": "Compsognathus",
    "nameKo": "콤프소그나투스",
    "range": {
      "start": 150.8,
      "end": 145
    },
    "period": "쥐라기 후기",
    "diet": "육식",
    "sitelinks": 52,
    "wikidata": "Q130880",
    "kowiki": "콤프소그나투스",
    "enwiki": "Compsognathus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Compsognathus_TD.png",
      "speculative": false
    },
    "imgv": "0c9a9f79",
    "famous": true
  },
  {
    "id": "dilophosaurus",
    "genus": "Dilophosaurus",
    "nameKo": "딜로포사우루스",
    "range": {
      "start": 195.2,
      "end": 183.7
    },
    "period": "쥐라기 전기",
    "diet": "육식",
    "sitelinks": 51,
    "wikidata": "Q271710",
    "kowiki": "딜로포사우루스",
    "enwiki": "Dilophosaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Dilophosaurus_TD.png",
      "speculative": false
    },
    "imgv": "ff04adce",
    "famous": true
  },
  {
    "id": "giganotosaurus",
    "genus": "Giganotosaurus",
    "nameKo": "기가노토사우루스",
    "range": {
      "start": 111,
      "end": 106
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 50,
    "wikidata": "Q14438",
    "kowiki": "기가노토사우루스",
    "enwiki": "Giganotosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Giganotosaurus_TD.png",
      "speculative": false
    },
    "imgv": "ad5f589d",
    "famous": true
  },
  {
    "id": "deinonychus",
    "genus": "Deinonychus",
    "nameKo": "데이노니쿠스",
    "aliases": [
      "디노니쿠스"
    ],
    "range": {
      "start": 115,
      "end": 98
    },
    "period": "백악기 전기~후기",
    "diet": "육식",
    "sitelinks": 50,
    "wikidata": "Q14405",
    "kowiki": "데이노니쿠스",
    "enwiki": "Deinonychus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Deinonychus_TD.png",
      "speculative": false
    },
    "imgv": "6ff75ccb",
    "famous": true
  },
  {
    "id": "edmontosaurus",
    "genus": "Edmontosaurus",
    "nameKo": "에드몬토사우루스",
    "range": {
      "start": 73,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 50,
    "wikidata": "Q309466",
    "kowiki": "에드몬토사우루스",
    "enwiki": "Edmontosaurus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Edmontosaurus_TD.png",
      "speculative": false
    },
    "imgv": "746792b7",
    "famous": true
  },
  {
    "id": "pachycephalosaurus",
    "genus": "Pachycephalosaurus",
    "nameKo": "파키케팔로사우루스",
    "range": {
      "start": 70,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 50,
    "wikidata": "Q14455",
    "kowiki": "파키케팔로사우루스",
    "enwiki": "Pachycephalosaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Pachycephalosaurus_TD.png",
      "speculative": false
    },
    "imgv": "e1fa6446",
    "famous": true
  },
  {
    "id": "acrocanthosaurus",
    "genus": "Acrocanthosaurus",
    "nameKo": "아크로칸토사우루스",
    "aliases": [
      "아크로켄토사우루스",
      "아크로칸소사우루스",
      "아크로캔토사우루스"
    ],
    "range": {
      "start": 125,
      "end": 99.6
    },
    "period": "백악기 전기~후기",
    "diet": "육식",
    "sitelinks": 49,
    "wikidata": "Q131021",
    "kowiki": "아크로칸토사우루스",
    "enwiki": "Acrocanthosaurus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Acrocanthosaurus_TD.png",
      "speculative": false
    },
    "imgv": "d54ac965",
    "famous": true
  },
  {
    "id": "carcharodontosaurus",
    "genus": "Carcharodontosaurus",
    "nameKo": "카르카로돈토사우루스",
    "range": {
      "start": 100,
      "end": 94
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 49,
    "wikidata": "Q14431",
    "kowiki": "카르카로돈토사우루스",
    "enwiki": "Carcharodontosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Carcharodontosaurus_TD.png",
      "speculative": false
    },
    "imgv": "d3a99b76",
    "famous": true
  },
  {
    "id": "massospondylus",
    "genus": "Massospondylus",
    "nameKo": "마소스폰딜루스",
    "range": {
      "start": 201.4,
      "end": 184.2
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 48,
    "wikidata": "Q191339",
    "kowiki": "마소스폰딜루스",
    "enwiki": "Massospondylus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Massospondylus_TD.png",
      "speculative": false
    },
    "imgv": "5a79e8c7",
    "famous": true
  },
  {
    "id": "baryonyx",
    "genus": "Baryonyx",
    "nameKo": "바리오닉스",
    "range": {
      "start": 130,
      "end": 125
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 48,
    "wikidata": "Q131006",
    "kowiki": "바리오닉스",
    "enwiki": "Baryonyx",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Baryonyx_TD.png",
      "speculative": false
    },
    "imgv": "8570fa78",
    "famous": true
  },
  {
    "id": "plateosaurus",
    "genus": "Plateosaurus",
    "nameKo": "플라테오사우루스",
    "range": {
      "start": 227,
      "end": 204
    },
    "period": "트라이아스기 후기",
    "diet": "초식",
    "sitelinks": 48,
    "wikidata": "Q131046",
    "kowiki": "플라테오사우루스",
    "enwiki": "Plateosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Plateosaurus_TD.png",
      "speculative": false
    },
    "imgv": "84196140",
    "famous": true
  },
  {
    "id": "oviraptor",
    "genus": "Oviraptor",
    "nameKo": "오비랍토르",
    "range": {
      "start": 75,
      "end": 71
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 47,
    "wikidata": "Q131070",
    "kowiki": "오비랍토르",
    "enwiki": "Oviraptor",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Oviraptor_TD.png",
      "speculative": false
    },
    "imgv": "dd0f20d2",
    "famous": true
  },
  {
    "id": "coelophysis",
    "genus": "Coelophysis",
    "nameKo": "코엘로피시스",
    "range": {
      "start": 215,
      "end": 201.4
    },
    "period": "트라이아스기 후기",
    "diet": "육식",
    "sitelinks": 47,
    "wikidata": "Q309392",
    "kowiki": "코엘로피시스",
    "enwiki": "Coelophysis",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Coelophysis_TD.png",
      "speculative": false
    },
    "imgv": "491fcfac",
    "famous": true
  },
  {
    "id": "tarbosaurus",
    "genus": "Tarbosaurus",
    "nameKo": "타르보사우루스",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 47,
    "wikidata": "Q2491",
    "kowiki": "타르보사우루스",
    "enwiki": "Tarbosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tarbosaurus_TD.png",
      "speculative": false
    },
    "imgv": "4cc5a82c",
    "famous": true
  },
  {
    "id": "styracosaurus",
    "genus": "Styracosaurus",
    "nameKo": "스티라코사우루스",
    "range": {
      "start": 75.5,
      "end": 74.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 46,
    "wikidata": "Q14483",
    "kowiki": "스티라코사우루스",
    "enwiki": "Styracosaurus",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Styracosaurus_TD.png",
      "speculative": false
    },
    "imgv": "389ab021",
    "famous": true
  },
  {
    "id": "megalosaurus",
    "genus": "Megalosaurus",
    "nameKo": "메갈로사우루스",
    "range": {
      "start": 166,
      "end": 165
    },
    "period": "쥐라기 중기",
    "diet": "육식",
    "sitelinks": 45,
    "wikidata": "Q131056",
    "kowiki": "메갈로사우루스",
    "enwiki": "Megalosaurus",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Megalosaurus_TD.png",
      "speculative": false
    },
    "imgv": "2c2ab738",
    "famous": true
  },
  {
    "id": "euoplocephalus",
    "genus": "Euoplocephalus",
    "nameKo": "유오플로케팔루스",
    "aliases": [
      "에우오플로케팔루스"
    ],
    "range": {
      "start": 76.4,
      "end": 75.6
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 45,
    "wikidata": "Q130885",
    "kowiki": "에우오플로케팔루스",
    "enwiki": "Euoplocephalus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Euoplocephalus_TD.png",
      "speculative": false
    },
    "imgv": "d0639445",
    "famous": true
  },
  {
    "id": "herrerasaurus",
    "genus": "Herrerasaurus",
    "nameKo": "헤레라사우루스",
    "range": {
      "start": 231.4,
      "end": 228.91
    },
    "period": "트라이아스기 후기",
    "diet": "육식",
    "sitelinks": 45,
    "wikidata": "Q131014",
    "kowiki": "헤레라사우루스",
    "enwiki": "Herrerasaurus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Herrerasaurus_TD.png",
      "speculative": false
    },
    "imgv": "1c8d698c",
    "famous": true
  },
  {
    "id": "kentrosaurus",
    "genus": "Kentrosaurus",
    "nameKo": "켄트로사우루스",
    "range": {
      "start": 152,
      "end": 152
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 44,
    "wikidata": "Q131094",
    "kowiki": "켄트로사우루스 (검룡)",
    "enwiki": "Kentrosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Kentrosaurus_TD.png",
      "speculative": false
    },
    "imgv": "270dca78",
    "famous": true
  },
  {
    "id": "corythosaurus",
    "genus": "Corythosaurus",
    "nameKo": "코리토사우루스",
    "range": {
      "start": 77,
      "end": 75.7
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 44,
    "wikidata": "Q131078",
    "kowiki": "코리토사우루스",
    "enwiki": "Corythosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Corythosaurus_TD.png",
      "speculative": false
    },
    "imgv": "8b0e0977",
    "famous": true
  },
  {
    "id": "protoceratops",
    "genus": "Protoceratops",
    "nameKo": "프로토케라톱스",
    "range": {
      "start": 75,
      "end": 71
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 44,
    "wikidata": "Q14506",
    "kowiki": "프로토케라톱스",
    "enwiki": "Protoceratops",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Protoceratops_TD.png",
      "speculative": false
    },
    "imgv": "41e7a8e8",
    "famous": true
  },
  {
    "id": "mamenchisaurus",
    "genus": "Mamenchisaurus",
    "nameKo": "마멘키사우루스",
    "aliases": [
      "마멘치사우루스"
    ],
    "range": {
      "start": 161,
      "end": 145
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 43,
    "wikidata": "Q131038",
    "kowiki": "마멘키사우루스",
    "enwiki": "Mamenchisaurus",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Mamenchisaurus_TD.png",
      "speculative": false
    },
    "imgv": "3e51d885",
    "famous": true
  },
  {
    "id": "brontosaurus",
    "genus": "Brontosaurus",
    "nameKo": "브론토사우루스",
    "range": {
      "start": 156.3,
      "end": 146.8
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 43,
    "wikidata": "Q3222766",
    "kowiki": "브론토사우루스",
    "enwiki": "Brontosaurus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Brontosaurus_TD.png",
      "speculative": false
    },
    "imgv": "988d82b3",
    "famous": true
  },
  {
    "id": "ornithomimus",
    "genus": "Ornithomimus",
    "nameKo": "오르니토미무스",
    "range": {
      "start": 76.5,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 43,
    "wikidata": "Q131067",
    "kowiki": "오르니토미무스",
    "enwiki": "Ornithomimus",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ornithomimus_TD.png",
      "speculative": false
    },
    "imgv": "1f322efa",
    "famous": true
  },
  {
    "id": "psittacosaurus",
    "genus": "Psittacosaurus",
    "nameKo": "프시타코사우루스",
    "range": {
      "start": 125,
      "end": 105
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 43,
    "wikidata": "Q132672",
    "kowiki": "프시타코사우루스",
    "enwiki": "Psittacosaurus",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Psittacosaurus_TD.png",
      "speculative": false
    },
    "imgv": "16d1f8a1",
    "famous": true
  },
  {
    "id": "camarasaurus",
    "genus": "Camarasaurus",
    "nameKo": "카마라사우루스",
    "range": {
      "start": 155,
      "end": 143
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 42,
    "wikidata": "Q14419",
    "kowiki": "카마라사우루스",
    "enwiki": "Camarasaurus",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Camarasaurus_TD.png",
      "speculative": false
    },
    "imgv": "2f5b7785",
    "famous": true
  },
  {
    "id": "lambeosaurus",
    "genus": "Lambeosaurus",
    "nameKo": "람베오사우루스",
    "range": {
      "start": 76.47,
      "end": 74.44
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 41,
    "wikidata": "Q132683",
    "kowiki": "람베오사우루스",
    "enwiki": "Lambeosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Lambeosaurus_TD.png",
      "speculative": false
    },
    "imgv": "62f19d9e",
    "famous": true
  },
  {
    "id": "maiasaura",
    "genus": "Maiasaura",
    "nameKo": "마이아사우라",
    "range": {
      "start": 86.3,
      "end": 70.6
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 41,
    "wikidata": "Q132414",
    "kowiki": "마이아사우라",
    "enwiki": "Maiasaura",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Maiasaura_TD.png",
      "speculative": false
    },
    "imgv": "2609cd60",
    "famous": true
  },
  {
    "id": "camptosaurus",
    "genus": "Camptosaurus",
    "nameKo": "캄프토사우루스",
    "range": {
      "start": 156.3,
      "end": 146.8
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 41,
    "wikidata": "Q133203",
    "kowiki": "캄프토사우루스",
    "enwiki": "Camptosaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Camptosaurus_TD.png",
      "speculative": false
    },
    "imgv": "afce0f21",
    "famous": true
  },
  {
    "id": "supersaurus",
    "genus": "Supersaurus",
    "nameKo": "슈퍼사우루스",
    "aliases": [
      "수퍼사우루스",
      "울트라사우루스",
      "수페르사우루스"
    ],
    "range": {
      "start": 153,
      "end": 145
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 40,
    "wikidata": "Q131177",
    "kowiki": "수페르사우루스",
    "enwiki": "Supersaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Supersaurus_TD.png",
      "speculative": false
    },
    "imgv": "f81f638f",
    "famous": true
  },
  {
    "id": "torosaurus",
    "genus": "Torosaurus",
    "nameKo": "토로사우루스",
    "range": {
      "start": 68,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 39,
    "wikidata": "Q14491",
    "kowiki": "토로사우루스",
    "enwiki": "Torosaurus",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Torosaurus_TD.png",
      "speculative": false
    },
    "imgv": "9619f293",
    "famous": true
  },
  {
    "id": "alamosaurus",
    "genus": "Alamosaurus",
    "nameKo": "알라모사우루스",
    "range": {
      "start": 68,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 38,
    "wikidata": "Q131583",
    "kowiki": "알라모사우루스",
    "enwiki": "Alamosaurus",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Alamosaurus_TD.png",
      "speculative": false
    },
    "imgv": "064c9c76",
    "famous": true
  },
  {
    "id": "torvosaurus",
    "genus": "Torvosaurus",
    "nameKo": "토르보사우루스",
    "range": {
      "start": 165,
      "end": 146.5
    },
    "period": "쥐라기 중기~후기",
    "diet": "육식",
    "sitelinks": 38,
    "wikidata": "Q131537",
    "kowiki": "토르보사우루스",
    "enwiki": "Torvosaurus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Torvosaurus_TD.png",
      "speculative": false
    },
    "imgv": "8a8faf8b",
    "famous": true
  },
  {
    "id": "doolysaurus",
    "genus": "Doolysaurus",
    "nameKo": "둘리사우루스",
    "range": {
      "start": 113,
      "end": 97
    },
    "period": "백악기 전기~후기",
    "diet": "잡식",
    "sitelinks": 9,
    "wikidata": "Q138722514",
    "kowiki": "둘리사우루스",
    "enwiki": "Doolysaurus",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Doolysaurus_TD.png",
      "speculative": true
    },
    "imgv": "309a28cd",
    "famous": true
  },
  {
    "id": "pachyrhinosaurus",
    "genus": "Pachyrhinosaurus",
    "nameKo": "파키리노사우루스",
    "range": {
      "start": 73.5,
      "end": 71
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 38,
    "wikidata": "Q131568",
    "kowiki": "파키리노사우루스",
    "enwiki": "Pachyrhinosaurus",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Pachyrhinosaurus_TD.png",
      "speculative": false
    },
    "imgv": "31910cd1"
  },
  {
    "id": "sauroposeidon",
    "genus": "Sauroposeidon",
    "nameKo": "사우로포세이돈",
    "range": {
      "start": 113,
      "end": 110
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 37,
    "wikidata": "Q131693",
    "kowiki": null,
    "enwiki": "Sauroposeidon",
    "image": {
      "width": 1920,
      "height": 1200,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Sauroposeidon_TD.png",
      "speculative": false
    },
    "imgv": "997e1c09"
  },
  {
    "id": "saurolophus",
    "genus": "Saurolophus",
    "nameKo": "사우롤로푸스",
    "range": {
      "start": 71.5,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 37,
    "wikidata": "Q131096",
    "kowiki": "사우롤로푸스",
    "enwiki": "Saurolophus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Saurolophus_TD.png",
      "speculative": false
    },
    "imgv": "159666c5"
  },
  {
    "id": "therizinosaurus",
    "genus": "Therizinosaurus",
    "nameKo": "테리지노사우루스",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 37,
    "wikidata": "Q131264",
    "kowiki": "테리지노사우루스",
    "enwiki": "Therizinosaurus",
    "image": {
      "width": 1920,
      "height": 1222,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Therizinosaurus_TD.png",
      "speculative": false
    },
    "imgv": "8f13a0c1"
  },
  {
    "id": "hesperornis",
    "genus": "Hesperornis",
    "nameKo": "헤스페로르니스",
    "range": {
      "start": 83.6,
      "end": 72
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 37,
    "wikidata": "Q733644",
    "kowiki": null,
    "enwiki": "Hesperornis",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Hesperornis_TD.png",
      "speculative": false
    },
    "imgv": "a1cd6157"
  },
  {
    "id": "deinocheirus",
    "genus": "Deinocheirus",
    "nameKo": "데이노케이루스",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 36,
    "wikidata": "Q131142",
    "kowiki": "데이노케이루스",
    "enwiki": "Deinocheirus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Deinocheirus_TD.png",
      "speculative": false
    },
    "imgv": "c2f76b88"
  },
  {
    "id": "scelidosaurus",
    "genus": "Scelidosaurus",
    "nameKo": "스켈리도사우루스",
    "range": {
      "start": 193,
      "end": 193
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 36,
    "wikidata": "Q18862",
    "kowiki": "스켈리도사우루스",
    "enwiki": "Scelidosaurus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Scelidosaurus_TD.png",
      "speculative": false
    },
    "imgv": "4bb8b243"
  },
  {
    "id": "anchiornis",
    "genus": "Anchiornis",
    "nameKo": "안키오르니스",
    "aliases": [
      "앙키오르니스"
    ],
    "range": {
      "start": 160.89,
      "end": 160.25
    },
    "period": "쥐라기 후기",
    "diet": "육식",
    "sitelinks": 36,
    "wikidata": "Q18511041",
    "kowiki": "안키오르니스",
    "enwiki": "Anchiornis",
    "image": {
      "width": 1920,
      "height": 1047,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Anchiornis_TD.png",
      "speculative": false
    },
    "imgv": "206b3466"
  },
  {
    "id": "edmontonia",
    "genus": "Edmontonia",
    "nameKo": "에드몬토니아",
    "range": {
      "start": 76.5,
      "end": 69
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 36,
    "wikidata": "Q245262",
    "kowiki": "에드몬토니아",
    "enwiki": "Edmontonia",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Edmontonia_TD.png",
      "speculative": false
    },
    "imgv": "26902491"
  },
  {
    "id": "cryolophosaurus",
    "genus": "Cryolophosaurus",
    "nameKo": "크리올로포사우루스",
    "aliases": [
      "크리욜로포사우루스"
    ],
    "range": {
      "start": 194.6,
      "end": 182
    },
    "period": "쥐라기 전기",
    "diet": "육식",
    "sitelinks": 36,
    "wikidata": "Q131166",
    "kowiki": "크리올로포사우루스",
    "enwiki": "Cryolophosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Cryolophosaurus_TD.png",
      "speculative": false
    },
    "imgv": "aff96fab"
  },
  {
    "id": "heterodontosaurus",
    "genus": "Heterodontosaurus",
    "nameKo": "헤테로돈토사우루스",
    "range": {
      "start": 200,
      "end": 190
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 36,
    "wikidata": "Q131188",
    "kowiki": "헤테로돈토사우루스",
    "enwiki": "Heterodontosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Heterodontosaurus_TD.png",
      "speculative": false
    },
    "imgv": "833c5cc4"
  },
  {
    "id": "hypsilophodon",
    "genus": "Hypsilophodon",
    "nameKo": "힙실로포돈",
    "range": {
      "start": 130,
      "end": 125
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 36,
    "wikidata": "Q18510952",
    "kowiki": "힙실로포돈",
    "enwiki": "Hypsilophodon",
    "image": {
      "width": 1920,
      "height": 704,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Hypsilophodon_TD.png",
      "speculative": false
    },
    "imgv": "8482417e"
  },
  {
    "id": "dromaeosaurus",
    "genus": "Dromaeosaurus",
    "nameKo": "드로마에오사우루스",
    "range": {
      "start": 77,
      "end": 74.4
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 35,
    "wikidata": "Q131082",
    "kowiki": "드로마에오사우루스",
    "enwiki": "Dromaeosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Dromaeosaurus_TD.png",
      "speculative": false
    },
    "imgv": "ff12ab75"
  },
  {
    "id": "achillobator",
    "genus": "Achillobator",
    "nameKo": "아킬로바토르",
    "range": {
      "start": 96,
      "end": 89
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 35,
    "wikidata": "Q132445",
    "kowiki": null,
    "enwiki": "Achillobator",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Achillobator_TD.png",
      "speculative": false
    },
    "imgv": "467bfe94"
  },
  {
    "id": "gigantoraptor",
    "genus": "Gigantoraptor",
    "nameKo": "기간토랍토르",
    "range": {
      "start": 95,
      "end": 80
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 34,
    "wikidata": "Q310496",
    "kowiki": "기간토랍토르",
    "enwiki": "Gigantoraptor",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Gigantoraptor_TD.png",
      "speculative": false
    },
    "imgv": "a2ddc115"
  },
  {
    "id": "giraffatitan",
    "genus": "Giraffatitan",
    "nameKo": "기라파티탄",
    "range": {
      "start": 150,
      "end": 145
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 34,
    "wikidata": "Q14410",
    "kowiki": null,
    "enwiki": "Giraffatitan",
    "image": {
      "width": 1920,
      "height": 1222,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Giraffatitan_TD.png",
      "speculative": false
    },
    "imgv": "d5b1a561"
  },
  {
    "id": "barapasaurus",
    "genus": "Barapasaurus",
    "nameKo": "바라파사우루스",
    "range": {
      "start": 196,
      "end": 190
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 33,
    "wikidata": "Q131644",
    "kowiki": "바라파사우루스",
    "enwiki": "Barapasaurus",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Barapasaurus_TD.png",
      "speculative": false
    },
    "imgv": "95a850bd"
  },
  {
    "id": "yutyrannus",
    "genus": "Yutyrannus",
    "nameKo": "유티라누스",
    "range": {
      "start": 125,
      "end": 125
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 33,
    "wikidata": "Q131710",
    "kowiki": "유티라누스",
    "enwiki": "Yutyrannus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Yutyrannus_TD.png",
      "speculative": false
    },
    "imgv": "ebda5ce1"
  },
  {
    "id": "huayangosaurus",
    "genus": "Huayangosaurus",
    "nameKo": "후양고사우루스",
    "aliases": [
      "휴양고사우루스",
      "화양고사우루스"
    ],
    "range": {
      "start": 170.3,
      "end": 163.5
    },
    "period": "쥐라기 중기",
    "diet": "초식",
    "sitelinks": 33,
    "wikidata": "Q131648",
    "kowiki": "후양고사우루스",
    "enwiki": "Huayangosaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Huayangosaurus_TD.png",
      "speculative": false
    },
    "imgv": "cb228e7e"
  },
  {
    "id": "majungasaurus",
    "genus": "Majungasaurus",
    "nameKo": "마준가사우루스",
    "range": {
      "start": 70,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 32,
    "wikidata": "Q18511009",
    "kowiki": "마준가사우루스",
    "enwiki": "Majungasaurus",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Majungasaurus_TD.png",
      "speculative": false
    },
    "imgv": "7d148174"
  },
  {
    "id": "mononykus",
    "genus": "Mononykus",
    "nameKo": "모노니쿠스",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 32,
    "wikidata": "Q131421",
    "kowiki": "모노니쿠스",
    "enwiki": "Mononykus",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Mononykus_TD.png",
      "speculative": false
    },
    "imgv": "4887c02b"
  },
  {
    "id": "balaur",
    "genus": "Balaur",
    "nameKo": "발라우르",
    "range": {
      "start": 70,
      "end": 70
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 32,
    "wikidata": "Q18511081",
    "kowiki": "발라우르",
    "enwiki": "Balaur bondoc",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Balaur_TD.png",
      "speculative": false
    },
    "imgv": "d923f8d8"
  },
  {
    "id": "megaraptor",
    "genus": "Megaraptor",
    "nameKo": "메가랍토르",
    "range": {
      "start": 90,
      "end": 88
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 31,
    "wikidata": "Q131540",
    "kowiki": "메가랍토르",
    "enwiki": "Megaraptor",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Megaraptor_TD.png",
      "speculative": false
    },
    "imgv": "7e636ecc"
  },
  {
    "id": "saltasaurus",
    "genus": "Saltasaurus",
    "nameKo": "살타사우루스",
    "range": {
      "start": 70,
      "end": 68
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 31,
    "wikidata": "Q131111",
    "kowiki": "살타사우루스",
    "enwiki": "Saltasaurus",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Saltasaurus_TD.png",
      "speculative": false
    },
    "imgv": "7b431a20"
  },
  {
    "id": "gastonia",
    "genus": "Gastonia",
    "nameKo": "가스토니아",
    "range": {
      "start": 139,
      "end": 125.77
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 30,
    "wikidata": "Q134170",
    "kowiki": "가스토니아",
    "enwiki": "Gastonia (dinosaur)",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Gastonia_TD.png",
      "speculative": false
    },
    "imgv": "c4b1198c"
  },
  {
    "id": "guanlong",
    "genus": "Guanlong",
    "nameKo": "구안롱",
    "aliases": [
      "관롱"
    ],
    "range": {
      "start": 160,
      "end": 160
    },
    "period": "쥐라기 후기",
    "diet": "육식",
    "sitelinks": 30,
    "wikidata": "Q131121",
    "kowiki": "구안롱",
    "enwiki": "Guanlong",
    "image": {
      "width": 1920,
      "height": 800,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Guanlong_TD.png",
      "speculative": false
    },
    "imgv": "70e78d76"
  },
  {
    "id": "nigersaurus",
    "genus": "Nigersaurus",
    "nameKo": "니게르사우루스",
    "range": {
      "start": 115,
      "end": 105
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 30,
    "wikidata": "Q131407",
    "kowiki": "니게르사우루스",
    "enwiki": "Nigersaurus",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Nigersaurus_TD.png",
      "speculative": false
    },
    "imgv": "115b979c"
  },
  {
    "id": "dryosaurus",
    "genus": "Dryosaurus",
    "nameKo": "드리오사우루스",
    "range": {
      "start": 155,
      "end": 145
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 30,
    "wikidata": "Q131085",
    "kowiki": "드리오사우루스",
    "enwiki": "Dryosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Dryosaurus_TD.png",
      "speculative": false
    },
    "imgv": "641d81f2"
  },
  {
    "id": "buitreraptor",
    "genus": "Buitreraptor",
    "nameKo": "부이트레랍토르",
    "range": {
      "start": 111,
      "end": 106
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 30,
    "wikidata": "Q133137",
    "kowiki": "부이트레랍토르",
    "enwiki": "Buitreraptor",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Buitreraptor_TD.png",
      "speculative": false
    },
    "imgv": "c55086f4"
  },
  {
    "id": "scutellosaurus",
    "genus": "Scutellosaurus",
    "nameKo": "스쿠텔로사우루스",
    "range": {
      "start": 196,
      "end": 196
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 30,
    "wikidata": "Q131646",
    "kowiki": "스쿠텔로사우루스",
    "enwiki": "Scutellosaurus",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Scutellosaurus_TD.png",
      "speculative": false
    },
    "imgv": "e0d831b6"
  },
  {
    "id": "caudipteryx",
    "genus": "Caudipteryx",
    "nameKo": "카우디프테릭스",
    "aliases": [
      "카우딥테릭스"
    ],
    "range": {
      "start": 124.6,
      "end": 124.6
    },
    "period": "백악기 전기",
    "diet": "잡식",
    "sitelinks": 30,
    "wikidata": "Q131069",
    "kowiki": "카우딥테릭스",
    "enwiki": "Caudipteryx",
    "image": {
      "width": 1920,
      "height": 1152,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Caudipteryx_TD.png",
      "speculative": false
    },
    "imgv": "a0a360fe"
  },
  {
    "id": "tenontosaurus",
    "genus": "Tenontosaurus",
    "nameKo": "테논토사우루스",
    "range": {
      "start": 115,
      "end": 108
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 30,
    "wikidata": "Q131103",
    "kowiki": "테논토사우루스",
    "enwiki": "Tenontosaurus",
    "image": {
      "width": 1920,
      "height": 443,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tenontosaurus_TD.png",
      "speculative": false
    },
    "imgv": "c2baa541"
  },
  {
    "id": "polacanthus",
    "genus": "Polacanthus",
    "nameKo": "폴라칸투스",
    "range": {
      "start": 130,
      "end": 125
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 30,
    "wikidata": "Q134162",
    "kowiki": "폴라칸투스",
    "enwiki": "Polacanthus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Polacanthus_TD.png",
      "speculative": false
    },
    "imgv": "fd408624"
  },
  {
    "id": "hadrosaurus",
    "genus": "Hadrosaurus",
    "nameKo": "하드로사우루스",
    "range": {
      "start": 83.6,
      "end": 77.9
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 30,
    "wikidata": "Q14511",
    "kowiki": "하드로사우루스",
    "enwiki": "Hadrosaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Hadrosaurus_TD.png",
      "speculative": false
    },
    "imgv": "cb68d446"
  },
  {
    "id": "stegoceras",
    "genus": "Stegoceras",
    "nameKo": "스테고케라스",
    "range": {
      "start": 77.5,
      "end": 74
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 29,
    "wikidata": "Q134191",
    "kowiki": "스테고케라스",
    "enwiki": "Stegoceras",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Stegoceras_TD.png",
      "speculative": false
    },
    "imgv": "0d05b8b9"
  },
  {
    "id": "yangchuanosaurus",
    "genus": "Yangchuanosaurus",
    "nameKo": "양추아노사우루스",
    "range": {
      "start": 168.3,
      "end": 145
    },
    "period": "쥐라기 중기~후기",
    "diet": "육식",
    "sitelinks": 29,
    "wikidata": "Q131131",
    "kowiki": "양추아노사우루스",
    "enwiki": "Yangchuanosaurus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Yangchuanosaurus_TD.png",
      "speculative": false
    },
    "imgv": "e88eec44"
  },
  {
    "id": "europasaurus",
    "genus": "Europasaurus",
    "nameKo": "에우로파사우루스",
    "range": {
      "start": 154,
      "end": 151
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 29,
    "wikidata": "Q131712",
    "kowiki": "에우로파사우루스",
    "enwiki": "Europasaurus",
    "image": {
      "width": 1920,
      "height": 1222,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Europasaurus_TD.png",
      "speculative": false
    },
    "imgv": "1fa8b097"
  },
  {
    "id": "gryposaurus",
    "genus": "Gryposaurus",
    "nameKo": "그리포사우루스",
    "range": {
      "start": 80,
      "end": 75
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 28,
    "wikidata": "Q385949",
    "kowiki": null,
    "enwiki": "Gryposaurus",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Gryposaurus_TD.png",
      "speculative": false
    },
    "imgv": "3dc5d2a4"
  },
  {
    "id": "nanotyrannus",
    "genus": "Nanotyrannus",
    "nameKo": "나노티라누스",
    "range": {
      "start": 67,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 28,
    "wikidata": "Q131673",
    "kowiki": "나노티라누스",
    "enwiki": "Nanotyrannus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Nanotyrannus_TD.png",
      "speculative": false
    },
    "imgv": "e0f3d178"
  },
  {
    "id": "rajasaurus",
    "genus": "Rajasaurus",
    "nameKo": "라자사우루스",
    "range": {
      "start": 69,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 28,
    "wikidata": "Q31881",
    "kowiki": "라자사우루스",
    "enwiki": "Rajasaurus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Rajasaurus_TD.png",
      "speculative": false
    },
    "imgv": "398b3192"
  },
  {
    "id": "lythronax",
    "genus": "Lythronax",
    "nameKo": "리트로낙스",
    "range": {
      "start": 81.9,
      "end": 81.5
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 28,
    "wikidata": "Q15137014",
    "kowiki": "리트로낙스",
    "enwiki": "Lythronax",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Lythronax_TD.png",
      "speculative": false
    },
    "imgv": "7333a38b"
  },
  {
    "id": "muttaburrasaurus",
    "genus": "Muttaburrasaurus",
    "nameKo": "무타부라사우루스",
    "range": {
      "start": 106.3,
      "end": 93.9
    },
    "period": "백악기 전기~후기",
    "diet": "초식",
    "sitelinks": 28,
    "wikidata": "Q131170",
    "kowiki": "무타부라사우루스",
    "enwiki": "Muttaburrasaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Muttaburrasaurus_TD.png",
      "speculative": false
    },
    "imgv": "56000789"
  },
  {
    "id": "shuvuuia",
    "genus": "Shuvuuia",
    "nameKo": "슈부이아",
    "range": {
      "start": 75,
      "end": 75
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 28,
    "wikidata": "Q134230",
    "kowiki": "슈부이아",
    "enwiki": "Shuvuuia",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Shuvuuia_TD.png",
      "speculative": false
    },
    "imgv": "c99186a0"
  },
  {
    "id": "aardonyx",
    "genus": "Aardonyx",
    "nameKo": "아르도닉스",
    "range": {
      "start": 201.3,
      "end": 190.8
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 28,
    "wikidata": "Q131298",
    "kowiki": null,
    "enwiki": "Aardonyx",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Aardonyx_TD.png",
      "speculative": false
    },
    "imgv": "df5f7760"
  },
  {
    "id": "abrosaurus",
    "genus": "Abrosaurus",
    "nameKo": "아브로사우루스",
    "range": {
      "start": 168,
      "end": 161
    },
    "period": "쥐라기 중기",
    "diet": "초식",
    "sitelinks": 28,
    "wikidata": "Q131604",
    "kowiki": null,
    "enwiki": "Abrosaurus",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Abrosaurus_TD.png",
      "speculative": false
    },
    "imgv": "4fc19a7c"
  },
  {
    "id": "alxasaurus",
    "genus": "Alxasaurus",
    "nameKo": "알라샤사우루스",
    "aliases": [
      "알사사우루스"
    ],
    "range": {
      "start": 113,
      "end": 100.5
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 28,
    "wikidata": "Q311286",
    "kowiki": "알사사우루스",
    "enwiki": "Alxasaurus",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Alxasaurus_TD.png",
      "speculative": false
    },
    "imgv": "13286a89"
  },
  {
    "id": "olorotitan",
    "genus": "Olorotitan",
    "nameKo": "올로로티탄",
    "range": {
      "start": 72,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 28,
    "wikidata": "Q132470",
    "kowiki": "올로로티탄",
    "enwiki": "Olorotitan",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Olorotitan_TD.png",
      "speculative": false
    },
    "imgv": "4cffea19"
  },
  {
    "id": "yi",
    "genus": "Yi",
    "nameKo": "이",
    "range": {
      "start": 160,
      "end": 157
    },
    "period": "쥐라기 후기",
    "diet": "육식",
    "sitelinks": 28,
    "wikidata": "Q19842095",
    "kowiki": null,
    "enwiki": "Yi (dinosaur)",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Yi_TD.png",
      "speculative": false
    },
    "imgv": "15f11a2d"
  },
  {
    "id": "concavenator",
    "genus": "Concavenator",
    "nameKo": "콘카베나토르",
    "range": {
      "start": 125,
      "end": 125
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 28,
    "wikidata": "Q131715",
    "kowiki": "콘카베나토르",
    "enwiki": "Concavenator",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Concavenator_TD.png",
      "speculative": false
    },
    "imgv": "26e34b5f"
  },
  {
    "id": "dacentrurus",
    "genus": "Dacentrurus",
    "nameKo": "다켄트루루스",
    "aliases": [
      "다센트루루스"
    ],
    "range": {
      "start": 154,
      "end": 140
    },
    "period": "쥐라기 후기~백악기 전기",
    "diet": "초식",
    "sitelinks": 27,
    "wikidata": "Q131760",
    "kowiki": "다켄트루루스",
    "enwiki": "Dacentrurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Dacentrurus_TD.png",
      "speculative": false
    },
    "imgv": "16f5d92e"
  },
  {
    "id": "dryptosaurus",
    "genus": "Dryptosaurus",
    "nameKo": "드립토사우루스",
    "range": {
      "start": 67,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 27,
    "wikidata": "Q131634",
    "kowiki": "드립토사우루스",
    "enwiki": "Dryptosaurus",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Dryptosaurus_TD.png",
      "speculative": false
    },
    "imgv": "517e922a"
  },
  {
    "id": "rapetosaurus",
    "genus": "Rapetosaurus",
    "nameKo": "라페토사우루스",
    "range": {
      "start": 70,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 27,
    "wikidata": "Q135300",
    "kowiki": "라페토사우루스",
    "enwiki": "Rapetosaurus",
    "image": {
      "width": 1920,
      "height": 1222,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Rapetosaurus_TD.png",
      "speculative": false
    },
    "imgv": "06a24032"
  },
  {
    "id": "micropachycephalosaurus",
    "genus": "Micropachycephalosaurus",
    "nameKo": "미크로파키케팔로사우루스",
    "range": {
      "start": 83.6,
      "end": 72.2
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 27,
    "wikidata": "Q131775",
    "kowiki": "미크로파키케팔로사우루스",
    "enwiki": "Micropachycephalosaurus",
    "image": {
      "width": 1920,
      "height": 832,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Micropachycephalosaurus_TD.png",
      "speculative": false
    },
    "imgv": "592d81dd"
  },
  {
    "id": "australovenator",
    "genus": "Australovenator",
    "nameKo": "아우스트랄로베나토르",
    "range": {
      "start": 95,
      "end": 95
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 27,
    "wikidata": "Q131278",
    "kowiki": "아우스트랄로베나토르",
    "enwiki": "Australovenator",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Australovenator_TD.png",
      "speculative": false
    },
    "imgv": "c4bc3e47"
  },
  {
    "id": "citipati",
    "genus": "Citipati",
    "nameKo": "키티파티",
    "range": {
      "start": 75,
      "end": 71
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 27,
    "wikidata": "Q131735",
    "kowiki": "키티파티",
    "enwiki": "Citipati",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Citipati_TD.png",
      "speculative": false
    },
    "imgv": "dc4e1fe5"
  },
  {
    "id": "paralititan",
    "genus": "Paralititan",
    "nameKo": "파랄리티탄",
    "aliases": [
      "파라리티탄"
    ],
    "range": {
      "start": 100.5,
      "end": 93.9
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 27,
    "wikidata": "Q131636",
    "kowiki": "파랄리티탄",
    "enwiki": "Paralititan",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Paralititan_TD.png",
      "speculative": false
    },
    "imgv": "7acc4e77"
  },
  {
    "id": "nanuqsaurus",
    "genus": "Nanuqsaurus",
    "nameKo": "나누크사우루스",
    "range": {
      "start": 73,
      "end": 73
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 26,
    "wikidata": "Q15933442",
    "kowiki": "나누크사우루스",
    "enwiki": "Nanuqsaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Nanuqsaurus_TD.png",
      "speculative": false
    },
    "imgv": "8cd3e7f1"
  },
  {
    "id": "austroraptor",
    "genus": "Austroraptor",
    "nameKo": "아우스트로랍토르",
    "range": {
      "start": 76.5,
      "end": 68
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 26,
    "wikidata": "Q132257",
    "kowiki": null,
    "enwiki": "Austroraptor",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Austroraptor_TD.png",
      "speculative": false
    },
    "imgv": "fabcbd5f"
  },
  {
    "id": "zalmoxes",
    "genus": "Zalmoxes",
    "nameKo": "잘목세스",
    "range": {
      "start": 70,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 26,
    "wikidata": "Q132538",
    "kowiki": "잘목세스",
    "enwiki": "Zalmoxes",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Zalmoxes_TD.png",
      "speculative": false
    },
    "imgv": "ebc1b91e"
  },
  {
    "id": "pelecanimimus",
    "genus": "Pelecanimimus",
    "nameKo": "펠레카니미무스",
    "range": {
      "start": 125,
      "end": 125
    },
    "period": "백악기 전기",
    "diet": "잡식",
    "sitelinks": 26,
    "wikidata": "Q134151",
    "kowiki": "펠레카니미무스",
    "enwiki": "Pelecanimimus",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Pelecanimimus_TD.png",
      "speculative": false
    },
    "imgv": "e9ee1a5f"
  },
  {
    "id": "brachytrachelopan",
    "genus": "Brachytrachelopan",
    "nameKo": "브라키트라켈로판",
    "range": {
      "start": 160,
      "end": 150
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 25,
    "wikidata": "Q131670",
    "kowiki": "브라키트라켈로판",
    "enwiki": "Brachytrachelopan",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Brachytrachelopan_TD.png",
      "speculative": false
    },
    "imgv": "d194dc4b"
  },
  {
    "id": "tarchia",
    "genus": "Tarchia",
    "nameKo": "타르키아",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 25,
    "wikidata": "Q135304",
    "kowiki": "타르키아",
    "enwiki": "Tarchia",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tarchia_TD.png",
      "speculative": false
    },
    "imgv": "7d16970b"
  },
  {
    "id": "hylaeosaurus",
    "genus": "Hylaeosaurus",
    "nameKo": "힐라에오사우루스",
    "range": {
      "start": 140,
      "end": 136
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 25,
    "wikidata": "Q131770",
    "kowiki": "힐라에오사우루스",
    "enwiki": "Hylaeosaurus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Hylaeosaurus_TD.png",
      "speculative": false
    },
    "imgv": "5beb5111"
  },
  {
    "id": "megapnosaurus",
    "genus": "Megapnosaurus",
    "nameKo": "메갑노사우루스",
    "aliases": [
      "신타르수스"
    ],
    "range": {
      "start": 199,
      "end": 188
    },
    "period": "쥐라기 전기",
    "diet": "육식",
    "sitelinks": 24,
    "wikidata": "Q277277",
    "kowiki": "메갑노사우루스",
    "enwiki": "Megapnosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Megapnosaurus_TD.png",
      "speculative": false
    },
    "imgv": "0c2f0630"
  },
  {
    "id": "meraxes",
    "genus": "Meraxes",
    "nameKo": "메락세스",
    "range": {
      "start": 106.2,
      "end": 106.2
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 24,
    "wikidata": "Q112969374",
    "kowiki": "메락세스",
    "enwiki": "Meraxes",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Meraxes_TD.png",
      "speculative": false
    },
    "imgv": "ea37ebf7"
  },
  {
    "id": "borealopelta",
    "genus": "Borealopelta",
    "nameKo": "보레알로펠타",
    "range": {
      "start": 112,
      "end": 106
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 24,
    "wikidata": "Q29947914",
    "kowiki": "보레알로펠타",
    "enwiki": "Borealopelta",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Borealopelta_TD.png",
      "speculative": false
    },
    "imgv": "d32f1ca2"
  },
  {
    "id": "astrodon",
    "genus": "Astrodon",
    "nameKo": "아스트로돈",
    "range": {
      "start": 112,
      "end": 112
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 24,
    "wikidata": "Q128194",
    "kowiki": null,
    "enwiki": "Astrodon",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Astrodon_TD.png",
      "speculative": false
    },
    "imgv": "9b12402d"
  },
  {
    "id": "utahceratops",
    "genus": "Utahceratops",
    "nameKo": "우타케라톱스",
    "range": {
      "start": 76.4,
      "end": 75.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 24,
    "wikidata": "Q134308",
    "kowiki": "우타케라톱스",
    "enwiki": "Utahceratops",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Utahceratops_TD.png",
      "speculative": false
    },
    "imgv": "a6c87be1"
  },
  {
    "id": "isisaurus",
    "genus": "Isisaurus",
    "nameKo": "이시사우루스",
    "range": {
      "start": 70,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 24,
    "wikidata": "Q311505",
    "kowiki": "이시사우루스",
    "enwiki": "Isisaurus",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Isisaurus_TD.png",
      "speculative": false
    },
    "imgv": "24d116e5"
  },
  {
    "id": "prenocephale",
    "genus": "Prenocephale",
    "nameKo": "프레노케팔레",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 24,
    "wikidata": "Q134220",
    "kowiki": "프레노케팔레",
    "enwiki": "Prenocephale",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Prenocephale_TD.png",
      "speculative": false
    },
    "imgv": "0e509a83"
  },
  {
    "id": "maraapunisaurus",
    "genus": "Maraapunisaurus",
    "nameKo": "마라아푸니사우루스",
    "range": {
      "start": 150,
      "end": 150
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 23,
    "wikidata": "Q57612918",
    "kowiki": null,
    "enwiki": "Maraapunisaurus",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Maraapunisaurus_TD.png",
      "speculative": true
    },
    "imgv": "a163922f"
  },
  {
    "id": "arrhinoceratops",
    "genus": "Arrhinoceratops",
    "nameKo": "아르히노케라톱스",
    "range": {
      "start": 70.6,
      "end": 70
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 23,
    "wikidata": "Q131595",
    "kowiki": "아르히노케라톱스",
    "enwiki": "Arrhinoceratops",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Arrhinoceratops_TD.png",
      "speculative": false
    },
    "imgv": "c240ea19"
  },
  {
    "id": "atlasaurus",
    "genus": "Atlasaurus",
    "nameKo": "아틀라사우루스",
    "range": {
      "start": 167.7,
      "end": 164.7
    },
    "period": "쥐라기 중기",
    "diet": "초식",
    "sitelinks": 23,
    "wikidata": "Q2456661",
    "kowiki": null,
    "enwiki": "Atlasaurus",
    "image": {
      "width": 1920,
      "height": 1344,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Atlasaurus_TD.png",
      "speculative": false
    },
    "imgv": "7790b70d"
  },
  {
    "id": "appalachiosaurus",
    "genus": "Appalachiosaurus",
    "nameKo": "아팔라치오사우루스",
    "range": {
      "start": 82,
      "end": 77.9
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 23,
    "wikidata": "Q773996",
    "kowiki": "아팔라치오사우루스",
    "enwiki": "Appalachiosaurus",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Appalachiosaurus_TD.png",
      "speculative": false
    },
    "imgv": "3456fc64"
  },
  {
    "id": "albertaceratops",
    "genus": "Albertaceratops",
    "nameKo": "알베르타케라톱스",
    "range": {
      "start": 77.5,
      "end": 77.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 23,
    "wikidata": "Q131573",
    "kowiki": "알베르타케라톱스",
    "enwiki": "Albertaceratops",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Albertaceratops_TD.png",
      "speculative": false
    },
    "imgv": "7e1a6b4b"
  },
  {
    "id": "eotriceratops",
    "genus": "Eotriceratops",
    "nameKo": "에오트리케라톱스",
    "range": {
      "start": 68.8,
      "end": 68.8
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 23,
    "wikidata": "Q132611",
    "kowiki": "에오트리케라톱스",
    "enwiki": "Eotriceratops",
    "image": {
      "width": 1920,
      "height": 896,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Eotriceratops_TD.png",
      "speculative": false
    },
    "imgv": "e14b784b"
  },
  {
    "id": "tawa",
    "genus": "Tawa",
    "nameKo": "타와",
    "range": {
      "start": 215,
      "end": 215
    },
    "period": "트라이아스기 후기",
    "diet": "육식",
    "sitelinks": 23,
    "wikidata": "Q22113739",
    "kowiki": null,
    "enwiki": "Tawa hallae",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tawa_TD.png",
      "speculative": false
    },
    "imgv": "fa9a1b8a"
  },
  {
    "id": "patagotitan",
    "genus": "Patagotitan",
    "nameKo": "파타고티탄",
    "range": {
      "start": 101.62,
      "end": 101.62
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 23,
    "wikidata": "Q17103736",
    "kowiki": null,
    "enwiki": "Patagotitan",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino (UnexpectedDinoLesson)",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:UnexpectedDinoLesson",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Patagotitan_TD.png",
      "speculative": false
    },
    "imgv": "560c6887"
  },
  {
    "id": "nasutoceratops",
    "genus": "Nasutoceratops",
    "nameKo": "나수토케라톱스",
    "range": {
      "start": 75.9,
      "end": 75.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 22,
    "wikidata": "Q3914791",
    "kowiki": "나수토케라톱스",
    "enwiki": "Nasutoceratops",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Nasutoceratops_TD.png",
      "speculative": false
    },
    "imgv": "f8daf38e"
  },
  {
    "id": "sarcosaurus",
    "genus": "Sarcosaurus",
    "nameKo": "사르코사우루스",
    "range": {
      "start": 200,
      "end": 194
    },
    "period": "쥐라기 전기",
    "diet": "육식",
    "sitelinks": 22,
    "wikidata": "Q134634",
    "kowiki": null,
    "enwiki": "Sarcosaurus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Sarcosaurus_TD.png",
      "speculative": false
    },
    "imgv": "cb60de76"
  },
  {
    "id": "incisivosaurus",
    "genus": "Incisivosaurus",
    "nameKo": "인키시보사우루스",
    "aliases": [
      "인시시보사우루스"
    ],
    "range": {
      "start": 126,
      "end": 124
    },
    "period": "백악기 전기",
    "diet": "잡식",
    "sitelinks": 22,
    "wikidata": "Q131932",
    "kowiki": "인키시보사우루스",
    "enwiki": "Incisivosaurus",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Incisivosaurus_TD.png",
      "speculative": false
    },
    "imgv": "0628546e"
  },
  {
    "id": "diabloceratops",
    "genus": "Diabloceratops",
    "nameKo": "디아블로케라톱스",
    "range": {
      "start": 81.4,
      "end": 81
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 21,
    "wikidata": "Q132291",
    "kowiki": "디아블로케라톱스",
    "enwiki": "Diabloceratops",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Diabloceratops_TD.png",
      "speculative": false
    },
    "imgv": "1d2798d9"
  },
  {
    "id": "rebbachisaurus",
    "genus": "Rebbachisaurus",
    "nameKo": "레바키사우루스",
    "range": {
      "start": 99,
      "end": 97
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 21,
    "wikidata": "Q133675",
    "kowiki": "레바키사우루스",
    "enwiki": "Rebbachisaurus",
    "image": {
      "width": 1920,
      "height": 512,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Rebbachisaurus_TD.png",
      "speculative": false
    },
    "imgv": "43b0f09c"
  },
  {
    "id": "siats",
    "genus": "Siats",
    "nameKo": "시아츠",
    "range": {
      "start": 99,
      "end": 94.5
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 21,
    "wikidata": "Q15221367",
    "kowiki": null,
    "enwiki": "Siats",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Siats_TD.png",
      "speculative": true
    },
    "imgv": "d9f390ad"
  },
  {
    "id": "emausaurus",
    "genus": "Emausaurus",
    "nameKo": "에마우사우루스",
    "range": {
      "start": 183,
      "end": 182
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 21,
    "wikidata": "Q133065",
    "kowiki": "에마우사우루스",
    "enwiki": "Emausaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Emausaurus_TD.png",
      "speculative": false
    },
    "imgv": "cb23a74f"
  },
  {
    "id": "oryctodromeus",
    "genus": "Oryctodromeus",
    "nameKo": "오릭토드로메우스",
    "range": {
      "start": 105,
      "end": 96
    },
    "period": "백악기 전기~후기",
    "diet": "초식",
    "sitelinks": 21,
    "wikidata": "Q133146",
    "kowiki": "오릭토드로메우스",
    "enwiki": "Oryctodromeus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Oryctodromeus_TD.png",
      "speculative": false
    },
    "imgv": "dc666e26"
  },
  {
    "id": "lusotitan",
    "genus": "Lusotitan",
    "nameKo": "루소티탄",
    "range": {
      "start": 152,
      "end": 152
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 20,
    "wikidata": "Q132526",
    "kowiki": null,
    "enwiki": "Lusotitan",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Lusotitan_TD.png",
      "speculative": false
    },
    "imgv": "b002f433"
  },
  {
    "id": "sinotyrannus",
    "genus": "Sinotyrannus",
    "nameKo": "시노티라누스",
    "range": {
      "start": 124,
      "end": 124
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 20,
    "wikidata": "Q1187687",
    "kowiki": "시노티라누스",
    "enwiki": "Sinotyrannus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Sinotyrannus_TD.png",
      "speculative": false
    },
    "imgv": "e5678c57"
  },
  {
    "id": "anzu",
    "genus": "Anzu",
    "nameKo": "안주",
    "range": {
      "start": 67.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 20,
    "wikidata": "Q15966623",
    "kowiki": null,
    "enwiki": "Anzu (dinosaur)",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Anzu_TD.png",
      "speculative": false
    },
    "imgv": "4e0e4f24"
  },
  {
    "id": "albertonykus",
    "genus": "Albertonykus",
    "nameKo": "알베르토니쿠스",
    "range": {
      "start": 68.5,
      "end": 68.5
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 20,
    "wikidata": "Q131750",
    "kowiki": null,
    "enwiki": "Albertonykus",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Albertonykus_TD.png",
      "speculative": false
    },
    "imgv": "723b2b63"
  },
  {
    "id": "ozraptor",
    "genus": "Ozraptor",
    "nameKo": "오즈랍토르",
    "range": {
      "start": 169,
      "end": 169
    },
    "period": "쥐라기 중기",
    "diet": "육식",
    "sitelinks": 20,
    "wikidata": "Q2147651",
    "kowiki": null,
    "enwiki": "Ozraptor",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ozraptor_TD.png",
      "speculative": true
    },
    "imgv": "dbcf72df"
  },
  {
    "id": "chilesaurus",
    "genus": "Chilesaurus",
    "nameKo": "칠레사우루스",
    "range": {
      "start": 147,
      "end": 147
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 20,
    "wikidata": "Q19836626",
    "kowiki": null,
    "enwiki": "Chilesaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Chilesaurus_TD.png",
      "speculative": false
    },
    "imgv": "5002b086"
  },
  {
    "id": "marshosaurus",
    "genus": "Marshosaurus",
    "nameKo": "마르소사우루스",
    "aliases": [
      "마르쇼사우루스"
    ],
    "range": {
      "start": 155,
      "end": 152
    },
    "period": "쥐라기 후기",
    "diet": "육식",
    "sitelinks": 19,
    "wikidata": "Q136872",
    "kowiki": "마르쇼사우루스",
    "enwiki": "Marshosaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Marshosaurus_TD.png",
      "speculative": false
    },
    "imgv": "a8de452e"
  },
  {
    "id": "mantellisaurus",
    "genus": "Mantellisaurus",
    "nameKo": "만텔리사우루스",
    "range": {
      "start": 130,
      "end": 120
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 19,
    "wikidata": "Q783455",
    "kowiki": null,
    "enwiki": "Mantellisaurus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Mantellisaurus_TD.png",
      "speculative": false
    },
    "imgv": "6b8e7fc0"
  },
  {
    "id": "medusaceratops",
    "genus": "Medusaceratops",
    "nameKo": "메두사케라톱스",
    "range": {
      "start": 77.5,
      "end": 77.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 19,
    "wikidata": "Q2272018",
    "kowiki": "메두사케라톱스",
    "enwiki": "Medusaceratops",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Medusaceratops_TD.png",
      "speculative": false
    },
    "imgv": "5b834a5b"
  },
  {
    "id": "moros",
    "genus": "Moros",
    "nameKo": "모로스",
    "range": {
      "start": 96.4,
      "end": 96.4
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 19,
    "wikidata": "Q61806760",
    "kowiki": null,
    "enwiki": "Moros intrepidus",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Moros_TD.png",
      "speculative": false
    },
    "imgv": "3aea450e"
  },
  {
    "id": "stegouros",
    "genus": "Stegouros",
    "nameKo": "스테고우로스",
    "range": {
      "start": 74.9,
      "end": 71.7
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 19,
    "wikidata": "Q109887670",
    "kowiki": "스테고우로스",
    "enwiki": "Stegouros",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Stegouros_TD.png",
      "speculative": false
    },
    "imgv": "b91737ee"
  },
  {
    "id": "sphaerotholus",
    "genus": "Sphaerotholus",
    "nameKo": "스파에로톨루스",
    "range": {
      "start": 76,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 19,
    "wikidata": "Q134104",
    "kowiki": "스파에로톨루스",
    "enwiki": "Sphaerotholus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Sphaerotholus_TD.png",
      "speculative": false
    },
    "imgv": "67bdc5bb"
  },
  {
    "id": "aletopelta",
    "genus": "Aletopelta",
    "nameKo": "알레토펠타",
    "range": {
      "start": 75.5,
      "end": 75.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 19,
    "wikidata": "Q134299",
    "kowiki": null,
    "enwiki": "Aletopelta",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Aletopelta_TD.png",
      "speculative": false
    },
    "imgv": "a72ca800"
  },
  {
    "id": "lanzhousaurus",
    "genus": "Lanzhousaurus",
    "nameKo": "란저우사우루스",
    "range": {
      "start": 130,
      "end": 130
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 18,
    "wikidata": "Q735082",
    "kowiki": null,
    "enwiki": "Lanzhousaurus",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Lanzhousaurus_TD.png",
      "speculative": false
    },
    "imgv": "92a8b302"
  },
  {
    "id": "spinophorosaurus",
    "genus": "Spinophorosaurus",
    "nameKo": "스피노포로사우루스",
    "range": {
      "start": 167,
      "end": 167
    },
    "period": "쥐라기 중기",
    "diet": "초식",
    "sitelinks": 18,
    "wikidata": "Q134312",
    "kowiki": "스피노포로사우루스",
    "enwiki": "Spinophorosaurus",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Spinophorosaurus_TD.png",
      "speculative": false
    },
    "imgv": "a67c9210"
  },
  {
    "id": "auroraceratops",
    "genus": "Auroraceratops",
    "nameKo": "아우로라케라톱스",
    "range": {
      "start": 113.2,
      "end": 100.5
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 18,
    "wikidata": "Q133183",
    "kowiki": "아우로라케라톱스",
    "enwiki": "Auroraceratops",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Auroraceratops_TD.png",
      "speculative": false
    },
    "imgv": "2ee9409d"
  },
  {
    "id": "albalophosaurus",
    "genus": "Albalophosaurus",
    "nameKo": "알발로포사우루스",
    "range": {
      "start": 137.05,
      "end": 125.77
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 18,
    "wikidata": "Q192389",
    "kowiki": "알발로포사우루스",
    "enwiki": "Albalophosaurus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Albalophosaurus_TD.png",
      "speculative": false
    },
    "imgv": "20c2f704"
  },
  {
    "id": "yuxisaurus",
    "genus": "Yuxisaurus",
    "nameKo": "위시사우루스",
    "range": {
      "start": 199.5,
      "end": 174.7
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 18,
    "wikidata": "Q109997024",
    "kowiki": "위시사우루스",
    "enwiki": "Yuxisaurus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Yuxisaurus_TD.png",
      "speculative": false
    },
    "imgv": "5507ec7d"
  },
  {
    "id": "kuru",
    "genus": "Kuru",
    "nameKo": "쿠루",
    "range": {
      "start": 72,
      "end": 71
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 18,
    "wikidata": "Q192413",
    "kowiki": null,
    "enwiki": "Kuru (dinosaur)",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Kuru_TD.png",
      "speculative": false
    },
    "imgv": "3511c663"
  },
  {
    "id": "lokiceratops",
    "genus": "Lokiceratops",
    "nameKo": "로키케라톱스",
    "range": {
      "start": 78.1,
      "end": 78.1
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 17,
    "wikidata": "Q126740374",
    "kowiki": "로키케라톱스",
    "enwiki": "Lokiceratops",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Lokiceratops_TD.png",
      "speculative": false
    },
    "imgv": "e7a257f0"
  },
  {
    "id": "eoabelisaurus",
    "genus": "Eoabelisaurus",
    "nameKo": "에오아벨리사우루스",
    "range": {
      "start": 179.17,
      "end": 178.07
    },
    "period": "쥐라기 전기",
    "diet": "육식",
    "sitelinks": 17,
    "wikidata": "Q135114",
    "kowiki": null,
    "enwiki": "Eoabelisaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Eoabelisaurus_TD.png",
      "speculative": false
    },
    "imgv": "1f38b6c4"
  },
  {
    "id": "jakapil",
    "genus": "Jakapil",
    "nameKo": "자카필",
    "range": {
      "start": 111,
      "end": 106
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 17,
    "wikidata": "Q113494797",
    "kowiki": null,
    "enwiki": "Jakapil",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Jakapil_TD.png",
      "speculative": false
    },
    "imgv": "87193d41"
  },
  {
    "id": "tethyshadros",
    "genus": "Tethyshadros",
    "nameKo": "테티스하드로스",
    "range": {
      "start": 81.5,
      "end": 80.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 17,
    "wikidata": "Q133402",
    "kowiki": null,
    "enwiki": "Tethyshadros",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tethyshadros_TD.png",
      "speculative": false
    },
    "imgv": "39a7cad5"
  },
  {
    "id": "gravitholus",
    "genus": "Gravitholus",
    "nameKo": "그라비톨루스",
    "range": {
      "start": 77.5,
      "end": 76.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 16,
    "wikidata": "Q134642",
    "kowiki": "그라비톨루스",
    "enwiki": "Gravitholus",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Gravitholus_TD.png",
      "speculative": false
    },
    "imgv": "a4fdd6d1"
  },
  {
    "id": "spicomellus",
    "genus": "Spicomellus",
    "nameKo": "스피코멜루스",
    "range": {
      "start": 168.2,
      "end": 165.3
    },
    "period": "쥐라기 중기",
    "diet": "초식",
    "sitelinks": 16,
    "wikidata": "Q108667860",
    "kowiki": null,
    "enwiki": "Spicomellus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Spicomellus_TD.png",
      "speculative": false
    },
    "imgv": "418e4bb2"
  },
  {
    "id": "asiatyrannus",
    "genus": "Asiatyrannus",
    "nameKo": "아시아티라누스",
    "range": {
      "start": 66.7,
      "end": 66.7
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 16,
    "wikidata": "Q127826022",
    "kowiki": "아시아티라누스",
    "enwiki": "Asiatyrannus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Asiatyrannus_TD.png",
      "speculative": false
    },
    "imgv": "2a157e29"
  },
  {
    "id": "zuul",
    "genus": "Zuul",
    "nameKo": "주울",
    "range": {
      "start": 75,
      "end": 75
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 16,
    "wikidata": "Q29890400",
    "kowiki": null,
    "enwiki": "Zuul",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Zuul_TD.png",
      "speculative": false
    },
    "imgv": "89904a18"
  },
  {
    "id": "khankhuuluu",
    "genus": "Khankhuuluu",
    "nameKo": "칸쿨루",
    "range": {
      "start": 93.9,
      "end": 83.6
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 16,
    "wikidata": "Q134876964",
    "kowiki": null,
    "enwiki": "Khankhuuluu",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Khankhuuluu_TD.png",
      "speculative": false
    },
    "imgv": "4b06bb2a"
  },
  {
    "id": "tameryraptor",
    "genus": "Tameryraptor",
    "nameKo": "타메리랍토르",
    "range": {
      "start": 100.5,
      "end": 93.9
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 16,
    "wikidata": "Q131755747",
    "kowiki": "타메리랍토르",
    "enwiki": "Tameryraptor",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tameryraptor_TD.png",
      "speculative": false
    },
    "imgv": "da1faf14"
  },
  {
    "id": "stenonychosaurus",
    "genus": "Stenonychosaurus",
    "nameKo": "스테노니코사우루스",
    "range": {
      "start": 76,
      "end": 76
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 15,
    "wikidata": "Q3498371",
    "kowiki": null,
    "enwiki": "Stenonychosaurus",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Stenonychosaurus_TD.png",
      "speculative": false
    },
    "imgv": "344d8a8b"
  },
  {
    "id": "spinops",
    "genus": "Spinops",
    "nameKo": "스피놉스",
    "range": {
      "start": 76.5,
      "end": 76.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 15,
    "wikidata": "Q764899",
    "kowiki": "스피놉스",
    "enwiki": "Spinops",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Spinops_TD.png",
      "speculative": false
    },
    "imgv": "25f59c4f"
  },
  {
    "id": "ahvaytum",
    "genus": "Ahvaytum",
    "nameKo": "아바이툼",
    "range": {
      "start": 230,
      "end": 230
    },
    "period": "트라이아스기 후기",
    "diet": "초식",
    "sitelinks": 15,
    "wikidata": "Q131701579",
    "kowiki": "아바이툼",
    "enwiki": "Ahvaytum",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ahvaytum_TD.png",
      "speculative": true
    },
    "imgv": "d3d029f6"
  },
  {
    "id": "talenkauen",
    "genus": "Talenkauen",
    "nameKo": "탈렌카우엔",
    "range": {
      "start": 76,
      "end": 70
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 15,
    "wikidata": "Q220870",
    "kowiki": null,
    "enwiki": "Talenkauen",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Talenkauen_TD.png",
      "speculative": false
    },
    "imgv": "fe75129f"
  },
  {
    "id": "gideonmantellia",
    "genus": "Gideonmantellia",
    "nameKo": "기데온만텔리아",
    "range": {
      "start": 125.77,
      "end": 121.4
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 14,
    "wikidata": "Q2457727",
    "kowiki": null,
    "enwiki": "Gideonmantellia",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Gideonmantellia_TD.png",
      "speculative": false
    },
    "imgv": "d922d28f"
  },
  {
    "id": "nagatitan",
    "genus": "Nagatitan",
    "nameKo": "나가티탄",
    "range": {
      "start": 121.4,
      "end": 100.5
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 14,
    "wikidata": "Q139792760",
    "kowiki": null,
    "enwiki": "Nagatitan",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Nagatitan_TD.png",
      "speculative": false
    },
    "imgv": "36bdf9aa"
  },
  {
    "id": "lophorhothon",
    "genus": "Lophorhothon",
    "nameKo": "로포로톤",
    "range": {
      "start": 80,
      "end": 80
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 14,
    "wikidata": "Q643185",
    "kowiki": null,
    "enwiki": "Lophorhothon",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Lophorhothon_TD.png",
      "speculative": false
    },
    "imgv": "12a55661"
  },
  {
    "id": "lingwulong",
    "genus": "Lingwulong",
    "nameKo": "링우롱",
    "aliases": [
      "링우룽"
    ],
    "range": {
      "start": 168,
      "end": 159
    },
    "period": "쥐라기 중기~후기",
    "diet": "초식",
    "sitelinks": 14,
    "wikidata": "Q55741045",
    "kowiki": null,
    "enwiki": "Lingwulong",
    "image": {
      "width": 1920,
      "height": 512,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Lingwulong_TD.png",
      "speculative": false
    },
    "imgv": "1ea137b1"
  },
  {
    "id": "bonapartenykus",
    "genus": "Bonapartenykus",
    "nameKo": "보나파르테니쿠스",
    "range": {
      "start": 83.6,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 14,
    "wikidata": "Q966510",
    "kowiki": null,
    "enwiki": "Bonapartenykus",
    "image": {
      "width": 1920,
      "height": 1222,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Bonapartenykus_TD.png",
      "speculative": false
    },
    "imgv": "0ae7f5ce"
  },
  {
    "id": "equijubus",
    "genus": "Equijubus",
    "nameKo": "에퀴주부스",
    "aliases": [
      "에퀴유부스"
    ],
    "range": {
      "start": 113.2,
      "end": 100.5
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 14,
    "wikidata": "Q941092",
    "kowiki": null,
    "enwiki": "Equijubus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Equijubus_TD.png",
      "speculative": false
    },
    "imgv": "023e41a2"
  },
  {
    "id": "pectinodon",
    "genus": "Pectinodon",
    "nameKo": "펙티노돈",
    "range": {
      "start": 67,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 14,
    "wikidata": "Q4037858",
    "kowiki": null,
    "enwiki": "Pectinodon",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Pectinodon_TD.png",
      "speculative": true
    },
    "imgv": "a6c531d7"
  },
  {
    "id": "newtonsaurus",
    "genus": "Newtonsaurus",
    "nameKo": "뉴턴사우루스",
    "range": {
      "start": 202,
      "end": 202
    },
    "period": "트라이아스기 후기",
    "diet": "육식",
    "sitelinks": 13,
    "wikidata": "Q995536",
    "kowiki": null,
    "enwiki": "Newtonsaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Newtonsaurus_TD.png",
      "speculative": false
    },
    "imgv": "6c830652"
  },
  {
    "id": "duonychus",
    "genus": "Duonychus",
    "nameKo": "두오니쿠스",
    "range": {
      "start": 96,
      "end": 90
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 13,
    "wikidata": "Q133538344",
    "kowiki": "두오니쿠스",
    "enwiki": "Duonychus",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Duonychus_TD.png",
      "speculative": false
    },
    "imgv": "6fd7e89e"
  },
  {
    "id": "machairoceratops",
    "genus": "Machairoceratops",
    "nameKo": "마카이로케라톱스",
    "range": {
      "start": 80.7,
      "end": 79.3
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 13,
    "wikidata": "Q24091673",
    "kowiki": null,
    "enwiki": "Machairoceratops",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Machairoceratops_TD.png",
      "speculative": false
    },
    "imgv": "9954ce61"
  },
  {
    "id": "murusraptor",
    "genus": "Murusraptor",
    "nameKo": "무루스랍토르",
    "range": {
      "start": 88,
      "end": 86
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 13,
    "wikidata": "Q25963034",
    "kowiki": null,
    "enwiki": "Murusraptor",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Murusraptor_TD.png",
      "speculative": false
    },
    "imgv": "0353c9e3"
  },
  {
    "id": "bolong",
    "genus": "Bolong",
    "nameKo": "보롱",
    "aliases": [
      "보룽"
    ],
    "range": {
      "start": 125.46,
      "end": 125.46
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 13,
    "wikidata": "Q1705570",
    "kowiki": null,
    "enwiki": "Bolong",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Bolong_TD.png",
      "speculative": false
    },
    "imgv": "252a2371"
  },
  {
    "id": "stellasaurus",
    "genus": "Stellasaurus",
    "nameKo": "스텔라사우루스",
    "range": {
      "start": 75.2,
      "end": 75.2
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 13,
    "wikidata": "Q92442315",
    "kowiki": null,
    "enwiki": "Stellasaurus",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Stellasaurus_TD.png",
      "speculative": false
    },
    "imgv": "cb9302ad"
  },
  {
    "id": "albertadromeus",
    "genus": "Albertadromeus",
    "nameKo": "알베르타드로메우스",
    "range": {
      "start": 77,
      "end": 76
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 13,
    "wikidata": "Q12973101",
    "kowiki": null,
    "enwiki": "Albertadromeus",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Albertadromeus_TD.png",
      "speculative": false
    },
    "imgv": "02635894"
  },
  {
    "id": "alpkarakush",
    "genus": "Alpkarakush",
    "nameKo": "알프카라쿠시",
    "aliases": [
      "알프카라쿠쉬"
    ],
    "range": {
      "start": 165.3,
      "end": 161.5
    },
    "period": "쥐라기 중기",
    "diet": "육식",
    "sitelinks": 13,
    "wikidata": "Q129426802",
    "kowiki": null,
    "enwiki": "Alpkarakush",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Alpkarakush_TD.png",
      "speculative": false
    },
    "imgv": "cfd65331"
  },
  {
    "id": "zavacephale",
    "genus": "Zavacephale",
    "nameKo": "자바케팔레",
    "range": {
      "start": 121.4,
      "end": 100.5
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 13,
    "wikidata": "Q136311161",
    "kowiki": "자바케팔레",
    "enwiki": "Zavacephale",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Zavacephale_TD.png",
      "speculative": false
    },
    "imgv": "e04c8cd1"
  },
  {
    "id": "protathlitis",
    "genus": "Protathlitis",
    "nameKo": "프로타틀리티스",
    "range": {
      "start": 129.4,
      "end": 125
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 13,
    "wikidata": "Q118480866",
    "kowiki": null,
    "enwiki": "Protathlitis",
    "image": {
      "width": 1920,
      "height": 643,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Protathlitis_TD.png",
      "speculative": false
    },
    "imgv": "c7bbe8f5"
  },
  {
    "id": "haolong",
    "genus": "Haolong",
    "nameKo": "하오롱",
    "range": {
      "start": 125.46,
      "end": 125.46
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 13,
    "wikidata": "Q138027020",
    "kowiki": "하오롱",
    "enwiki": "Haolong",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Haolong_TD.png",
      "speculative": false
    },
    "imgv": "34a8a7ab"
  },
  {
    "id": "mexidracon",
    "genus": "Mexidracon",
    "nameKo": "멕시드라콘",
    "range": {
      "start": 72.5,
      "end": 72.5
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 12,
    "wikidata": "Q131929780",
    "kowiki": "멕시드라콘",
    "enwiki": "Mexidracon",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Mexidracon_TD.png",
      "speculative": false
    },
    "imgv": "8a41aaee"
  },
  {
    "id": "baiyinosaurus",
    "genus": "Baiyinosaurus",
    "nameKo": "바이이노사우루스",
    "range": {
      "start": 168.2,
      "end": 165.3
    },
    "period": "쥐라기 중기",
    "diet": "초식",
    "sitelinks": 12,
    "wikidata": "Q126965892",
    "kowiki": null,
    "enwiki": "Baiyinosaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Baiyinosaurus_TD.png",
      "speculative": false
    },
    "imgv": "c03baa8c"
  },
  {
    "id": "albertavenator",
    "genus": "Albertavenator",
    "nameKo": "알베르타베나토르",
    "range": {
      "start": 71.5,
      "end": 71
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 12,
    "wikidata": "Q33106161",
    "kowiki": null,
    "enwiki": "Albertavenator",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Albertavenator_TD.png",
      "speculative": false
    },
    "imgv": "18917c5f"
  },
  {
    "id": "enigmacursor",
    "genus": "Enigmacursor",
    "nameKo": "에니그마쿠르소르",
    "range": {
      "start": 155,
      "end": 148
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 12,
    "wikidata": "Q135092049",
    "kowiki": null,
    "enwiki": "Enigmacursor",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Enigmacursor_TD.png",
      "speculative": false
    },
    "imgv": "829cc2c0"
  },
  {
    "id": "yulong",
    "genus": "Yulong",
    "nameKo": "위롱",
    "range": {
      "start": 72,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 12,
    "wikidata": "Q18915148",
    "kowiki": null,
    "enwiki": "Yulong mini",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Yulong_TD.png",
      "speculative": false
    },
    "imgv": "b60ff186"
  },
  {
    "id": "imperobator",
    "genus": "Imperobator",
    "nameKo": "임페로바토르",
    "range": {
      "start": 71,
      "end": 70
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 12,
    "wikidata": "Q63135067",
    "kowiki": null,
    "enwiki": "Imperobator",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Imperobator_TD.png",
      "speculative": true
    },
    "imgv": "5faf1b77"
  },
  {
    "id": "koshisaurus",
    "genus": "Koshisaurus",
    "nameKo": "코시사우루스",
    "range": {
      "start": 125,
      "end": 115
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 12,
    "wikidata": "Q18961256",
    "kowiki": null,
    "enwiki": "Koshisaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Koshisaurus_TD.png",
      "speculative": false
    },
    "imgv": "26801aac"
  },
  {
    "id": "ferenceratops",
    "genus": "Ferenceratops",
    "nameKo": "페렌케라톱스",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 12,
    "wikidata": "Q137722535",
    "kowiki": null,
    "enwiki": "Ferenceratops",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ferenceratops_TD.png",
      "speculative": false
    },
    "imgv": "1418a226"
  },
  {
    "id": "joaquinraptor",
    "genus": "Joaquinraptor",
    "nameKo": "호아킨랍토르",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 12,
    "wikidata": "Q136358533",
    "kowiki": null,
    "enwiki": "Joaquinraptor",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Joaquinraptor_TD.png",
      "speculative": false
    },
    "imgv": "5f10e9c1"
  },
  {
    "id": "dasosaurus",
    "genus": "Dasosaurus",
    "nameKo": "다소사우루스",
    "range": {
      "start": 121.4,
      "end": 113.2
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 11,
    "wikidata": "Q138208958",
    "kowiki": "다소사우루스",
    "enwiki": "Dasosaurus",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Dasosaurus_TD.png",
      "speculative": false
    },
    "imgv": "793e0add"
  },
  {
    "id": "riojavenatrix",
    "genus": "Riojavenatrix",
    "nameKo": "리오하베나트릭스",
    "range": {
      "start": 125.77,
      "end": 113.2
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 11,
    "wikidata": "Q124613493",
    "kowiki": "리오하베나트릭스",
    "enwiki": "Riojavenatrix",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Riojavenatrix_UDL.png",
      "speculative": false
    },
    "imgv": "0668b23b"
  },
  {
    "id": "vectaerovenator",
    "genus": "Vectaerovenator",
    "nameKo": "벡타에로베나토르",
    "range": {
      "start": 116,
      "end": 116
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 11,
    "wikidata": "Q24048659",
    "kowiki": null,
    "enwiki": "Vectaerovenator",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Vectaerovenator_TD.png",
      "speculative": false
    },
    "imgv": "bfd686a2"
  },
  {
    "id": "sasayamagnomus",
    "genus": "Sasayamagnomus",
    "nameKo": "사사야마그노무스",
    "range": {
      "start": 112.1,
      "end": 112.1
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 11,
    "wikidata": "Q130222784",
    "kowiki": null,
    "enwiki": "Sasayamagnomus",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Sasayamagnomus_TD.png",
      "speculative": false
    },
    "imgv": "c2873fd7"
  },
  {
    "id": "archaeocursor",
    "genus": "Archaeocursor",
    "nameKo": "아르카이오쿠르소르",
    "range": {
      "start": 199.5,
      "end": 184.2
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 11,
    "wikidata": "Q131480239",
    "kowiki": null,
    "enwiki": "Archaeocursor",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Archaeocursor_TD.png",
      "speculative": false
    },
    "imgv": "e3ce2e8f"
  },
  {
    "id": "yingshanosaurus",
    "genus": "Yingshanosaurus",
    "nameKo": "잉샤노사우루스",
    "range": {
      "start": 164.4,
      "end": 163.7
    },
    "period": "쥐라기 중기",
    "diet": "초식",
    "sitelinks": 11,
    "wikidata": "Q2870799",
    "kowiki": null,
    "enwiki": "Yingshanosaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Yingshanosaurus_TD.png",
      "speculative": false
    },
    "imgv": "4bc9099d"
  },
  {
    "id": "jaculinykus",
    "genus": "Jaculinykus",
    "nameKo": "자쿨리니쿠스",
    "aliases": [
      "야쿠리니쿠스",
      "야쿨리니쿠스"
    ],
    "range": {
      "start": 72,
      "end": 71
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 11,
    "wikidata": "Q123458061",
    "kowiki": null,
    "enwiki": "Jaculinykus",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Jaculinykus_TD.png",
      "speculative": false
    },
    "imgv": "f8268a6d"
  },
  {
    "id": "chucarosaurus",
    "genus": "Chucarosaurus",
    "nameKo": "추카로사우루스",
    "range": {
      "start": 106.2,
      "end": 106.2
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 11,
    "wikidata": "Q116621259",
    "kowiki": null,
    "enwiki": "Chucarosaurus",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Chucarosaurus_TD.png",
      "speculative": false
    },
    "imgv": "077d0c6e"
  },
  {
    "id": "caletodraco",
    "genus": "Caletodraco",
    "nameKo": "칼레토드라코",
    "range": {
      "start": 100.5,
      "end": 93.9
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 11,
    "wikidata": "Q129345055",
    "kowiki": null,
    "enwiki": "Caletodraco",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Caletodraco_TD.png",
      "speculative": false
    },
    "imgv": "05109244"
  },
  {
    "id": "tlatolophus",
    "genus": "Tlatolophus",
    "nameKo": "틀라톨로푸스",
    "range": {
      "start": 73,
      "end": 72.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 11,
    "wikidata": "Q106805159",
    "kowiki": null,
    "enwiki": "Tlatolophus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tlatolophus_TD.png",
      "speculative": false
    },
    "imgv": "36b6fafe"
  },
  {
    "id": "tyrannomimus",
    "genus": "Tyrannomimus",
    "nameKo": "티라노미무스",
    "range": {
      "start": 121.4,
      "end": 113.2
    },
    "period": "백악기 전기",
    "diet": "잡식",
    "sitelinks": 11,
    "wikidata": "Q122323203",
    "kowiki": null,
    "enwiki": "Tyrannomimus",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tyrannomimus_TD.png",
      "speculative": false
    },
    "imgv": "45a7f9be"
  },
  {
    "id": "pulaosaurus",
    "genus": "Pulaosaurus",
    "nameKo": "푸라오사우루스",
    "range": {
      "start": 165.3,
      "end": 154.8
    },
    "period": "쥐라기 중기~후기",
    "diet": "초식",
    "sitelinks": 11,
    "wikidata": "Q135277762",
    "kowiki": null,
    "enwiki": "Pulaosaurus",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Pulaosaurus_TD.png",
      "speculative": false
    },
    "imgv": "8ec3f9d3"
  },
  {
    "id": "planicoxa",
    "genus": "Planicoxa",
    "nameKo": "플라니콕사",
    "range": {
      "start": 129,
      "end": 125
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 11,
    "wikidata": "Q871981",
    "kowiki": null,
    "enwiki": "Planicoxa",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino (UnexpectedDinoLesson)",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:UnexpectedDinoLesson",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Planicoxa_TD.png",
      "speculative": false
    },
    "imgv": "d8e3845e"
  },
  {
    "id": "platytholus",
    "genus": "Platytholus",
    "nameKo": "플라티톨루스",
    "aliases": [
      "플라티소루스"
    ],
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 11,
    "wikidata": "Q117708125",
    "kowiki": null,
    "enwiki": "Platytholus",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Platytholus_TD.png",
      "speculative": false
    },
    "imgv": "7a90691d"
  },
  {
    "id": "gonkoken",
    "genus": "Gonkoken",
    "nameKo": "곤코켄",
    "range": {
      "start": 71.7,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 10,
    "wikidata": "Q119585708",
    "kowiki": null,
    "enwiki": "Gonkoken",
    "image": {
      "width": 1920,
      "height": 800,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Gonkoken_TD.png",
      "speculative": false
    },
    "imgv": "5b9e6ceb"
  },
  {
    "id": "dornraptor",
    "genus": "Dornraptor",
    "nameKo": "도른랍토르",
    "range": {
      "start": 194,
      "end": 192
    },
    "period": "쥐라기 전기",
    "diet": "육식",
    "sitelinks": 10,
    "wikidata": "Q988566",
    "kowiki": null,
    "enwiki": "Dornraptor",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Dornraptor_TD.png",
      "speculative": true
    },
    "imgv": "a9f536ba"
  },
  {
    "id": "lishulong",
    "genus": "Lishulong",
    "nameKo": "리슈롱",
    "range": {
      "start": 199.5,
      "end": 174.7
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 10,
    "wikidata": "Q131429718",
    "kowiki": null,
    "enwiki": "Lishulong",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Lishulong_TD.png",
      "speculative": false
    },
    "imgv": "199572fc"
  },
  {
    "id": "maleriraptor",
    "genus": "Maleriraptor",
    "nameKo": "말레리랍토르",
    "range": {
      "start": 227.3,
      "end": 205.7
    },
    "period": "트라이아스기 후기",
    "diet": "육식",
    "sitelinks": 10,
    "wikidata": "Q134384590",
    "kowiki": null,
    "enwiki": "Maleriraptor",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Maleriraptor_TD.png",
      "speculative": false
    },
    "imgv": "64e95726"
  },
  {
    "id": "minqaria",
    "genus": "Minqaria",
    "nameKo": "민카리아",
    "range": {
      "start": 68,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 10,
    "wikidata": "Q124534277",
    "kowiki": null,
    "enwiki": "Minqaria",
    "image": {
      "width": 1920,
      "height": 800,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Minqaria_TD.png",
      "speculative": false
    },
    "imgv": "96290cd8"
  },
  {
    "id": "vectipelta",
    "genus": "Vectipelta",
    "nameKo": "벡티펠타",
    "range": {
      "start": 132.6,
      "end": 121.4
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 10,
    "wikidata": "Q119535184",
    "kowiki": null,
    "enwiki": "Vectipelta",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Vectipelta_TD.png",
      "speculative": false
    },
    "imgv": "1fbfa63b"
  },
  {
    "id": "yanbeilong",
    "genus": "Yanbeilong",
    "nameKo": "얀베이롱",
    "aliases": [
      "옌베이룽",
      "옌베이롱"
    ],
    "range": {
      "start": 113.2,
      "end": 100.5
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 10,
    "wikidata": "Q124395047",
    "kowiki": null,
    "enwiki": "Yanbeilong",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Yanbeilong_TD.png",
      "speculative": true
    },
    "imgv": "cb02309a"
  },
  {
    "id": "uriash",
    "genus": "Uriash",
    "nameKo": "우리아시",
    "range": {
      "start": 71,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 10,
    "wikidata": "Q132638672",
    "kowiki": "우리아시",
    "enwiki": "Uriash",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Uriash_TD.png",
      "speculative": false
    },
    "imgv": "0885b9ee"
  },
  {
    "id": "yuanmouraptor",
    "genus": "Yuanmouraptor",
    "nameKo": "위안모우랍토르",
    "aliases": [
      "위안머우랍토르"
    ],
    "range": {
      "start": 174.7,
      "end": 168.2
    },
    "period": "쥐라기 중기",
    "diet": "육식",
    "sitelinks": 10,
    "wikidata": "Q15909169",
    "kowiki": null,
    "enwiki": "Yuanmouraptor",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Yuanmouraptor_TD.png",
      "speculative": false
    },
    "imgv": "63aee190"
  },
  {
    "id": "yuanyanglong",
    "genus": "Yuanyanglong",
    "nameKo": "위안양롱",
    "range": {
      "start": 121.4,
      "end": 100.5
    },
    "period": "백악기 전기",
    "diet": "잡식",
    "sitelinks": 10,
    "wikidata": "Q130638027",
    "kowiki": "위안양롱",
    "enwiki": "Yuanyanglong",
    "image": {
      "width": 1800,
      "height": 1400,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Yuanyanglong_TD.png",
      "speculative": false
    },
    "imgv": "15fb03b2"
  },
  {
    "id": "igai",
    "genus": "Igai",
    "nameKo": "이가이",
    "range": {
      "start": 74,
      "end": 72
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 10,
    "wikidata": "Q120785882",
    "kowiki": null,
    "enwiki": "Igai",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Igai_TD.png",
      "speculative": false
    },
    "imgv": "27bd2989"
  },
  {
    "id": "iani",
    "genus": "Iani",
    "nameKo": "이아니",
    "range": {
      "start": 99.5,
      "end": 99.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 10,
    "wikidata": "Q119170922",
    "kowiki": null,
    "enwiki": "Iani",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Iani_TD.png",
      "speculative": false
    },
    "imgv": "3946941a"
  },
  {
    "id": "invictibellatrix",
    "genus": "Invictibellatrix",
    "nameKo": "인빅티벨라트릭스",
    "range": {
      "start": 125.77,
      "end": 121.4
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 10,
    "wikidata": "Q141728276",
    "kowiki": null,
    "enwiki": "Invictibellatrix",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Invictibellatrix_TD.png",
      "speculative": false
    },
    "imgv": "02a9a55c"
  },
  {
    "id": "dzharacursor",
    "genus": "Dzharacursor",
    "nameKo": "자라쿠르소르",
    "range": {
      "start": 93.9,
      "end": 89.8
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 10,
    "wikidata": "Q48785254",
    "kowiki": null,
    "enwiki": "Dzharacursor",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Dzharacursor_TD.png",
      "speculative": false
    },
    "imgv": "648ec414"
  },
  {
    "id": "koleken",
    "genus": "Koleken",
    "nameKo": "콜레켄",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 10,
    "wikidata": "Q126012874",
    "kowiki": null,
    "enwiki": "Koleken",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Koleken_TD.png",
      "speculative": false
    },
    "imgv": "ee686597"
  },
  {
    "id": "comptonatus",
    "genus": "Comptonatus",
    "nameKo": "콤프토나투스",
    "range": {
      "start": 125.77,
      "end": 121.4
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 10,
    "wikidata": "Q127324591",
    "kowiki": null,
    "enwiki": "Comptonatus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Comptonatus_TD.png",
      "speculative": false
    },
    "imgv": "9658226e"
  },
  {
    "id": "thyreosaurus",
    "genus": "Thyreosaurus",
    "nameKo": "티레오사우루스",
    "range": {
      "start": 168.2,
      "end": 165.3
    },
    "period": "쥐라기 중기",
    "diet": "초식",
    "sitelinks": 10,
    "wikidata": "Q125200697",
    "kowiki": null,
    "enwiki": "Thyreosaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Thyreosaurus_TD.png",
      "speculative": false
    },
    "imgv": "f77a8a9a"
  },
  {
    "id": "huadanosaurus",
    "genus": "Huadanosaurus",
    "nameKo": "후아다노사우루스",
    "aliases": [
      "화다노사우루스"
    ],
    "range": {
      "start": 124.12,
      "end": 124.12
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 10,
    "wikidata": "Q132734216",
    "kowiki": "후아다노사우루스",
    "enwiki": "Huadanosaurus",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Huadanosaurus_TD.png",
      "speculative": false
    },
    "imgv": "5c435d2e"
  },
  {
    "id": "garumbatitan",
    "genus": "Garumbatitan",
    "nameKo": "가룸바티탄",
    "range": {
      "start": 125.77,
      "end": 121.4
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q122849073",
    "kowiki": null,
    "enwiki": "Garumbatitan",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Garumbatitan_TD.png",
      "speculative": false
    },
    "imgv": "8935f4a2"
  },
  {
    "id": "gremlin",
    "genus": "Gremlin",
    "nameKo": "그렘린",
    "range": {
      "start": 77,
      "end": 77
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q123478349",
    "kowiki": null,
    "enwiki": "Gremlin (genus)",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Gremlin_TD.png",
      "speculative": false
    },
    "imgv": "9a2da038"
  },
  {
    "id": "navaornis",
    "genus": "Navaornis",
    "nameKo": "나바오르니스",
    "range": {
      "start": 85,
      "end": 75
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 9,
    "wikidata": "Q131169627",
    "kowiki": null,
    "enwiki": "Navaornis",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Navaornis_TD.png",
      "speculative": false
    },
    "imgv": "8b7de188"
  },
  {
    "id": "minimocursor",
    "genus": "Minimocursor",
    "nameKo": "미니모쿠르소르",
    "range": {
      "start": 149.2,
      "end": 143.1
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q120640987",
    "kowiki": null,
    "enwiki": "Minimocursor",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Minimocursor_TD.png",
      "speculative": false
    },
    "imgv": "b50fdc1f"
  },
  {
    "id": "bicharracosaurus",
    "genus": "Bicharracosaurus",
    "nameKo": "비차라코사우루스",
    "range": {
      "start": 157.4,
      "end": 157.4
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q139386697",
    "kowiki": "비차라코사우루스",
    "enwiki": "Bicharracosaurus",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Bicharracosaurus_TD.png",
      "speculative": false
    },
    "imgv": "65872026"
  },
  {
    "id": "ardetosaurus",
    "genus": "Ardetosaurus",
    "nameKo": "아르데토사우루스",
    "range": {
      "start": 150.4,
      "end": 149.2
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q130466945",
    "kowiki": null,
    "enwiki": "Ardetosaurus",
    "image": {
      "width": 1920,
      "height": 512,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ardetosaurus_TD.png",
      "speculative": false
    },
    "imgv": "d56607a9"
  },
  {
    "id": "emiliasaura",
    "genus": "Emiliasaura",
    "nameKo": "에밀리아사우라",
    "range": {
      "start": 137.05,
      "end": 132.6
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q130546572",
    "kowiki": null,
    "enwiki": "Emiliasaura",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Emiliasaura_TD.png",
      "speculative": false
    },
    "imgv": "740a684c"
  },
  {
    "id": "eoneophron",
    "genus": "Eoneophron",
    "nameKo": "에오네오프론",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 9,
    "wikidata": "Q124350835",
    "kowiki": null,
    "enwiki": "Eoneophron",
    "image": {
      "width": 1800,
      "height": 1400,
      "artist": "TotalDino (UnexpectedDinoLesson)",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:UnexpectedDinoLesson",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Eoneophron_TD.png",
      "speculative": false
    },
    "imgv": "4ce5130d"
  },
  {
    "id": "oblitosaurus",
    "genus": "Oblitosaurus",
    "nameKo": "오블리토사우루스",
    "range": {
      "start": 154.8,
      "end": 143.1
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q120743561",
    "kowiki": null,
    "enwiki": "Oblitosaurus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Oblitosaurus_TD.png",
      "speculative": false
    },
    "imgv": "27e5921d"
  },
  {
    "id": "wudingloong",
    "genus": "Wudingloong",
    "nameKo": "우딩롱",
    "aliases": [
      "우딩룽"
    ],
    "range": {
      "start": 200.17,
      "end": 200.17
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q135447161",
    "kowiki": null,
    "enwiki": "Wudingloong",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Wudingloong_TD.png",
      "speculative": false
    },
    "imgv": "703078d5"
  },
  {
    "id": "inawentu",
    "genus": "Inawentu",
    "nameKo": "이나웬투",
    "range": {
      "start": 85.7,
      "end": 83.6
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q123256184",
    "kowiki": null,
    "enwiki": "Inawentu",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Inawentu_TD.png",
      "speculative": false
    },
    "imgv": "6ad91302"
  },
  {
    "id": "istiorachis",
    "genus": "Istiorachis",
    "nameKo": "이스티오라키스",
    "range": {
      "start": 125.77,
      "end": 121.4
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q135922217",
    "kowiki": null,
    "enwiki": "Istiorachis",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Istiorachis_TD.png",
      "speculative": false
    },
    "imgv": "86df2cac"
  },
  {
    "id": "chadititan",
    "genus": "Chadititan",
    "nameKo": "차디티탄",
    "range": {
      "start": 83,
      "end": 74.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q133061987",
    "kowiki": null,
    "enwiki": "Chadititan",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Chadititan_TD.png",
      "speculative": false
    },
    "imgv": "e0de5353"
  },
  {
    "id": "qianlong",
    "genus": "Qianlong",
    "nameKo": "치안롱",
    "aliases": [
      "첸룽",
      "첸롱"
    ],
    "range": {
      "start": 199.5,
      "end": 192.9
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q123012247",
    "kowiki": null,
    "enwiki": "Qianlong (genus)",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Qianlong_TD.png",
      "speculative": false
    },
    "imgv": "fe28efc4"
  },
  {
    "id": "kank",
    "genus": "Kank",
    "nameKo": "칸크",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 9,
    "wikidata": "Q139979324",
    "kowiki": "칸크",
    "enwiki": "Kank",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Kank_TD.png",
      "speculative": false
    },
    "imgv": "a293e296"
  },
  {
    "id": "coahuilasaurus",
    "genus": "Coahuilasaurus",
    "nameKo": "코아우일라사우루스",
    "range": {
      "start": 72.5,
      "end": 72.5
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q130215835",
    "kowiki": null,
    "enwiki": "Coahuilasaurus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Coahuilasaurus_TD.png",
      "speculative": false
    },
    "imgv": "7a116462"
  },
  {
    "id": "xenovenator",
    "genus": "Xenovenator",
    "nameKo": "크세노베나토르",
    "range": {
      "start": 74,
      "end": 72
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 9,
    "wikidata": "Q137738132",
    "kowiki": null,
    "enwiki": "Xenovenator",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Xenovenator_TD.png",
      "speculative": false
    },
    "imgv": "41843452"
  },
  {
    "id": "tharosaurus",
    "genus": "Tharosaurus",
    "nameKo": "타로사우루스",
    "range": {
      "start": 168.3,
      "end": 166.1
    },
    "period": "쥐라기 중기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q121179093",
    "kowiki": null,
    "enwiki": "Tharosaurus",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tharosaurus_TD.png",
      "speculative": false
    },
    "imgv": "1752d732"
  },
  {
    "id": "titanomachya",
    "genus": "Titanomachya",
    "nameKo": "티타노마키아",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q125421035",
    "kowiki": null,
    "enwiki": "Titanomachya",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Titanomachya_TD.png",
      "speculative": false
    },
    "imgv": "90cc8fad"
  },
  {
    "id": "fona",
    "genus": "Fona",
    "nameKo": "포나",
    "range": {
      "start": 99.4,
      "end": 99.2
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q127278402",
    "kowiki": null,
    "enwiki": "Fona",
    "image": {
      "width": 1920,
      "height": 640,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Fona_TD.png",
      "speculative": false
    },
    "imgv": "3cc28d93"
  },
  {
    "id": "furcatoceratops",
    "genus": "Furcatoceratops",
    "nameKo": "푸르카토케라톱스",
    "range": {
      "start": 75.9,
      "end": 75.3
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 9,
    "wikidata": "Q120763258",
    "kowiki": null,
    "enwiki": "Furcatoceratops",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Furcatoceratops_TD.png",
      "speculative": false
    },
    "imgv": "2661a72d"
  },
  {
    "id": "harenadraco",
    "genus": "Harenadraco",
    "nameKo": "하레나드라코",
    "range": {
      "start": 72,
      "end": 72
    },
    "period": "백악기 후기",
    "diet": "잡식",
    "sitelinks": 9,
    "wikidata": "Q127456847",
    "kowiki": null,
    "enwiki": "Harenadraco",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Harenadraco_TD.png",
      "speculative": false
    },
    "imgv": "d69e7789"
  },
  {
    "id": "gandititan",
    "genus": "Gandititan",
    "nameKo": "간디티탄",
    "range": {
      "start": 100.5,
      "end": 89.8
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q124309835",
    "kowiki": null,
    "enwiki": "Gandititan",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Gandititan_TD.png",
      "speculative": false
    },
    "imgv": "6e6ae853"
  },
  {
    "id": "datai",
    "genus": "Datai",
    "nameKo": "다타이",
    "range": {
      "start": 96,
      "end": 90
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q124616010",
    "kowiki": null,
    "enwiki": "Datai",
    "image": {
      "width": 1920,
      "height": 443,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Datai_TD.png",
      "speculative": false
    },
    "imgv": "dc110f81"
  },
  {
    "id": "diuqin",
    "genus": "Diuqin",
    "nameKo": "디우킨",
    "range": {
      "start": 85.7,
      "end": 83.6
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 8,
    "wikidata": "Q126640833",
    "kowiki": null,
    "enwiki": "Diuqin",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Diuqin_TD.png",
      "speculative": false
    },
    "imgv": "33b71dca"
  },
  {
    "id": "malefica",
    "genus": "Malefica",
    "nameKo": "말레피카",
    "range": {
      "start": 81.5,
      "end": 76.9
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q115152776",
    "kowiki": null,
    "enwiki": "Malefica",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Malefica_TD.png",
      "speculative": false
    },
    "imgv": "b3c579f1"
  },
  {
    "id": "vectidromeus",
    "genus": "Vectidromeus",
    "nameKo": "벡티드로메우스",
    "range": {
      "start": 125.77,
      "end": 121.4
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q122485311",
    "kowiki": null,
    "enwiki": "Vectidromeus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Vectidromeus_TD.png",
      "speculative": false
    },
    "imgv": "09875121"
  },
  {
    "id": "vectiraptor",
    "genus": "Vectiraptor",
    "nameKo": "벡티랍토르",
    "range": {
      "start": 125,
      "end": 125
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 8,
    "wikidata": "Q110181348",
    "kowiki": null,
    "enwiki": "Vectiraptor",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Vectiraptor_TD.png",
      "speculative": false
    },
    "imgv": "404227ee"
  },
  {
    "id": "bustingorrytitan",
    "genus": "Bustingorrytitan",
    "nameKo": "부스팅고리티탄",
    "range": {
      "start": 106.2,
      "end": 106.2
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q123916346",
    "kowiki": null,
    "enwiki": "Bustingorrytitan",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Bustingorrytitan_TD.png",
      "speculative": false
    },
    "imgv": "5901e75b"
  },
  {
    "id": "brontotholus",
    "genus": "Brontotholus",
    "nameKo": "브론토톨루스",
    "range": {
      "start": 75.5,
      "end": 75.3
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q136465240",
    "kowiki": "브론토톨루스",
    "enwiki": "Brontotholus",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Brontotholus_TD.png",
      "speculative": false
    },
    "imgv": "9d99d5c8"
  },
  {
    "id": "vitosaura",
    "genus": "Vitosaura",
    "nameKo": "비토사우라",
    "range": {
      "start": 83.6,
      "end": 72.2
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 8,
    "wikidata": "Q136424761",
    "kowiki": null,
    "enwiki": "Vitosaura",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Vitosaura_TD.png",
      "speculative": false
    },
    "imgv": "9834eff5"
  },
  {
    "id": "xiangyunloong",
    "genus": "Xiangyunloong",
    "nameKo": "시앙윈룽",
    "aliases": [
      "샹윈룽",
      "상운룡"
    ],
    "range": {
      "start": 201.4,
      "end": 199.5
    },
    "period": "쥐라기 전기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q138801488",
    "kowiki": "시앙윈룽",
    "enwiki": "Xiangyunloong",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Xiangyunloong_TD.png",
      "speculative": false
    },
    "imgv": "dd6748bb"
  },
  {
    "id": "astigmasaura",
    "genus": "Astigmasaura",
    "nameKo": "아스티그마사우라",
    "range": {
      "start": 106.2,
      "end": 106.2
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q134890097",
    "kowiki": null,
    "enwiki": "Astigmasaura",
    "image": {
      "width": 1920,
      "height": 512,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Astigmasaura_TD.png",
      "speculative": false
    },
    "imgv": "8062bfd4"
  },
  {
    "id": "yantaloong",
    "genus": "Yantaloong",
    "nameKo": "얀타롱",
    "aliases": [
      "얀타룽"
    ],
    "range": {
      "start": 174.7,
      "end": 161.5
    },
    "period": "쥐라기 중기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q138009332",
    "kowiki": "얀타룽",
    "enwiki": "Yantaloong",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Yantaloong_TD.png",
      "speculative": false
    },
    "imgv": "81ad3be2"
  },
  {
    "id": "yeneen",
    "genus": "Yeneen",
    "nameKo": "예넨",
    "range": {
      "start": 85.7,
      "end": 83.6
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q137773014",
    "kowiki": "예넨",
    "enwiki": "Yeneen",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Yeneen_TD.png",
      "speculative": false
    },
    "imgv": "840a0d69"
  },
  {
    "id": "obelignathus",
    "genus": "Obelignathus",
    "nameKo": "오벨리그나투스",
    "range": {
      "start": 83.6,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q134286469",
    "kowiki": null,
    "enwiki": "Obelignathus",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Obelignathus_TD.png",
      "speculative": false
    },
    "imgv": "c716fa57"
  },
  {
    "id": "huayracursor",
    "genus": "Huayracursor",
    "nameKo": "와이라쿠르소르",
    "range": {
      "start": 237,
      "end": 227.3
    },
    "period": "트라이아스기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q136506586",
    "kowiki": null,
    "enwiki": "Huayracursor",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Huayracursor_TD.png",
      "speculative": false
    },
    "imgv": "758ecffd"
  },
  {
    "id": "uragasaurus",
    "genus": "Uragasaurus",
    "nameKo": "우라가사우루스",
    "range": {
      "start": 161.5,
      "end": 143.1
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q140464483",
    "kowiki": null,
    "enwiki": "Uragasaurus",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Uragasaurus_TD.png",
      "speculative": false
    },
    "imgv": "fbbb76eb"
  },
  {
    "id": "jinchuanloong",
    "genus": "Jinchuanloong",
    "nameKo": "진추안롱",
    "aliases": [
      "진촨룽",
      "진촨롱"
    ],
    "range": {
      "start": 168.2,
      "end": 165.3
    },
    "period": "쥐라기 중기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q134552006",
    "kowiki": null,
    "enwiki": "Jinchuanloong",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Jinchuanloong_TD.png",
      "speculative": false
    },
    "imgv": "f49aa546"
  },
  {
    "id": "jingiella",
    "genus": "Jingiella",
    "nameKo": "징기엘라",
    "range": {
      "start": 154.8,
      "end": 149.2
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q124645616",
    "kowiki": null,
    "enwiki": "Jingiella",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Jingiella_TD.png",
      "speculative": false
    },
    "imgv": "cf9df4a8"
  },
  {
    "id": "kayrasaurus",
    "genus": "Kayrasaurus",
    "nameKo": "카이라사우루스",
    "range": {
      "start": 125.77,
      "end": 113.2
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q141426753",
    "kowiki": null,
    "enwiki": "Kayrasaurus",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Kayrasaurus_TD.png",
      "speculative": false
    },
    "imgv": "e3cee5a6"
  },
  {
    "id": "taleta",
    "genus": "Taleta",
    "nameKo": "탈레타",
    "range": {
      "start": 67,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q134604041",
    "kowiki": null,
    "enwiki": "Taleta",
    "image": {
      "width": 1920,
      "height": 800,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Taleta_TD.png",
      "speculative": false
    },
    "imgv": "5e6cb50b"
  },
  {
    "id": "tromerosaurus",
    "genus": "Tromerosaurus",
    "nameKo": "트로메로사우루스",
    "range": {
      "start": 76.72,
      "end": 76.35
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 8,
    "wikidata": "Q141622283",
    "kowiki": null,
    "enwiki": "Tromerosaurus",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tromerosaurus_TD.png",
      "speculative": false
    },
    "imgv": "cdb5675f"
  },
  {
    "id": "petrustitan",
    "genus": "Petrustitan",
    "nameKo": "페트루스티탄",
    "range": {
      "start": 71,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q132639258",
    "kowiki": null,
    "enwiki": "Petrustitan",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Petrustitan_TD.png",
      "speculative": false
    },
    "imgv": "2f518b24"
  },
  {
    "id": "hesperonyx",
    "genus": "Hesperonyx",
    "nameKo": "헤스페로닉스",
    "range": {
      "start": 154.8,
      "end": 149.2
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q124975016",
    "kowiki": null,
    "enwiki": "Hesperonyx",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Hesperonyx_TD.png",
      "speculative": false
    },
    "imgv": "ccb1b055"
  },
  {
    "id": "huaxiazhoulong",
    "genus": "Huaxiazhoulong",
    "nameKo": "후아시아저우롱",
    "aliases": [
      "화샤저우룽",
      "화샤저우롱"
    ],
    "range": {
      "start": 83.6,
      "end": 72.2
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 8,
    "wikidata": "Q131085603",
    "kowiki": null,
    "enwiki": "Huaxiazhoulong",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Huaxiazhoulong_TD.png",
      "speculative": false
    },
    "imgv": "1b88651d"
  },
  {
    "id": "hypnovenator",
    "genus": "Hypnovenator",
    "nameKo": "힙노베나토르",
    "range": {
      "start": 112.1,
      "end": 106.4
    },
    "period": "백악기 전기",
    "diet": "잡식",
    "sitelinks": 8,
    "wikidata": "Q127801335",
    "kowiki": null,
    "enwiki": "Hypnovenator",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Hypnovenator_TD.png",
      "speculative": false
    },
    "imgv": "be006239"
  },
  {
    "id": "neobohaiornis",
    "genus": "Neobohaiornis",
    "nameKo": "네오보하이오르니스",
    "range": {
      "start": 119,
      "end": 119
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 7,
    "wikidata": "Q131582597",
    "kowiki": null,
    "enwiki": "Neobohaiornis",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Neobohaiornis_TD.png",
      "speculative": false
    },
    "imgv": "4569aba0"
  },
  {
    "id": "norellraptor",
    "genus": "Norellraptor",
    "nameKo": "노렐랍토르",
    "range": {
      "start": 125.77,
      "end": 113.2
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 7,
    "wikidata": "Q141603300",
    "kowiki": null,
    "enwiki": "Norellraptor",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Norellraptor_TD.png",
      "speculative": false
    },
    "imgv": "7e7abb7c"
  },
  {
    "id": "musankwa",
    "genus": "Musankwa",
    "nameKo": "무산콰",
    "range": {
      "start": 227.3,
      "end": 205.7
    },
    "period": "트라이아스기 후기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q126193276",
    "kowiki": null,
    "enwiki": "Musankwa",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Musankwa_TD.png",
      "speculative": false
    },
    "imgv": "fc92b230"
  },
  {
    "id": "migmanychion",
    "genus": "Migmanychion",
    "nameKo": "미그마니키온",
    "range": {
      "start": 121,
      "end": 121
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 7,
    "wikidata": "Q119111222",
    "kowiki": null,
    "enwiki": "Migmanychion",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Migmanychion_TD.png",
      "speculative": false
    },
    "imgv": "b3df7627"
  },
  {
    "id": "sidersaura",
    "genus": "Sidersaura",
    "nameKo": "시데르사우라",
    "range": {
      "start": 106.2,
      "end": 106.2
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q124099993",
    "kowiki": null,
    "enwiki": "Sidersaura",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC0",
      "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "page": "https://commons.wikimedia.org/wiki/File:Sidersaura_UDL.png",
      "speculative": false
    },
    "imgv": "5ef3a073"
  },
  {
    "id": "athenar",
    "genus": "Athenar",
    "nameKo": "아테나르",
    "range": {
      "start": 149.2,
      "end": 143.1
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q136665482",
    "kowiki": null,
    "enwiki": "Athenar",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Athenar_TD.png",
      "speculative": false
    },
    "imgv": "c875ba76"
  },
  {
    "id": "anteavis",
    "genus": "Anteavis",
    "nameKo": "안테아비스",
    "range": {
      "start": 231.4,
      "end": 225.9
    },
    "period": "트라이아스기 후기",
    "diet": "육식",
    "sitelinks": 7,
    "wikidata": "Q136499056",
    "kowiki": null,
    "enwiki": "Anteavis",
    "image": {
      "width": 1920,
      "height": 768,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Anteavis_TD.png",
      "speculative": false
    },
    "imgv": "d0a7caf5"
  },
  {
    "id": "udelartitan",
    "genus": "Udelartitan",
    "nameKo": "우델라르티탄",
    "range": {
      "start": 85.7,
      "end": 81
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q125153642",
    "kowiki": null,
    "enwiki": "Udelartitan",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Udelartitan_TD.png",
      "speculative": false
    },
    "imgv": "11934a85"
  },
  {
    "id": "jiangxititan",
    "genus": "Jiangxititan",
    "nameKo": "장시티탄",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q122752684",
    "kowiki": null,
    "enwiki": "Jiangxititan",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Jiangxititan_UDL.png",
      "speculative": false
    },
    "imgv": "c8b17581"
  },
  {
    "id": "jian",
    "genus": "Jian",
    "nameKo": "지안",
    "range": {
      "start": 121.4,
      "end": 113.2
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 7,
    "wikidata": "Q140067630",
    "kowiki": "지안 창마엔시스",
    "enwiki": "Jian (dinosaur)",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Jian_TD.png",
      "speculative": false
    },
    "imgv": "9b6366d1"
  },
  {
    "id": "chakisaurus",
    "genus": "Chakisaurus",
    "nameKo": "차키사우루스",
    "range": {
      "start": 106.2,
      "end": 106.2
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q124813502",
    "kowiki": null,
    "enwiki": "Chakisaurus",
    "image": {
      "width": 1920,
      "height": 754,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Chakisaurus_TD.png",
      "speculative": false
    },
    "imgv": "521b5556"
  },
  {
    "id": "changzhousaurus",
    "genus": "Changzhousaurus",
    "nameKo": "창저우사우루스",
    "range": {
      "start": 121.4,
      "end": 113.2
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 7,
    "wikidata": "Q140249157",
    "kowiki": null,
    "enwiki": "Changzhousaurus",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Changzhousaurus_TD.png",
      "speculative": false
    },
    "imgv": "f6364abe"
  },
  {
    "id": "campananeyen",
    "genus": "Campananeyen",
    "nameKo": "캄파나네옌",
    "range": {
      "start": 111,
      "end": 106
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q129069825",
    "kowiki": null,
    "enwiki": "Campananeyen",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Campananeyen_TD.png",
      "speculative": false
    },
    "imgv": "16837ce6"
  },
  {
    "id": "ceratocaudia",
    "genus": "Ceratocaudia",
    "nameKo": "케라토카우디아",
    "range": {
      "start": 170.9,
      "end": 168.2
    },
    "period": "쥐라기 중기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q140589467",
    "kowiki": null,
    "enwiki": "Ceratocaudia",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ceratocaudia_TD.png",
      "speculative": false
    },
    "imgv": "cb4a07de"
  },
  {
    "id": "qunkasaura",
    "genus": "Qunkasaura",
    "nameKo": "쿤카사우라",
    "range": {
      "start": 83.6,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q130234520",
    "kowiki": null,
    "enwiki": "Qunkasaura",
    "image": {
      "width": 1920,
      "height": 1344,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Qunkasaura_TD.png",
      "speculative": false
    },
    "imgv": "c0b23d32"
  },
  {
    "id": "kryptohadros",
    "genus": "Kryptohadros",
    "nameKo": "크립토하드로스",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q138537431",
    "kowiki": null,
    "enwiki": "Kryptohadros",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Kryptohadros_TD.png",
      "speculative": false
    },
    "imgv": "3eb088b8"
  },
  {
    "id": "tongnanlong",
    "genus": "Tongnanlong",
    "nameKo": "통난롱",
    "aliases": [
      "퉁난룽",
      "퉁난롱"
    ],
    "range": {
      "start": 145,
      "end": 145
    },
    "period": "쥐라기 후기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q135271277",
    "kowiki": null,
    "enwiki": "Tongnanlong",
    "image": {
      "width": 1920,
      "height": 1222,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tongnanlong_TD.png",
      "speculative": false
    },
    "imgv": "d5c26c66"
  },
  {
    "id": "tietasaura",
    "genus": "Tietasaura",
    "nameKo": "티에타사우라",
    "range": {
      "start": 137.05,
      "end": 125.77
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q125447291",
    "kowiki": null,
    "enwiki": "Tietasaura",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Tietasaura_TD.png",
      "speculative": false
    },
    "imgv": "2b70bb05"
  },
  {
    "id": "foskeia",
    "genus": "Foskeia",
    "nameKo": "포스케이아",
    "range": {
      "start": 125.77,
      "end": 113.2
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 7,
    "wikidata": "Q137994796",
    "kowiki": "포스케이아",
    "enwiki": "Foskeia",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Foskeia_TD.png",
      "speculative": false
    },
    "imgv": "d6b83eaf"
  },
  {
    "id": "ptychotherates",
    "genus": "Ptychotherates",
    "nameKo": "프티코테라테스",
    "range": {
      "start": 227.3,
      "end": 201.4
    },
    "period": "트라이아스기 후기",
    "diet": "육식",
    "sitelinks": 7,
    "wikidata": "Q139345300",
    "kowiki": null,
    "enwiki": "Ptychotherates",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ptychotherates_TD.png",
      "speculative": false
    },
    "imgv": "6922e0a7"
  },
  {
    "id": "gongshuilong",
    "genus": "Gongshuilong",
    "nameKo": "공슈이롱",
    "aliases": [
      "궁수이룽",
      "궁수이롱"
    ],
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 6,
    "wikidata": "Q138837825",
    "kowiki": null,
    "enwiki": "Gongshuilong",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Gongshuilong_TD.png",
      "speculative": false
    },
    "imgv": "9fd44b4c"
  },
  {
    "id": "nipponopelta",
    "genus": "Nipponopelta",
    "nameKo": "니포노펠타",
    "range": {
      "start": 100.5,
      "end": 93.9
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 6,
    "wikidata": "Q141142350",
    "kowiki": null,
    "enwiki": "Nipponopelta",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Nipponopelta_TD.png",
      "speculative": false
    },
    "imgv": "7e98f0db"
  },
  {
    "id": "dinevenator",
    "genus": "Dinevenator",
    "nameKo": "디네베나토르",
    "range": {
      "start": 75,
      "end": 73.5
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 6,
    "wikidata": "Q140835817",
    "kowiki": null,
    "enwiki": "Dinevenator",
    "image": {
      "width": 1920,
      "height": 886,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Dinevenator_TD.png",
      "speculative": false
    },
    "imgv": "65830854"
  },
  {
    "id": "manipulonyx",
    "genus": "Manipulonyx",
    "nameKo": "마니풀로닉스",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 6,
    "wikidata": "Q137558023",
    "kowiki": null,
    "enwiki": "Manipulonyx",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Manipulonyx_TD.png",
      "speculative": false
    },
    "imgv": "e9788048"
  },
  {
    "id": "musango",
    "genus": "Musango",
    "nameKo": "무상고",
    "range": {
      "start": 227.3,
      "end": 205.7
    },
    "period": "트라이아스기 후기",
    "diet": "초식",
    "sitelinks": 6,
    "wikidata": "Q140770613",
    "kowiki": null,
    "enwiki": "Musango",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Musango_TD.png",
      "speculative": false
    },
    "imgv": "645d9db7"
  },
  {
    "id": "shuilingornis",
    "genus": "Shuilingornis",
    "nameKo": "슈이링고르니스",
    "range": {
      "start": 121.4,
      "end": 113.2
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 6,
    "wikidata": "Q130360482",
    "kowiki": "슈이링고르니스",
    "enwiki": "Shuilingornis",
    "image": {
      "width": 1920,
      "height": 1536,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Shuilingornis_TD.png",
      "speculative": false
    },
    "imgv": "06c14b08"
  },
  {
    "id": "cienciargentina",
    "genus": "Cienciargentina",
    "nameKo": "시엔시아르헨티나",
    "range": {
      "start": 106.2,
      "end": 106.2
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 6,
    "wikidata": "Q133844001",
    "kowiki": null,
    "enwiki": "Cienciargentina",
    "image": {
      "width": 1920,
      "height": 549,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Cienciargentina_TD.png",
      "speculative": false
    },
    "imgv": "c2a1894c"
  },
  {
    "id": "ahshislesaurus",
    "genus": "Ahshislesaurus",
    "nameKo": "아시슬레사우루스",
    "range": {
      "start": 75.02,
      "end": 75.02
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 6,
    "wikidata": "Q136410994",
    "kowiki": null,
    "enwiki": "Ahshislesaurus",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ahshislesaurus_TD.png",
      "speculative": false
    },
    "imgv": "4d593953"
  },
  {
    "id": "cariocecus",
    "genus": "Cariocecus",
    "nameKo": "카리오케쿠스",
    "range": {
      "start": 125.77,
      "end": 121.4
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 6,
    "wikidata": "Q136294404",
    "kowiki": null,
    "enwiki": "Cariocecus bocagei",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Cariocecus_TD.png",
      "speculative": false
    },
    "imgv": "3e822322"
  },
  {
    "id": "cryptarcus",
    "genus": "Cryptarcus",
    "nameKo": "크립타르쿠스",
    "range": {
      "start": 75,
      "end": 75
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 6,
    "wikidata": "Q138779970",
    "kowiki": null,
    "enwiki": "Cryptarcus",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Cryptarcus_TD.png",
      "speculative": false
    },
    "imgv": "d7a02b25"
  },
  {
    "id": "phosphatotitan",
    "genus": "Phosphatotitan",
    "nameKo": "포스파토티탄",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 6,
    "wikidata": "Q139503153",
    "kowiki": null,
    "enwiki": "Phosphatotitan",
    "image": {
      "width": 1920,
      "height": 1034,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Phosphatotitan_TD.png",
      "speculative": false
    },
    "imgv": "637e9950"
  },
  {
    "id": "plesiolophus",
    "genus": "Plesiolophus",
    "nameKo": "플레시올로푸스",
    "range": {
      "start": 83.6,
      "end": 72.2
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 6,
    "wikidata": "Q140473390",
    "kowiki": null,
    "enwiki": "Plesiolophus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Plesiolophus_TD.png",
      "speculative": false
    },
    "imgv": "4311add2"
  },
  {
    "id": "huashanosaurus",
    "genus": "Huashanosaurus",
    "nameKo": "후아샤노사우루스",
    "aliases": [
      "화샤노사우루스"
    ],
    "range": {
      "start": 201.4,
      "end": 161.5
    },
    "period": "쥐라기 전기~중기",
    "diet": "초식",
    "sitelinks": 6,
    "wikidata": "Q135979420",
    "kowiki": null,
    "enwiki": "Huashanosaurus",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Huashanosaurus_TD.png",
      "speculative": false
    },
    "imgv": "257a6aa2"
  },
  {
    "id": "rinconraptor",
    "genus": "Rinconraptor",
    "nameKo": "린콘랍토르",
    "range": {
      "start": 85.7,
      "end": 83.6
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 5,
    "wikidata": "Q141895779",
    "kowiki": null,
    "enwiki": "Rinconraptor",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Rinconraptor_TD.png",
      "speculative": false
    },
    "imgv": "8d93b3d0"
  },
  {
    "id": "mesetasaurus",
    "genus": "Mesetasaurus",
    "nameKo": "메세타사우루스",
    "range": {
      "start": 85.7,
      "end": 81
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 5,
    "wikidata": "Q140478895",
    "kowiki": null,
    "enwiki": "Mesetasaurus",
    "image": {
      "width": 1920,
      "height": 960,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Mesetasaurus_TD.png",
      "speculative": false
    },
    "imgv": "e4a36481"
  },
  {
    "id": "ampelognathus",
    "genus": "Ampelognathus",
    "nameKo": "암펠로그나투스",
    "range": {
      "start": 96,
      "end": 96
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 5,
    "wikidata": "Q123035115",
    "kowiki": null,
    "enwiki": "Ampelognathus",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Ampelognathus_TD.png",
      "speculative": false
    },
    "imgv": "d170be53"
  },
  {
    "id": "utetitan",
    "genus": "Utetitan",
    "nameKo": "우테티탄",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 5,
    "wikidata": "Q136460910",
    "kowiki": null,
    "enwiki": "Utetitan",
    "image": {
      "width": 1920,
      "height": 896,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Utetitan_TD.png",
      "speculative": false
    },
    "imgv": "b2453fd9"
  },
  {
    "id": "infernogallus",
    "genus": "Infernogallus",
    "nameKo": "인페르노갈루스",
    "range": {
      "start": 72.2,
      "end": 66
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 5,
    "wikidata": "Q141693756",
    "kowiki": null,
    "enwiki": "Infernogallus",
    "image": {
      "width": 1920,
      "height": 1120,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Infernogallus_TD.png",
      "speculative": false
    },
    "imgv": "ad7b168f"
  },
  {
    "id": "kunpengornis",
    "genus": "Kunpengornis",
    "nameKo": "쿤펭고르니스",
    "aliases": [
      "쿤펑고르니스"
    ],
    "range": {
      "start": 121.4,
      "end": 113.2
    },
    "period": "백악기 전기",
    "diet": "육식",
    "sitelinks": 5,
    "wikidata": "Q136378579",
    "kowiki": null,
    "enwiki": "Kunpengornis",
    "image": {
      "width": 1800,
      "height": 1200,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Kunpengornis_TD.png",
      "speculative": false
    },
    "imgv": "e42d416d"
  },
  {
    "id": "nyana",
    "genus": "Nyana",
    "nameKo": "냐나",
    "range": {
      "start": 227.3,
      "end": 201.4
    },
    "period": "트라이아스기 후기",
    "diet": "초식",
    "sitelinks": 4,
    "wikidata": "Q142107560",
    "kowiki": null,
    "enwiki": "Nyana (dinosaur)",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Nyana_TD.png",
      "speculative": false
    },
    "imgv": "ec3f0aac"
  },
  {
    "id": "eopinacosaurus",
    "genus": "Eopinacosaurus",
    "nameKo": "에오피나코사우루스",
    "range": {
      "start": 75,
      "end": 71
    },
    "period": "백악기 후기",
    "diet": "초식",
    "sitelinks": 4,
    "wikidata": "Q139770360",
    "kowiki": null,
    "enwiki": "Eopinacosaurus",
    "image": {
      "width": 1920,
      "height": 591,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Eopinacosaurus_TD.png",
      "speculative": false
    },
    "imgv": "4e84e6bf"
  },
  {
    "id": "paludohadros",
    "genus": "Paludohadros",
    "nameKo": "팔루도하드로스",
    "range": {
      "start": 125.77,
      "end": 121.4
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 4,
    "wikidata": "Q141883493",
    "kowiki": null,
    "enwiki": "Paludohadros",
    "image": {
      "width": 1920,
      "height": 738,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Paludohadros_TD.png",
      "speculative": false
    },
    "imgv": "e999660b"
  },
  {
    "id": "pterolestes",
    "genus": "Pterolestes",
    "nameKo": "프테롤레스테스",
    "range": {
      "start": 75,
      "end": 71
    },
    "period": "백악기 후기",
    "diet": "육식",
    "sitelinks": 4,
    "wikidata": "Q142407842",
    "kowiki": null,
    "enwiki": "Pterolestes",
    "image": {
      "width": 1920,
      "height": 823,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Pterolestes_TD.png",
      "speculative": false
    },
    "imgv": "b58696b9"
  },
  {
    "id": "paulodon",
    "genus": "Paulodon",
    "nameKo": "파울로돈",
    "range": {
      "start": 125.77,
      "end": 121.4
    },
    "period": "백악기 전기",
    "diet": "초식",
    "sitelinks": 3,
    "wikidata": "Q137442744",
    "kowiki": null,
    "enwiki": "Paulodon",
    "image": {
      "width": 1920,
      "height": 686,
      "artist": "TotalDino",
      "artistUrl": "https://commons.wikimedia.org/wiki/User:TotalDino",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "page": "https://commons.wikimedia.org/wiki/File:Paulodon_TD.png",
      "speculative": false
    },
    "imgv": "acf2f40e"
  }
];
