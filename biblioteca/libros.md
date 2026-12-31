---
layout: page
title: Libros
subtitle: Catálogo bibliográfico de la Biblioteca Digital de Guinea Ecuatorial.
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
          Catálogo bibliográfico de obras identificadas por título y autoría. Cada ficha distinguirá los datos catalogados, la comprobación del ejemplar y las condiciones de consulta o descarga.
        </p>
      </div>
    </div>
  </section>

  {% assign libros_posts = site.posts | where: "section", "biblioteca-libros" | sort: "title" %}
  {% assign total_libros = libros_posts | size %}

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Catálogo de libros</h2>
      <p>Registros bibliográficos individuales. La disponibilidad del archivo se indica en cada ficha.</p>
    </div>

    <div class="news-grid">
      {% for post in libros_posts %}
        <article class="news-card">
          {% if post.image %}
            <a class="news-card-image-link" href="{{ post.url | relative_url }}">
              <img class="news-card-image"
                   src="{{ post.image | relative_url }}"
                   alt="{{ post.image_alt | default: post.title }}">
            </a>
          {% else %}
            <a class="news-card-image-link" href="{{ post.url | relative_url }}"
               style="aspect-ratio:3/4;display:flex;align-items:center;justify-content:center;background:#eef1f4;color:#52616f;text-align:center;padding:1rem;">
              <span>PORTADA NO INCORPORADA</span>
            </a>
          {% endif %}

          <div class="news-card-content">
            <span class="news-card-type">{{ post.catalog_status | default: "REGISTRO BIBLIOGRÁFICO" | upcase }}</span>
            <h3 class="news-card-title">
              <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
            </h3>

            {% if post.author %}<p><strong>Autor:</strong> {{ post.author }}</p>{% endif %}
            {% if post.publisher %}<p><strong>Editorial:</strong> {{ post.publisher }}</p>{% endif %}
            {% if post.publication_year %}<p><strong>Año:</strong> {{ post.publication_year }}</p>{% endif %}
            {% if post.language %}<p><strong>Idioma:</strong> {{ post.language }}</p>{% endif %}
            {% if post.isbn %}<p><strong>ISBN:</strong> {{ post.isbn }}</p>{% endif %}

            {% if post.description %}
              <p class="news-card-description">{{ post.description | strip_html | truncate: 190 }}</p>
            {% elsif post.excerpt %}
              <p class="news-card-description">{{ post.excerpt | strip_html | truncate: 190 }}</p>
            {% endif %}

            <a class="news-card-link" href="{{ post.url | relative_url }}">Ver ficha bibliográfica →</a>

            {% if post.download_url and post.access_status == "publico" %}
              <p><a class="news-card-link" href="{{ post.download_url }}" target="_blank" rel="noopener noreferrer">Consultar o descargar el libro →</a></p>
            {% elsif post.access_status == "restringido" %}
              <p><strong>Acceso:</strong> sujeto a autorización o condiciones del titular.</p>
            {% elsif post.access_status == "pendiente" or post.access_status == nil %}
              <p><strong>Archivo:</strong> pendiente de cotejo o de habilitación de acceso.</p>
            {% endif %}
          </div>
        </article>
      {% endfor %}
    </div>

    {% if total_libros == 0 %}
      <p>
        El catálogo está preparado para recibir las fichas individuales. Los registros se publicarán a medida que se incorporen los datos del inventario y se asocien correctamente sus ejemplares. No se mostrarán títulos, portadas ni enlaces inventados.
      </p>
    {% else %}
      <p><strong>Registros publicados en esta sección:</strong> {{ total_libros }}.</p>
    {% endif %}
  </section>

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Más libros y publicaciones</h2>
    </div>
    <p>
      Consulta el catálogo complementario de publicaciones de Javier Clemente Engonga Avomo.
    </p>
    <p>
      <a class="news-card-link"
         href="https://www.noticiasdeguineaecuatorial.com/guinea-ecuatorial-hoy/ver-m%C3%A1s-libros-y-publicaciones"
         target="_blank" rel="noopener noreferrer">Acceder a Más Libros y Publicaciones →</a>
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
