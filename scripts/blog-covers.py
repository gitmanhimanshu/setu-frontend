"""Render a branded 1200x675 cover for every blog post into public/blog-covers.

Usage:  python scripts/blog-covers.py          only posts without a cover
        python scripts/blog-covers.py --all    redo every cover
Needs Chrome and Pillow.
"""
import html, io, pathlib, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "blog-covers"
W, H, PER_SHEET = 1200, 675, 16
CHROME = next(p for p in (
    pathlib.Path("C:/Program Files/Google/Chrome/Application/chrome.exe"),
    pathlib.Path("C:/Program Files (x86)/Google/Chrome/Application/chrome.exe"),
) if p.exists())

G = 'stroke="url(#g)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"'
ART = {
    # AI app -> Gmail bridge
    "mcp": f'<path d="M50 218Q170 60 290 218" {G}/><circle cx="26" cy="250" r="22" fill="url(#g)"/><circle cx="314" cy="250" r="22" fill="url(#g)"/><path d="M110 170V290M170 140V290M230 170V290" {G}/>',
    # envelope
    "email": f'<rect x="20" y="80" width="300" height="205" rx="24" {G}/><path d="M34 100L170 205L306 100" {G}/>',
    # reply thread
    "follow": f'<rect x="20" y="50" width="220" height="95" rx="24" {G}/><rect x="100" y="205" width="220" height="95" rx="24" {G}/><path d="M50 145V215Q50 252 88 252" {G}/>',
    # search
    "search": f'<circle cx="145" cy="150" r="105" {G}/><path d="M222 228L310 314" {G}/><path d="M95 150H195M95 110H165M95 190H175" {G}/>',
    # shield
    "safe": f'<path d="M170 35L300 80V175Q300 270 170 320Q40 270 40 175V80Z" {G}/><path d="M110 178L155 222L235 135" {G}/>',
}


def kind(slug, tags):
    t = " ".join([slug, *tags]).lower()
    if re.search(r"follow|thank-you|thread", t): return "follow"
    if re.search(r"privacy|security|oauth|safety|spam|legal|limits|mx-record", t): return "safe"
    if re.search(r"crawl|find|scrap|search-remote|extract|hacker news|automate-|linkedin-naukri", t): return "search"
    if re.search(r"\bmcp\b", t): return "mcp"
    return "email"


def posts():
    for f in sorted((ROOT / "content" / "blogs").glob("*.md")):
        head = io.open(f, encoding="utf-8").read().split("---")[1]
        get = lambda k: (re.search(rf"^{k}:\s*(.+)$", head, re.M) or [None, ""])[1].strip().strip("\"'")
        yield f.stem, get("title"), re.findall(r'"([^"]+)"', get("tags")), get("author")
    yield "email-mcp-server", "Email MCP Server for Gmail: Claude, ChatGPT & Cursor", ["MCP"], "Himanshu Yadav"


def card(slug, title, tags, author):
    n = len(title)
    size = 66 if n < 50 else 58 if n < 68 else 51
    by = ('<img src="PHOTO"><span>Himanshu Yadav</span>' if author == "Himanshu Yadav" else "<span>Setu Team</span>")
    return (f'<section><div class="top"><img src="LOGO">Setu</div><h1 style="font-size:{size}px">{html.escape(title)}</h1>'
            f'<svg class="art" viewBox="0 0 340 340">{ART[kind(slug, tags)]}</svg>'
            f'<div class="by">{by}</div><div class="url">setu.mimanasa.online</div></section>')


CSS = """*{margin:0;box-sizing:border-box}body{width:1200px;font-family:"Segoe UI",sans-serif;color:#0b0b0b}
section{width:1200px;height:675px;background:#f9f9f7;position:relative;overflow:hidden;border-bottom:14px solid #0b0b0b}
.top{position:absolute;left:64px;top:48px;display:flex;align-items:center;gap:18px;font-size:42px;font-weight:700;letter-spacing:-1px}.top img{height:62px}
h1{position:absolute;left:64px;top:150px;width:690px;height:370px;display:flex;align-items:center;line-height:1.14;letter-spacing:-1.5px;font-weight:700;text-wrap:balance}
.art{position:absolute;right:64px;top:165px;width:340px;height:340px}
.by{position:absolute;left:64px;bottom:42px;display:flex;align-items:center;gap:18px;font-size:27px;font-weight:600}.by img{width:68px;height:68px;border-radius:50%;object-fit:cover}
.url{position:absolute;right:64px;bottom:58px;font-size:27px;color:#52514e}"""
DEFS = ('<svg width="0" height="0" style="position:absolute"><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="330" y2="0">'
        '<stop stop-color="#2a86e8"/><stop offset="1" stop-color="#7d6bd0"/></linearGradient></svg>')


def sheet(i, items, tmp):
    body = "".join(card(*p) for p in items)
    body = body.replace("PHOTO", (ROOT / "public/himanshu-yadav.jpg").as_uri()).replace("LOGO", (ROOT / "public/logo.png").as_uri())
    page, shot = tmp / f"{i}.html", tmp / f"{i}.png"
    page.write_text(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style>{DEFS}{body}', encoding="utf-8")
    subprocess.run([str(CHROME), "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={tmp / f'p{i}'}",
                    f"--window-size={W},{H * len(items)}", f"--screenshot={shot}", page.as_uri()], capture_output=True, timeout=60, check=True)
    im = Image.open(shot).convert("RGB")
    assert im.size == (W, H * len(items)), im.size
    for n, p in enumerate(items):
        im.crop((0, n * H, W, (n + 1) * H)).save(OUT / f"{p[0]}.jpg", quality=84, optimize=True, progressive=True)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    todo = [p for p in posts() if "--all" in sys.argv or not (OUT / f"{p[0]}.jpg").exists()]
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d, ThreadPoolExecutor(3) as ex:
        chunks = [todo[i:i + PER_SHEET] for i in range(0, len(todo), PER_SHEET)]
        list(ex.map(lambda a: sheet(a[0], a[1], pathlib.Path(d)), enumerate(chunks)))
    print(len(todo), "covers written")
