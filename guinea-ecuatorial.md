---
layout: page
title: Guinea Ecuatorial
subtitle: Noticias, actualidad nacional, política, economía, sociedad e instituciones.
permalink: /guinea-ecuatorial/
---

<div class="news-container">

  <!-- 01. CABECERA DE LA SECCIÓN -->

  <section class="news-section">
    <div class="news-section-heading">
      <span class="news-card-type">COBERTURA NACIONAL</span>
      <h2>Guinea Ecuatorial</h2>
      <p>Actualidad, acontecimientos, decisiones públicas y evolución del país.</p>
    </div>
  </section>

  <!-- 02. NOTICIA PRINCIPAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Noticia principal</h2>
    </div>

    {% assign noticias_nacionales = site.posts | where: "section", "guinea-ecuatorial" %}
    {% assign noticia_principal = noticias_nacionales | first %}

    {% if noticia_principal %}
      <article class="news-feature">

        {% if noticia_principal.image %}
          <a class="news-feature-image-link" href="{{ noticia_principal.url | relative_url }}">
            <img
              class="news-feature-image"
              src="{{ noticia_principal.image | relative_url }}"
              alt="{{ noticia_principal.image_alt | default: noticia_principal.title }}">
          </a>
        {% endif %}

        <div class="news-feature-content">
          <span class="news-card-type">GUINEA ECUATORIAL</span>

          <h3 class="news-feature-title">
            <a href="{{ noticia_principal.url | relative_url }}">
              {{ noticia_principal.title }}
            </a>
          </h3>

          {% if noticia_principal.date %}
            <p class="news-card-date">
              <time datetime="{{ noticia_principal.date | date: '%Y-%m-%d' }}">
                {{ noticia_principal.date | date: "%d/%m/%Y" }}
              </time>
            </p>
          {% endif %}

          <p class="news-feature-description">
            {{ noticia_principal.subtitle | default: noticia_principal.excerpt | strip_html | truncate: 260 }}
          </p>

          <a class="news-card-link" href="{{ noticia_principal.url | relative_url }}">
            Leer noticia completa
          </a>
        </div>

      </article>
    {% else %}
      <p>Las noticias nacionales aparecerán aquí a medida que se publiquen.</p>
    {% endif %}
  </section>

  <!-- 03. ÚLTIMAS NOTICIAS -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Últimas noticias</h2>
      <p>Los acontecimientos más recientes relacionados con Guinea Ecuatorial.</p>
    </div>

    {% if noticias_nacionales.size > 1 %}
      <div class="news-grid">

        {% for post in noticias_nacionales offset:1 limit:6 %}
          <article class="news-card">

            {% if post.image %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img
                  class="news-card-image"
                  src="{{ post.image | relative_url }}"
                  alt="{{ post.image_alt | default: post.title }}">
              </a>
            {% endif %}

            <div class="news-card-content">
              <span class="news-card-type">ACTUALIDAD NACIONAL</span>

              <h3 class="news-card-title">
                <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
              </h3>

              <p class="news-card-date">
                <time datetime="{{ post.date | date: '%Y-%m-%d' }}">
                  {{ post.date | date: "%d/%m/%Y" }}
                </time>
              </p>

              <p class="news-card-description">
                {{ post.subtitle | default: post.excerpt | strip_html | truncate: 150 }}
              </p>

              <a class="news-card-link" href="{{ post.url | relative_url }}">
                Leer noticia
              </a>
            </div>

          </article>
        {% endfor %}

      </div>
    {% else %}
      <p>
        Las nuevas publicaciones se incorporarán automáticamente a este espacio.
      </p>
    {% endif %}
  </section>

  <!-- 04. POLÍTICA Y VIDA INSTITUCIONAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Política y vida institucional</h2>
      <p>Actividad del Estado, decisiones institucionales y acontecimientos políticos.</p>
    </div>

    {% assign noticias_politica = site.posts | where: "section", "politica-instituciones" %}

    {% if noticias_politica.size > 0 %}
      <div class="news-grid">
        {% for post in noticias_politica limit:3 %}
          <article class="news-card">
            {% if post.image %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img class="news-card-image" src="{{ post.image | relative_url }}" alt="{{ post.image_alt | default: post.title }}">
              </a>
            {% endif %}
            <div class="news-card-content">
              <h3 class="news-card-title"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
              <p class="news-card-date">{{ post.date | date: "%d/%m/%Y" }}</p>
              <p class="news-card-description">{{ post.subtitle | default: post.excerpt | strip_html | truncate: 150 }}</p>
              <a class="news-card-link" href="{{ post.url | relative_url }}">Leer noticia</a>
            </div>
          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>Consulta la sección temática de política e instituciones para acceder a sus contenidos.</p>
    {% endif %}

    <p>
      <a class="news-card-link" href="{{ '/guinea-ecuatorial/politica-instituciones/' | relative_url }}">
        Todas las noticias de política e instituciones
      </a>
    </p>
  </section>

  <!-- 05. ECONOMÍA NACIONAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Economía nacional</h2>
      <p>Actividad productiva, comercio, empresas, inversiones, empleo y finanzas.</p>
    </div>

    {% assign noticias_economia = site.posts | where: "section", "economia" %}

    {% if noticias_economia.size > 0 %}
      <div class="news-grid">
        {% for post in noticias_economia limit:3 %}
          <article class="news-card">
            {% if post.image %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img class="news-card-image" src="{{ post.image | relative_url }}" alt="{{ post.image_alt | default: post.title }}">
              </a>
            {% endif %}
            <div class="news-card-content">
              <h3 class="news-card-title"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
              <p class="news-card-date">{{ post.date | date: "%d/%m/%Y" }}</p>
              <p class="news-card-description">{{ post.subtitle | default: post.excerpt | strip_html | truncate: 150 }}</p>
              <a class="news-card-link" href="{{ post.url | relative_url }}">Leer noticia</a>
            </div>
          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>Consulta la sección de economía para acceder a los contenidos económicos nacionales.</p>
    {% endif %}

    <p>
      <a class="news-card-link" href="{{ '/guinea-ecuatorial/economia/' | relative_url }}">
        Todas las noticias de economía
      </a>
    </p>
  </section>

  <!-- 06. LOS CINCO ÁMBITOS TEMÁTICOS -->

  <section class="news-section" id="ambitos-tematicos">

    <div class="news-section-heading">
      <h2>Ámbitos de cobertura nacional</h2>
      <p>
        Cinco áreas organizan la cobertura informativa, el análisis y la documentación de Guinea Ecuatorial.
      </p>
    </div>

    <!-- ADMINISTRACIÓN PÚBLICA -->

    <article class="news-feature">

      <a class="news-feature-image-link" href="{{ '/guinea-ecuatorial/administracion-publica/' | relative_url }}">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}"
          alt="Administración pública e instituciones de Guinea Ecuatorial">
      </a>

      <div class="news-feature-content">
        <span class="news-card-type">ESTADO Y ADMINISTRACIÓN</span>
        <h3 class="news-feature-title">Administración pública</h3>
        <p class="news-feature-description">
          Organización administrativa, organismos públicos, servicios institucionales, gestión administrativa y políticas públicas.
        </p>
        <a class="news-card-link" href="{{ '/guinea-ecuatorial/administracion-publica/' | relative_url }}">
          Entrar en Administración pública
        </a>
      </div>

    </article>

    <!-- ECONOMÍA -->

    <article class="news-feature">

      <a class="news-feature-image-link" href="{{ '/guinea-ecuatorial/economia/' | relative_url }}">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/ECONOM%C3%8DA%20Y%20DESARROLLO.png' | relative_url }}"
          alt="Economía y desarrollo de Guinea Ecuatorial">
      </a>

      <div class="news-feature-content">
        <span class="news-card-type">ECONOMÍA Y ACTIVIDAD PRODUCTIVA</span>
        <h3 class="news-feature-title">Economía</h3>
        <p class="news-feature-description">
          Producción, comercio, empresas, inversiones, empleo, finanzas, recursos naturales y diversificación económica.
        </p>
        <a class="news-card-link" href="{{ '/guinea-ecuatorial/economia/' | relative_url }}">
          Entrar en Economía
        </a>
      </div>

    </article>

    <!-- POLÍTICA E INSTITUCIONES -->

    <article class="news-feature">

      <a class="news-feature-image-link" href="{{ '/guinea-ecuatorial/politica-instituciones/' | relative_url }}">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/POL%C3%8DTICA%20E%20INSTITUCIONES.png' | relative_url }}"
          alt="Política e instituciones de Guinea Ecuatorial">
      </a>

      <div class="news-feature-content">
        <span class="news-card-type">POLÍTICA Y ESTADO</span>
        <h3 class="news-feature-title">Política e instituciones</h3>
        <p class="news-feature-description">
          Actividad política, instituciones del Estado, decisiones gubernamentales y procesos institucionales.
        </p>
        <a class="news-card-link" href="{{ '/guinea-ecuatorial/politica-instituciones/' | relative_url }}">
          Entrar en Política e instituciones
        </a>
      </div>

    </article>

    <!-- SOCIEDAD Y CULTURA -->

    <article class="news-feature">

      <a class="news-feature-image-link" href="{{ '/guinea-ecuatorial/sociedad-cultura/' | relative_url }}">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/SOCIEDAD%2C%20JUVENTUD%20Y%20POBLACI%C3%93N.png' | relative_url }}"
          alt="Sociedad, juventud y cultura de Guinea Ecuatorial">
      </a>

      <div class="news-feature-content">
        <span class="news-card-type">SOCIEDAD Y CULTURA</span>
        <h3 class="news-feature-title">Sociedad y cultura</h3>
        <p class="news-feature-description">
          Educación, juventud, población, cultura, patrimonio, identidad, lenguas y condiciones de vida.
        </p>
        <a class="news-card-link" href="{{ '/guinea-ecuatorial/sociedad-cultura/' | relative_url }}">
          Entrar en Sociedad y cultura
        </a>
      </div>

    </article>

    <!-- TERRITORIO Y DESARROLLO -->

    <article class="news-feature">

      <a class="news-feature-image-link" href="{{ '/guinea-ecuatorial/territorio-desarrollo/' | relative_url }}">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/guinea-ecuatorial-ciudad.jpg' | relative_url }}"
          alt="Territorio, infraestructuras y desarrollo de Guinea Ecuatorial">
      </a>

      <div class="news-feature-content">
        <span class="news-card-type">TERRITORIO Y DESARROLLO</span>
        <h3 class="news-feature-title">Territorio y desarrollo</h3>
        <p class="news-feature-description">
          Infraestructuras, energía, transporte, comunicaciones, desarrollo local y transformación territorial.
        </p>
        <a class="news-card-link" href="{{ '/guinea-ecuatorial/territorio-desarrollo/' | relative_url }}">
          Entrar en Territorio y desarrollo
        </a>
      </div>

    </article>

  </section>

  <!-- 07. SOCIEDAD Y CULTURA -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Sociedad y cultura</h2>
      <p>La vida social, la educación, la cultura y las transformaciones de la población.</p>
    </div>

    {% assign noticias_sociedad = site.posts | where: "section", "sociedad-cultura" %}

    {% if noticias_sociedad.size > 0 %}
      <div class="news-grid">
        {% for post in noticias_sociedad limit:3 %}
          <article class="news-card">
            {% if post.image %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img class="news-card-image" src="{{ post.image | relative_url }}" alt="{{ post.image_alt | default: post.title }}">
              </a>
            {% endif %}
            <div class="news-card-content">
              <h3 class="news-card-title"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
              <p class="news-card-date">{{ post.date | date: "%d/%m/%Y" }}</p>
              <p class="news-card-description">{{ post.subtitle | default: post.excerpt | strip_html | truncate: 150 }}</p>
              <a class="news-card-link" href="{{ post.url | relative_url }}">Leer noticia</a>
            </div>
          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>Los contenidos de sociedad y cultura se publicarán en su correspondiente sección temática.</p>
    {% endif %}

    <p>
      <a class="news-card-link" href="{{ '/guinea-ecuatorial/sociedad-cultura/' | relative_url }}">
        Todas las noticias de sociedad y cultura
      </a>
    </p>
  </section>

  <!-- 08. ANÁLISIS -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Análisis y opinión</h2>
      <p>Interpretación, contexto y evaluación de los acontecimientos nacionales.</p>
    </div>

    {% assign analisis_nacional = site.categories.analisis %}

    {% if analisis_nacional.size > 0 %}
      <div class="news-grid">
        {% for post in analisis_nacional limit:3 %}
          <article class="news-card">
            {% if post.image %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img class="news-card-image" src="{{ post.image | relative_url }}" alt="{{ post.image_alt | default: post.title }}">
              </a>
            {% endif %}
            <div class="news-card-content">
              <span class="news-card-type">ANÁLISIS</span>
              <h3 class="news-card-title"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
              <p class="news-card-date">{{ post.date | date: "%d/%m/%Y" }}</p>
              <p class="news-card-description">{{ post.subtitle | default: post.excerpt | strip_html | truncate: 150 }}</p>
              <a class="news-card-link" href="{{ post.url | relative_url }}">Leer análisis</a>
            </div>
          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>Los análisis relacionados con Guinea Ecuatorial se incorporarán a este espacio cuando estén publicados.</p>
    {% endif %}

    <p>
      <a class="news-card-link" href="{{ '/analisis/' | relative_url }}">
        Consultar todos los análisis
      </a>
    </p>
  </section>

  <!-- 09. INVESTIGACIÓN Y DOCUMENTACIÓN -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Investigación y documentación</h2>
      <p>Informes, estudios, antecedentes y documentos de interés nacional.</p>
    </div>

    <p>
      Este espacio permite acceder a trabajos de investigación, informes especiales y documentación que contribuyen a comprender los procesos políticos, económicos, institucionales y sociales del país.
    </p>

    <p>
      <a class="news-card-link" href="{{ '/investigacion/' | relative_url }}">
        Acceder a Investigación
      </a>
    </p>
  </section>

  <!-- 10. ARCHIVO -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Archivo de noticias</h2>
      <p>Consulta de publicaciones anteriores y memoria informativa nacional.</p>
    </div>

    <p>
      El archivo reúne las publicaciones de Noticias de Guinea Ecuatorial™ y permite recuperar información sobre acontecimientos, decisiones y procesos nacionales.
    </p>

    <p>
      <a class="news-card-link" href="{{ '/archivo/' | relative_url }}">
        Consultar archivo editorial
      </a>
    </p>
  </section>

  <!-- 11. CRITERIO EDITORIAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Criterio editorial</h2>
    </div>

    <p>
      La cobertura de Guinea Ecuatorial se fundamenta en la información contrastada, la contextualización de los acontecimientos y la documentación de los asuntos de interés público.
    </p>

    <p>
      El medio distingue entre hechos comprobados, declaraciones, alegaciones, opiniones y análisis. La evaluación de la gestión pública atiende a las responsabilidades institucionales y a sus resultados, sin confundir el examen de las instituciones con el compromiso con el país.
    </p>

    <blockquote>
      <p>
        <strong>El Gobierno es objeto de evaluación por razón de sus responsabilidades públicas; Guinea Ecuatorial es el objeto de nuestro compromiso.</strong>
      </p>
    </blockquote>
  </section>

</div>
