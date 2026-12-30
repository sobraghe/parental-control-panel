"""Builds panel/index.html (the page to upload) from src/. Usage: python build.py

The Italian text is the key of every translation. To add a language, copy
src/languages/en.json to src/languages/<code>.json, translate the values,
keep the {0} placeholders, and run this again.
"""
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent
src = root / "src"
NAMES = {"en": "English", "it": "Italiano", "fr": "Français", "de": "Deutsch", "es": "Español", "pt": "Português", "nl": "Nederlands"}
texts = {f.stem: json.loads(f.read_text(encoding="utf-8")) for f in sorted((src / "languages").glob("??.json"))}
for code, words in texts.items():
    assert code in NAMES, f"{code}: add its name to NAMES"
    missing = set(texts["en"]) ^ set(words)
    assert not missing, f"{code}: missing or unknown texts {sorted(missing)[:5]}"
    for key, value in words.items():
        assert set(re.findall(r"\{\d\}", key)) == set(re.findall(r"\{\d\}", value)), f"{code}: placeholders differ in {key!r}"
names = {k: v for k, v in NAMES.items() if k == "it" or k in texts}
data = "const NOMI=" + json.dumps(names, ensure_ascii=False) + ",DZ=" + json.dumps(texts, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + ";"
page = (src / "panel.html").read_text(encoding="utf-8")
mqtt = (src / "mqtt.min.js").read_text(encoding="utf-8").replace("</script", "<\\/script")
assert page.count("/*MQTT*/") == 1 and page.count("/*LINGUE*/") == 1
out = root / "panel" / "index.html"
page = page.replace("/*LINGUE*/", data).replace("/*MQTT*/", "/* MQTT.js 5.18.1, MIT, https://github.com/mqttjs/MQTT.js, see THIRD-PARTY.txt */" + mqtt)
out.write_text(page, encoding="utf-8", newline="\n")
(root / "panel" / "sw.js").write_text((src / "sw.js").read_text(encoding="utf-8").replace("/*ICONA*/", "icon-192.png"), encoding="utf-8", newline="\n")
print("Built", out, "with", ", ".join(names))
