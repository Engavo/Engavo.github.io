---
layout: page
title: "Noticias de Guinea Ecuatorial™"
subtitle: "Información, análisis, investigación y documentación sobre Guinea Ecuatorial, África y el mundo."
full-width: true
---


<div class="news-homepage">
  <section class="home-block home-news-carousel-section" aria-label="Carrusel de noticias">
    <div class="home-section-heading"><h2>En portada</h2><span class="home-carousel-timing">ACTUALIZACIÓN VISUAL · CADA 3 SEGUNDOS</span></div>
    <div class="home-news-carousel" data-news-carousel aria-roledescription="carrusel">
      <div class="home-news-carousel-track">
        {% assign carousel_index = 0 %}
        {% for post in site.posts %}
        {% if post.permalink == '/2027/01/01/ia-logistica-energia-productividad/' or post.permalink == '/2027/01/01/economia-azul-guinea/' or post.permalink == '/2027/01/01/implementacion-politicas-entrega/' or post.permalink == '/2027/01/01/iran-estados-unidos-tension-energetica-diplomacia-enero-2027/' or post.permalink == '/2027/01/01/onu-catherine-pollard-consejo-seguridad-nuevos-miembros-2027/' or post.permalink == '/2027/01/01/estados-unidos-aranceles-35-automoviles-canada-comercio/' %}
        <article class="home-news-slide{% if carousel_index == 0 %} is-active{% endif %}" data-news-slide="{{ carousel_index }}" aria-hidden="{% if carousel_index == 0 %}false{% else %}true{% endif %}">
          <a class="home-news-slide-link" href="{{ post.url | relative_url }}" tabindex="{% if carousel_index == 0 %}0{% else %}-1{% endif %}">
            {% if post.image and post.image != "" %}
            <img class="home-news-slide-image" src="{% if post.permalink == '/2027/01/01/ia-logistica-energia-productividad/' %}{{ '/assets/img/CIENCIA,%20TECNOLOG%C3%8DA%20E%20INNOVACI%C3%93N.png' | relative_url }}{% elsif post.permalink == '/2027/01/01/economia-azul-guinea/' %}{{ '/assets/img/ECONOM%C3%8DA%20Y%20DESARROLLO.png' | relative_url }}{% elsif post.permalink == '/2027/01/01/implementacion-politicas-entrega/' %}{{ '/assets/img/POL%C3%8DTICA%20E%20INSTITUCIONES.png' | relative_url }}{% elsif post.permalink == '/2027/01/01/iran-estados-unidos-tension-energetica-diplomacia-enero-2027/' %}{{ '/assets/img/SEGURIDAD,%20PAZ%20Y%20ESTABILIDAD.png' | relative_url }}{% elsif post.permalink == '/2027/01/01/onu-catherine-pollard-consejo-seguridad-nuevos-miembros-2027/' %}{{ '/assets/img/INTEGRACI%C3%93N%20CONTINENTAL.png' | relative_url }}{% elsif post.permalink == '/2027/01/01/estados-unidos-aranceles-35-automoviles-canada-comercio/' %}{{ '/assets/img/RECURSOS%20NATURALES%20Y%20SOBERAN%C3%8DA%20ECON%C3%93MICA.png' | relative_url }}{% elsif post.image contains 'https://' %}{{ post.image }}{% else %}{{ post.image | relative_url }}{% endif %}" alt="{% if post.permalink == '/2027/01/01/ia-logistica-energia-productividad/' %}Ilustración temática de ciencia, tecnología e innovación.{% elsif post.permalink == '/2027/01/01/economia-azul-guinea/' %}Ilustración temática de economía y desarrollo.{% elsif post.permalink == '/2027/01/01/implementacion-politicas-entrega/' %}Ilustración temática de política e instituciones.{% elsif post.permalink == '/2027/01/01/iran-estados-unidos-tension-energetica-diplomacia-enero-2027/' %}Ilustración temática de seguridad, paz y estabilidad.{% elsif post.permalink == '/2027/01/01/onu-catherine-pollard-consejo-seguridad-nuevos-miembros-2027/' %}Ilustración temática de integración continental.{% elsif post.permalink == '/2027/01/01/estados-unidos-aranceles-35-automoviles-canada-comercio/' %}Ilustración temática de recursos naturales y soberanía económica.{% else %}{{ post.image_alt | default: post.title | escape }}{% endif %}" {% if carousel_index == 0 %}fetchpriority="high"{% else %}loading="lazy"{% endif %}>
            {% endif %}
            <span class="home-news-slide-shade"></span>
            <span class="home-news-slide-copy">
              <span class="home-kicker">{% if post.section contains "internacional" %}INTERNACIONAL{% elsif post.section contains "guinea" %}ACTUALIDAD NACIONAL{% elsif post.section contains "africa" %}ÁFRICA{% elsif post.section contains "economia" %}ECONOMÍA{% elsif post.section contains "tecnologia" %}TECNOLOGÍA{% else %}ANÁLISIS{% endif %} · {{ post.date | date: "%d/%m/%Y" }}</span>
              <strong>{{ post.title | escape }}</strong>
              <span class="home-news-slide-cta">LEER LA NOTICIA →</span>
            </span>
          </a>
        </article>
        {% assign carousel_index = carousel_index | plus: 1 %}
        {% endif %}
        {% endfor %}
      </div>
      <div class="home-news-carousel-controls">
        <button class="home-carousel-arrow" type="button" data-carousel-prev aria-label="Noticia anterior">‹</button>
        <div class="home-carousel-dots" aria-label="Seleccionar noticia">
          {% assign carousel_dot_index = 0 %}
          {% for post in site.posts %}
          {% if post.permalink == '/2027/01/01/ia-logistica-energia-productividad/' or post.permalink == '/2027/01/01/economia-azul-guinea/' or post.permalink == '/2027/01/01/implementacion-politicas-entrega/' or post.permalink == '/2027/01/01/iran-estados-unidos-tension-energetica-diplomacia-enero-2027/' or post.permalink == '/2027/01/01/onu-catherine-pollard-consejo-seguridad-nuevos-miembros-2027/' or post.permalink == '/2027/01/01/estados-unidos-aranceles-35-automoviles-canada-comercio/' %}
          <button type="button" class="home-carousel-dot{% if forloop.index == 1 %} is-active{% endif %}" data-carousel-go="{{ carousel_dot_index }}" aria-label="Mostrar noticia {{ carousel_dot_index | plus: 1 }}"></button>
          {% assign carousel_dot_index = carousel_dot_index | plus: 1 %}
          {% endif %}
          {% endfor %}
        </div>
        <button class="home-carousel-arrow" type="button" data-carousel-next aria-label="Noticia siguiente">›</button>
      </div>
    </div>
  </section>

  <section class="home-block home-founder-video-section" aria-labelledby="home-founder-video-title">
    <div class="home-section-heading">
      <h2 id="home-founder-video-title">Conoce al Fundador:</h2>
    </div>
    <div class="home-founder-video">
      <iframe
        src="https://www.youtube-nocookie.com/embed/fIUgTSGo4Cs?autoplay=1&amp;mute=1&amp;playsinline=1&amp;rel=0"
        title="Conoce al Fundador — Noticias de Guinea Ecuatorial"
        loading="eager"
        allow="autoplay; encrypted-media; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen></iframe>
    </div>
  </section>
  <script>
  (function () {
    function initNewsCarousel(root) {
      if (root.dataset.initialized) return;
      root.dataset.initialized = "true";
      var slides = Array.prototype.slice.call(root.querySelectorAll("[data-news-slide]"));
      var dots = Array.prototype.slice.call(root.querySelectorAll("[data-carousel-go]"));
      var current = 0, timer = null;
      if (slides.length < 2) return;
      function show(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach(function (slide, i) {
          var active = i === current;
          slide.classList.toggle("is-active", active);
          slide.setAttribute("aria-hidden", active ? "false" : "true");
          var link = slide.querySelector("a");
          if (link) link.tabIndex = active ? 0 : -1;
        });
        dots.forEach(function (dot, i) {
          dot.classList.toggle("is-active", i === current);
          dot.setAttribute("aria-current", i === current ? "true" : "false");
        });
      }
      function stop() { if (timer) { window.clearInterval(timer); timer = null; } }
      function start() {
        stop();
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          timer = window.setInterval(function () { show(current + 1); }, 3000);
        }
      }
      root.querySelector("[data-carousel-prev]").addEventListener("click", function () { show(current - 1); start(); });
      root.querySelector("[data-carousel-next]").addEventListener("click", function () { show(current + 1); start(); });
      dots.forEach(function (dot) { dot.addEventListener("click", function () { show(Number(dot.getAttribute("data-carousel-go"))); start(); }); });
      root.addEventListener("mouseenter", stop);
      root.addEventListener("mouseleave", start);
      root.addEventListener("focusin", stop);
      root.addEventListener("focusout", function (event) { if (!root.contains(event.relatedTarget)) start(); });
      document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
      start();
    }
    document.querySelectorAll("[data-news-carousel]").forEach(initNewsCarousel);
  })();
  </script>

  {% assign featured_post = site.posts | where: "permalink", "/2027/01/01/contrato-mantenimiento-turbogas-cinco-millones/" | first %}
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

  <section class="home-block home-latest-news-section">
    <div class="home-section-heading"><h2>Últimas noticias</h2></div>
    <div class="home-latest-grid">
      {% assign latest_count = 0 %}
      {% for post in site.posts %}
      {% if post.permalink != featured_post.permalink and latest_count < 6 %}
      {% unless post.section contains "internacional" %}
      <article class="home-latest-card">
        {% assign card_image = post.image %}
        {% if post.permalink == "/2027/01/01/seguros-gestion-riesgos/" %}
          {% assign card_image = "/assets/img/guinea-ecuatorial-economia-diversificada-portada.png" %}
        {% elsif post.permalink == "/2027/01/01/regulacion-evaluacion-impacto/" %}
          {% assign card_image = "/assets/img/guinea-ecuatorial-capacidad-estado-instituciones-portada.png.png" %}
        {% endif %}
        {% if card_image and card_image != "" %}
        <a class="home-latest-image" href="{{ post.url | relative_url }}"><img src="{% if card_image contains "https://" %}{{ card_image }}{% else %}{{ card_image | relative_url }}{% endif %}" alt="{% if post.permalink == '/2027/01/01/control-parlamentario-rendicion/' %}Ilustración temática de análisis e investigación.{% elsif post.permalink == '/2026/12/31/contratacion-publica-integridad-eficiencia-valor-publico/' %}Ilustración temática de documentación y conocimiento.{% elsif post.permalink == '/2026/12/31/evaluacion-servicios-publicos-indicadores-resultados/' %}Ilustración temática de sociedad, juventud y población.{% elsif post.permalink == '/2026/12/31/presupuesto-publico-prioridades-equidad-resultados/' %}Ilustración temática de África en imágenes y vídeos.{% elsif post.permalink == '/2026/12/31/transparencia-informacion-publica-rendicion-cuentas/' %}Ilustración temática de África y el mundo.{% else %}{{ post.image_alt | default: post.title | escape }}{% endif %}" loading="lazy"></a>
        {% endif %}
        <div class="home-latest-copy">
          <span class="home-kicker">{{ post.section | default: "ACTUALIDAD" | replace: "-", " " | upcase }}</span>
          <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%d/%m/%Y" }}</time>
          <h3><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
          <p>{{ post.subtitle | default: post.excerpt | strip_html | normalize_whitespace | truncate: 145 | escape }}</p>
          <a class="home-read-more" href="{{ post.url | relative_url }}">LEER LA NOTICIA →</a>
        </div>
      </article>
      {% assign latest_count = latest_count | plus: 1 %}
      {% endunless %}
      {% endif %}
      {% endfor %}
    </div>
  </section>

  <section class="home-block home-international-latest-section">
    <div class="home-section-heading"><h2>Últimas noticias internacionales</h2></div>
    <div class="home-latest-grid">
      {% assign international_count = 0 %}
      {% for post in site.posts %}
      {% if post.section contains "internacional" and international_count < 6 %}
      <article class="home-latest-card">
        {% assign international_card_image = post.image %}
        {% if post.permalink == "/2027/01/01/venezuela-uso-fuerza-carta-onu/" %}
          {% assign international_card_image = "https://upload.wikimedia.org/wikipedia/commons/0/06/Palacio_de_Miraflores..jpg" %}
        {% endif %}
        {% if international_card_image and international_card_image != "" %}
        <a class="home-latest-image" href="{{ post.url | relative_url }}"><img src="{% if international_card_image contains "https://" %}{{ international_card_image }}{% else %}{{ international_card_image | relative_url }}{% endif %}" alt="{{ post.image_alt | default: post.title | escape }}" loading="lazy"></a>
        {% endif %}
        <div class="home-latest-copy">
          <span class="home-kicker">INTERNACIONAL</span>
          <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%d/%m/%Y" }}</time>
          <h3><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
          <p>{{ post.subtitle | default: post.excerpt | strip_html | normalize_whitespace | truncate: 145 | escape }}</p>
          <a class="home-read-more" href="{{ post.url | relative_url }}">LEER LA NOTICIA →</a>
        </div>
      </article>
      {% assign international_count = international_count | plus: 1 %}
      {% endif %}
      {% endfor %}
    </div>
  </section>

  <section class="home-block home-analysis-grid-section">
    <div class="home-section-heading"><h2>Análisis y documentos destacados</h2><span class="home-section-note">CONTENIDO DE FONDO · SELECCIÓN EDITORIAL</span></div>
    <div class="home-latest-grid">
      {% assign analysis_paths = "/2027/01/01/control-parlamentario-rendicion/|/2026/12/31/contratacion-publica-integridad-eficiencia-valor-publico/|/2026/12/31/evaluacion-servicios-publicos-indicadores-resultados/|/2026/12/31/presupuesto-publico-prioridades-equidad-resultados/|/2026/12/31/transparencia-informacion-publica-rendicion-cuentas/" | split: "|" %}
      {% for target_path in analysis_paths %}
      {% assign post = site.posts | where: "permalink", target_path | first %}
      {% if post %}
      <article class="home-latest-card home-analysis-card">
        <a class="home-latest-image" href="{{ post.url | relative_url }}">
          <img src="{% if post.permalink == '/2027/01/01/control-parlamentario-rendicion/' %}{{ '/assets/img/AN%C3%81LISIS%20E%20INVESTIGACI%C3%93N.png' | relative_url }}{% elsif post.permalink == '/2026/12/31/contratacion-publica-integridad-eficiencia-valor-publico/' %}{{ '/assets/img/DOCUMENTACI%C3%93N%20Y%20CONOCIMIENTO.png' | relative_url }}{% elsif post.permalink == '/2026/12/31/evaluacion-servicios-publicos-indicadores-resultados/' %}{{ '/assets/img/SOCIEDAD,%20JUVENTUD%20Y%20POBLACI%C3%93N.png' | relative_url }}{% elsif post.permalink == '/2026/12/31/presupuesto-publico-prioridades-equidad-resultados/' %}{{ '/assets/img/%C3%81FRICA%20EN%20IM%C3%81GENES%20Y%20V%C3%8DDEOS.png' | relative_url }}{% elsif post.permalink == '/2026/12/31/transparencia-informacion-publica-rendicion-cuentas/' %}{{ '/assets/img/%C3%81FRICA%20Y%20EL%20MUNDO.png' | relative_url }}{% elsif post.image contains "https://" %}{{ post.image }}{% else %}{{ post.image | relative_url }}{% endif %}" alt="{{ post.image_alt | default: post.title | escape }}" loading="lazy">
        </a>
        <div class="home-latest-copy">
          <span class="home-kicker">ANÁLISIS · DOCUMENTACIÓN</span>
          <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%d/%m/%Y" }}</time>
          <h3><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h3>
          <p>{{ post.subtitle | default: post.excerpt | strip_html | normalize_whitespace | truncate: 145 | escape }}</p>
          <a class="home-read-more" href="{{ post.url | relative_url }}">LEER EL ANÁLISIS →</a>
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
      <article class="home-coverage-card"><a class="home-coverage-image" href="{{ '/investigacion/' | relative_url }}"><img src="{{ '/assets/img/ARCHIVO%20PERIOD%C3%8DSTICO.png' | relative_url }}" alt="Investigación y documentación" loading="lazy"></a><div><h3><a href="{{ '/investigacion/' | relative_url }}">Investigación y documentación</a></h3><p>Investigaciones, informes y materiales de consulta sobre Guinea Ecuatorial.</p><a href="{{ '/investigacion/' | relative_url }}">ACCEDER A LA SECCIÓN →</a></div></article>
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
