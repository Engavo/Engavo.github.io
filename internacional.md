---
layout: page
title: Internacional
subtitle: Geopolítica, diplomacia, economía mundial, energía, clima y transformación tecnológica.
permalink: /internacional/
---

<div class="news-container">
  <section class="news-section">
    <div class="news-feature">
      <a class="news-feature-image-link" href="/internacional/geopolitica/">
        <img class="news-feature-image" src="{{ '/assets/img/COMERCIO%20Y%20RELACIONES%20INTERNACIONALES.png' | relative_url }}" alt="Comercio y relaciones internacionales" loading="eager" fetchpriority="high">
      </a>
      <div class="news-feature-content">
        <span class="news-feature-label">COBERTURA INTERNACIONAL</span>
        <h2 class="news-feature-title">El mundo en transformación: decisiones, intereses y consecuencias</h2>
        <p class="news-feature-description">La sección Internacional examina acontecimientos y decisiones que modifican las relaciones entre Estados, los mercados, las instituciones multilaterales y las condiciones de desarrollo. La cobertura distingue hechos comprobados, posiciones oficiales, análisis y escenarios.</p>
        <p class="news-feature-caption">Criterio editorial: contexto, documentación y consecuencias concretas para África y Guinea Ecuatorial.</p>
      </div>
    </div>
  </section>
  <section class="news-section">
    <div class="news-section-heading"><h2>Últimas publicaciones internacionales</h2><p>Noticias y análisis organizados por fecha de publicación.</p></div>
    {% assign international_posts = site.posts | where_exp: "post", "post.section contains 'internacional-'" | sort: "date" | reverse %}
    <div class="news-grid">
      {% for post in international_posts limit: 8 %}
      <article class="news-card"><div class="news-card-content"><div class="news-card-meta"><span class="news-card-type">{{ post.content_type | default: "INTERNACIONAL" | upcase }}</span><time>{{ post.date | date: "%d/%m/%Y" }}</time></div><h3 class="news-card-title"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3><p class="news-card-description">{{ post.subtitle }}</p><a class="news-card-link" href="{{ post.url | relative_url }}">LEER PUBLICACIÓN →</a></div></article>
      {% endfor %}
    </div>
  </section>
  <section class="news-section" id="ambitos-internacionales">
    <div class="news-section-heading"><h2>Ámbitos de cobertura internacional</h2><p>Cuatro áreas para comprender las decisiones globales y sus efectos políticos, económicos y sociales.</p></div>
    <div class="news-sections-vertical">
      <article class="news-card news-section-horizontal"><div class="news-card-content"><span class="news-card-type">01. GEOPOLÍTICA Y SEGURIDAD INTERNACIONAL</span><h3 class="news-card-title">Geopolítica y seguridad internacional</h3><p class="news-card-description">Conflictos y prevención, competencia estratégica, seguridad marítima, rutas comerciales y cambios en el equilibrio de poder.</p><a class="news-card-link" href="/internacional/geopolitica/">EXPLORAR ESTA ÁREA →</a></div></article>
      <article class="news-card news-section-horizontal"><div class="news-card-content"><span class="news-card-type">02. DIPLOMACIA Y ORGANISMOS INTERNACIONALES</span><h3 class="news-card-title">Diplomacia y organismos internacionales</h3><p class="news-card-description">Naciones Unidas, instituciones multilaterales, acuerdos, derecho internacional, cooperación y diplomacia bilateral.</p><a class="news-card-link" href="/internacional/diplomacia/">EXPLORAR ESTA ÁREA →</a></div></article>
      <article class="news-card news-section-horizontal"><div class="news-card-content"><span class="news-card-type">03. ECONOMÍA Y COMERCIO MUNDIAL</span><h3 class="news-card-title">Economía y comercio mundial</h3><p class="news-card-description">Comercio global, deuda, inversión, cadenas de suministro, política industrial y relaciones económicas entre regiones.</p><a class="news-card-link" href="/internacional/economia-mundial/">EXPLORAR ESTA ÁREA →</a></div></article>
      <article class="news-card news-section-horizontal"><div class="news-card-content"><span class="news-card-type">04. ENERGÍA, CLIMA Y TRANSFORMACIÓN TECNOLÓGICA</span><h3 class="news-card-title">Energía, clima y transformación tecnológica</h3><p class="news-card-description">Mercados energéticos, minerales críticos, transición climática, inteligencia artificial y regulación digital.</p><a class="news-card-link" href="/internacional/energia-tecnologia-clima/">EXPLORAR ESTA ÁREA →</a></div></article>
    </div>
  </section>
  <section class="news-section"><p>Las publicaciones internacionales se elaboran a partir de documentos oficiales, organismos multilaterales, instituciones estadísticas y fuentes periodísticas identificables. Las previsiones se presentan como previsiones; las posiciones de los gobiernos, como declaraciones atribuidas; y las interpretaciones, como análisis editorial.</p><p>Consulta nuestras <a href="/politica-de-fuentes-y-documentacion/">normas de fuentes y documentación</a> y nuestras <a href="/politicas-editoriales/">políticas editoriales</a>.</p></section>
</div>
