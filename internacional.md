---
layout: page
title: Internacional
subtitle: Geopolítica, diplomacia, economía mundial, energía, clima y transformación tecnológica.
permalink: /internacional/
---

<div class="news-container">
  <section class="news-section international-landing-lead">
    <div class="news-section-heading"><h2>Actualidad internacional</h2><span class="news-card-type">EDICIÓN · 1 DE ENERO DE 2027</span></div>
    <div class="news-feature">
      <a class="news-feature-image-link" href="/2027/01/01/iran-estados-unidos-tension-energetica-diplomacia-enero-2027/"><img class="news-feature-image" src="{{ '/assets/img/%C3%81FRICA%20Y%20EL%20MUNDO.png' | relative_url }}" alt="Imagen temática de geopolítica y asuntos mundiales" loading="eager"></a>
      <div class="news-feature-content"><div class="news-feature-label">GEOPOLÍTICA · ORIENTE MEDIO</div>
        <h2 class="news-feature-title"><a href="/2027/01/01/iran-estados-unidos-tension-energetica-diplomacia-enero-2027/">Irán y Estados Unidos elevan la tensión mientras crece la preocupación por la seguridad marítima</a></h2>
        <p class="news-feature-description">Teherán advierte de una respuesta más amplia ante nuevos ataques; Washington afirma que no hay una decisión inminente y se preparan contactos regionales.</p>
        <p class="news-feature-caption">Imagen temática de la sección; no representa una fotografía del acontecimiento.</p>
        <a class="news-feature-button" href="/2027/01/01/iran-estados-unidos-tension-energetica-diplomacia-enero-2027/">LEER LA NOTICIA COMPLETA →</a>
      </div>
    </div>
  </section>
  <section class="news-section">
    <div class="news-section-heading"><h2>Últimas publicaciones internacionales</h2><p>Noticias y análisis organizados por fecha de publicación.</p></div>
    {% assign international_posts = site.posts | where_exp: "post", "post.section contains 'internacional-'" | sort: "date" | reverse %}
    <div class="news-grid">
      {% for post in international_posts limit: 8 %}
      <article class="news-card">
        <a class="news-card-image-link" href="{{ post.url | relative_url }}">
          {% if post.image %}
            <img class="news-card-image" src="{% if post.image contains 'https://' %}{{ post.image }}{% else %}{{ post.image | relative_url }}{% endif %}" alt="{{ post.image_alt | default: post.title | escape }}" loading="lazy">
          {% else %}
            <img class="news-card-image" src="{{ '/assets/img/%C3%81FRICA%20Y%20EL%20MUNDO.png' | relative_url }}" alt="Imagen temática de actualidad internacional" loading="lazy">
          {% endif %}
        </a>
        <div class="news-card-content">
          <div class="news-card-meta"><span class="news-card-type">{{ post.content_type | default: "INTERNACIONAL" | replace: "-", " " | upcase }}</span><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%d/%m/%Y" }}</time></div>
          <h3 class="news-card-title"><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
          <p class="news-card-description">{{ post.subtitle | default: post.excerpt | strip_html | normalize_whitespace | truncate: 180 | escape }}</p>
          <a class="news-card-link" href="{{ post.url | relative_url }}">LEER PUBLICACIÓN →</a>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>
  <section class="news-section" id="ambitos-internacionales">
    <div class="news-section-heading"><h2>Ámbitos de cobertura internacional</h2><p>Cuatro áreas para comprender las decisiones globales y sus efectos políticos, económicos y sociales.</p></div>
    <div class="news-sections-vertical">
      <article class="news-card international-area-card"><a class="news-card-image-link" href="/internacional/geopolitica/"><img class="news-card-image" src="{{ '/assets/img/%C3%81FRICA%20Y%20EL%20MUNDO.png' | relative_url }}" alt="Geopolítica y seguridad internacional" loading="lazy"></a><div class="news-card-content"><span class="news-card-type">01 · GEOPOLÍTICA</span><h3 class="news-card-title">Geopolítica y seguridad internacional</h3><p class="news-card-description">Conflictos y prevención, competencia estratégica, seguridad marítima, rutas comerciales y cambios en el equilibrio de poder.</p><a class="news-card-link" href="/internacional/geopolitica/">EXPLORAR ESTA ÁREA →</a></div></article>
      <article class="news-card international-area-card"><a class="news-card-image-link" href="/internacional/diplomacia/"><img class="news-card-image" src="{{ '/assets/img/COMERCIO%20Y%20RELACIONES%20INTERNACIONALES.png' | relative_url }}" alt="Diplomacia y organismos internacionales" loading="lazy"></a><div class="news-card-content"><span class="news-card-type">02 · DIPLOMACIA</span><h3 class="news-card-title">Diplomacia y organismos internacionales</h3><p class="news-card-description">Naciones Unidas, instituciones multilaterales, acuerdos, derecho internacional, cooperación y diplomacia bilateral.</p><a class="news-card-link" href="/internacional/diplomacia/">EXPLORAR ESTA ÁREA →</a></div></article>
      <article class="news-card international-area-card"><a class="news-card-image-link" href="/internacional/economia-mundial/"><img class="news-card-image" src="{{ '/assets/img/ECONOM%C3%8DA%20Y%20DESARROLLO.png' | relative_url }}" alt="Economía y comercio mundial" loading="lazy"></a><div class="news-card-content"><span class="news-card-type">03 · ECONOMÍA MUNDIAL</span><h3 class="news-card-title">Economía y comercio mundial</h3><p class="news-card-description">Comercio global, deuda, inversión, cadenas de suministro, política industrial y relaciones económicas entre regiones.</p><a class="news-card-link" href="/internacional/economia-mundial/">EXPLORAR ESTA ÁREA →</a></div></article>
      <article class="news-card international-area-card"><a class="news-card-image-link" href="/internacional/energia-tecnologia-clima/"><img class="news-card-image" src="{{ '/assets/img/CIENCIA,%20TECNOLOG%C3%8DA%20E%20INNOVACI%C3%93N.png' | relative_url }}" alt="Energía, clima y transformación tecnológica" loading="lazy"></a><div class="news-card-content"><span class="news-card-type">04 · ENERGÍA Y TECNOLOGÍA</span><h3 class="news-card-title">Energía, clima y transformación tecnológica</h3><p class="news-card-description">Mercados energéticos, minerales críticos, transición climática, inteligencia artificial y regulación digital.</p><a class="news-card-link" href="/internacional/energia-tecnologia-clima/">EXPLORAR ESTA ÁREA →</a></div></article>
    </div>
  </section>
  <section class="news-section"><p>Las publicaciones internacionales se elaboran a partir de documentos oficiales, organismos multilaterales, instituciones estadísticas y fuentes periodísticas identificables. Las previsiones se presentan como previsiones; las posiciones de los gobiernos, como declaraciones atribuidas; y las interpretaciones, como análisis editorial.</p><p>Consulta nuestras <a href="/politica-de-fuentes-y-documentacion/">normas de fuentes y documentación</a> y nuestras <a href="/politicas-editoriales/">políticas editoriales</a>.</p></section>
</div>
