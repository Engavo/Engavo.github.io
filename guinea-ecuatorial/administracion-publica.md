---
layout: page
title: Administración pública
subtitle: Gestión institucional, servicios públicos y modernización administrativa
permalink: /guinea-ecuatorial/administracion-publica/
---

<div class="news-container">

  <!-- 01. APERTURA EDITORIAL -->

  <section class="news-section">
    <div class="news-feature">

      <div class="news-feature-image-link">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}"
          alt="Administración pública e instituciones de Guinea Ecuatorial">
      </div>

      <div class="news-feature-content">
        <span class="news-card-type">ADMINISTRACIÓN PÚBLICA</span>
        <h2 class="news-feature-title">El funcionamiento de las instituciones y los servicios públicos</h2>
        <p class="news-feature-description">
          Organización administrativa, gestión de los recursos públicos, modernización institucional y prestación de servicios a la ciudadanía.
        </p>
      </div>

    </div>
  </section>

  <!-- 02. PRESENTACIÓN -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Administración pública de Guinea Ecuatorial</h2>
    </div>

    <p>
      Espacio dedicado a informar, investigar y analizar la organización, el funcionamiento y los resultados de la Administración pública de Guinea Ecuatorial.
    </p>

    <p>
      Abordamos la gestión de los recursos públicos, la organización de los servicios administrativos, las capacidades institucionales y los procesos de modernización del Estado.
    </p>

    <p>
      El seguimiento de la Administración permite documentar las decisiones institucionales, conocer la organización de los servicios públicos y examinar la relación entre los recursos disponibles, las responsabilidades administrativas y los resultados obtenidos.
    </p>
  </section>

  <!-- 03. ACTUALIDAD ADMINISTRATIVA -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Actualidad administrativa</h2>
      <p>Noticias, decisiones, iniciativas y acontecimientos relacionados con la Administración pública.</p>
    </div>

    {% assign noticias_administracion = site.posts | where: "section", "guinea-administracion-publica" %}

    {% if noticias_administracion.size > 0 %}
      <div class="news-grid">
        {% for post in noticias_administracion limit: 6 %}
          <article class="news-card">

            {% if post.image %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img class="news-card-image" src="{{ post.image | relative_url }}" alt="{{ post.image_alt | default: post.title }}">
              </a>
            {% endif %}

            <div class="news-card-content">
              <span class="news-card-type">ADMINISTRACIÓN PÚBLICA</span>
              <h3 class="news-card-title">
                <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
              </h3>
              <p class="news-card-description">
                {{ post.subtitle | default: post.excerpt | strip_html | truncate: 170 }}
              </p>
              <a class="news-card-link" href="{{ post.url | relative_url }}">Leer información</a>
            </div>

          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>
        Este espacio reunirá noticias, informes, investigaciones, estadísticas y documentación sobre la Administración pública de Guinea Ecuatorial.
      </p>
    {% endif %}
  </section>

  <!-- 04. ÁREAS DE COBERTURA -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Áreas de cobertura</h2>
      <p>Organización, funcionamiento, recursos y capacidades de la Administración pública.</p>
    </div>

    <div class="news-grid">

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">ORGANIZACIÓN DEL ESTADO</span>
          <h3 class="news-card-title">Organización administrativa</h3>
          <p class="news-card-description">
            Estructura de la Administración, ministerios, organismos públicos, competencias y distribución de responsabilidades institucionales.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">RECURSOS PÚBLICOS</span>
          <h3 class="news-card-title">Gestión de los recursos públicos</h3>
          <p class="news-card-description">
            Presupuestos, gasto público, contratación, gestión patrimonial, recursos humanos y administración de los recursos del Estado.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">SERVICIOS</span>
          <h3 class="news-card-title">Servicios públicos</h3>
          <p class="news-card-description">
            Calidad, cobertura, accesibilidad y funcionamiento de los servicios públicos y su impacto en la ciudadanía.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">GESTIÓN TERRITORIAL</span>
          <h3 class="news-card-title">Administración territorial</h3>
          <p class="news-card-description">
            Gobiernos provinciales, distritos, municipios, organización territorial y gestión de los asuntos locales.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">MODERNIZACIÓN</span>
          <h3 class="news-card-title">Reforma y modernización administrativa</h3>
          <p class="news-card-description">
            Reorganización institucional, simplificación de procedimientos, digitalización, eficiencia administrativa y mejora de la gestión pública.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">FUNCIÓN PÚBLICA</span>
          <h3 class="news-card-title">Empleo público y función administrativa</h3>
          <p class="news-card-description">
            Formación, profesionalización, carrera administrativa, responsabilidades y capacidades del personal público.
          </p>
        </div>
      </article>

    </div>
  </section>

  <!-- 05. ANÁLISIS E INVESTIGACIÓN -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Análisis e investigación administrativa</h2>
      <p>Estudio de la organización institucional y de los resultados de la gestión pública.</p>
    </div>

    <div class="news-grid">

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Estructura y competencias institucionales</h3>
          <p class="news-card-description">
            Análisis de las funciones, atribuciones, coordinación y distribución de responsabilidades entre los organismos públicos.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Ejecución y gestión presupuestaria</h3>
          <p class="news-card-description">
            Seguimiento de los recursos asignados, ejecución del gasto, contratación pública y correspondencia entre planificación y resultados.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Calidad y prestación de servicios</h3>
          <p class="news-card-description">
            Investigación sobre cobertura, accesibilidad, tiempos de atención, funcionamiento de los servicios y necesidades de la ciudadanía.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Modernización y transformación digital</h3>
          <p class="news-card-description">
            Análisis de la digitalización administrativa, interoperabilidad, simplificación de trámites y nuevas capacidades institucionales.
          </p>
        </div>
      </article>

    </div>
  </section>

  <!-- 06. ÚLTIMAS PUBLICACIONES -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Últimas publicaciones</h2>
      <p>Noticias, reportajes, investigaciones y análisis sobre la Administración pública.</p>
    </div>

    {% assign publicaciones_administracion = site.posts | where: "section", "guinea-administracion-publica" %}

    {% if publicaciones_administracion.size > 0 %}
      <div class="news-grid">
        {% for post in publicaciones_administracion limit: 6 %}
          <article class="news-card">

            {% if post.image %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img class="news-card-image" src="{{ post.image | relative_url }}" alt="{{ post.image_alt | default: post.title }}">
              </a>
            {% endif %}

            <div class="news-card-content">
              <h3 class="news-card-title">
                <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
              </h3>
              <p class="news-card-description">
                {{ post.subtitle | default: post.excerpt | strip_html | truncate: 170 }}
              </p>
              <a class="news-card-link" href="{{ post.url | relative_url }}">Leer publicación</a>
            </div>

          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>
        Las publicaciones especializadas de esta sección se incorporarán progresivamente al archivo editorial.
      </p>
    {% endif %}
  </section>

  <!-- 07. MULTIMEDIA -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Administración pública en imágenes y vídeos</h2>
      <p>Documentación visual de instituciones, servicios, infraestructuras y actividad administrativa.</p>
    </div>

    <div class="news-feature">
      <div class="news-feature-image-link">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}"
          alt="Instituciones y actividad administrativa">
      </div>

      <div class="news-feature-content">
        <h3 class="news-feature-title">Las instituciones en imágenes</h3>
        <p class="news-feature-description">
          Un espacio para documentar edificios institucionales, servicios públicos, actividades administrativas y procesos de modernización.
        </p>
      </div>
    </div>
  </section>

  <!-- 08. PERSPECTIVA INSTITUCIONAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Gestión pública y resultados</h2>
    </div>

    <p>
      La Administración pública debe ser analizada tanto desde su estructura formal como desde su capacidad efectiva para responder a las necesidades de la población. La evaluación de sus resultados permite identificar avances, dificultades y oportunidades de mejora.
    </p>

    <p>
      La gestión administrativa comprende la organización de las instituciones, la utilización de los recursos públicos, la coordinación entre organismos y la prestación efectiva de servicios.
    </p>

    <p>
      La evaluación debe relacionar las responsabilidades asignadas, los recursos disponibles, las actuaciones realizadas y los resultados documentados, evitando confundir los anuncios institucionales con los resultados efectivamente alcanzados.
    </p>
  </section>

  <!-- 09. ARCHIVO DOCUMENTAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Archivo de administración pública</h2>
      <p>Documentos y referencias para el seguimiento de la gestión institucional.</p>
    </div>

    <p>
      Este espacio reunirá normas, informes, estadísticas, presupuestos, documentos administrativos, estudios institucionales y materiales de referencia sobre la organización y el funcionamiento de la Administración pública de Guinea Ecuatorial.
    </p>
  </section>

  <!-- 10. IDENTIDAD EDITORIAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Información para comprender la gestión pública</h2>
    </div>

    <p>
      Noticias de Guinea Ecuatorial™ aborda la Administración pública desde una perspectiva informativa, analítica y documental.
    </p>

    <p>
      Nuestro trabajo distingue entre decisiones institucionales, disposiciones administrativas, anuncios, actuaciones ejecutadas y resultados verificables. La finalidad es facilitar una comprensión documentada del funcionamiento del Estado y de los servicios públicos.
    </p>
  </section>

  


  {% include section-articles.html section="guinea-administracion-publica" title="Artículos de Administración pública" %}

<!-- 11. CIERRE -->

  <footer class="news-footer" style="text-align:center;">
    <p><strong>Noticias de Guinea Ecuatorial™</strong></p>
    <p>Información. Análisis. Investigación. Documentación.</p>
  </footer>
</div>
