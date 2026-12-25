"""Українські форми літер для заголовкового шрифту.

Sofia Sans Condensed за замовчуванням малює болгарські форми кирилиці (д, т, и, п, в), а звичні
для української вмикає лише для мови RUS (функція locl). Скрипт робить ці форми типовими.
Запуск із папки site: python scripts/build-fonts.py (потрібні fonttools і brotli).
"""
from fontTools.ttLib import TTFont

SRC = "node_modules/@fontsource-variable/sofia-sans-condensed/files/sofia-sans-condensed-cyrillic-wght-normal.woff2"
OUT = "src/assets/fonts/sofia-condensed-uk-cyrillic.woff2"

font = TTFont(SRC)
gsub = font["GSUB"].table
records = {r.ScriptTag: r.Script for r in gsub.ScriptList.ScriptRecord}
russian = next(l.LangSys for l in records["cyrl"].LangSysRecord if l.LangSysTag == "RUS ")
for script in records.values():
    script.DefaultLangSys = russian
for name in font["name"].names:
    if name.nameID in (1, 3, 4, 6, 16):
        name.string = "SofiaCondensedUK" if name.nameID == 6 else "Sofia Condensed UK"
font.flavor = "woff2"
font.save(OUT)
print(OUT)
