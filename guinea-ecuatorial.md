---
layout: page
title: Guinea Ecuatorial
subtitle: Noticias, actualidad nacional, política, economía, sociedad e instituciones.
permalink: /guinea-ecuatorial/
---

<div class="news-container">

  {% assign noticias_nacionales = site.posts | where_exp: "post", "post.section contains 'guinea-'" | sort: "date" | reverse %}
  {% assign noticia_principal = noticias_nacionales | where: "featured", true | first %}

  <!-- 01. CABECERA EDITORIAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <span class="news-card-type">COBERTURA NACIONAL</span>
      <h2>Guinea Ecuatorial</h2>
      <p>Actualidad, acontecimientos, decisiones públicas y evolución del país.</p>
    </div>
  </section>


  <!-- 02. NOTICIA PRINCIPAL DESTACADA -->

  <section class="news-section" id="noticia-principal">

    <div class="news-section-heading">
      <h2>Noticia principal</h2>
    </div>

    {% if noticia_principal %}

      <article class="news-feature">

        <a class="news-feature-image-link"
           href="{{ noticia_principal.url | relative_url }}">

          <img
            class="news-feature-image"
            src="{{ '/assets/img/juventud-y-futuro.png' | relative_url }}"
            alt="Jóvenes de Guinea Ecuatorial, educación, formación y oportunidades de desarrollo"
            loading="eager"
            fetchpriority="high">

        </a>

        <div class="news-feature-content">

          <span class="news-card-type">DESTACADO · GUINEA ECUATORIAL</span>

          <h3 class="news-feature-title">
            <a href="{{ noticia_principal.url | relative_url }}">
              {{ noticia_principal.title }}
            </a>
          </h3>

          <p class="news-card-date">
            <time datetime="{{ noticia_principal.date | date: '%Y-%m-%d' }}">
              {{ noticia_principal.date | date: "%d/%m/%Y" }}
            </time>
          </p>

          <p class="news-feature-description">
            {{ noticia_principal.subtitle | default: noticia_principal.excerpt | strip_html | truncate: 260 }}
          </p>

          {% if noticia_principal.image_caption != blank %}
            <p class="news-card-description">
              {{ noticia_principal.image_caption }}
            </p>
          {% endif %}

          {% if noticia_principal.image_credit != blank %}
            <p class="news-card-description">
              Imagen: {{ noticia_principal.image_credit }}
            </p>
          {% endif %}

          <a class="news-card-link"
             href="{{ noticia_principal.url | relative_url }}">
            Leer noticia completa
          </a>

        </div>

      </article>

    {% else %}

      <p>No hay actualmente una publicación nacional marcada como noticia destacada.</p>

    {% endif %}

  </section>


  <!-- 03. ÚLTIMAS NOTICIAS -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Últimas noticias</h2>
      <p>Los acontecimientos más recientes relacionados con Guinea Ecuatorial.</p>
    </div>

    {% assign publicaciones_recientes = noticias_nacionales | where_exp: "post", "post.featured != true" %}

    {% if publicaciones_recientes.size > 0 %}

      <div class="news-grid">

        {% for post in publicaciones_recientes limit:6 %}

          <article class="news-card">

            {% if post.image != blank %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img
                  class="news-card-image"
                  src="{{ post.image | relative_url }}"
                  alt="{{ post.image_alt | default: post.title }}"
                  loading="lazy">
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

      <p>Las próximas publicaciones nacionales aparecerán en este espacio.</p>

    {% endif %}

  </section>


  <!-- 04. CINCO ÁMBITOS DE COBERTURA NACIONAL -->

  <section class="news-section" id="ambitos-tematicos">

    <div class="news-section-heading">
      <h2>Ámbitos de cobertura nacional</h2>
      <p>
        Cinco áreas organizan la cobertura informativa, el análisis y la documentación de Guinea Ecuatorial.
      </p>
    </div>


    <!-- 01. ADMINISTRACIÓN PÚBLICA -->

    <article class="news-feature">

      <a class="news-feature-image-link" href="{{ '/guinea-ecuatorial/administracion-publica/' | relative_url }}">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}"
          alt="Administración pública e instituciones de Guinea Ecuatorial"
          loading="lazy">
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


    <!-- 02. ECONOMÍA -->

    <article class="news-feature">

      <a class="news-feature-image-link" href="{{ '/guinea-ecuatorial/economia/' | relative_url }}">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/ECONOM%C3%8DA%20Y%20DESARROLLO.png' | relative_url }}"
          alt="Economía y desarrollo de Guinea Ecuatorial"
          loading="lazy">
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


    <!-- 03. POLÍTICA E INSTITUCIONES -->

    <article class="news-feature">

      <a class="news-feature-image-link" href="{{ '/guinea-ecuatorial/politica-instituciones/' | relative_url }}">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/POL%C3%8DTICA%20E%20INSTITUCIONES.png' | relative_url }}"
          alt="Política e instituciones de Guinea Ecuatorial"
          loading="lazy">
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


    <!-- 04. SOCIEDAD Y CULTURA -->

    <article class="news-feature">

      <a class="news-feature-image-link" href="{{ '/guinea-ecuatorial/sociedad-cultura/' | relative_url }}">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/SOCIEDAD%2C%20JUVENTUD%20Y%20POBLACI%C3%93N.png' | relative_url }}"
          alt="Sociedad, juventud y cultura de Guinea Ecuatorial"
          loading="lazy">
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


    <!-- 05. TERRITORIO Y DESARROLLO -->

    <article class="news-feature">

      <a class="news-feature-image-link" href="{{ '/guinea-ecuatorial/territorio-desarrollo/' | relative_url }}">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/guinea-ecuatorial-ciudad.jpg' | relative_url }}"
          alt="Territorio, infraestructuras y desarrollo de Guinea Ecuatorial"
          loading="lazy">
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


  <!-- 05. ANÁLISIS Y OPINIÓN -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Análisis y opinión</h2>
      <p>Interpretación, contexto y evaluación de los acontecimientos nacionales.</p>
    </div>

    {% assign analisis_nacional = site.posts | where_exp: "post", "post.section contains 'guinea-'" | where: "content_type", "analisis" | sort: "date" | reverse %}

    {% if analisis_nacional.size > 0 %}

      <div class="news-grid">

        {% for post in analisis_nacional offset:3 limit:3 %}

          <article class="news-card">

            {% if post.image != blank %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img
                  class="news-card-image"
                  src="{{ post.image | relative_url }}"
                  alt="{{ post.image_alt | default: post.title }}"
                  loading="lazy">
              </a>
            {% endif %}

            <div class="news-card-content">

              <span class="news-card-type">ANÁLISIS</span>

              <h3 class="news-card-title">
                <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
              </h3>

              <p class="news-card-date">
                {{ post.date | date: "%d/%m/%Y" }}
              </p>

              <p class="news-card-description">
                {{ post.subtitle | default: post.excerpt | strip_html | truncate: 150 }}
              </p>

              <a class="news-card-link" href="{{ post.url | relative_url }}">
                Leer análisis
              </a>

            </div>

          </article>

        {% endfor %}

      </div>

    {% else %}

      <p>Los análisis nacionales aparecerán aquí cuando se publiquen nuevos trabajos.</p>

    {% endif %}

    <p>
      <a class="news-card-link" href="{{ '/analisis/' | relative_url }}">
        Consultar todos los análisis
      </a>
    </p>

  </section>


  <!-- 06. INVESTIGACIÓN Y DOCUMENTACIÓN -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Investigación y documentación</h2>
      <p>Informes, estudios, antecedentes y documentos de interés nacional.</p>
    </div>

    <p>
      Trabajos de investigación, informes especiales y documentación que contribuyen a comprender los procesos políticos, económicos, institucionales y sociales del país.
    </p>

    <p>
      <a class="news-card-link" href="{{ '/investigacion/' | relative_url }}">
        Acceder a Investigación
      </a>
    </p>

  </section>


  <!-- 07. ARCHIVO NACIONAL -->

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


  <!-- 08. CRITERIO EDITORIAL -->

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


  <!-- ARTÍCULOS PUBLICADOS, ORGANIZADOS POR APARTADO -->
  <section class="news-section"><div class="news-section-heading"><h2>Artículos de cada apartado</h2></div></section>
  {% include section-articles.html section="guinea-administracion-publica" title="Administración pública" hide_images=true %}
  {% include section-articles.html section="guinea-economia" title="Economía nacional" hide_images=true %}
  {% include section-articles.html section="guinea-politica-instituciones" title="Política e instituciones" hide_images=true %}
  {% include section-articles.html section="guinea-sociedad-cultura" title="Sociedad y cultura" hide_images=true %}
  {% include section-articles.html section="guinea-territorio-desarrollo" title="Territorio y desarrollo" hide_images=true %}
</div>
