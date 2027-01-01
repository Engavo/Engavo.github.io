---
layout: page
title: "Economía y comercio mundial"
subtitle: "Comercio global, deuda, inversión, cadenas de suministro, política industrial y relaciones económicas entre regiones."
permalink: /internacional/economia-mundial/
---
<div class="news-container international-area-page">
  <p class="international-breadcrumb"><a href="/internacional/">INTERNACIONAL</a> / ECONOMÍA Y COMERCIO MUNDIAL</p>
  <section class="news-section international-area-intro">
    <div class="news-section-heading"><div><span class="news-card-type">COBERTURA INTERNACIONAL</span><h2>Economía y comercio mundial</h2><p>Comercio global, deuda, inversión, cadenas de suministro, política industrial y relaciones económicas entre regiones.</p></div></div>
  </section>
  <section class="news-section international-main-story">
    <div class="news-section-heading"><h2>Noticia principal</h2><span class="news-card-type">ECONOMÍA MUNDIAL · COMERCIO</span></div>
    <div class="news-feature">
      <a class="news-feature-image-link" href="/2027/01/01/estados-unidos-aranceles-35-automoviles-canada-comercio/"><img class="news-feature-image" src="{{ '/assets/img/ECONOM%C3%8DA%20Y%20DESARROLLO.png' | relative_url }}" alt="Imagen temática sobre economía y desarrollo" loading="eager"></a>
      <div class="news-feature-content"><div class="news-feature-label">DESTACADO · 1 DE ENERO DE 2027</div>
      <h2 class="news-feature-title"><a href="/2027/01/01/estados-unidos-aranceles-35-automoviles-canada-comercio/">{% assign lead_story = site.posts | where: "section", "internacional-economia" | where: "featured", true | first %}{{ lead_story.title }}</a></h2>
      <p class="news-feature-description">{{ lead_story.subtitle }}</p>
      <p class="news-feature-caption">Imagen temática de la sección; no representa una fotografía del acontecimiento.</p>
      <a class="news-feature-button" href="/2027/01/01/estados-unidos-aranceles-35-automoviles-canada-comercio/">LEER LA NOTICIA COMPLETA →</a></div>
    </div>
  </section>
  <section class="news-section"><div class="news-section-heading"><h2>Más noticias y análisis</h2><p>Otras publicaciones de esta área, con sus fuentes y contexto.</p></div>
  {% assign area_posts = site.posts | where: "section", "internacional-economia" | sort: "date" | reverse %}
  <div class="news-grid">
    {% for post in area_posts %}{% unless post.url == "/2027/01/01/estados-unidos-aranceles-35-automoviles-canada-comercio/" %}
    <article class="news-card"><div class="news-card-content"><div class="news-card-meta"><span class="news-card-type">{{ post.content_type | default: "NOTICIA" | upcase }}</span><time>{{ post.date | date: "%d/%m/%Y" }}</time></div><h3 class="news-card-title"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3><p class="news-card-description">{{ post.subtitle }}</p><a class="news-card-link" href="{{ post.url | relative_url }}">LEER PUBLICACIÓN →</a></div></article>
    {% endunless %}{% endfor %}
  </div></section>
  <p class="international-back-link"><a href="/internacional/">← VOLVER A INTERNACIONAL</a></p>
</div>
