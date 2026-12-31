---
layout: page
title: Libros
subtitle: Catálogo de obras y publicaciones, con fichas individuales y enlaces de acceso.
permalink: /biblioteca/libros/
---

<div class="news-container">

  <section class="news-section">
    <div class="news-feature">
      <div class="news-feature-image-link">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/DOCUMENTACI%C3%93N%20Y%20CONOCIMIENTO.png' | relative_url }}"
          alt="Libros y publicaciones de la Biblioteca Digital de Guinea Ecuatorial">
      </div>
      <div class="news-feature-content">
        <span class="news-card-type">CATÁLOGO DE LIBROS</span>
        <h2 class="news-feature-title">Obras para leer, consultar y compartir conocimiento</h2>
        <p class="news-feature-description">
          Cada libro tendrá su propia ficha bibliográfica, portada, descripción y enlace de acceso cuando esté disponible.
        </p>
      </div>
    </div>
  </section>

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Catálogo de publicaciones</h2>
      <p>Las obras se incorporarán individualmente a medida que se publiquen sus fichas.</p>
    </div>

    {% assign libros_posts = site.posts | where: "section", "biblioteca-libros" | sort: "date" | reverse %}

    {% if libros_posts.size > 0 %}
      <div class="news-grid">
        {% for post in libros_posts %}
          <article class="news-card">

            {% if post.image %}
              <a class="news-card-image-link" href="{{ post.drive_url | default: post.url }}">
                <img
                  class="news-card-image"
                  src="{{ post.image | relative_url }}"
                  alt="{{ post.image_alt | default: post.title }}">
              </a>
            {% endif %}

            <div class="news-card-content">
              <span class="news-card-type">{{ post.content_type | default: "LIBRO" }}</span>
              <h3 class="news-card-title">
                <a href="{{ post.drive_url | default: post.url }}">{{ post.title }}</a>
              </h3>

              {% if post.author %}
                <p><strong>Autor:</strong> {{ post.author }}</p>
              {% endif %}

              {% if post.book_description %}
                <p class="news-card-description">{{ post.book_description }}</p>
              {% elsif post.subtitle %}
                <p class="news-card-description">{{ post.subtitle }}</p>
              {% else %}
                <p class="news-card-description">{{ post.excerpt | strip_html | truncate: 220 }}</p>
              {% endif %}

              {% if post.book_year %}
                <p><strong>Edición:</strong> {{ post.book_year }}</p>
              {% endif %}

              {% if post.book_language %}
                <p><strong>Idioma:</strong> {{ post.book_language }}</p>
              {% endif %}

              {% if post.drive_url %}
                <a class="news-card-link" href="{{ post.drive_url }}" target="_blank" rel="noopener noreferrer">Consultar / Descargar libro →</a>
              {% else %}
                <a class="news-card-link" href="{{ post.url | relative_url }}">Ver ficha del libro →</a>
              {% endif %}
            </div>

          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>
        El catálogo está preparado para incorporar los libros uno por uno. Cada ficha mostrará la portada, el título, el autor, una descripción y el enlace individual de Google Drive u otro repositorio autorizado.
      </p>
    {% endif %}
  </section>

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Más Libros de Javier Clemente Engonga</h2>
    </div>

    <p>
      Este catálogo complementario reúne más libros y publicaciones de Javier Clemente Engonga Avomo, junto con referencias y materiales de descarga disponibles en la página externa.
    </p>

    <p>
      La colección incluye obras de literatura, historia, pensamiento, geopolítica, economía, tecnología y reflexión sobre Guinea Ecuatorial, África y el contexto internacional.
    </p>

    <p>
      <a class="news-card-link"
         href="https://www.noticiasdeguineaecuatorial.com/guinea-ecuatorial-hoy/ver-m%C3%A1s-libros-y-publicaciones"
         target="_blank"
         rel="noopener noreferrer">Acceder a Más Libros y Publicaciones de Javier Clemente Engonga →</a>
    </p>
  </section>

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Cómo se presentará cada libro</h2>
    </div>
    <p>Cada incorporación podrá incluir:</p>
    <ul>
      <li>Portada original de la edición.</li>
      <li>Título completo y nombre del autor.</li>
      <li>Descripción editorial del contenido.</li>
      <li>Año, edición e idioma, cuando se conozcan.</li>
      <li>Enlace directo a Google Drive, editorial o repositorio autorizado.</li>
    </ul>
    <p>
      Las portadas podrán incorporarse directamente a la ficha cuando se faciliten los archivos de imagen. Los enlaces de descarga se añadirán libro por libro, sin publicar enlaces provisionales.
    </p>
  </section>

  <section class="news-section">
    <p><a href="{{ '/biblioteca/' | relative_url }}">← Volver a la Biblioteca Digital de Guinea Ecuatorial</a></p>
  </section>

  <footer class="news-footer" style="text-align:center;">
    <p><strong>Biblioteca Digital de Guinea Ecuatorial™</strong></p>
    <p>Conocimiento. Memoria. Pensamiento. Documentación.</p>
  </footer>

</div>
