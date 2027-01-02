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
          src="{{ '/assets/img/%C3%81FRICA%20Y%20EL%20MUNDO.png' | relative_url }}"
          alt="África y su conexión con el mundo. Imagen editorial ilustrativa."
          loading="eager">
      </div>

      <div class="news-feature-content">
        <div class="news-feature-label">INFORMACIÓN CONTINENTAL</div>
        <h2 class="news-feature-title">África: actualidad, transformación y futuro continental</h2>
        <p class="news-feature-description">
          Política, integración, economía, comercio, instituciones,
          sociedad y tecnología. Una mirada amplia a los procesos
          que determinan el presente y el futuro de África.
        </p>
        <p class="news-feature-caption">Imagen editorial ilustrativa.</p>
      </div>
    </div>
  </section>

  <!-- 02. NOTICIA PRINCIPAL -->

  {% assign africa_posts = site.posts | where_exp: "post", "post.section contains 'africa-'" | sort: "date" | reverse %}
  {% assign africa_featured = africa_posts | where: "featured", true %}
  {% assign africa_lead = africa_featured | first | default: africa_posts.first %}

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Noticia principal</h2>
    </div>

    {% if africa_lead %}
      <article id="africa-noticia-principal" class="news-feature" style="display:flex !important;flex-direction:column !important;align-items:center !important;width:100% !important;max-width:1200px !important;margin:28px auto 56px !important;padding:0 0 36px !important;gap:0 !important;">
        <a class="news-feature-image-link" href="{{ africa_lead.url | relative_url }}" style="display:block !important;float:none !important;width:100% !important;max-width:1200px !important;height:auto !important;margin:0 auto 28px !important;overflow:hidden !important;line-height:0 !important;">
          {% if africa_lead.image and africa_lead.image != "" %}
            <img
              class="news-feature-image"
              style="display:block !important;width:100% !important;max-width:1200px !important;height:auto !important;max-height:675px !important;aspect-ratio:16 / 9 !important;object-fit:cover !important;object-position:50% 50% !important;margin:0 auto !important;"
              src="{{ africa_lead.image | relative_url }}"
              alt="{{ africa_lead.image_alt | default: africa_lead.title }}"
              loading="eager" fetchpriority="high">
          {% else %}
            <img
              class="news-feature-image"
              style="display:block !important;width:100% !important;max-width:1200px !important;height:auto !important;max-height:675px !important;aspect-ratio:16 / 9 !important;object-fit:cover !important;object-position:50% 50% !important;margin:0 auto !important;"
              src="{{ '/assets/img/%C3%81FRICA%20Y%20EL%20MUNDO.png' | relative_url }}"
              alt="Imagen ilustrativa de África."
              loading="eager" fetchpriority="high">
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
            <a href="{{ africa_lead.url | relative_url }}">{{ africa_lead.title }}</a>
          </h2>
          <p class="news-feature-description">
            {{ africa_lead.subtitle | default: africa_lead.excerpt | strip_html | truncate: 240 }}
          </p>
          <a class="news-feature-button" href="{{ africa_lead.url | relative_url }}">
            LEER LA PUBLICACIÓN COMPLETA →
          </a>
        </div>
      </article>
    {% else %}
      <div class="news-card">
        <div class="news-card-content">
          <div class="news-feature-label">ESPACIO EDITORIAL</div>
          <h3 class="news-card-title">La actualidad africana, en seguimiento</h3>
          <p class="news-card-description">
            Este espacio destacará las principales noticias,
            acontecimientos y procesos del continente a medida
            que sean investigados, verificados y publicados
            por nuestra redacción.
          </p>
          <p class="news-card-author">
            No hay todavía una noticia principal publicada en esta sección.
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

    {% assign africa_regular_posts = africa_posts | where_exp: "post", "post.featured != true" | where_exp: "post", "post.url != africa_lead.url" %}

    {% if africa_regular_posts.size > 0 %}
      <div class="news-grid">
        {% for post in africa_regular_posts limit:5 %}
          <article class="news-card">
            <a class="news-card-image-link" href="{{ post.url | relative_url }}">
              {% if post.image and post.image != "" %}
                <img
                  class="news-card-image"
                  src="{{ post.image | relative_url }}"
                  alt="{{ post.image_alt | default: post.title }}"
                  loading="lazy">
              {% endif %}
            </a>

            <div class="news-card-content">
              <div class="news-card-meta">
                <span class="news-card-type">
                  {{ post.content_type | default: "ACTUALIDAD" }}
                </span>
                <span>{{ post.date | date: "%d/%m/%Y" }}</span>
              </div>

              <h3 class="news-card-title">
                <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
              </h3>

              <p class="news-card-description">
                {{ post.subtitle | default: post.excerpt | strip_html | truncate: 150 }}
              </p>

              <a class="news-card-link" href="{{ post.url | relative_url }}">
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

  <!-- 04. SECCIONES PRINCIPALES DE ÁFRICA -->

  <section class="news-section" id="secciones-principales-africa">

    <div class="news-section-heading">
      <h2>Secciones principales de África</h2>
      <p>
        Cuatro grandes áreas editoriales que organizan la cobertura
        especializada de los procesos políticos, económicos,
        institucionales y comerciales del continente.
      </p>
    </div>

    <div class="news-sections-vertical">

      <!-- 01. ECONOMÍA Y DESARROLLO -->

      <article class="news-card news-section-horizontal" id="seccion-economia-desarrollo">
        <a class="news-card-image-link" href="{{ '/africa/economia-desarrollo/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/ECONOM%C3%8DA%20Y%20DESARROLLO.png' | relative_url }}"
            alt="Economía, producción e infraestructuras africanas. Imagen ilustrativa."
            loading="lazy">
        </a>

        <div class="news-card-content">
          <div class="news-card-type">SECCIÓN PRINCIPAL 01</div>
          <h3 class="news-card-title">Economía y desarrollo</h3>
          <p class="news-card-description">
            Producción, inversión, industrialización, diversificación
            económica, infraestructuras, mercados y desarrollo
            empresarial en África.
          </p>
          <a class="news-card-link" href="{{ '/africa/economia-desarrollo/' | relative_url }}">
            ACCEDER A ECONOMÍA Y DESARROLLO →
          </a>
        </div>
      </article>

      <!-- 02. INTEGRACIÓN CONTINENTAL -->

      <article class="news-card news-section-horizontal" id="seccion-integracion">
        <a class="news-card-image-link" href="{{ '/africa/integracion/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/INTEGRACI%C3%93N%20CONTINENTAL.png' | relative_url }}"
            alt="Cooperación e integración entre países africanos. Imagen ilustrativa."
            loading="lazy">
        </a>

        <div class="news-card-content">
          <div class="news-card-type">SECCIÓN PRINCIPAL 02</div>
          <h3 class="news-card-title">Integración continental</h3>
          <p class="news-card-description">
            Unión Africana, comunidades regionales, cooperación
            entre Estados, integración económica, libre circulación
            y convergencia continental.
          </p>
          <a class="news-card-link" href="{{ '/africa/integracion/' | relative_url }}">
            ACCEDER A INTEGRACIÓN CONTINENTAL →
          </a>
        </div>
      </article>

      <!-- 03. POLÍTICA E INSTITUCIONES -->

      <article class="news-card news-section-horizontal" id="seccion-politica">
        <a class="news-card-image-link" href="{{ '/africa/politica/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/POL%C3%8DTICA%20E%20INSTITUCIONES.png' | relative_url }}"
            alt="Instituciones y arquitectura política africana. Imagen ilustrativa."
            loading="lazy">
        </a>

        <div class="news-card-content">
          <div class="news-card-type">SECCIÓN PRINCIPAL 03</div>
          <h3 class="news-card-title">Política e instituciones</h3>
          <p class="news-card-description">
            Estados, gobiernos, instituciones nacionales,
            gobernanza, administración pública y procesos
            políticos del continente.
          </p>
          <a class="news-card-link" href="{{ '/africa/politica/' | relative_url }}">
            ACCEDER A POLÍTICA E INSTITUCIONES →
          </a>
        </div>
      </article>

      <!-- 04. COMERCIO Y RELACIONES INTERNACIONALES -->

      <article class="news-card news-section-horizontal" id="seccion-relaciones-internacionales">
        <a class="news-card-image-link" href="{{ '/africa/relaciones-internacionales/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/COMERCIO%20Y%20RELACIONES%20INTERNACIONALES.png' | relative_url }}"
            alt="Comercio internacional y conexiones económicas de África. Imagen ilustrativa."
            loading="lazy">
        </a>

        <div class="news-card-content">
          <div class="news-card-type">SECCIÓN PRINCIPAL 04</div>
          <h3 class="news-card-title">Comercio y relaciones internacionales</h3>
          <p class="news-card-description">
            Diplomacia, relaciones comerciales, acuerdos
            internacionales, cooperación bilateral y multilateral
            y posicionamiento de África en la economía mundial.
          </p>
          <a class="news-card-link" href="{{ '/africa/relaciones-internacionales/' | relative_url }}">
            ACCEDER A COMERCIO Y RELACIONES INTERNACIONALES →
          </a>
        </div>
      </article>

    </div>
  </section>

  <!-- 05. ÁREAS DE COBERTURA -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Áreas de cobertura</h2>
    </div>

    <div class="news-grid">

      <!-- 01. POLÍTICA E INSTITUCIONES -->

      <article class="news-card" id="politica-e-instituciones">
        <a class="news-card-image-link" href="{{ '/africa/politica/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ 'https://commons.wikimedia.org/wiki/Special:FilePath/Parliamentbuilding.jpg?width=1280' | relative_url }}"
            alt="Arquitectura institucional africana. Imagen ilustrativa."
            loading="lazy">
        </a>
        <div class="news-card-content">
          <h3 class="news-card-title">Política e instituciones</h3>
          <p class="news-card-description">
            Gobiernos, instituciones nacionales, organizaciones
            continentales, gobernanza, administración pública
            y procesos políticos de los Estados africanos.
          </p>
          <a class="news-card-link" href="{{ '/africa/politica/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <!-- 02. INTEGRACIÓN CONTINENTAL -->

      <article class="news-card" id="integracion-continental">
        <a class="news-card-image-link" href="{{ '/africa/integracion/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ 'https://commons.wikimedia.org/wiki/Special:FilePath/00-African-union-conference-center.JPG?width=1280' | relative_url }}"
            alt="Cooperación e integración entre países africanos. Imagen ilustrativa."
            loading="lazy">
        </a>
        <div class="news-card-content">
          <h3 class="news-card-title">Integración continental</h3>
          <p class="news-card-description">
            Unión Africana, integración regional, cooperación
            entre Estados, libre circulación, mercados comunes
            y proyectos de convergencia continental.
          </p>
          <a class="news-card-link" href="{{ '/africa/integracion/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <!-- 03. ECONOMÍA Y DESARROLLO -->

      <article class="news-card" id="economia-y-desarrollo">
        <a class="news-card-image-link" href="{{ '/africa/economia-desarrollo/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ 'https://commons.wikimedia.org/wiki/Special:FilePath/Port_of_Djibouti.jpg?width=1280' | relative_url }}"
            alt="Infraestructuras y actividad económica africana. Imagen ilustrativa."
            loading="lazy">
        </a>
        <div class="news-card-content">
          <h3 class="news-card-title">Economía y desarrollo</h3>
          <p class="news-card-description">
            Crecimiento económico, diversificación productiva,
            industrialización, comercio, inversiones,
            infraestructuras y desarrollo empresarial.
          </p>
          <a class="news-card-link" href="{{ '/africa/economia-desarrollo/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <!-- 04. COMERCIO Y RELACIONES INTERNACIONALES -->

      <article class="news-card" id="comercio-relaciones-internacionales">
        <a class="news-card-image-link" href="{{ '/africa/relaciones-internacionales/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ 'https://commons.wikimedia.org/wiki/Special:FilePath/2010-12-14_Morocco_Agadir_fishing_port_shipyard_1.jpg?width=1280' | relative_url }}"
            alt="Puerto comercial y conexiones internacionales. Imagen ilustrativa."
            loading="lazy">
        </a>
        <div class="news-card-content">
          <h3 class="news-card-title">Comercio y relaciones internacionales</h3>
          <p class="news-card-description">
            Relaciones comerciales, acuerdos económicos,
            cooperación bilateral y multilateral y participación
            de África en la economía mundial.
          </p>
          <a class="news-card-link" href="{{ '/africa/relaciones-internacionales/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <!-- 05. RECURSOS NATURALES -->

      <article class="news-card" id="recursos-naturales">
        <a class="news-card-image-link" href="#recursos-naturales">
          <img
            class="news-card-image"
            src="{{ '/assets/img/RECURSOS%20NATURALES%20Y%20SOBERAN%C3%8DA%20ECON%C3%93MICA.png' | relative_url }}"
            alt="Recursos naturales y transformación productiva africana. Imagen ilustrativa."
            loading="lazy">
        </a>
        <div class="news-card-content">
          <h3 class="news-card-title">Recursos naturales y soberanía económica</h3>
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

      <!-- 06. SOCIEDAD, JUVENTUD Y POBLACIÓN -->

      <article class="news-card" id="sociedad-juventud-poblacion">
        <a class="news-card-image-link" href="#sociedad-juventud-poblacion">
          <img
            class="news-card-image"
            src="{{ '/assets/img/SOCIEDAD%2C%20JUVENTUD%20Y%20POBLACI%C3%93N.png' | relative_url }}"
            alt="Juventud y sociedad africana contemporánea. Imagen ilustrativa."
            loading="lazy">
        </a>
        <div class="news-card-content">
          <h3 class="news-card-title">Sociedad, juventud y población</h3>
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

      <!-- 07. CIENCIA, TECNOLOGÍA E INNOVACIÓN -->

      <article class="news-card" id="ciencia-tecnologia-innovacion">
        <a class="news-card-image-link" href="#ciencia-tecnologia-innovacion">
          <img
            class="news-card-image"
            src="{{ '/assets/img/CIENCIA%2C%20TECNOLOG%C3%8DA%20E%20INNOVACI%C3%93N.png' | relative_url }}"
            alt="Investigación científica e innovación tecnológica africana. Imagen ilustrativa."
            loading="lazy">
        </a>
        <div class="news-card-content">
          <h3 class="news-card-title">Ciencia, tecnología e innovación</h3>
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

      <!-- 08. SEGURIDAD, PAZ Y ESTABILIDAD -->

      <article class="news-card" id="seguridad-paz-estabilidad">
        <a class="news-card-image-link" href="#seguridad-paz-estabilidad">
          <img
            class="news-card-image"
            src="{{ '/assets/img/SEGURIDAD%2C%20PAZ%20Y%20ESTABILIDAD.png' | relative_url }}"
            alt="Diálogo y cooperación institucional por la paz en África. Imagen ilustrativa."
            loading="lazy">
        </a>
        <div class="news-card-content">
          <h3 class="news-card-title">Seguridad, paz y estabilidad</h3>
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

      <!-- 09. ÁFRICA Y EL MUNDO -->

      <article class="news-card" id="africa-y-el-mundo">
        <a class="news-card-image-link" href="#africa-y-el-mundo">
          <img
            class="news-card-image"
            src="{{ 'https://commons.wikimedia.org/wiki/Special:FilePath/UNflags.jpg?width=1280' | relative_url }}"
            alt="África y sus relaciones internacionales. Imagen ilustrativa."
            loading="lazy">
        </a>
        <div class="news-card-content">
          <h3 class="news-card-title">África y el mundo</h3>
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

  <!-- 06. ANÁLISIS E INVESTIGACIÓN -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Análisis e investigación</h2>
    </div>

    <div class="news-grid-two">

      <article class="news-card" id="analisis-africa">
        <a class="news-card-image-link" href="#analisis-africa">
          <img
            class="news-card-image"
            src="{{ '/assets/img/AN%C3%81LISIS%20E%20INVESTIGACI%C3%93N.png' | relative_url }}"
            alt="Investigadores analizando información sobre África. Imagen ilustrativa."
            loading="lazy">
        </a>
        <div class="news-card-content">
          <div class="news-card-type">ANÁLISIS</div>
          <h3 class="news-card-title">Más allá de la actualidad</h3>
          <p class="news-card-description">
            Análisis de los procesos políticos, económicos,
            institucionales y sociales que influyen en
            la evolución de África.
          </p>
          <a class="news-card-link" href="#analisis-africa">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

      <article class="news-card" id="investigacion-africa">
        <a class="news-card-image-link" href="#investigacion-africa">
          <img
            class="news-card-image"
            src="{{ '/assets/img/DOCUMENTACI%C3%93N%20Y%20CONOCIMIENTO.png' | relative_url }}"
            alt="Biblioteca y centro de documentación africano. Imagen ilustrativa."
            loading="lazy">
        </a>
        <div class="news-card-content">
          <div class="news-card-type">INVESTIGACIÓN</div>
          <h3 class="news-card-title">Documentación y conocimiento</h3>
          <p class="news-card-description">
            Informes, investigaciones, documentos, antecedentes
            y materiales que permiten contextualizar los
            acontecimientos y comprender sus implicaciones.
          </p>
          <a class="news-card-link" href="#investigacion-africa">
            ACCEDER A LA SECCIÓN →
          </a>
        </div>
      </article>

    </div>
  </section>

  <!-- 07. MULTIMEDIA -->

  <section class="news-section" id="multimedia-africa">
    <div class="news-section-heading">
      <h2>África en imágenes y vídeos</h2>
    </div>

    <div class="news-card">
      <a class="news-card-image-link" href="#multimedia-africa">
        <img
          class="news-card-image"
          src="{{ '/assets/img/%C3%81FRICA%20EN%20IM%C3%81GENES%20Y%20V%C3%8DDEOS.png' | relative_url }}"
          alt="Producción audiovisual y periodismo en África. Imagen ilustrativa."
          loading="lazy">
      </a>
      <div class="news-card-content">
        <h3 class="news-card-title">Reportajes audiovisuales y fotogalerías</h3>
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
        <a class="news-card-link" href="#multimedia-africa">
          ACCEDER A LA SECCIÓN →
        </a>
      </div>
    </div>
  </section>

  <!-- 08. PERSPECTIVA CONTINENTAL -->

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

  <!-- 09. ARCHIVO PERIODÍSTICO -->

  <section class="news-section" id="archivo-africa">
    <div class="news-section-heading">
      <h2>Archivo periodístico</h2>
    </div>

    <div class="news-card">
      <a class="news-card-image-link" href="#archivo-africa">
        <img
          class="news-card-image"
          src="{{ '/assets/img/ARCHIVO%20PERIOD%C3%8DSTICO.png' | relative_url }}"
          alt="Archivo digital y hemeroteca periodística. Imagen ilustrativa."
          loading="lazy">
      </a>
      <div class="news-card-content">
        <h3 class="news-card-title">Publicaciones sobre África</h3>
        <p class="news-card-description">
          Noticias, análisis, investigaciones y documentos
          organizados para facilitar la consulta y el seguimiento
          de los acontecimientos del continente.
        </p>
        <p class="news-card-author">
          El archivo se ampliará con cada nueva publicación
          clasificada en esta sección.
        </p>
        <a class="news-card-link" href="#archivo-africa">
          ACCEDER A LA SECCIÓN →
        </a>
      </div>
    </div>
  </section>


  <!-- ARTÍCULOS PUBLICADOS, ORGANIZADOS POR APARTADO -->
  <section class="news-section"><div class="news-section-heading"><h2>Artículos de cada apartado</h2></div></section>
  {% include section-articles.html section="africa-economia" title="Economía y desarrollo" hide_images=true %}
  {% include section-articles.html section="africa-integracion" title="Integración continental" hide_images=true %}
  {% include section-articles.html section="africa-politica" title="Política e instituciones" hide_images=true %}
  {% include section-articles.html section="africa-relaciones-internacionales" title="Comercio y relaciones internacionales" hide_images=true %}
</div>
