---
layout: page
title: Libros y publicaciones
subtitle: Inventario digital y fichas bibliográficas de la Biblioteca Digital de Guinea Ecuatorial.
permalink: /biblioteca/libros/
---

<div class="news-container">

  <section class="news-section">
    <div class="news-feature">
      <div class="news-feature-image-link">
        <img class="news-feature-image"
             src="{{ '/assets/img/DOCUMENTACI%C3%93N%20Y%20CONOCIMIENTO.png' | relative_url }}"
             alt="Biblioteca Digital: libros y conocimiento">
      </div>
      <div class="news-feature-content">
        <span class="news-card-type">BIBLIOTECA DIGITAL · CATÁLOGO BIBLIOGRÁFICO</span>
        <h2 class="news-feature-title">Libros y publicaciones</h2>
        <p class="news-feature-description">
          Inventario bibliográfico sincronizado con la hoja CLASIFICACION. Cada registro conserva el identificador y el enlace de origen de Google Drive. La ficha bibliográfica y la disponibilidad del archivo se distinguen de la mera existencia de un registro.
        </p>
      </div>
    </div>
  </section>

  {% assign inventario = site.data.biblioteca_libros %}
  {% assign registros_libros = inventario.registros %}
  {% assign total_libros = registros_libros | size %}

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Catálogo de publicaciones y archivos</h2>
      <p>Archivos procedentes del inventario documental original. La categoría de origen se conserva y el tipo documental mostrado es provisional.</p>
    </div>

    {% if total_libros > 0 %}
      <p><strong>Archivos registrados:</strong> {{ total_libros }}.</p>
      <p><strong>Portadas asociadas:</strong> {{ inventario.total_portadas | default: 0 }}.</p>
      <p><strong>Archivos sin portada:</strong> {{ inventario.total_sin_portada | default: total_libros }}.</p>
      <p><strong>Grupos con posible duplicado:</strong> {{ inventario.possible_duplicate_groups | default: 0 }}.</p>
      {% if inventario.actualizado %}
        <p><small>Última sincronización: {{ inventario.actualizado | date: "%d/%m/%Y %H:%M" }} UTC.</small></p>
            <p><small>La clasificación del tipo documental se infiere provisionalmente del título del archivo y debe confirmarse mediante revisión del PDF. Los registros con nombres coincidentes se conservan y se señalan para cotejo; no se eliminan automáticamente.</small></p>
{% endif %}

      <div class="news-grid">
        {% for libro in registros_libros %}
          <article class="news-card">
            <div class="news-card-image-link"
                 style="aspect-ratio:3/4;overflow:hidden;background:#eef1f4;display:flex;align-items:center;justify-content:center;">
              {% if libro.cover_url and libro.cover_url != "" %}
                <img src="{{ libro.cover_url | escape }}"
                     alt="Portada de {{ libro.display_title | default: libro.title | escape }}"
                     loading="lazy"
                     style="display:block;width:100%;height:100%;object-fit:contain;">
              {% else %}
                <span style="padding:1rem;color:#52616f;text-align:center;">PORTADA NO DISPONIBLE</span>
              {% endif %}
            </div>

            <div class="news-card-content">
              <span class="news-card-type">{{ libro.document_type | default: 'PUBLICACIÓN' | escape }} · ARCHIVO DIGITAL</span>
              <h3 class="news-card-title">{{ libro.display_title | default: libro.title | escape }}</h3>
              <a class="news-card-link" href="{{ '/biblioteca/catalogo/' | append: libro.catalog_slug | append: '/' | relative_url }}">Consultar ficha individual →</a>
              {% if libro.drive_url and libro.drive_url != "" %}
                <a class="news-card-link"
                   href="{{ libro.drive_url | escape }}"
                   target="_blank" rel="noopener noreferrer">Abrir enlace original de Google Drive →</a>
              {% else %}
                <p><strong>Enlace original:</strong> no consta en la hoja de inventario.</p>
              {% endif %}
              <p><small>Fila de origen: {{ libro.source_row }}</small></p>
            </div>
          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>
        La plantilla está conectada al inventario exportado desde Google Sheets. Todavía no se ha publicado ningún registro porque la primera exportación debe autorizarse desde el proyecto Apps Script vinculado a la hoja.
      </p>
    {% endif %}
  </section>

  {% assign fichas_editoriales = site.posts | where: "section", "biblioteca-libros" | sort: "title" %}
  {% assign total_fichas_editoriales = fichas_editoriales | size %}
  <section class="news-section" id="fichas-editoriales">
    <div class="news-section-heading">
      <h2>Fichas bibliográficas de referencia</h2>
      <p>{{ total_fichas_editoriales }} fichas individuales. La identificación del título y la autoría se mantiene separada de los datos editoriales que todavía requieren cotejo.</p>
    </div>
    <p>
      El cotejo con el inventario digital ha permitido asociar 18 fichas a un archivo por coincidencia de título, identificar 6 archivos candidatos que requieren comparación del contenido y dejar 2 títulos sin un archivo equivalente localizado en el inventario actual. Las coincidencias no se consideran una verificación de edición hasta revisar el PDF.
    </p>
    <div class="news-grid">
      {% for ficha in fichas_editoriales %}
        <article class="news-card">
          <div class="news-card-content">
            <span class="news-card-type">{{ ficha.content_type | default: "PUBLICACIÓN" | escape }} · FICHA BIBLIOGRÁFICA</span>
            <h3 class="news-card-title">{{ ficha.title | escape }}</h3>
            <p class="news-card-description">{{ ficha.catalog_status | default: "Registro bibliográfico provisional" | escape }}</p>
            <a class="news-card-link" href="{{ ficha.url | relative_url }}">Abrir ficha bibliográfica →</a>
            {% if ficha.drive_url %}
              <p><a class="news-card-link" href="{{ ficha.drive_url | escape }}" target="_blank" rel="noopener noreferrer">Abrir archivo asociado en Google Drive →</a></p>
            {% endif %}
            {% if ficha.candidate_drive_url %}
              <p><a class="news-card-link" href="{{ ficha.candidate_drive_url | escape }}" target="_blank" rel="noopener noreferrer">Consultar archivo candidato →</a></p>
            {% endif %}
            {% if ficha.candidate_drive_urls %}
              {% for candidate_url in ficha.candidate_drive_urls %}
                <p><a class="news-card-link" href="{{ candidate_url | escape }}" target="_blank" rel="noopener noreferrer">Consultar archivo candidato {{ forloop.index }} →</a></p>
              {% endfor %}
            {% endif %}
            {% unless ficha.drive_url or ficha.candidate_drive_url or ficha.candidate_drive_urls %}
              <p><small>Archivo equivalente no localizado en el inventario actual.</small></p>
            {% endunless %}
          </div>
        </article>
      {% endfor %}
    </div>
  </section>

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Procedencia y condiciones de acceso</h2>
    </div>
    <p>
      Los identificadores y enlaces se conservan como aparecen en la hoja de inventario. El enlace de Drive es una referencia al archivo de origen; su apertura depende de los permisos que tenga configurados el titular. La inclusión de un registro no implica que el documento sea de acceso público ni concede derechos de reproducción o distribución.
    </p>
    <p>
      Las portadas, autorías, editoriales, fechas, idiomas, descripciones y estados de acceso se incorporarán únicamente cuando hayan sido comprobados y asociados al registro correspondiente.
    </p>
  </section>

  <section class="news-section">
    <p><a href="{{ '/biblioteca/' | relative_url }}">← Volver a la Biblioteca Digital</a></p>
  </section>

  <footer class="news-footer" style="text-align:center;">
    <p><strong>Biblioteca Digital de Guinea Ecuatorial™</strong></p>
    <p>Conocimiento. Memoria. Pensamiento. Documentación.</p>
  </footer>

</div>
