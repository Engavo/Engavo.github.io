#!/usr/bin/env python3
"""Generate one crawlable HTML landing page for every digital library record."""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

SOURCE = ROOT / "_data" / "biblioteca_libros.json"
DEST = ROOT / "biblioteca" / "catalogo"

def esc(value):
    return html.escape(str(value or ""), quote=True)

def clip_text(value, limit):
    value = re.sub(r"\s+", " ", str(value or "")).strip()
    if len(value) <= limit:
        return value
    clipped = value[:limit - 1]
    if " " in clipped:
        clipped = clipped.rsplit(" ", 1)[0]
    return clipped.rstrip(" ,;:–—-") + "…"

def seo_title_for(value):
    title = clip_text(value, 60)
    if len(title) < 10:
        title = clip_text(title + " | Biblioteca Digital", 60)
    return title

def js(value):
    return json.dumps(value, ensure_ascii=False).replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")

data = json.loads(SOURCE.read_text(encoding="utf-8"))
records = data.get("registros", [])
if not isinstance(records, list) or len(records) != int(data.get("total", -1)):
    raise SystemExit("El inventario no supera la validación de integridad; no se generan fichas.")

metadata_title_counts = {}
metadata_description_counts = {}
for record in records:
    record_title = (record.get("display_title") or record.get("title") or "").strip()
    record_kind = (record.get("document_type") or "PUBLICACIÓN").strip()
    base_title = seo_title_for(record_title)
    base_description = clip_text(
        f"Ficha de catálogo de {record_title}. Tipo documental: {record_kind}. Biblioteca Digital de Guinea Ecuatorial.",
        155
    )
    metadata_title_counts[base_title] = metadata_title_counts.get(base_title, 0) + 1
    metadata_description_counts[base_description] = metadata_description_counts.get(base_description, 0) + 1


DEST.mkdir(parents=True, exist_ok=True)
created = 0
for item in records:
    title = (item.get("display_title") or item.get("title") or "").strip()
    drive_id = (item.get("drive_id") or "").strip()
    if not title or not drive_id:
        continue
    slug = (item.get("catalog_slug") or drive_id).strip()
    target = DEST / slug / "index.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    kind = (item.get("document_type") or "PUBLICACIÓN").strip()
    cover = (item.get("cover_url") or "").strip()
    drive = (item.get("drive_url") or "").strip()
    schema_type = "Book" if kind.upper() == "LIBRO" else "DigitalDocument"
    seo_title = seo_title_for(title)
    if metadata_title_counts.get(seo_title, 0) > 1:
        title_suffix = " · " + slug[-6:]
        seo_title = clip_text(title, 60 - len(title_suffix)) + title_suffix
    seo_description = clip_text(
        f"Ficha de catálogo de {title}. Tipo documental: {kind}. Biblioteca Digital de Guinea Ecuatorial.",
        155
    )
    if metadata_description_counts.get(seo_description, 0) > 1:
        description_suffix = " Ref. " + slug[-6:] + "."
        seo_description = clip_text(
            f"Ficha de catálogo de {title}. Tipo documental: {kind}. Biblioteca Digital de Guinea Ecuatorial.",
            155 - len(description_suffix)
        ) + description_suffix
    canonical = "https://www.noticiasdeguineaecuatorial.com/biblioteca/catalogo/" + slug + "/"
    schema = {
        "@context": "https://schema.org",
        "@type": schema_type,
        "name": title,
        "url": canonical,
        "inLanguage": "und",
        "isPartOf": {
            "@type": "Collection",
            "name": "Biblioteca Digital de Guinea Ecuatorial",
            "url": "https://www.noticiasdeguineaecuatorial.com/biblioteca/"
        }
    }
    # Language is not reliably recorded in the source inventory; omit it rather than publish a guess.
    schema.pop("inLanguage", None)
    if cover:
        schema["image"] = cover
    if drive:
        schema["sameAs"] = drive
    front = (
        "---\n"
        "layout: page\n"
        f"title: {js(title)}\n"
        f"permalink: /biblioteca/catalogo/{slug}/\n"
        f"seo_title: {js(seo_title)}\n"
        f"seo_description: {js(seo_description)}\n"
        "seo_title_exact: true\n"
        "---\n"
    )
    body = [
        '<article class="news-container">',
        '<section class="news-section">',
        '<div class="news-section-heading"><h2>' + esc(title) + '</h2></div>',
        '<p><strong>Tipo documental:</strong> ' + esc(kind) + '.</p>',
        '<p>Registro individual del catálogo de la Biblioteca Digital de Guinea Ecuatorial. Los datos editoriales adicionales se publicarán cuando hayan sido verificados documentalmente.</p>',
    ]
    if cover:
        body.append('<figure><img src="' + esc(cover) + '" alt="Portada de ' + esc(title) + '" loading="lazy" style="max-width:100%;height:auto;"></figure>')
    if drive:
        body.append('<p><a class="news-card-link" href="' + esc(drive) + '" target="_blank" rel="noopener noreferrer">Consultar archivo original en Google Drive →</a></p>')
    else:
        body.append('<p>El inventario no contiene actualmente un enlace de consulta para este registro.</p>')
    body.extend([
        '<p><a href="/biblioteca/libros/">Volver al catálogo de publicaciones</a></p>',
        '</section></article>',
        '<script type="application/ld+json">' + json.dumps(schema, ensure_ascii=False).replace("<", "\\u003c") + '</script>'
    ])
    target.write_text(front + "\n".join(body) + "\n", encoding="utf-8")
    created += 1

if created == 0:
    raise SystemExit("No se generó ninguna ficha; se cancela la compilación.")
print(f"Fichas bibliográficas generadas: {created}")
