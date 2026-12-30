"""Превращает <text> в SVG в контуры шрифтов из папки fonts/: картинка выглядит одинаково у всех,
даже если нужного шрифта на устройстве нет. Нужны пакеты fonttools и brotli."""
import os, re
import xml.etree.ElementTree as ET
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = [os.path.join(os.path.dirname(HERE), "fonts"), os.path.join(HERE, "works", "fonts")]  # шрифты сайта и шрифт картинок
NS = "http://www.w3.org/2000/svg"
ET.register_namespace("", NS)

class Face:
    def __init__(self, name, weight, scale):
        self.scale = scale
        self.parts = []
        for sub in ("cyrillic", "latin"):
            f = instantiateVariableFont(TTFont(next(p for d in FONTS if os.path.exists(p := os.path.join(d, f"{name}-{sub}-wght-normal.woff2")))), {"wght": weight})
            self.parts.append((f, f.getGlyphSet(), f.getBestCmap(), self.russian(f), f["head"].unitsPerEm))
    @staticmethod
    def russian(f):
        """Русские формы букв: у Sofia Sans по умолчанию болгарские (таблица locl)."""
        subst = {}
        if "GSUB" not in f: return subst
        g = f["GSUB"].table
        for sr in g.ScriptList.ScriptRecord:
            for lr in sr.Script.LangSysRecord:
                if lr.LangSysTag.strip() != "RUS": continue
                for fi in lr.LangSys.FeatureIndex:
                    fr = g.FeatureList.FeatureRecord[fi]
                    if fr.FeatureTag != "locl": continue
                    for li in fr.Feature.LookupListIndex:
                        for st in g.LookupList.Lookup[li].SubTable:
                            st = getattr(st, "ExtSubTable", st)
                            subst.update(getattr(st, "mapping", {}))
        return subst
    def glyph(self, ch):
        for f, gs, cmap, rus, upm in self.parts:
            if ord(ch) in cmap:
                n = cmap[ord(ch)]
                return gs[rus.get(n, n)], gs, upm
        return None, None, 1000
    def path(self, text, size, x, y, anchor):
        size *= self.scale
        run, w = [], 0
        for ch in text:
            rub = ch == "₽"
            g, gs, upm = self.glyph("Р" if rub else ch)
            if g is None: raise ValueError(f"нет глифа {ch!r}")
            run.append((g, gs, upm, w, rub)); w += g.width * size / upm
        x -= {"middle": w / 2, "end": w}.get(anchor, 0)
        d = []
        for g, gs, upm, dx, rub in run:
            k, pen = size / upm, SVGPathPen(gs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
            rec = DecomposingRecordingPen(gs); g.draw(rec); rec.replay(TransformPen(pen, (k, 0, 0, -k, x + dx, y))); d.append(pen.getCommands())
            if rub:  # знак рубля: буква Р и поперечная черта
                a, b, t = x + dx - .03 * size, x + dx + .3 * size, .06 * size
                d.append(f"M{a:.1f} {y - .19 * size:.1f}H{b:.1f}v{t:.1f}H{a:.1f}z")
        return "".join(d)

FACES = {}
def face(family):
    if "Black" in family: return FACES.setdefault("disp", Face("sofia-sans-extra-condensed", 800, 1.45))
    return FACES.setdefault("text", Face("manrope", 700, 1))

def outline(svg):
    root = ET.fromstring(svg)
    def walk(el, inh):
        inh = {**inh, **{k: el.attrib[k] for k in ("font-family", "font-size", "text-anchor") if k in el.attrib}}
        if el.tag == f"{{{NS}}}text":
            fc = face(inh.get("font-family", ""))
            d = fc.path((el.text or "").strip(), float(inh.get("font-size", 16)), float(el.attrib.pop("x", 0)), float(el.attrib.pop("y", 0)), inh.get("text-anchor"))
            el.tag, el.text = f"{{{NS}}}path", None
            el.set("d", d)
        for k in ("font-family", "font-size", "font-weight", "text-anchor", "letter-spacing"): el.attrib.pop(k, None)
        for ch in el: walk(ch, inh)
    walk(root, {})
    return ET.tostring(root, encoding="unicode") + "\n"
