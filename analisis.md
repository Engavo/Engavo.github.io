---
layout: page
title: Análisis
subtitle: Política, instituciones, gestión pública y evaluación de los procesos nacionales e internacionales.
permalink: /analisis/
---

<style>
/* ==========================================================
   PORTADA EDITORIAL DE ANÁLISIS
   Una sola imagen, completa y sin recortes.
   ========================================================== */

.analysis-main-feature {
  display: flex !important;
  flex-direction: column !important;
  width: 100% !important;
  max-width: 1100px !important;
  margin: 32px auto 56px !important;
  padding: 0 0 36px !important;
  gap: 0 !important;
  overflow: visible !important;
  border-bottom: 1px solid #DCE2E8;
}

.analysis-main-feature > a:first-child {
  display: block !important;
  width: 100% !important;
  max-width: 1100px !important;
  height: auto !important;
  min-height: 0 !important;
  max-height: none !important;
  margin: 0 auto 28px !important;
  padding: 0 !important;
  overflow: visible !important;
  line-height: 0 !important;
  background: transparent !important;
}

.analysis-main-feature-image {
  display: block !important;
  width: 100% !important;
  max-width: 1100px !important;
  height: auto !important;
  min-height: 0 !important;
  max-height: none !important;
  aspect-ratio: auto !important;
  object-fit: contain !important;
  object-position: center center !important;
  margin: 0 auto !important;
  padding: 0 !important;
}

.analysis-main-feature-content {
  width: 100% !important;
  max-width: 900px !important;
  margin: 0 auto !important;
  padding: 0 12px !important;
  box-sizing: border-box !important;
}

.analysis-main-feature-kicker {
  display: block;
  margin-bottom: 12px;
  color: #A47B32;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.analysis-main-feature-title {
  margin: 0 0 18px;
  color: #102A43;
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.15;
  font-weight: 850;
  letter-spacing: -0.035em;
}

.analysis-main-feature-subtitle {
  max-width: 850px;
  margin-bottom: 18px;
  color: #263238;
  font-size: 1.08rem;
  line-height: 1.75;
}

.analysis-main-feature-link {
  display: inline-block;
  margin-top: 8px;
  color: #174F78 !important;
  font-weight: 800;
  text-decoration: none;
}

.analysis-main-feature-link:hover {
  color: #A47B32 !important;
  text-decoration: underline;
}

/* Ámbitos de análisis en formato horizontal */

#secciones-principales-analisis .news-sections-vertical {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  width: 100%;
}

#secciones-principales-analisis .news-section-horizontal {
  display: grid;
  grid-template-columns: minmax(0, 42%) minmax(0, 58%);
  align-items: stretch;
  width: 100%;
  overflow: hidden;
}

#secciones-principales-analisis .news-section-horizontal .news-card-image-link {
  display: block;
  width: 100%;
  min-height: 240px;
  overflow: hidden;
}

#secciones-principales-analisis .news-section-horizontal .news-card-image {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 240px;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

#secciones-principales-analisis .news-section-horizontal .news-card-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 28px;
}

@media (max-width: 900px) {
  .analysis-main-feature {
    margin: 24px auto 42px !important;
  }

  #secciones-principales-analisis .news-section-horizontal {
    grid-template-columns: 1fr;
  }

  #secciones-principales-analisis .news-section-horizontal .news-card-image-link {
    min-height: 0;
    height: auto;
  }

  #secciones-principales-analisis .news-section-horizontal .news-card-image {
    height: auto;
    min-height: 0;
    aspect-ratio: 16 / 9;
  }
}

@media (max-width: 600px) {
  .analysis-main-feature {
    margin: 20px auto 36px !important;
    padding-bottom: 26px !important;
  }

  .analysis-main-feature > a:first-child {
    margin-bottom: 20px !important;
  }

  .analysis-main-feature-image {
    width: 100% !important;
    height: auto !important;
    max-height: none !important;
    aspect-ratio: auto !important;
    object-fit: contain !important;
  }

  .analysis-main-feature-content {
    padding: 0 4px !important;
  }

  .analysis-main-feature-title {
    font-size: 1.85rem;
  }

  #secciones-principales-analisis .news-section-horizontal .news-card-content {
    padding: 20px;
  }
}
</style>

<div class="news-container">

  <!-- 01. PORTADA EDITORIAL: ARTÍCULO PRINCIPAL -->
  <section class="news-section">
    <div class="analysis-main-feature">

      <a href="{{ '/2026/12/30/capacidad-del-estado-gestion-publica/' | relative_url }}">
        <img
          class="analysis-main-feature-image"
          src="{{ '/assets/img/guinea-ecuatorial-capacidad-estado-instituciones-portada.png.png' | relative_url }}"
          alt="Capacidad del Estado, instituciones eficaces y gestión pública en Guinea Ecuatorial"
          fetchpriority="high"
          loading="eager">
      </a>

      <div class="analysis-main-feature-content">
        <span class="analysis-main-feature-kicker">ANÁLISIS EDITORIAL · GESTIÓN PÚBLICA</span>

        <h1 class="analysis-main-feature-title">
          La capacidad del Estado: instituciones eficaces, gestión pública y resultados para la sociedad
        </h1>

        <p class="analysis-main-feature-subtitle">
          La transformación institucional exige pasar de una administración centrada en procedimientos a un Estado capaz de planificar, coordinar, ejecutar y evaluar políticas públicas.
        </p>

        <a class="analysis-main-feature-link" href="{{ '/2026/12/30/capacidad-del-estado-gestion-publica/' | relative_url }}">
          Leer análisis completo →
        </a>
      </div>

    </div>
  </section>

  <!-- 02. PRESENTACIÓN -->
  <section class="news-section">
    <div class="news-section-heading">
      <h2>Análisis y pensamiento crítico</h2>
    </div>

    <p>El análisis constituye una herramienta fundamental para comprender la realidad, evaluar las decisiones públicas y estudiar los procesos que determinan la evolución de las sociedades.</p>

    <p>Esta sección examina la organización y el funcionamiento de las instituciones, la gestión pública, las políticas económicas, las relaciones internacionales y los cambios sociales. También aborda los desafíos de Guinea Ecuatorial, África y el contexto internacional.</p>

    <p>Nuestro enfoque distingue entre hechos, datos, interpretaciones, opiniones y propuestas. La evaluación de la gestión pública se fundamenta en sus responsabilidades, decisiones y resultados, considerando las necesidades de la sociedad y las alternativas posibles.</p>

    <p>El propósito no es limitarse a describir acontecimientos, sino contribuir a una comprensión más profunda de sus causas, consecuencias y posibles soluciones.</p>
  </section>

  <!-- 03. TRES ÁMBITOS PRINCIPALES -->
  <section class="news-section" id="secciones-principales-analisis">

    <div class="news-section-heading">
      <h2>Ámbitos principales de análisis</h2>
      <p>Tres líneas de trabajo para estudiar la capacidad institucional, la calidad de la gobernanza y los resultados de las políticas públicas.</p>
    </div>

    <div class="news-sections-vertical">

      <!-- GESTIÓN PÚBLICA -->
      <article class="news-card news-section-horizontal">
        <div class="news-card-content">
          <span class="news-card-type">01. GESTIÓN PÚBLICA</span>
          <h3 class="news-card-title">Gestión pública y capacidad del Estado</h3>
          <p class="news-card-description">Análisis de la administración pública, la dirección de las instituciones, la gestión de recursos, la ejecución de programas y la capacidad del Estado para producir resultados verificables para la sociedad.</p>
          <a class="news-card-link" href="{{ '/analisis/gestion-publica/' | relative_url }}">Explorar gestión pública →</a>
        </div>
      </article>

      <!-- GOBERNANZA -->
      <article class="news-card news-section-horizontal">
        <a class="news-card-image-link" href="{{ '/analisis/gobernanza/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/POL%C3%8DTICA%20E%20INSTITUCIONES.png' | relative_url }}"
            alt="Política, instituciones y gobernanza">
        </a>

        <div class="news-card-content">
          <span class="news-card-type">02. GOBERNANZA</span>
          <h3 class="news-card-title">Gobernanza y organización del Estado</h3>
          <p class="news-card-description">Estudio de la arquitectura institucional, la coordinación entre organismos públicos, la transparencia, la responsabilidad, la calidad normativa y los mecanismos de rendición de cuentas.</p>
          <a class="news-card-link" href="{{ '/analisis/gobernanza/' | relative_url }}">Explorar gobernanza →</a>
        </div>
      </article>

      <!-- POLÍTICAS PÚBLICAS -->
      <article class="news-card news-section-horizontal">
        <a class="news-card-image-link" href="{{ '/analisis/politicas-publicas/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/ECONOM%C3%8DA%20Y%20DESARROLLO.png' | relative_url }}"
            alt="Políticas públicas y desarrollo">
        </a>

        <div class="news-card-content">
          <span class="news-card-type">03. POLÍTICAS PÚBLICAS</span>
          <h3 class="news-card-title">Diseño, ejecución y evaluación de políticas públicas</h3>
          <p class="news-card-description">Evaluación de los problemas públicos, la formulación de objetivos, la asignación de recursos, la implementación de medidas y sus efectos económicos y sociales.</p>
          <a class="news-card-link" href="{{ '/analisis/politicas-publicas/' | relative_url }}">Explorar políticas públicas →</a>
        </div>
      </article>

    </div>
  </section>

  <!-- 04. ACTUALIDAD Y PUBLICACIONES -->
  <section class="news-section">
    <div class="news-section-heading">
      <h2>Actualidad y publicaciones de análisis</h2>
      <p>Artículos, estudios y publicaciones relacionados con los procesos políticos, institucionales, económicos y sociales.</p>
    </div>

    {% assign publicaciones_analisis = site.posts | where_exp: "post", "post.section contains 'analisis-'" | sort: "date" | reverse %}
    {% assign publicaciones_restantes = publicaciones_analisis | where_exp: "post", "post.url != '/2026/12/30/capacidad-del-estado-gestion-publica/'" %}

    {% if publicaciones_restantes.size > 0 %}
      <div class="news-grid">
        {% for post in publicaciones_restantes limit: 9 %}
          <article class="news-card">

            {% if post.image %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img class="news-card-image" src="{{ post.image | relative_url }}" alt="{{ post.image_alt | default: post.title }}">
              </a>
            {% endif %}

            <div class="news-card-content">
              <span class="news-card-type">{{ post.content_type | default: "ANÁLISIS" }}</span>
              <h3 class="news-card-title"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3>
              <p class="news-card-description">{{ post.subtitle | default: post.excerpt | strip_html | truncate: 180 }}</p>
              <a class="news-card-link" href="{{ post.url | relative_url }}">Leer publicación →</a>
            </div>

          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>Las nuevas publicaciones de análisis se incorporarán progresivamente a este espacio conforme se desarrollen y documenten nuevos trabajos editoriales.</p>
    {% endif %}
  </section>

  <!-- 05. ANÁLISIS SOBRE GUINEA ECUATORIAL -->
  <section class="news-section">
    <div class="news-feature">
      <div class="news-feature-content">
        <span class="news-card-type">PERSPECTIVA NACIONAL</span>
        <h2 class="news-feature-title">Evaluar los procesos nacionales desde las necesidades y los resultados</h2>
        <p class="news-feature-description">Análisis de la realidad política, institucional, económica y social de Guinea Ecuatorial, atendiendo a sus desafíos, capacidades y alternativas de desarrollo.</p>
        <a class="news-card-link" href="{{ '/guinea-ecuatorial/' | relative_url }}">Explorar Guinea Ecuatorial →</a>
      </div>
    </div>
  </section>

  <!-- 06. PERSPECTIVA AFRICANA -->
  <section class="news-section">
    <div class="news-section-heading">
      <h2>África y los procesos de transformación</h2>
    </div>

    <p>Los procesos nacionales se desarrollan en un entorno continental e internacional. La integración económica, la cooperación regional, la transformación productiva y la evolución de las relaciones internacionales constituyen dimensiones fundamentales para comprender los desafíos africanos.</p>

    <p><a class="news-card-link" href="{{ '/africa/' | relative_url }}">Consultar actualidad y análisis de África →</a></p>
  </section>

  <!-- 07. INVESTIGACIÓN Y DOCUMENTACIÓN -->
  <section class="news-section">
    <div class="news-section-heading">
      <h2>Investigación y documentación</h2>
      <p>El análisis necesita evidencia, fuentes verificables y una base documental que permita contrastar las interpretaciones.</p>
    </div>

    <div class="news-grid">

      <article class="news-card">
        <a class="news-card-image-link" href="{{ '/investigacion/' | relative_url }}">
          <img class="news-card-image" src="{{ '/assets/img/AN%C3%81LISIS%20E%20INVESTIGACI%C3%93N.png' | relative_url }}" alt="Investigación y análisis">
        </a>

        <div class="news-card-content">
          <span class="news-card-type">INVESTIGACIÓN</span>
          <h3 class="news-card-title">Estudios e investigaciones</h3>
          <p class="news-card-description">Trabajos de investigación, estudios temáticos, informes y análisis especializados sobre Guinea Ecuatorial, África y el mundo.</p>
          <a class="news-card-link" href="{{ '/investigacion/' | relative_url }}">Consultar investigación →</a>
        </div>
      </article>

      <article class="news-card">
        <a class="news-card-image-link" href="{{ '/investigacion/documentacion/' | relative_url }}">
          <img class="news-card-image" src="{{ '/assets/img/DOCUMENTACI%C3%93N%20Y%20CONOCIMIENTO.png' | relative_url }}" alt="Documentación y conocimiento">
        </a>

        <div class="news-card-content">
          <span class="news-card-type">DOCUMENTACIÓN</span>
          <h3 class="news-card-title">Fuentes y referencias documentales</h3>
          <p class="news-card-description">Documentos, estadísticas, legislación, archivos y referencias para el estudio y la comprensión de los procesos públicos.</p>
          <a class="news-card-link" href="{{ '/investigacion/documentacion/' | relative_url }}">Consultar documentación →</a>
        </div>
      </article>

    </div>
  </section>

  <!-- 08. CRITERIOS EDITORIALES -->
  <section class="news-section">
    <div class="news-section-heading">
      <h2>Perspectiva editorial</h2>
    </div>

    <p>El Gobierno es objeto de evaluación por razón de sus responsabilidades públicas; Guinea Ecuatorial es el objeto de nuestro compromiso.</p>

    <p>La actividad editorial no se dirige contra personas ni depende de la existencia de adversarios. Se fundamenta en cuestionar y evaluar los resultados de la gestión pública, confrontándolos con las necesidades del país y desarrollando alternativas desde una infraestructura intelectual y editorial propia.</p>

    <p>Los análisis deben identificar sus fuentes, distinguir los hechos de las interpretaciones y reconocer las limitaciones de la información disponible. Las opiniones y propuestas se presentan como tales, sin confundirlas con hechos acreditados.</p>
  </section>

  <!-- 09. NAVEGACIÓN A OTRAS SECCIONES -->
  <section class="news-section">
    <div class="news-section-heading">
      <h2>Explorar Noticias de Guinea Ecuatorial</h2>
      <p>Acceso a otras áreas de información, investigación y conocimiento.</p>
    </div>

    <div class="news-grid">

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Guinea Ecuatorial</h3>
          <p class="news-card-description">Actualidad nacional, instituciones, sociedad y acontecimientos de interés público.</p>
          <a class="news-card-link" href="{{ '/guinea-ecuatorial/' | relative_url }}">Explorar Guinea Ecuatorial →</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Economía</h3>
          <p class="news-card-description">Actividad económica, comercio, inversiones, empresas, finanzas y diversificación productiva.</p>
          <a class="news-card-link" href="{{ '/economia/' | relative_url }}">Explorar economía →</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Tecnología</h3>
          <p class="news-card-description">Innovación, inteligencia artificial, economía digital e infraestructuras tecnológicas.</p>
          <a class="news-card-link" href="{{ '/tecnologia/' | relative_url }}">Explorar tecnología →</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Biblioteca</h3>
          <p class="news-card-description">Libros, publicaciones, ensayos, documentos y materiales para el conocimiento y la investigación.</p>
          <a class="news-card-link" href="{{ '/biblioteca/' | relative_url }}">Explorar biblioteca →</a>
        </div>
      </article>

    </div>
  </section>


  <!-- ARTÍCULOS PUBLICADOS, ORGANIZADOS POR APARTADO -->
  <section class="news-section">
    <div class="news-section-heading"><h2>Artículos de cada apartado</h2></div>
  </section>
  {% include section-articles.html section="analisis-gestion-publica" title="Gestión pública" %}
  {% include section-articles.html section="analisis-gobernanza" title="Gobernanza" %}
  {% include section-articles.html section="analisis-politicas-publicas" title="Políticas públicas" %}

  <!-- 10. CIERRE EDITORIAL -->
  <footer class="news-footer" style="text-align:center;">
    <p><strong>Noticias de Guinea Ecuatorial™</strong></p>
    <p>Información. Análisis. Investigación. Documentación.</p>
  </footer>


</div></section>
  {% include section-articles.html section="analisis-gestion-publica" title="Gestión pública" %}
  {% include section-articles.html section="analisis-gobernanza" title="Gobernanza" %}
  {% include section-articles.html section="analisis-politicas-publicas" title="Políticas públicas" %}
</div>
