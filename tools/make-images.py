#!/usr/bin/env python3
"""TotalDino 그림을 받아 WebP 두 벌로 만든다.

  images/<id>.webp        개별 페이지·퀴즈용 (가로 1920px)
  images/thumb/<id>.webp  목록 카드용 (가로 720px)

크기를 줄이고 형식을 바꾸는 것 말고는 손대지 않는다. 투명 배경은 그대로 남고, 원본보다 크게 늘리지 않는다.

사용법: python3 tools/make-images.py              위키미디어가 1920px 로 줄여 준 그림으로 만든다 (몇 분)
        python3 tools/make-images.py --originals  원본을 천천히 받아 상세 그림을 더 또렷하게 다시 만든다
필요한 것: Pillow, cwebp (brew install webp)

■ 왜 720 과 1920 인가 (화면의 실제 점 수로 잰 값)
목록 카드의 그림 칸은 아이폰 세로에서 460~550점, 아이패드에서 630점, 아이폰을 눕히면 730점이다.
2026년 12월까지 쓰던 480px 그림은 요즘 아이폰 거의 모두에서 늘어나 흐릿했다. 상세·퀴즈는 1,300점이면
넉넉하지만, 아이가 두 손가락으로 벌려 크게 볼 때도 또렷하도록 1920px 로 둔다.

■ 왜 두 번에 나눠 만드나
원본(가로 1,800~3,000px)에서 한 번에 줄이는 것이 가장 또렷하다. 다만 위키미디어는 원본을 잇달아 받으면
서너 장 만에 막고 10분을 기다리라고 하며(429), 이용 규칙에도 되도록 줄여 준 그림을 받으라고 적혀 있다.
그래서 먼저 줄여 준 1920px 로 모두 만들고, 원본은 --originals 로 유명한 공룡부터 하나씩 받아 갈아 끼운다.
목록 그림(720px)은 어느 쪽에서 줄여도 또렷함이 같았고, 상세 그림은 원본 쪽이 나았다 — 가장자리 세기를 두 번
따로 재었는데 두 번 다 그랬고, 두 배로 벌려 볼 때 차이가 가장 컸다.
줄여 준 그림에서만 투명이 빠져 흰 바탕이 된 것이 있다. 그런 그림은 언제나 원본에서 만든다.

■ 왜 cwebp 인가
Pillow 로는 못 켜는 -sharp_yuv 를 쓰려는 것이다. WebP 는 색을 가로세로 절반으로 줄여 적는데, 이걸 켜면
작은 눈동자나 가는 줄무늬의 색이 덜 번진다.

그림(sha1)과 만드는 법(RECIPE)이 그대로이고 두 파일이 다 있으면 건너뛴다(tools/images.json 에 적어 둔다).
아이클라우드에서 같은 파일을 매번 다시 쓰지 않으려는 것이다. 받은 그림은 임시 폴더에 두어, 만드는 법만
바꿔 다시 돌릴 때는 새로 받지 않는다(며칠 안 쓰면 맥이 알아서 지운다). 명단에서 빠진 공룡의 그림은 지운다.
"""
import concurrent.futures as cf
import hashlib, http.client, io, json, os, shutil, subprocess, sys, tempfile, time, urllib.error, urllib.request
from PIL import Image, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
IMG = os.path.join(ROOT, "images")
THUMB = os.path.join(IMG, "thumb")
MANIFEST = os.path.join(ROOT, "tools", "images.json")
CACHE = os.path.join(tempfile.gettempdir(), "dino-pictures")
UA = "DinosaurCompendium/0.1 (non-commercial kids' encyclopedia)"

THUMB_WIDTH = 720                       # 상세 그림의 폭(1920)은 tools/fetch.mjs 의 IMAGE_WIDTH 가 정한다
QUALITY = 86
RECIPE = f"1920+{THUMB_WIDTH} q{QUALITY} sharp_yuv"      # 바꾸면 모두 다시 만든다


def download(url, path, sha1=None):
    """받아서 path 에 둔다. 요청이 몰리면 429 가 오므로 Retry-After 만큼 기다렸다 다시 받는다."""
    if os.path.exists(path):
        return path
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    name = url.rsplit("/", 1)[1]
    for attempt in range(1, 13):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
            if sha1 and hashlib.sha1(data).hexdigest() != sha1:
                raise OSError("받은 그림이 온전하지 않다")
            with open(path + ".part", "wb") as f:
                f.write(data)
            os.replace(path + ".part", path)        # 받다가 멈춰도 반쪽 파일이 남지 않게
            return path
        except urllib.error.HTTPError as e:
            if e.code != 429 and e.code < 500:
                raise
            after = e.headers.get("Retry-After") or ""      # 초가 아니라 날짜로 오기도 한다
            wait = max(int(after) if after.isdigit() else 0, 5 * attempt)
        except (OSError, http.client.HTTPException) as e:   # 받다가 끊긴 것(IncompleteRead)은 OSError 가 아니다
            wait = 5 * attempt
            print(f"  ({name}: {e})", flush=True)
        print(f"  ({name}: {wait}초 기다렸다 다시)", flush=True)
        time.sleep(wait)
    raise RuntimeError("계속 실패: " + url)


def original_path(im):
    return os.path.join(CACHE, im["sha1"] + ".png")


def shrink(im, width):
    """LANCZOS 로 줄인다. Pillow 는 RGBA 를 줄일 때 알파를 곱해 두고 줄이므로 가장자리에 검은 테가 끼지 않는다.

    보이지 않는 곳(완전히 투명한 점)에는 바로 옆의 보이는 색을 번져 둔다. WebP 는 색을 네 점씩 묶어 적어서,
    그냥 두면 가장자리 점이 투명한 곳의 검정과 섞여 색이 탁해진다. 투명한 점은 투명한 그대로라 그림은 같다."""
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    r, g, b, a = im.convert("RGBa").split()
    blur = ImageFilter.BoxBlur(2)
    near = Image.merge("RGBa", [c.filter(blur) for c in (r, g, b, a)]).convert("RGBA")
    rgb = Image.composite(im.convert("RGB"), near.convert("RGB"), a.point(lambda v: 255 if v else 0))
    rgb.putalpha(a)
    return rgb


def webp(im, quality=QUALITY):
    png = io.BytesIO()
    im.save(png, "PNG", compress_level=1)
    return subprocess.run(
        ["cwebp", "-quiet", "-m", "6", "-sharp_yuv", "-q", str(quality),
         "-alpha_q", "100", "-alpha_filter", "best", "-o", "-", "--", "-"],
        input=png.getvalue(), stdout=subprocess.PIPE, check=True).stdout


def convert(path, width):
    """받은 그림 하나를 두 벌로. 투명한 곳이 한 군데도 없으면 None (여러 프로세스에서 나눠 돌린다)"""
    with Image.open(path) as f:
        im = f.convert("RGBA")
    if im.getchannel("A").getextrema()[0] == 255:
        return None
    return webp(shrink(im, width)), webp(shrink(im, THUMB_WIDTH))


def save_if_changed(path, data):
    """내용이 같으면 쓰지 않는다 (수정 시각을 건드리지 않게)"""
    try:
        with open(path, "rb") as f:
            if f.read() == data:
                return
    except FileNotFoundError:
        pass
    with open(path, "wb") as f:
        f.write(data)


def files(i):
    return os.path.join(IMG, i + ".webp"), os.path.join(THUMB, i + ".webp")


def read_json(name):
    try:
        with open(os.path.join(ROOT, "tools", name), encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return {}


def listing():
    """목록에 서는 차례(유명한 공룡이 앞). 지난번에 만든 data/dino-ids.js 에서 읽는다 — 처음이라 없으면 빈 목록"""
    try:
        with open(os.path.join(ROOT, "data", "dino-ids.js"), encoding="utf-8") as f:
            text = f.read()
    except FileNotFoundError:
        return []
    return json.loads(text[text.index("["):text.rindex("]") + 1])


def folder_mb(d):
    return sum(os.path.getsize(os.path.join(d, f)) for f in os.listdir(d) if f.endswith(".webp")) / 1024 / 1024


def main():
    if not shutil.which("cwebp"):
        sys.exit("cwebp 가 없습니다. 먼저 설치하세요: brew install webp")
    fetched = read_json("fetched.json")["dinosaurs"]
    # 목록의 차례로 다룬다 — 원본을 천천히 받을 때 아이가 자주 볼 공룡부터 또렷해지게. 새 공룡은 맨 뒤
    rank = {i: n for n, i in enumerate(listing())}
    order = sorted((g for g in fetched if fetched[g].get("image")), key=lambda g: rank.get(g.lower(), len(rank)))
    wanted = {g.lower(): fetched[g]["image"] for g in order}
    manifest = read_json("images.json")
    os.makedirs(THUMB, exist_ok=True)
    os.makedirs(CACHE, exist_ok=True)

    def note():
        # --originals 는 반나절이 걸린다. 그 사이에 더한 공룡의 것을 지우지 않게 파일에 적힌 것과 합친다
        both = {**read_json("images.json"), **manifest}
        kept = {k: both[k] for k in sorted(both) if k in wanted or all(map(os.path.exists, files(k)))}
        save_if_changed(MANIFEST, (json.dumps(kept, ensure_ascii=False, indent=1) + "\n").encode())

    def save(i, made, source):
        for path, data in zip(files(i), made):
            save_if_changed(path, data)
        manifest[i] = {"sha1": wanted[i]["sha1"], "recipe": RECIPE, "from": source}

    def fresh(i):
        m = manifest.get(i) or {}
        return m.get("sha1") == wanted[i]["sha1"] and m.get("recipe") == RECIPE and all(map(os.path.exists, files(i)))

    # 1) 줄여 준 1920px 로 만든다. 원본을 받아 둔 것은 원본으로. 받기는 한꺼번에 두 개까지(위키미디어 이용 규칙)
    todo = [i for i in wanted if not fresh(i)]
    print(f"그림 {len(wanted)}종 중 새로 만들 것 {len(todo)}종", flush=True)
    opaque = []                         # 줄여 준 그림에 투명이 없어 원본이 있어야 하는 것

    def get(i):
        im = wanted[i]
        if os.path.exists(original_path(im)):
            return original_path(im), "원본"
        if im["thumbUrl"] == im["url"]:             # 원본이 1920px 보다 작으면 줄여 준 것이 따로 없다
            return None, "원본"
        return download(im["thumbUrl"], os.path.join(CACHE, im["sha1"] + "-1920.png")), "1920px"

    with cf.ThreadPoolExecutor(2) as net, cf.ProcessPoolExecutor(max(1, (os.cpu_count() or 2) // 2)) as cpu:
        making = {}
        for i, (path, source) in zip(todo, net.map(get, todo)):
            if path:
                making[i] = cpu.submit(convert, path, wanted[i]["width"]), source
            else:
                opaque.append(i)
        for n, (i, (job, source)) in enumerate(making.items(), 1):
            made = job.result()
            if made:
                save(i, made, source)
            else:
                opaque.append(i)
            if n % 40 == 0 or n == len(making):
                note()                              # 중간에 멈춰도 이어서 할 수 있게 틈틈이 적어 둔다
                print(f"  만듦 {n}/{len(making)}", flush=True)

    # 2) 원본으로 만들 것 — 투명이 빠진 것은 반드시, 나머지는 --originals 일 때만. 한 장씩 받는다
    slow = list(opaque)
    if "--originals" in sys.argv[1:]:
        slow += [i for i in wanted if i not in opaque and (manifest.get(i) or {}).get("from") != "원본"]
    if slow:
        print(f"원본에서 만들 것 {len(slow)}종 (투명이 빠져 꼭 필요한 것 {len(opaque)}종) — 막히면 기다린다", flush=True)
    for n, i in enumerate(slow, 1):
        im = wanted[i]
        made = convert(download(im["url"], original_path(im), im["sha1"]), im["width"])
        if made:
            save(i, made, "원본")
            note()
        else:
            print(f"  ! 원본도 투명하지 않다: {im['file']}", flush=True)
        if n % 10 == 0 or n == len(slow):
            print(f"  원본 {n}/{len(slow)}", flush=True)
        time.sleep(1)

    # 3) 명단에서 빠진 공룡의 그림을 지운다. 도는 사이에 명단이 바뀌었을 수 있으니 다시 읽는다
    wanted = {g.lower(): d["image"] for g, d in read_json("fetched.json")["dinosaurs"].items() if d.get("image")}
    removed = []
    for folder in (IMG, THUMB):
        for f in os.listdir(folder):
            if f.endswith(".webp") and f[:-5] not in wanted:
                os.remove(os.path.join(folder, f))
                removed.append(os.path.relpath(os.path.join(folder, f), ROOT))
    note()
    print(f"그림 {len(wanted)}종 → images/ {folder_mb(IMG):.1f}MB · images/thumb/ {folder_mb(THUMB):.1f}MB"
          + (f"\n지움: {', '.join(removed)}" if removed else ""))


if __name__ == "__main__":
    main()
