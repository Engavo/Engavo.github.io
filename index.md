---
layout: page
title: "Noticias de Guinea Ecuatorial™"
subtitle: "Información, análisis, investigación y documentación sobre Guinea Ecuatorial, África y el mundo."
---

<div class="news-container">

  <!-- PRESENTACIÓN EDITORIAL -->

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

  <!-- NOTICIA DESTACADA -->

  {% assign featured_post = site.posts.first %}

  {% if featured_post %}

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Publicación destacada</h2>
    </div>

    <section class="news-feature" style="grid-template-columns: minmax(0, 1fr);">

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

        <a class="news-feature-button" href="{{ featured_post.url | relative_url }}">
          LEER LA PUBLICACIÓN COMPLETA →
        </a>

      </div>

    </section>

  </section>

  {% endif %}

  <hr class="news-divider">

  <!-- ÚLTIMAS PUBLICACIONES -->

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

  <!-- ÁREAS DE COBERTURA -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Áreas de cobertura</h2>
    </div>

    <div class="news-grid">

      <article class="news-card">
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
          <a class="news-card-link" href="{{ '/guinea-ecuatorial/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">
            <a href="{{ '/africa/' | relative_url }}">
              África
            </a>
          </h3>
          <p class="news-card-description">
            Política africana, integración continental,
            relaciones entre Estados, desarrollo, cooperación
            y soberanía.
          </p>
          <a class="news-card-link" href="{{ '/africa/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card">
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
          <a class="news-card-link" href="{{ '/economia/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card">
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
          <a class="news-card-link" href="{{ '/analisis/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">
            Investigación y documentación
          </h3>
          <p class="news-card-description">
            Investigaciones, informes, documentos, antecedentes
            y materiales de consulta sobre Guinea Ecuatorial
            y su entorno.
          </p>
        </div>
      </article>

      <article class="news-card">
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
          <a class="news-card-link" href="{{ '/tecnologia/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

    </div>

  </section>

  <hr class="news-divider">

  <!-- BIBLIOTECA -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Biblioteca</h2>
    </div>

    <p>
      Libros, ensayos, documentos y materiales de consulta
      para el conocimiento y la investigación.
    </p>

    <a class="news-feature-button" href="{{ '/biblioteca/' | relative_url }}">
      ACCEDER A LA BIBLIOTECA →
    </a>

  </section>

  <hr class="news-divider">

  <!-- PERSPECTIVA EDITORIAL -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Nuestra perspectiva</h2>
    </div>

    <blockquote>
      <strong>
        El Gobierno es objeto de evaluación por razón de sus
        responsabilidades públicas; Guinea Ecuatorial es el objeto
        de nuestro compromiso.
      </strong>
    </blockquote>

    <p>
      Trabajamos desde una infraestructura intelectual y editorial
      propia, con independencia de criterio y vocación de contribuir
      al conocimiento y al desarrollo nacional.
    </p>

    <a class="news-card-link" href="{{ '/sobre-el-medio/' | relative_url }}">
      CONOCE NUESTRA IDENTIDAD EDITORIAL Y NUESTROS PRINCIPIOS →
    </a>

  </section>

</div>

<hr class="news-divider">

<p style="text-align: center;">
  <strong>Noticias de Guinea Ecuatorial™</strong><br>
  <em>Información. Análisis. Investigación. Documentación.</em>
</p>
