---
layout: page
title: "Actualidad"
subtitle: "Seguimiento de los acontecimientos, decisiones y hechos de interés público en Guinea Ecuatorial, África y el mundo."
permalink: /actualidad/
---

<div class="news-container">
  <section class="news-section">
    <div class="news-section-heading">
      <h2>Últimas publicaciones</h2>
      <p>Noticias, investigaciones y análisis recientes. Las fechas corresponden a la publicación de cada contenido.</p>
    </div>
    <div class="news-grid">
      {% assign actualidad_posts = site.posts | sort: "date" | reverse %}
      {% for post in actualidad_posts limit: 18 %}
      <article class="news-card">
        {% if post.image %}
        <a class="news-card-image-link" href="{{ post.url | relative_url }}">
          <img class="news-card-image" src="{% if post.image contains 'https://' %}{{ post.image }}{% else %}{{ post.image | relative_url }}{% endif %}" alt="{{ post.image_alt | default: post.title | escape }}" loading="lazy">
        </a>
        {% endif %}
        <div class="news-card-content">
          <div class="news-card-meta">
            <span class="news-card-type">{{ post.content_type | default: "publicación" | replace: "-", " " | upcase }}</span>
            <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%d/%m/%Y" }}</time>
          </div>
          <h3 class="news-card-title"><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
          <p class="news-card-description">{{ post.subtitle | default: post.excerpt | strip_html | normalize_whitespace | truncate: 180 }}</p>
          <a class="news-card-link" href="{{ post.url | relative_url }}">LEER PUBLICACIÓN →</a>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>
  <p>La publicación de una noticia no significa que todas las afirmaciones de sus fuentes hayan sido verificadas de forma independiente. Consulta nuestras <a href="/politica-de-fuentes-y-documentacion/">normas de fuentes y documentación</a> y nuestras <a href="/politicas-editoriales/">políticas editoriales</a>.</p>
</div>
