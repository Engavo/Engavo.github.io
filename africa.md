---
layout: page
title: África
subtitle: Actualidad, política, economía, integración y transformación continental.
permalink: /africa/
---

<div class="news-container">

  <!-- 01. APERTURA EDITORIAL -->

  <section class="news-section">

    <div class="news-feature">

      <div class="news-feature-image-link">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/africa-vida-urbana.jpg' | relative_url }}"
          alt="Entorno urbano africano. Imagen ilustrativa."
          loading="eager">
      </div>

      <div class="news-feature-content">

        <div class="news-feature-label">
          INFORMACIÓN CONTINENTAL
        </div>

        <h2 class="news-feature-title">
          África: actualidad, transformación y futuro continental
        </h2>

        <p class="news-feature-description">
          Política, integración, economía, comercio, instituciones,
          sociedad y tecnología. Una mirada amplia a los procesos
          que determinan el presente y el futuro de África.
        </p>

        <p class="news-feature-caption">
          Imagen ilustrativa. No corresponde a un acontecimiento
          documental específico.
        </p>

      </div>

    </div>

  </section>


  <!-- 02. NOTICIA PRINCIPAL -->

  {% assign africa_posts = site.posts | where: "section", "africa" %}
  {% assign africa_featured = africa_posts | where: "featured", true %}
  {% assign africa_lead = africa_featured | first %}

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Noticia principal</h2>
    </div>

    {% if africa_lead %}

      <article class="news-feature">

        <a class="news-feature-image-link"
           href="{{ africa_lead.url | relative_url }}">

          {% if africa_lead.image and africa_lead.image != "" %}

            <img
              class="news-feature-image"
              src="{{ africa_lead.image | relative_url }}"
              alt="{{ africa_lead.image_alt | default: africa_lead.title }}"
              loading="lazy">

          {% else %}

            <img
              class="news-feature-image"
              src="{{ '/assets/img/africa-vida-urbana.jpg' | relative_url }}"
              alt="Imagen ilustrativa de África."
              loading="lazy">

          {% endif %}

        </a>

        <div class="news-feature-content">

          <div class="news-feature-label">
            {{ africa_lead.content_type | default: "ACTUALIDAD" }}
          </div>

          <div class="news-feature-date">
            {{ africa_lead.date | date: "%d/%m/%Y" }}
          </div>

          <h2 class="news-feature-title">
            <a href="{{ africa_lead.url | relative_url }}">
              {{ africa_lead.title }}
            </a>
          </h2>

          <p class="news-feature-description">
            {{ africa_lead.subtitle | default: africa_lead.excerpt | strip_html | truncate: 240 }}
          </p>

          <a class="news-feature-button"
             href="{{ africa_lead.url | relative_url }}">
            LEER LA PUBLICACIÓN COMPLETA →
          </a>

        </div>

      </article>

    {% else %}

      <div class="news-card">
        <div class="news-card-content">

          <div class="news-feature-label">
            ESPACIO EDITORIAL
          </div>

          <h3 class="news-card-title">
            La actualidad africana, en seguimiento
          </h3>

          <p class="news-card-description">
            Este espacio destacará las principales noticias,
            acontecimientos y procesos del continente a medida
            que sean investigados, verificados y publicados
            por nuestra redacción.
          </p>

          <p class="news-card-author">
            No hay todavía una noticia principal publicada
            en esta sección.
          </p>

        </div>
      </div>

    {% endif %}

  </section>


  <!-- 03. ACTUALIDAD Y PUBLICACIONES -->

  <section class="news-section" id="publicaciones">

    <div class="news-section-heading">
      <h2>Actualidad africana</h2>
    </div>

    {% assign africa_regular_posts = africa_posts | where_exp: "post", "post.featured != true" %}

    {% if africa_regular_posts.size > 0 %}

      <div class="news-grid">

        {% for post in africa_regular_posts limit:6 %}

          <article class="news-card">

            <a class="news-card-image-link"
               href="{{ post.url | relative_url }}">

              {% if post.image and post.image != "" %}

                <img
                  class="news-card-image"
                  src="{{ post.image | relative_url }}"
                  alt="{{ post.image_alt | default: post.title }}"
                  loading="lazy">

              {% else %}

                <img
                  class="news-card-image"
                  src="{{ '/assets/img/africa-vida-urbana.jpg' | relative_url }}"
                  alt="Imagen ilustrativa de África."
                  loading="lazy">

              {% endif %}

            </a>

            <div class="news-card-content">

              <div class="news-card-meta">
                <span class="news-card-type">
                  {{ post.content_type | default: "ACTUALIDAD" }}
                </span>
                <span>
                  {{ post.date | date: "%d/%m/%Y" }}
                </span>
              </div>

              <h3 class="news-card-title">
                <a href="{{ post.url | relative_url }}">
                  {{ post.title }}
                </a>
              </h3>

              <p class="news-card-description">
                {{ post.subtitle | default: post.excerpt | strip_html | truncate: 150 }}
              </p>

              <a class="news-card-link"
                 href="{{ post.url | relative_url }}">
                LEER PUBLICACIÓN →
              </a>

            </div>

          </article>

        {% endfor %}

      </div>

    {% else %}

      <div class="news-card">
        <div class="news-card-content">

          <h3 class="news-card-title">
            Próximamente: información y noticias del continente
          </h3>

          <p class="news-card-description">
            Aquí aparecerán las publicaciones de actualidad,
            información institucional, economía, sociedad y
            acontecimientos relevantes de los países africanos.
          </p>

          <p class="news-card-author">
            Las noticias se incorporarán una vez documentadas
            y verificadas editorialmente.
          </p>

        </div>
      </div>

    {% endif %}

  </section>


  <!-- 04. ÁREAS DE COBERTURA -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Áreas de cobertura</h2>
    </div>

    <div class="news-grid">

      <article class="news-card" id="politica-e-instituciones">
        <div class="news-card-content">
          <h3 class="news-card-title">
            Política e instituciones
          </h3>
          <p class="news-card-description">
            Gobiernos, instituciones nacionales, organizaciones
            continentales, gobernanza, administración pública
            y procesos políticos de los Estados africanos.
          </p>
          <a class="news-card-link" href="#politica-e-instituciones">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card" id="integracion-continental">
        <div class="news-card-content">
          <h3 class="news-card-title">
            Integración continental
          </h3>
          <p class="news-card-description">
            Unión Africana, integración regional, cooperación
            entre Estados, libre circulación, mercados comunes
            y proyectos de convergencia continental.
          </p>
          <a class="news-card-link" href="#integracion-continental">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card" id="economia-y-desarrollo">
        <div class="news-card-content">
          <h3 class="news-card-title">
            Economía y desarrollo
          </h3>
          <p class="news-card-description">
            Crecimiento económico, diversificación productiva,
            industrialización, comercio, inversiones,
            infraestructuras y desarrollo empresarial.
          </p>
          <a class="news-card-link" href="#economia-y-desarrollo">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card" id="comercio-relaciones-internacionales">
        <div class="news-card-content">
          <h3 class="news-card-title">
            Comercio y relaciones internacionales
          </h3>
          <p class="news-card-description">
            Relaciones comerciales, acuerdos económicos,
            cooperación bilateral y multilateral y participación
            de África en la economía mundial.
          </p>
          <a class="news-card-link" href="#comercio-relaciones-internacionales">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card" id="recursos-naturales">
        <div class="news-card-content">
          <h3 class="news-card-title">
            Recursos naturales y soberanía económica
          </h3>
          <p class="news-card-description">
            Energía, minería, agricultura, materias primas,
            transformación industrial y generación de valor
            dentro de las economías africanas.
          </p>
          <a class="news-card-link" href="#recursos-naturales">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card" id="sociedad-juventud-poblacion">
        <div class="news-card-content">
          <h3 class="news-card-title">
            Sociedad, juventud y población
          </h3>
          <p class="news-card-description">
            Demografía, educación, empleo, movilidad, cultura,
            condiciones de vida y participación de las
            nuevas generaciones.
          </p>
          <a class="news-card-link" href="#sociedad-juventud-poblacion">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card" id="ciencia-tecnologia-innovacion">
        <div class="news-card-content">
          <h3 class="news-card-title">
            Ciencia, tecnología e innovación
          </h3>
          <p class="news-card-description">
            Inteligencia artificial, transformación digital,
            telecomunicaciones, investigación científica,
            emprendimiento e infraestructuras tecnológicas.
          </p>
          <a class="news-card-link" href="#ciencia-tecnologia-innovacion">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card" id="seguridad-paz-estabilidad">
        <div class="news-card-content">
          <h3 class="news-card-title">
            Seguridad, paz y estabilidad
          </h3>
          <p class="news-card-description">
            Procesos de paz, cooperación regional, estabilidad
            institucional, prevención de conflictos y
            resolución de controversias.
          </p>
          <a class="news-card-link" href="#seguridad-paz-estabilidad">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card" id="africa-y-el-mundo">
        <div class="news-card-content">
          <h3 class="news-card-title">
            África y el mundo
          </h3>
          <p class="news-card-description">
            Relaciones con Europa, Asia y América, diplomacia,
            inversiones, cooperación internacional y
            posicionamiento geopolítico del continente.
          </p>
          <a class="news-card-link" href="#africa-y-el-mundo">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

    </div>

  </section>


  <!-- 05. ANÁLISIS Y PERSPECTIVA CONTINENTAL -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Análisis e investigación</h2>
    </div>

    <div class="news-grid-two">

      <article class="news-card">
        <div class="news-card-content">

          <div class="news-card-type">
            ANÁLISIS
          </div>

          <h3 class="news-card-title">
            Más allá de la actualidad
          </h3>

          <p class="news-card-description">
            Análisis de los procesos políticos, económicos,
            institucionales y sociales que influyen en
            la evolución de África.
          </p>

        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">

          <div class="news-card-type">
            INVESTIGACIÓN
          </div>

          <h3 class="news-card-title">
            Documentación y conocimiento
          </h3>

          <p class="news-card-description">
            Informes, investigaciones, documentos, antecedentes
            y materiales que permiten contextualizar los
            acontecimientos y comprender sus implicaciones.
          </p>

        </div>
      </article>

    </div>

  </section>


  <!-- 06. MULTIMEDIA -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>África en imágenes y vídeos</h2>
    </div>

    <div class="news-card">
      <div class="news-card-content">

        <h3 class="news-card-title">
          Reportajes audiovisuales y fotogalerías
        </h3>

        <p class="news-card-description">
          Este espacio estará dedicado a reportajes fotográficos,
          entrevistas, vídeos, testimonios y documentación
          audiovisual sobre los acontecimientos y realidades
          del continente africano.
        </p>

        <p class="news-card-author">
          Se incorporarán materiales con identificación
          de autoría, fecha, procedencia y contexto.
        </p>

      </div>
    </div>

  </section>


  <!-- 07. PERSPECTIVA CONTINENTAL -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Perspectiva continental</h2>
    </div>

    <div class="news-article-body">

      <p>
        El desarrollo de África no depende únicamente de sus
        recursos naturales o de su potencial demográfico.
        También está relacionado con la capacidad de sus Estados
        para desarrollar instituciones eficaces, ampliar sus
        estructuras productivas, fortalecer sus mercados
        y generar conocimiento.
      </p>

      <p>
        La integración continental debe traducirse en
        oportunidades económicas, infraestructuras compartidas,
        cooperación efectiva y una mayor capacidad de
        participación en las decisiones que afectan
        al futuro del continente.
      </p>

      <blockquote>
        África necesita ser comprendida no solamente como objeto
        de análisis internacional, sino también como protagonista
        de sus propias transformaciones.
      </blockquote>

    </div>

  </section>


  <!-- 08. ARCHIVO PERIODÍSTICO -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Archivo periodístico</h2>
    </div>

    <div class="news-card">
      <div class="news-card-content">

        <h3 class="news-card-title">
          Publicaciones sobre África
        </h3>

        <p class="news-card-description">
          Noticias, análisis, investigaciones y documentos
          organizados para facilitar la consulta y el seguimiento
          de los acontecimientos del continente.
        </p>

        <p class="news-card-author">
          El archivo se ampliará con cada nueva publicación
          clasificada en esta sección.
        </p>

      </div>
    </div>

  </section>

</div>
