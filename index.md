---
layout: page
title: "Noticias de Guinea Ecuatorial™"
subtitle: "Información, análisis, investigación y documentación sobre Guinea Ecuatorial, África y el mundo."
full-width: true
---


<div class="news-homepage">
  {% assign featured_post = site.posts | where: "featured", true | first %}
  {% if featured_post %}
  <section class="home-lead" aria-label="Noticia principal">
    <a class="home-lead-image" href="{{ featured_post.url | relative_url }}">
      <img src="{% if featured_post.image contains "https://" %}{{ featured_post.image }}{% else %}{{ featured_post.image | relative_url }}{% endif %}" alt="{{ featured_post.image_alt | default: featured_post.title | escape }}" fetchpriority="high">
    </a>
    <div class="home-lead-copy">
      <div class="home-kicker">ACTUALIDAD EDITORIAL · ANÁLISIS</div>
      <time datetime="{{ featured_post.date | date_to_xmlschema }}">{{ featured_post.date | date: "%d/%m/%Y" }}</time>
      <h1><a href="{{ featured_post.url | relative_url }}">{{ featured_post.title | escape }}</a></h1>
      <p>{{ featured_post.subtitle | default: featured_post.excerpt | strip_html | normalize_whitespace | truncate: 230 | escape }}</p>
      <a class="home-button" href="{{ featured_post.url | relative_url }}">LEER LA PUBLICACIÓN COMPLETA →</a>
    </div>
  </section>
  {% endif %}

  <section class="home-block">
    <div class="home-section-heading"><h2>Últimas publicaciones</h2></div>
    <div class="home-latest-grid">
      {% for post in site.posts %}
      {% if post.permalink == '/2027/01/01/ia-logistica-energia-productividad/' or post.permalink == '/2027/01/01/economia-azul-guinea/' or post.permalink == '/2027/01/01/implementacion-politicas-entrega/' or post.permalink == '/2027/01/01/iran-estados-unidos-tension-energetica-diplomacia-enero-2027/' or post.permalink == '/2027/01/01/onu-catherine-pollard-consejo-seguridad-nuevos-miembros-2027/' or post.permalink == '/2027/01/01/estados-unidos-aranceles-35-automoviles-canada-comercio/' or post.permalink == '/2027/01/01/mercado-petroleo-ormuz-subida-precios-enero-2027/' %}
      <article class="home-latest-card">
        <a class="home-latest-image" href="{{ post.url | relative_url }}">
          <img src="{% if post.image contains "https://" %}{{ post.image }}{% else %}{{ post.image | relative_url }}{% endif %}" alt="{{ post.image_alt | default: post.title | escape }}" loading="lazy">
        </a>
        <div class="home-latest-copy">
          <span class="home-kicker">{% if post.section contains "internacional" %}INTERNACIONAL{% elsif post.section contains "guinea" %}ACTUALIDAD NACIONAL{% elsif post.section contains "africa" %}ÁFRICA{% elsif post.section contains "economia" %}ECONOMÍA{% elsif post.section contains "tecnologia" %}TECNOLOGÍA{% else %}ANÁLISIS{% endif %}</span>
          <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%d/%m/%Y" }}</time>
          <h3><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
          <p>{{ post.subtitle | default: post.excerpt | strip_html | normalize_whitespace | truncate: 125 | escape }}</p>
          <a class="home-read-more" href="{{ post.url | relative_url }}">LEER MÁS →</a>
        </div>
      </article>
      {% endif %}
      {% endfor %}
    </div>
  </section>

  <section class="home-block">
    <div class="home-section-heading"><h2>Áreas de cobertura</h2></div>
    <div class="home-coverage-grid">
      <article class="home-coverage-card"><a class="home-coverage-image" href="{{ '/guinea-ecuatorial/' | relative_url }}"><img src="{{ '/assets/img/guinea-ecuatorial-ciudad.jpg' | relative_url }}" alt="Guinea Ecuatorial" loading="lazy"></a><div><h3><a href="{{ '/guinea-ecuatorial/' | relative_url }}">Guinea Ecuatorial</a></h3><p>Actualidad nacional, instituciones, sociedad y administración pública.</p><a href="{{ '/guinea-ecuatorial/' | relative_url }}">ACCEDER A LA SECCIÓN →</a></div></article>
      <article class="home-coverage-card"><a class="home-coverage-image" href="{{ '/africa/' | relative_url }}"><img src="{{ '/assets/img/africa-vida-urbana.jpg' | relative_url }}" alt="África" loading="lazy"></a><div><h3><a href="{{ '/africa/' | relative_url }}">África</a></h3><p>Política africana, integración continental, desarrollo y cooperación.</p><a href="{{ '/africa/' | relative_url }}">ACCEDER A LA SECCIÓN →</a></div></article>
      <article class="home-coverage-card"><a class="home-coverage-image" href="{{ '/economia/' | relative_url }}"><img src="{{ '/assets/img/economia-comercio.jpg' | relative_url }}" alt="Economía y negocios" loading="lazy"></a><div><h3><a href="{{ '/economia/' | relative_url }}">Economía y negocios</a></h3><p>Comercio, inversiones, finanzas y oportunidades de desarrollo.</p><a href="{{ '/economia/' | relative_url }}">ACCEDER A LA SECCIÓN →</a></div></article>
      <article class="home-coverage-card"><a class="home-coverage-image" href="{{ '/internacional/' | relative_url }}"><img src="{{ '/assets/img/COMERCIO%20Y%20RELACIONES%20INTERNACIONALES.png' | relative_url }}" alt="Relaciones internacionales y asuntos mundiales" loading="lazy"></a><div><h3><a href="{{ '/internacional/' | relative_url }}">Internacional</a></h3><p>Geopolítica, diplomacia, economía mundial, energía y transformación tecnológica.</p><a href="{{ '/internacional/' | relative_url }}">ACCEDER A LA SECCIÓN →</a></div></article>
      <article class="home-coverage-card"><a class="home-coverage-image" href="{{ '/analisis/' | relative_url }}"><img src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}" alt="Política y gestión pública" loading="lazy"></a><div><h3><a href="{{ '/analisis/' | relative_url }}">Política y gestión pública</a></h3><p>Instituciones, políticas públicas y evaluación de resultados.</p><a href="{{ '/analisis/' | relative_url }}">ACCEDER A LA SECCIÓN →</a></div></article>
      <article class="home-coverage-card"><a class="home-coverage-image" href="{{ '/investigacion/' | relative_url }}"><img src="{{ '/assets/img/investigacion-documentacion.jpg' | relative_url }}" alt="Investigación y documentación" loading="lazy"></a><div><h3><a href="{{ '/investigacion/' | relative_url }}">Investigación y documentación</a></h3><p>Investigaciones, informes y materiales de consulta sobre Guinea Ecuatorial.</p><a href="{{ '/investigacion/' | relative_url }}">ACCEDER A LA SECCIÓN →</a></div></article>
      <article class="home-coverage-card"><a class="home-coverage-image" href="{{ '/tecnologia/' | relative_url }}"><img src="{{ '/assets/img/tecnologia-innovacion.jpg' | relative_url }}" alt="Tecnología y transformación digital" loading="lazy"></a><div><h3><a href="{{ '/tecnologia/' | relative_url }}">Tecnología y transformación digital</a></h3><p>Innovación, inteligencia artificial y economía digital.</p><a href="{{ '/tecnologia/' | relative_url }}">ACCEDER A LA SECCIÓN →</a></div></article>
    </div>
  </section>

  <section class="home-bottom-grid">
    <article class="home-library">
      <h2>Biblioteca</h2>
      <div class="home-library-content">
        <a href="{{ '/biblioteca/' | relative_url }}"><img src="{{ '/assets/img/investigacion-documentacion.jpg' | relative_url }}" alt="Biblioteca y publicaciones" loading="lazy"></a>
        <div><p>Libros, ensayos, documentos y materiales de consulta para el conocimiento y la investigación.</p><a class="home-gold-button" href="{{ '/biblioteca/' | relative_url }}">ACCEDER A LA BIBLIOTECA →</a></div>
      </div>
    </article>
    <article class="home-perspective">
      <h2>Nuestra perspectiva</h2>
      <blockquote>“El Gobierno es objeto de evaluación por razón de sus responsabilidades públicas; Guinea Ecuatorial es el objeto de nuestro compromiso.”</blockquote>
      <p>Trabajamos desde una infraestructura intelectual y editorial propia, con independencia de criterio y vocación de contribuir al conocimiento y al desarrollo nacional.</p>
      <a class="home-button" href="{{ '/sobre-el-medio/' | relative_url }}">CONOCE NUESTRA IDENTIDAD EDITORIAL Y NUESTROS PRINCIPIOS →</a>
    </article>
  </section>
  <p class="home-photo-credits"><a href="{{ '/creditos-fotograficos/' | relative_url }}">Créditos y licencias de fotografías</a></p>
</div>
