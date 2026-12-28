---
layout: page
title: "Noticias de Guinea Ecuatorial™"
subtitle: "Información, análisis, investigación y documentación sobre Guinea Ecuatorial, África y el mundo."
---

<div class="news-container">

  <!-- 01. APERTURA EDITORIAL -->

  <section class="news-section">

    <div class="news-feature">

      <div class="news-feature-image-link">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/guinea-ecuatorial-ciudad.jpg' | relative_url }}"
          alt="Entorno urbano de Guinea Ecuatorial. Imagen editorial ilustrativa."
          loading="eager">
      </div>

      <div class="news-feature-content">

        <div class="news-feature-label">
          PERIÓDICO DIGITAL · EDICIÓN INFORMATIVA
        </div>

        <h2 class="news-feature-title">
          La actualidad, explicada con perspectiva
        </h2>

        <p class="news-feature-description">
          Información, análisis, investigación y documentación
          sobre Guinea Ecuatorial, África y el mundo.
          Una mirada independiente a los acontecimientos,
          las instituciones y los procesos que determinan
          nuestro presente y nuestro futuro.
        </p>

        <p class="news-feature-caption">
          Noticias de Guinea Ecuatorial™ · Información y conocimiento.
        </p>

      </div>

    </div>

  </section>


  <!-- 02. PRESENTACIÓN EDITORIAL -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Actualidad y conocimiento para comprender nuestra realidad</h2>
    </div>

    <p>
      Noticias de Guinea Ecuatorial™ es un medio independiente dedicado a
      informar, investigar, analizar y documentar los acontecimientos que
      afectan a Guinea Ecuatorial, África y el mundo.
    </p>

    <p>
      Nuestra labor combina información, seguimiento institucional,
      análisis económico, investigación y reflexión sobre los procesos
      que determinan el presente y el futuro de nuestras sociedades.
    </p>

  </section>

  <hr class="news-divider">


  <!-- 03. PUBLICACIÓN DESTACADA -->

  {% assign featured_post = site.posts.first %}

  {% if featured_post %}

    <section class="news-section">

      <div class="news-section-heading">
        <h2>Publicación destacada</h2>
      </div>

      <article class="news-feature">

        <a class="news-feature-image-link"
           href="{{ featured_post.url | relative_url }}">

          {% if featured_post.image and featured_post.image != "" %}

            <img
              class="news-feature-image"
              src="{{ featured_post.image | relative_url }}"
              alt="{{ featured_post.image_alt | default: featured_post.title }}"
              loading="lazy">

          {% else %}

            <img
              class="news-feature-image"
              src="{{ '/assets/img/juventud-y-futuro-ilustrativa.jpg' | relative_url }}"
              alt="Estudiantes trabajando en un aula. Imagen ilustrativa."
              loading="lazy">

          {% endif %}

        </a>

        <div class="news-feature-content">

          <div class="news-feature-label">
            ACTUALIDAD EDITORIAL ·
            {{ featured_post.content_type | default: "Publicación" | replace: "-", " " | capitalize }}
          </div>

          <div class="news-feature-date">
            <time datetime="{{ featured_post.date | date_to_xmlschema }}">
              {{ featured_post.date | date: "%d/%m/%Y" }}
            </time>
          </div>

          <h2 class="news-feature-title">
            <a href="{{ featured_post.url | relative_url }}">
              {{ featured_post.title | escape }}
            </a>
          </h2>

          {% assign featured_description = featured_post.subtitle | default: featured_post.excerpt | strip_html | normalize_whitespace | truncate: 260 %}

          <p class="news-feature-description">
            {{ featured_description | escape }}
          </p>

          <p class="news-feature-caption">
            Imagen ilustrativa. No corresponde a un acontecimiento
            documental específico.
          </p>

          <a class="news-feature-button"
             href="{{ featured_post.url | relative_url }}">
            LEER LA PUBLICACIÓN COMPLETA →
          </a>

        </div>

      </article>

    </section>

  {% endif %}

  <hr class="news-divider">


  <!-- 04. ÚLTIMAS PUBLICACIONES -->

  {% if site.posts.size > 1 %}

    <section class="news-section">

      <div class="news-section-heading">
        <h2>Últimas publicaciones</h2>
      </div>

      <div class="news-grid">

        {% for post in site.posts offset:1 limit:6 %}
          {% include news-card.html post=post %}
        {% endfor %}

      </div>

    </section>

    <hr class="news-divider">

  {% endif %}


  <!-- 05. ÁREAS DE COBERTURA -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Áreas de cobertura</h2>
    </div>

    <div class="news-grid">

      <!-- GUINEA ECUATORIAL -->

      <article class="news-card">

        <a class="news-card-image-link"
           href="{{ '/guinea-ecuatorial/' | relative_url }}">

          <img
            class="news-card-image"
            src="{{ '/assets/img/guinea-ecuatorial-ciudad.jpg' | relative_url }}"
            alt="Entorno urbano y litoral de Guinea Ecuatorial."
            loading="lazy">

        </a>

        <div class="news-card-content">

          <h3 class="news-card-title">
            <a href="{{ '/guinea-ecuatorial/' | relative_url }}">
              Guinea Ecuatorial
            </a>
          </h3>

          <p class="news-card-description">
            Actualidad nacional, instituciones, sociedad,
            administración pública, acontecimientos y asuntos
            de interés general.
          </p>

          <a class="news-card-link"
             href="{{ '/guinea-ecuatorial/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>

        </div>

      </article>


      <!-- ÁFRICA -->

      <article class="news-card">

        <a class="news-card-image-link"
           href="{{ '/africa/' | relative_url }}">

          <img
            class="news-card-image"
            src="{{ '/assets/img/africa-vida-urbana.jpg' | relative_url }}"
            alt="Avenida y actividad urbana en una ciudad africana."
            loading="lazy">

        </a>

        <div class="news-card-content">

          <h3 class="news-card-title">
            <a href="{{ '/africa/' | relative_url }}">África</a>
          </h3>

          <p class="news-card-description">
            Política africana, integración continental,
            relaciones entre Estados, desarrollo, cooperación
            y soberanía.
          </p>

          <a class="news-card-link"
             href="{{ '/africa/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>

        </div>

      </article>


      <!-- ECONOMÍA Y NEGOCIOS -->

      <article class="news-card">

        <a class="news-card-image-link"
           href="{{ '/economia/' | relative_url }}">

          <img
            class="news-card-image"
            src="{{ '/assets/img/economia-comercio.jpg' | relative_url }}"
            alt="Comercio y actividad económica."
            loading="lazy">

        </a>

        <div class="news-card-content">

          <h3 class="news-card-title">
            <a href="{{ '/economia/' | relative_url }}">
              Economía y negocios
            </a>
          </h3>

          <p class="news-card-description">
            Comercio, inversiones, actividad empresarial,
            finanzas, diversificación económica y oportunidades
            de desarrollo.
          </p>

          <a class="news-card-link"
             href="{{ '/economia/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>

        </div>

      </article>


      <!-- POLÍTICA Y GESTIÓN PÚBLICA -->

      <article class="news-card">

        <a class="news-card-image-link"
           href="{{ '/analisis/' | relative_url }}">

          <img
            class="news-card-image"
            src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}"
            alt="Edificio institucional de arquitectura contemporánea."
            loading="lazy">

        </a>

        <div class="news-card-content">

          <h3 class="news-card-title">
            <a href="{{ '/analisis/' | relative_url }}">
              Política y gestión pública
            </a>
          </h3>

          <p class="news-card-description">
            Instituciones, políticas públicas, gestión
            gubernamental, evaluación de resultados y alternativas.
          </p>

          <a class="news-card-link"
             href="{{ '/analisis/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>

        </div>

      </article>


      <!-- INVESTIGACIÓN Y DOCUMENTACIÓN -->

      <article class="news-card">

        <a class="news-card-image-link"
           href="{{ '/investigacion/' | relative_url }}">

          <img
            class="news-card-image"
            src="{{ '/assets/img/investigacion-documentacion.jpg' | relative_url }}"
            alt="Investigación, consulta y documentación."
            loading="lazy">

        </a>

        <div class="news-card-content">

          <h3 class="news-card-title">
            <a href="{{ '/investigacion/' | relative_url }}">
              Investigación y documentación
            </a>
          </h3>

          <p class="news-card-description">
            Investigaciones, informes, documentos, antecedentes
            y materiales de consulta sobre Guinea Ecuatorial
            y su entorno.
          </p>

          <a class="news-card-link"
             href="{{ '/investigacion/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>

        </div>

      </article>


      <!-- TECNOLOGÍA Y TRANSFORMACIÓN DIGITAL -->

      <article class="news-card">

        <a class="news-card-image-link"
           href="{{ '/tecnologia/' | relative_url }}">

          <img
            class="news-card-image"
            src="{{ '/assets/img/tecnologia-innovacion.jpg' | relative_url }}"
            alt="Tecnología, innovación y transformación digital."
            loading="lazy">

        </a>

        <div class="news-card-content">

          <h3 class="news-card-title">
            <a href="{{ '/tecnologia/' | relative_url }}">
              Tecnología y transformación digital
            </a>
          </h3>

          <p class="news-card-description">
            Innovación, inteligencia artificial, economía digital,
            infraestructuras tecnológicas y transformación institucional.
          </p>

          <a class="news-card-link"
             href="{{ '/tecnologia/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>

        </div>

      </article>

    </div>

  </section>

  <hr class="news-divider">


  <!-- 06. BIBLIOTECA Y PERSPECTIVA EDITORIAL -->

  <section class="news-section">

    <div class="news-grid-two">

      <!-- BIBLIOTECA -->

      <article class="news-card">

        <a class="news-card-image-link"
           href="{{ '/biblioteca/' | relative_url }}">

          <img
            class="news-card-image"
            src="{{ '/assets/img/investigacion-documentacion.jpg' | relative_url }}"
            alt="Materiales de consulta e investigación."
            loading="lazy">

        </a>

        <div class="news-card-content">

          <h2 class="news-card-title">
            Biblioteca
          </h2>

          <p class="news-card-description">
            Libros, ensayos, documentos y materiales de consulta
            para el conocimiento y la investigación.
          </p>

          <a class="news-card-link"
             href="{{ '/biblioteca/' | relative_url }}">
            ACCEDER A LA BIBLIOTECA →
          </a>

        </div>

      </article>


      <!-- PERSPECTIVA EDITORIAL -->

      <article class="news-card">

        <div class="news-card-content">

          <h2 class="news-card-title">
            Nuestra perspectiva
          </h2>

          <blockquote>
            <strong>
              El Gobierno es objeto de evaluación por razón de sus
              responsabilidades públicas; Guinea Ecuatorial es el
              objeto de nuestro compromiso.
            </strong>
          </blockquote>

          <p class="news-card-description">
            Trabajamos desde una infraestructura intelectual y
            editorial propia, con independencia de criterio y
            vocación de contribuir al conocimiento y al desarrollo nacional.
          </p>

          <a class="news-card-link"
             href="{{ '/sobre-el-medio/' | relative_url }}">
            CONOCE NUESTRA IDENTIDAD EDITORIAL Y NUESTROS PRINCIPIOS →
          </a>

        </div>

      </article>

    </div>

  </section>

</div>


<hr class="news-divider">

<p style="text-align: center;">
  <strong>Noticias de Guinea Ecuatorial™</strong><br>
  <em>Información. Análisis. Investigación. Documentación.</em>
</p>
