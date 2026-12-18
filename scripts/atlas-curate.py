# -*- coding: utf-8 -*-
# Cura el manifiesto de figuras extraídas: filtra por calidad, asigna sistema,
# redimensiona copias para la app y genera src/data/atlas-extra.data.ts
import json, os, re, shutil
from PIL import Image

TMP = r"C:\Users\user\AppData\Local\Temp\opencode"
CROPS = os.path.join(TMP, "atlas-crops")
APP = r"C:\OPENCODE\soma-med"
OUT_DIR = os.path.join(APP, "public", "atlas")
DATA_OUT = os.path.join(APP, "src", "data", "atlas-extra.data.ts")

m = json.load(open(os.path.join(TMP, "atlas-manifest.json"), encoding="utf-8"))

PREFIX = re.compile(r"^\s*(FIGURA|Figura|FIG\.|Fig\.|Figure|FIGURE)\s*\.?\s*(\d+)\s*[-–—.]\s*(\d+)\s*[.:]?\s*", re.I)

ROSS_CH = {
    "1": "celular", "2": "celular", "3": "celular", "4": "celular",
    "5": "tegumentario",
    "6": "musculoesqueletico", "7": "musculoesqueletico", "8": "musculoesqueletico",
    "9": "endocrino",
    "10": "sangre-inmune",
    "11": "musculoesqueletico",
    "12": "nervioso",
    "13": "cardiovascular",
    "14": "sangre-inmune",
    "15": "tegumentario",
    "16": "digestivo", "17": "digestivo", "18": "digestivo",
    "19": "respiratorio",
    "20": "urinario",
    "21": "endocrino",
    "22": "reproductor", "23": "reproductor",
    "24": "sentidos", "25": "sentidos",
}
MOORE_CH = {
    "1": "musculoesqueletico", "2": "musculoesqueletico", "3": "musculoesqueletico",
    "4": "respiratorio", "5": "digestivo", "6": "reproductor",
    "7": "musculoesqueletico", "8": "nervioso", "9": "endocrino", "10": "nervioso",
}
GUYTON_CH = {}
for c in range(45, 56):
    GUYTON_CH[str(c)] = "digestivo"
for c in range(67, 78):
    GUYTON_CH[str(c)] = "endocrino"

BOOK_LABEL = {
    "ross": "Ross · Histología 8e",
    "moore": "Moore · Anatomía 9e",
    "guyton": "Guyton · Fisiología 12e",
}
BOOK_ORDER = {"ross": 0, "moore": 1, "guyton": 2}
SYS_ORDER = ["celular", "musculoesqueletico", "tegumentario", "sangre-inmune", "cardiovascular",
             "respiratorio", "digestivo", "urinario", "nervioso", "endocrino", "reproductor", "sentidos"]

def map_system(book, ch, cap):
    lc = (cap or "").lower()
    if book == "ross":
        s = ROSS_CH.get(ch, "celular")
        if ch in ("4",):
            if any(k in lc for k in ("cartílago", "cartilago", "hueso", "óseo", "oseo")):
                s = "musculoesqueletico"
        return s
    if book == "moore":
        s = MOORE_CH.get(ch, "musculoesqueletico")
        if ch == "4":
            if any(k in lc for k in ("corazón", "corazon", "cardíac", "cardiac", "aorta", "vena cava", "arteria pulmonar", "pericardio", "válvula", "valvula")):
                s = "cardiovascular"
        elif ch == "5":
            if any(k in lc for k in ("riñón", "rinon", "urinario")):
                s = "urinario"
        elif ch == "6":
            if any(k in lc for k in ("vejiga", "uréter", "ureter", "uretra", "riñón", "rinon")):
                s = "urinario"
            elif any(k in lc for k in ("cadera", "glúte", "glute", "fémur", "femur", "muslo", "muscul")):
                s = "musculoesqueletico"
        elif ch == "8":
            if any(k in lc for k in ("ojo", "órbita", "orbita", "oído", "oido", "párpado", "parpado", "nariz", "lengua", "diente", "boca", "fosa")):
                s = "sentidos"
            elif any(k in lc for k in ("músculo", "musculo", "hueso", "cráneo", "craneo", "mandíbula", "mandibula", "cara")):
                s = "musculoesqueletico"
        elif ch == "9":
            if any(k in lc for k in ("laringe", "tráquea", "traquea", "tiroides")):
                s = "endocrino"
            elif any(k in lc for k in ("carótida", "carotida", "yugular", "vertebral", "subclavia")):
                s = "cardiovascular"
            elif any(k in lc for k in ("plexo", "nervio", "craneal")):
                s = "nervioso"
            elif any(k in lc for k in ("músculo", "musculo", "escaleno", "esternocleidomastoideo")):
                s = "musculoesqueletico"
        return s
    if book == "guyton":
        n = int(ch)
        # En esta edición los capítulos 44-56 son neurofisiología y 67-77 metabolismo/endocrino.
        if n in (49, 50, 51, 52, 53):
            return "sentidos"
        if n == 55 and any(k in lc for k in ("laberinto", "cresta", "mácula", "macula")):
            return "sentidos"
        if n <= 56:
            return "nervioso"
        if any(k in lc for k in ("hepat", "hígado", "higado", "quilomicron", "lobulillo hep")):
            return "digestivo"
        if n == 73 and any(k in lc for k in ("sudor", "termorregulador", "punto de ajuste")):
            return "tegumentario"
        return "endocrino"
    return "celular"

STAIN_RE = [
    (r"H\s*&\s*E|hematoxilina|eosina", "H&E"),
    (r"\bPAS\b|ácido peryódico|acido peryodico", "PAS"),
    (r"tricr[oó]mico", "Tricrómico"),
    (r"azul de toluidina", "Azul de toluidina"),
    (r"microscop[ií]a electr[oó]nica|\bMET\b|\bMEP\b", "Microscopía electrónica"),
    (r"Giemsa", "Giemsa"),
    (r"Wright", "Wright"),
    (r"impregnaci[oó]n arg[eé]ntica|plata|arg[eé]ntic", "Impregnación argéntica"),
    (r"Sud[aá]n|Rojo O\b", "Sudán / Rojo O"),
    (r"orcej?ina|el[aá]stica", "Orceína / elástica"),
    (r"Perls", "Perls"),
]

def kind_of(book, cap):
    lc = (cap or "").lower()
    if book == "guyton":
        return "esquema"
    if any(k in lc for k in ("esquema", "diagrama", "dibujo esquem")):
        return "esquema"
    return "micrografia" if book == "ross" else "macroscopia"

def stain_of(cap):
    for pat, label in STAIN_RE:
        if re.search(pat, cap or "", re.I):
            return label
    return None

def title_of(cap):
    t = PREFIX.sub("", (cap or "").strip())
    t = re.sub(r"\s+", " ", t).strip()
    if not t:
        return "Figura de atlas"
    # primera oración o corte a 90 caracteres
    mm = re.match(r"^(.{12,110}?)(?:\.\s|$)", t)
    if mm:
        t = mm.group(1).strip()
    if len(t) > 100:
        t = t[:97].rsplit(" ", 1)[0] + "…"
    return t.rstrip(" .;,") or "Figura de atlas"

# 1) filtro de calidad
pool = []
for it in m:
    if it["w"] < 450 or it["h"] < 300:
        continue
    if it["h"] > it["w"] * 2.4:
        continue
    if it["bytes"] < 25000:
        continue
    fn = it["fn"]
    ch = str(fn).split("-")[0]
    cap = it.get("caption") or ""
    sysid = map_system(it["book"], ch, cap)
    ar = it["w"] / max(1, it["h"])
    ar_pen = abs(ar - 1.25) + abs(ar - 0.8)
    it["_sys"] = sysid
    it["_ch"] = ch
    it["_score"] = it["w"] * it["h"] - ar_pen * 60000
    pool.append(it)

# 2) selección por capítulo (tope por libro/capítulo, repartido por sistema)
CAPS = {
    "ross": {"*": 6},
    "moore": {"4": 12, "5": 16, "6": 12, "8": 15, "9": 8, "10": 5, "*": 11},
    "guyton": {"*": 4},
}
selected = []
for book in ("ross", "moore", "guyton"):
    items = [x for x in pool if x["book"] == book]
    chapters = {}
    for it in items:
        chapters.setdefault(it["_ch"], []).append(it)
    for ch, arr in sorted(chapters.items(), key=lambda kv: int(kv[0])):
        cap = CAPS[book].get(ch, CAPS[book]["*"])
        arr.sort(key=lambda x: -x["_score"])
        # diversidad: máximo 2 del mismo sistema si el capítulo es mixto
        if len(set(x["_sys"] for x in arr)) > 1:
            counts = {}
            picked = []
            for x in arr:
                if counts.get(x["_sys"], 0) >= cap:
                    continue
                picked.append(x)
                counts[x["_sys"]] = counts.get(x["_sys"], 0) + 1
                if len(picked) >= cap:
                    break
            if len(picked) < cap:
                for x in arr:
                    if x in picked:
                        continue
                    picked.append(x)
                    if len(picked) >= cap:
                        break
            selected.extend(picked)
        else:
            selected.extend(arr[:cap])

# separar nombres e imágenes
if os.path.isdir(OUT_DIR):
    shutil.rmtree(OUT_DIR)
plates = []
total_bytes = 0
for it in selected:
    book, fn = it["book"], it["fn"]
    src = os.path.join(CROPS, it["file"])
    if not os.path.exists(src):
        continue
    ch = str(fn).split("-")[0]
    cap = (it.get("caption") or "").strip()
    cap = re.sub(r"\s+", " ", cap)
    if len(cap) > 430:
        cap = cap[:427].rsplit(" ", 1)[0] + "…"
    title = title_of(cap)
    kind = kind_of(book, cap)
    stain = stain_of(cap)
    slug = f"{book}-{fn}".lower().replace("–", "-").replace("—", "-")
    rel = f"/atlas/{book}/{slug}.jpg"
    dst_dir = os.path.join(OUT_DIR, book)
    os.makedirs(dst_dir, exist_ok=True)
    dst = os.path.join(dst_dir, f"{slug}.jpg")
    im = Image.open(src)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[-1])
        im = bg
    else:
        im = im.convert("RGB")
    im.thumbnail((820, 820), Image.LANCZOS)
    im.save(dst, "JPEG", quality=74, optimize=True, progressive=True)
    total_bytes += os.path.getsize(dst)
    src_label = f"{BOOK_LABEL[book]} · fig. {fn}"
    plates.append({
        "id": f"atlas-{slug}",
        "systemId": it["_sys"],
        "title": title,
        "image": rel,
        "imageAlt": title,
        "kind": kind,
        "stain": stain,
        "caption": cap or None,
        "source": src_label,
        "_book": book,
        "_fn": fn,
    })

def esc(s):
    return json.dumps(s, ensure_ascii=False)

lines = []
lines.append("// Generado por scripts/atlas-curate.py a partir de figuras extraídas de los PDFs (Ross, Moore, Guyton).")
lines.append("// No editar a mano: re-ejecutar la curaduría si cambia el manifiesto de extracción.")
lines.append('import type { AtlasPlate } from "../types";')
lines.append("")
lines.append("export const ATLAS_EXTRA_RAW: AtlasPlate[] = [")
for p in plates:
    parts = [f'id: {esc(p["id"])}', f'systemId: {esc(p["systemId"])}', f'title: {esc(p["title"])}',
             f'image: {esc(p["image"])}', f'imageAlt: {esc(p["imageAlt"])}', f'kind: {esc(p["kind"])}']
    if p["stain"]:
        parts.append(f'stain: {esc(p["stain"])}')
    if p["caption"]:
        parts.append(f'caption: {esc(p["caption"])}')
    parts.append(f'source: {esc(p["source"])}')
    lines.append("  { " + ", ".join(parts) + " },")
lines.append("];")
lines.append("")
open(DATA_OUT, "w", encoding="utf-8", newline="\n").write("\n".join(lines))

# resumen
from collections import Counter
by_book = Counter(p["_book"] for p in plates)
by_sys = Counter(p["systemId"] for p in plates)
by_kind = Counter(p["kind"] for p in plates)
print("seleccionadas:", len(plates), "| MB:", round(total_bytes / 1e6, 2))
print("por libro:", dict(by_book))
print("por sistema:", {s: by_sys.get(s, 0) for s in SYS_ORDER})
print("por tipo:", dict(by_kind))
json.dump([{k: v for k, v in p.items()} for p in plates], open(os.path.join(TMP, "atlas-selected.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
