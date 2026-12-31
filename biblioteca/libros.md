---
layout: page
title: Libros
subtitle: Catálogo bibliográfico en proceso de identificación y documentación.
permalink: /biblioteca/libros/
---

<div class="news-container">

  <section class="news-section">
    <div class="news-feature-content">
      <span class="news-card-type">BIBLIOTECA DIGITAL · CATÁLOGO BIBLIOGRÁFICO</span>
      <h2 class="news-feature-title">Obras de Javier Clemente Engonga Avomo</h2>
      <p class="news-feature-description">
        Este catálogo reúne registros bibliográficos iniciales. Las fichas que todavía no muestran una portada ni un enlace de descarga están pendientes de cotejo con los ejemplares originales. No se presentan como libros descargables hasta verificar el archivo correspondiente.
      </p>
    </div>
  </section>

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Registros bibliográficos</h2>
      <p>Los títulos y la autoría se han recogido del catálogo público complementario. Las portadas, ediciones y direcciones de descarga se incorporarán únicamente después de identificar cada ejemplar.</p>
    </div>

    {% assign libros_posts = site.posts | where: "section", "biblioteca-libros" | sort: "date" | reverse %}

    {% if libros_posts.size > 0 %}
      <div class="news-grid">
        {% for post in libros_posts %}
          <article class="news-card">

            {% if post.image %}
              <div class="news-card-image-link">
                <img
                  class="news-card-image"
                  src="{{ post.image | relative_url }}"
                  alt="{{ post.image_alt | default: post.title }}">
              </div>
            {% else %}
              <div class="news-card-image-link" style="aspect-ratio: 3 / 4; display:flex; align-items:center; justify-content:center; background:#eef1f4; color:#52616f; text-align:center; padding:1rem;">
                <span>PORTADA ORIGINAL<br>PENDIENTE DE IDENTIFICACIÓN</span>
              </div>
            {% endif %}

            <div class="news-card-content">
              <span class="news-card-type">REGISTRO BIBLIOGRÁFICO · EN CATALOGACIÓN</span>
              <h3 class="news-card-title">
                <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
              </h3>

              {% if post.author %}
                <p><strong>Autor:</strong> {{ post.author }}</p>
              {% endif %}

              <p class="news-card-description">
                Título identificado en el catálogo público. La portada original, los datos de edición y el archivo descargable todavía no han sido cotejados con el ejemplar correspondiente.
              </p>

              <p><strong>Portada:</strong> Pendiente de identificación.</p>
              <p><strong>Descarga:</strong> Enlace original pendiente de asociación.</p>
              <a class="news-card-link" href="{{ post.url | relative_url }}">Consultar registro bibliográfico →</a>
            </div>

          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>El catálogo está preparado para incorporar los registros bibliográficos individuales.</p>
    {% endif %}
  </section>

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Más Libros de Javier Clemente Engonga</h2>
    </div>

    <p>
      Consulta también el catálogo complementario de libros y publicaciones de Javier Clemente Engonga Avomo.
    </p>

    <p>
      <a class="news-card-link"
         href="https://www.noticiasdeguineaecuatorial.com/guinea-ecuatorial-hoy/ver-m%C3%A1s-libros-y-publicaciones"
         target="_blank"
         rel="noopener noreferrer">Acceder a Más Libros y Publicaciones de Javier Clemente Engonga →</a>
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
