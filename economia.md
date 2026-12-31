---
layout: page
title: Economía
subtitle: Actividad económica, comercio, inversiones, empresas, finanzas y diversificación productiva.
permalink: /economia/
---

{% assign economia_posts = site.posts | where_exp: "post", "post.section contains 'economia-'" | sort: "date" | reverse %}
{% assign economia_destacada = economia_posts | where: "featured", true | first %}
{% if economia_destacada == nil %}
  {% assign economia_destacada = economia_posts | first %}
{% endif %}
{% assign economia_posts_restantes = economia_posts | where_exp: "post", "post.url != economia_destacada.url" %}

<div class="news-container">

  <!-- 01. PORTADA ECONÓMICA Y PUBLICACIÓN DESTACADA -->

  <section class="news-section economy-main-feature">

    <div class="news-section-heading">
      <h2>Actualidad económica</h2>
    </div>

    {% if economia_destacada %}

      <!-- IMAGEN PRINCIPAL CENTRADA Y A TODO EL ANCHO -->

      <div style="width:100%; max-width:1200px; margin:0 auto 28px auto; text-align:center;">

        <a href="{{ economia_destacada.url | relative_url }}" style="display:block; width:100%;">

          {% if economia_destacada.image and economia_destacada.image != "" %}

            <img
              src="{{ economia_destacada.image | relative_url }}"
              alt="{{ economia_destacada.image_alt | default: economia_destacada.title }}"
              style="display:block; width:100%; max-width:1200px; height:auto; aspect-ratio:16 / 9; object-fit:cover; object-position:center; margin:0 auto;"
              loading="eager"
              fetchpriority="high">

          {% else %}

            <img
              src="{{ '/assets/img/guinea-ecuatorial-economia-diversificada-portada.png' | relative_url }}"
              alt="Transformación de los recursos naturales en una economía productiva y diversificada en Guinea Ecuatorial"
              style="display:block; width:100%; max-width:1200px; height:auto; aspect-ratio:16 / 9; object-fit:cover; object-position:center; margin:0 auto;"
              loading="eager"
              fetchpriority="high">

          {% endif %}

        </a>

      </div>

      <!-- TITULAR, FECHA Y ENTRADILLA -->

      <div class="news-feature-content" style="max-width:1050px; margin:0 auto;">

        <div class="news-feature-label">
          ECONOMÍA · DIVERSIFICACIÓN PRODUCTIVA
        </div>

        <div class="news-feature-date">
          {{ economia_destacada.date | date: "%d/%m/%Y" }}
        </div>

        <h1 class="news-feature-title">
          <a href="{{ economia_destacada.url | relative_url }}">
            {{ economia_destacada.title }}
          </a>
        </h1>

        {% if economia_destacada.subtitle %}

          <p class="news-feature-description">
            {{ economia_destacada.subtitle }}
          </p>

        {% elsif economia_destacada.excerpt %}

          <p class="news-feature-description">
            {{ economia_destacada.excerpt | strip_html | truncate: 250 }}
          </p>

        {% endif %}

        <a class="news-feature-button" href="{{ economia_destacada.url | relative_url }}">
          LEER ARTÍCULO COMPLETO →
        </a>

      </div>

    {% else %}

      <!-- PORTADA EDITORIAL SIN PUBLICACIONES -->

      <div style="width:100%; max-width:1200px; margin:0 auto 28px auto;">

        <img
          src="{{ '/assets/img/guinea-ecuatorial-economia-diversificada-portada.png' | relative_url }}"
          alt="Economía, producción y diversificación económica de Guinea Ecuatorial"
          style="display:block; width:100%; height:auto; aspect-ratio:16 / 9; object-fit:cover; object-position:center; margin:0 auto;"
          loading="eager">

      </div>

      <div class="news-feature-content">

        <div class="news-feature-label">
          ECONOMÍA · EMPRESAS · DESARROLLO
        </div>

        <h2 class="news-feature-title">
          Economía, producción y transformación: las bases del desarrollo.
        </h2>

        <p class="news-feature-description">
          Información, análisis e investigación sobre la actividad económica de Guinea Ecuatorial, África y el mundo. Una mirada a los mercados, el comercio, las inversiones, las empresas, las finanzas y los procesos de diversificación productiva.
        </p>

      </div>

    {% endif %}

  </section>


  <!-- 02. PRESENTACIÓN EDITORIAL -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>La economía y sus transformaciones</h2>
    </div>

    <p>
      La economía constituye uno de los principales fundamentos de la transformación y el desarrollo de Guinea Ecuatorial, de África y de las sociedades contemporáneas.
    </p>

    <p>
      Noticias de Guinea Ecuatorial™ aborda la actividad económica desde una perspectiva informativa y analítica, prestando atención a las políticas económicas, las estructuras productivas, el comercio, las inversiones, las empresas y los procesos que determinan la generación de riqueza.
    </p>

    <p>
      Esta sección reúne noticias, investigaciones, análisis y documentación sobre la economía nacional, africana e internacional.
    </p>

  </section>


  <!-- 03. SECCIONES PRINCIPALES DE ECONOMÍA -->

  <section class="news-section" id="secciones-principales-economia">

    <div class="news-section-heading">
      <h2>Secciones principales</h2>
    </div>

    <p>
      Cuatro áreas organizan la cobertura económica de Noticias de Guinea Ecuatorial™. Cada sección dispone de su propio espacio editorial, publicaciones y análisis especializados.
    </p>

    <div class="news-sections-vertical">


      <!-- COMERCIO -->

      <article class="news-card news-section-horizontal" id="seccion-comercio">

        <a class="news-card-image-link" href="{{ '/economia/comercio/' | relative_url }}">

          <img
            class="news-card-image"
            src="{{ '/assets/img/COMERCIO%20Y%20RELACIONES%20INTERNACIONALES.png' | relative_url }}"
            alt="Comercio nacional e internacional"
            loading="lazy">

        </a>

        <div class="news-card-content">

          <div class="news-card-type">01 · MERCADOS Y ACTIVIDAD COMERCIAL</div>

          <h3 class="news-card-title">
            <a href="{{ '/economia/comercio/' | relative_url }}">
              Comercio
            </a>
          </h3>

          <p class="news-card-description">
            Comercio nacional e internacional, importaciones, exportaciones, distribución, logística, mercados, acuerdos comerciales y relaciones económicas.
          </p>

          <a class="news-card-link" href="{{ '/economia/comercio/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>

        </div>

      </article>


      <!-- DIVERSIFICACIÓN -->

      <article class="news-card news-section-horizontal" id="seccion-diversificacion">

        <a class="news-card-image-link" href="{{ '/economia/diversificacion/' | relative_url }}">

          <img
            class="news-card-image"
            src="{{ '/assets/img/RECURSOS%20NATURALES%20Y%20SOBERAN%C3%8DA%20ECON%C3%93MICA.png' | relative_url }}"
            alt="Recursos naturales y diversificación económica"
            loading="lazy">

        </a>

        <div class="news-card-content">

          <div class="news-card-type">02 · PRODUCCIÓN Y TRANSFORMACIÓN</div>

          <h3 class="news-card-title">
            <a href="{{ '/economia/diversificacion/' | relative_url }}">
              Diversificación económica
            </a>
          </h3>

          <p class="news-card-description">
            Agricultura, pesca, industria, energía, minería, transformación de materias primas, turismo, servicios y nuevas actividades productivas.
          </p>

          <a class="news-card-link" href="{{ '/economia/diversificacion/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>

        </div>

      </article>


      <!-- EMPRESAS E INVERSIONES -->

      <article class="news-card news-section-horizontal" id="seccion-empresas-inversiones">

        <a class="news-card-image-link" href="{{ '/economia/empresas-inversiones/' | relative_url }}">

          <img
            class="news-card-image"
            src="{{ '/assets/img/ECONOM%C3%8DA%20Y%20DESARROLLO.png' | relative_url }}"
            alt="Empresas, inversiones y desarrollo económico"
            loading="lazy">

        </a>

        <div class="news-card-content">

          <div class="news-card-type">03 · EMPRESA E INVERSIÓN PRODUCTIVA</div>

          <h3 class="news-card-title">
            <a href="{{ '/economia/empresas-inversiones/' | relative_url }}">
              Empresas e inversiones
            </a>
          </h3>

          <p class="news-card-description">
            Actividad empresarial, emprendimiento, inversión nacional y extranjera, financiación, competitividad, pequeñas y medianas empresas y oportunidades de negocio.
          </p>

          <a class="news-card-link" href="{{ '/economia/empresas-inversiones/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>

        </div>

      </article>


      <!-- FINANZAS Y MERCADOS -->

      <article class="news-card news-section-horizontal" id="seccion-finanzas-mercados">

        <a class="news-card-image-link" href="{{ '/economia/finanzas-mercados/' | relative_url }}">

          <img
            class="news-card-image"
            src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}"
            alt="Instituciones, finanzas públicas y economía"
            loading="lazy">

        </a>

        <div class="news-card-content">

          <div class="news-card-type">04 · FINANZAS Y SISTEMA ECONÓMICO</div>

          <h3 class="news-card-title">
            <a href="{{ '/economia/finanzas-mercados/' | relative_url }}">
              Finanzas y mercados
            </a>
          </h3>

          <p class="news-card-description">
            Finanzas públicas, presupuestos, fiscalidad, deuda, banca, mercados financieros, instrumentos de financiación y sostenibilidad económica.
          </p>

          <a class="news-card-link" href="{{ '/economia/finanzas-mercados/' | relative_url }}">
            ACCEDER A LA SECCIÓN →
          </a>

        </div>

      </article>

    </div>

  </section>


  <!-- 04. ÁMBITOS DE COBERTURA -->

  <section class="news-section" id="ambitos-economia">

    <div class="news-section-heading">
      <h2>Ámbitos de cobertura económica</h2>
    </div>

    <div class="news-grid">

      <article class="news-card">
        <div class="news-card-content">
          <div class="news-card-type">01 · ECONOMÍA NACIONAL</div>
          <h3 class="news-card-title">Economía de Guinea Ecuatorial</h3>
          <p class="news-card-description">
            Evolución económica, actividad productiva, indicadores, políticas económicas, finanzas públicas y perspectivas de desarrollo nacional.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <div class="news-card-type">02 · COMERCIO</div>
          <h3 class="news-card-title">Comercio nacional e internacional</h3>
          <p class="news-card-description">
            Mercados, importaciones, exportaciones, distribución, logística, acuerdos comerciales y relaciones económicas internacionales.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <div class="news-card-type">03 · EMPRESAS</div>
          <h3 class="news-card-title">Empresas y actividad empresarial</h3>
          <p class="news-card-description">
            Empresas públicas y privadas, emprendimiento, pequeñas y medianas empresas, inversión productiva y competitividad.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <div class="news-card-type">04 · INVERSIÓN</div>
          <h3 class="news-card-title">Inversiones y financiación</h3>
          <p class="news-card-description">
            Inversión nacional y extranjera, financiación empresarial, proyectos de inversión y asociaciones público-privadas.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <div class="news-card-type">05 · FINANZAS PÚBLICAS</div>
          <h3 class="news-card-title">Presupuestos y fiscalidad</h3>
          <p class="news-card-description">
            Ingresos y gastos del Estado, presupuestos públicos, fiscalidad, deuda, transparencia presupuestaria y sostenibilidad financiera.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <div class="news-card-type">06 · PRODUCCIÓN</div>
          <h3 class="news-card-title">Diversificación económica</h3>
          <p class="news-card-description">
            Agricultura, pesca, industria, transformación de materias primas, turismo, servicios y nuevas actividades productivas.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <div class="news-card-type">07 · ENERGÍA Y RECURSOS</div>
          <h3 class="news-card-title">Energía y recursos naturales</h3>
          <p class="news-card-description">
            Petróleo, gas, electricidad, minería, recursos naturales, transición energética y transformación industrial.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <div class="news-card-type">08 · EMPLEO</div>
          <h3 class="news-card-title">Empleo y desarrollo empresarial</h3>
          <p class="news-card-description">
            Mercado laboral, formación profesional, productividad, empleo juvenil, capacitación y creación de empresas.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <div class="news-card-type">09 · TRANSFORMACIÓN DIGITAL</div>
          <h3 class="news-card-title">Economía digital e innovación</h3>
          <p class="news-card-description">
            Comercio electrónico, servicios digitales, inteligencia artificial, tecnologías financieras y nuevas plataformas empresariales.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <div class="news-card-type">10 · ECONOMÍA GLOBAL</div>
          <h3 class="news-card-title">Economía africana e internacional</h3>
          <p class="news-card-description">
            Mercados africanos, integración económica continental, relaciones comerciales y evolución de las principales economías mundiales.
          </p>
        </div>
      </article>

    </div>

  </section>


  <!-- 05. ANÁLISIS E INVESTIGACIÓN ECONÓMICA -->

  <section class="news-section" id="analisis-economico">

    <div class="news-section-heading">
      <h2>Análisis e investigación económica</h2>
    </div>

    <p>
      El análisis económico permite estudiar las estructuras productivas, comprender las decisiones de política económica y evaluar los resultados de las estrategias de desarrollo.
    </p>

    <p>
      Este espacio estará dedicado a investigaciones, estudios sectoriales, análisis de mercados, evaluación de políticas económicas y documentación sobre los principales desafíos de las economías nacionales y africanas.
    </p>

    <p>
      La cobertura distinguirá entre información contrastada, datos oficiales, estimaciones, opiniones y análisis, identificando sus respectivas fuentes y limitaciones.
    </p>

  </section>


  <!-- 06. ÚLTIMAS PUBLICACIONES -->

  <section class="news-section" id="publicaciones-economia">

    <div class="news-section-heading">
      <h2>Últimas publicaciones de Economía</h2>
    </div>

    {% assign economia_recientes = economia_posts_restantes | slice: 0, 6 %}

    {% if economia_recientes.size > 0 %}

      <div class="news-grid">

        {% for post in economia_recientes %}

          <article class="news-card">

            <a class="news-card-image-link" href="{{ post.url | relative_url }}">

              {% if post.image and post.image != "" %}

                <img
                  class="news-card-image"
                  src="{{ post.image | relative_url }}"
                  alt="{{ post.image_alt | default: post.title }}"
                  loading="lazy">

              {% else %}

                <img
                  class="news-card-image"
                  src="{{ '/assets/img/economia-comercio.jpg' | relative_url }}"
                  alt="Economía y actividad productiva"
                  loading="lazy">

              {% endif %}

            </a>

            <div class="news-card-content">

              <div class="news-card-meta">
                <span>{{ post.date | date: "%d/%m/%Y" }}</span>
                <span class="news-card-type">ECONOMÍA</span>
              </div>

              <h3 class="news-card-title">
                <a href="{{ post.url | relative_url }}">
                  {{ post.title }}
                </a>
              </h3>

              {% if post.subtitle %}

                <p class="news-card-description">
                  {{ post.subtitle }}
                </p>

              {% elsif post.excerpt %}

                <p class="news-card-description">
                  {{ post.excerpt | strip_html | truncate: 150 }}
                </p>

              {% endif %}

              <a class="news-card-link" href="{{ post.url | relative_url }}">
                LEER PUBLICACIÓN →
              </a>

            </div>

          </article>

        {% endfor %}

      </div>

    {% else %}

      <p>
        Todavía no hay otras publicaciones económicas. Los nuevos artículos aparecerán aquí a medida que se incorporen noticias, investigaciones y análisis clasificados en esta sección.
      </p>

    {% endif %}

  </section>


  <!-- 07. MULTIMEDIA -->

  <section class="news-section" id="multimedia-economia">

    <div class="news-section-heading">
      <h2>Economía en imágenes y vídeos</h2>
    </div>

    <p>
      Espacio dedicado a fotografías, reportajes audiovisuales, entrevistas, gráficos y otros recursos visuales relacionados con la actividad económica, los mercados, las empresas y los procesos productivos.
    </p>

    <p>
      Los materiales visuales se identificarán según su naturaleza y procedencia, diferenciando los recursos ilustrativos de los documentos fotográficos y audiovisuales de carácter informativo.
    </p>

  </section>


  <!-- 08. PERSPECTIVA ECONÓMICA -->

  <section class="news-section" id="perspectiva-economica">

    <div class="news-section-heading">
      <h2>Perspectiva económica</h2>
    </div>

    <p>
      El desarrollo económico no debe medirse exclusivamente por el volumen de recursos disponibles o por el crecimiento de determinados sectores. También importa la capacidad de una economía para generar actividad productiva, empleo, empresas competitivas, conocimiento y oportunidades sostenibles.
    </p>

    <p>
      La diversificación económica requiere condiciones que permitan invertir, producir, transformar materias primas, comercializar bienes y servicios y ampliar el acceso a los mercados.
    </p>

    <p>
      La evaluación de las políticas económicas debe considerar sus resultados concretos y su contribución a la economía real y al bienestar de la población.
    </p>

    <p>
      Desde esta perspectiva, Noticias de Guinea Ecuatorial™ aborda la economía como un sistema de relaciones entre producción, inversión, comercio, financiación, instituciones, tecnología y sociedad.
    </p>

  </section>


  <!-- 09. ARCHIVO ECONÓMICO -->

  <section class="news-section" id="archivo-economia">

    <div class="news-section-heading">
      <h2>Archivo económico</h2>
    </div>

    <p>
      El archivo reunirá publicaciones, documentos, investigaciones, informes y materiales de referencia relacionados con la evolución económica de Guinea Ecuatorial, África y el contexto internacional.
    </p>

    <p>
      Su objetivo es facilitar la consulta y el seguimiento de los procesos económicos a lo largo del tiempo, conservando una referencia documental organizada.
    </p>

  </section>


  <!-- 10. IDENTIDAD EDITORIAL -->

  <section class="news-section">

    <div class="news-section-heading">
      <h2>Información económica con perspectiva</h2>
    </div>

    <p>
      La información económica debe permitir comprender no solo los acontecimientos y las cifras, sino también las estructuras, las decisiones y los resultados que determinan la evolución de una economía.
    </p>

    <p>
      Noticias de Guinea Ecuatorial™ aborda estos procesos mediante información, análisis, investigación y documentación.
    </p>

  </section>



  <!-- ARTÍCULOS PUBLICADOS, ORGANIZADOS POR APARTADO -->
  <section class="news-section">
    <div class="news-section-heading"><h2>Artículos de cada apartado</h2></div>
  </section>
  {% include section-articles.html section="economia-comercio" title="Comercio" %}
  {% include section-articles.html section="economia-diversificacion" title="Diversificación económica" %}
  {% include section-articles.html section="economia-empresas-inversiones" title="Empresas e inversiones" %}
  {% include section-articles.html section="economia-finanzas-mercados" title="Finanzas y mercados" %}

  <!-- 11. CIERRE EDITORIAL -->

  <div class="news-divider"></div>

  <p>
    <strong>Noticias de Guinea Ecuatorial™</strong>
  </p>

  <p>
    <em>Información. Análisis. Investigación. Documentación.</em>
  </p>


</div></section>
  {% include section-articles.html section="economia-comercio" title="Comercio" %}
  {% include section-articles.html section="economia-diversificacion" title="Diversificación económica" %}
  {% include section-articles.html section="economia-empresas-inversiones" title="Empresas e inversiones" %}
  {% include section-articles.html section="economia-finanzas-mercados" title="Finanzas y mercados" %}
</div>
