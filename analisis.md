---
layout: page
title: Análisis
subtitle: Política, instituciones, gestión pública y evaluación de los procesos nacionales e internacionales.
permalink: /analisis/
---

<style>
.analysis-main-feature {
  width: 100%;
  margin: 0 auto 2.5rem;
}
.analysis-main-feature-image {
  display: block;
  width: 100%;
  max-width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: center;
  border-radius: 5px;
}
.analysis-main-feature-content {
  max-width: 950px;
  margin: 1.5rem auto 0;
  text-align: center;
}
.analysis-main-feature-kicker {
  display: block;
  margin-bottom: .7rem;
  color: #A47B32;
  font-size: .78rem;
  font-weight: 700;
  letter-spacing: .1em;
  text-transform: uppercase;
}
.analysis-main-feature-title {
  color: #102A43;
  line-height: 1.2;
  margin: 0 0 .8rem;
}
.analysis-main-feature-subtitle {
  max-width: 850px;
  margin: 0 auto;
  color: #526579;
  font-size: 1.08rem;
  line-height: 1.65;
}
.analysis-main-feature-link {
  display: inline-block;
  margin-top: 1rem;
  color: #A47B32;
  font-weight: 700;
  text-decoration: none;
}
.analysis-main-feature-link:hover {
  text-decoration: underline;
}
.analysis-featured-publication {
  width: 100%;
  margin: 1.5rem 0 2rem;
}
.analysis-featured-publication-image-link {
  display: block;
  width: 100%;
}
.analysis-featured-publication-image {
  display: block;
  width: 100%;
  max-width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: center;
  border-radius: 5px;
}
.analysis-featured-publication-content {
  max-width: 950px;
  margin: 1.25rem auto 0;
  text-align: center;
}
.analysis-featured-publication-content .news-card-title {
  margin: .5rem 0;
}
.analysis-featured-publication-content .news-card-description {
  max-width: 850px;
  margin: 0 auto .8rem;
}
@media (max-width: 700px) {
  .analysis-main-feature-image,
  .analysis-featured-publication-image {
    aspect-ratio: 4 / 3;
  }
  .analysis-main-feature-content {
    text-align: left;
  }
  .analysis-featured-publication-content {
    text-align: left;
  }
}
</style>

<div class="news-container">

  <!-- 01. APERTURA EDITORIAL: PUBLICACIÓN PRINCIPAL -->

  {% assign analisis_posts = site.posts | where: "section", "analisis" | sort: "date" | reverse %}
  {% assign analisis_destacada = analisis_posts | where: "featured", true | first %}
  {% unless analisis_destacada %}
    {% assign analisis_destacada = analisis_posts | first %}
  {% endunless %}

  <section class="news-section">
    {% if analisis_destacada %}
      <div class="analysis-main-feature">
        <a href="{{ analisis_destacada.url | relative_url }}">
          <img
            class="analysis-main-feature-image"
            src="{{ analisis_destacada.image | relative_url }}"
            alt="{{ analisis_destacada.image_alt | default: analisis_destacada.title }}"
            fetchpriority="high">
        </a>

        <div class="analysis-main-feature-content">
          <span class="analysis-main-feature-kicker">ANÁLISIS EDITORIAL · PUBLICACIÓN DESTACADA</span>
          <h1 class="analysis-main-feature-title">
            {{ analisis_destacada.title }}
          </h1>
          <p class="analysis-main-feature-subtitle">
            {{ analisis_destacada.subtitle | default: analisis_destacada.excerpt | strip_html | strip }}
          </p>
          <a class="analysis-main-feature-link" href="{{ analisis_destacada.url | relative_url }}">
            Leer análisis completo →
          </a>
        </div>
      </div>
    {% else %}
      <div class="news-feature">
        <div class="news-feature-image-link">
          <img
            class="news-feature-image"
            src="{{ '/assets/img/AN%C3%81LISIS%20E%20INVESTIGACI%C3%93N.png' | relative_url }}"
            alt="Análisis, pensamiento estratégico e investigación">
        </div>
        <div class="news-feature-content">
          <span class="news-card-type">ANÁLISIS EDITORIAL</span>
          <h2 class="news-feature-title">Comprender los acontecimientos, evaluar los resultados y desarrollar alternativas</h2>
          <p class="news-feature-description">
            Política, instituciones, economía, gobernanza y transformación social: un espacio para estudiar los procesos nacionales, africanos e internacionales desde una perspectiva analítica y documentada.
          </p>
        </div>
      </div>
    {% endif %}
  </section>

  <!-- 02. PRESENTACIÓN -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Análisis y pensamiento crítico</h2>
    </div>

    <p>
      El análisis constituye una herramienta fundamental para comprender la realidad, evaluar las decisiones públicas y estudiar los procesos que determinan la evolución de las sociedades.
    </p>

    <p>
      Esta sección examina la organización y el funcionamiento de las instituciones, la gestión pública, las políticas económicas, las relaciones internacionales y los cambios sociales. También aborda los desafíos de Guinea Ecuatorial, África y el contexto internacional.
    </p>

    <p>
      Nuestro enfoque distingue entre hechos, datos, interpretaciones, opiniones y propuestas. La evaluación de la gestión pública se fundamenta en sus responsabilidades, decisiones y resultados, considerando las necesidades de la sociedad y las alternativas posibles.
    </p>

    <p>
      El propósito no es limitarse a describir acontecimientos, sino contribuir a una comprensión más profunda de sus causas, consecuencias y posibles soluciones.
    </p>
  </section>

  <!-- 03. OCHO ÁMBITOS PRINCIPALES -->

  <section class="news-section" id="secciones-principales-analisis">
    <div class="news-section-heading">
      <h2>Ámbitos principales de análisis</h2>
      <p>
        Ocho áreas especializadas para estudiar los procesos políticos, institucionales, económicos, sociales y continentales.
      </p>
    </div>

    <div class="news-sections-vertical">

      <!-- 01. POLÍTICA E INSTITUCIONES -->

      <article class="news-card news-section-horizontal">
        <a class="news-card-image-link" href="{{ '/analisis/politica-instituciones/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/POL%C3%8DTICA%20E%20INSTITUCIONES.png' | relative_url }}"
            alt="Política e instituciones">
        </a>

        <div class="news-card-content">
          <span class="news-card-type">01. POLÍTICA E INSTITUCIONES</span>
          <h3 class="news-card-title">Política e instituciones</h3>
          <p class="news-card-description">
            Análisis de los sistemas políticos, la organización del Estado, las instituciones, los procesos de representación y las relaciones entre los distintos poderes públicos.
          </p>
          <a class="news-card-link" href="{{ '/analisis/politica-instituciones/' | relative_url }}">
            Explorar política e instituciones →
          </a>
        </div>
      </article>

      <!-- 02. GOBIERNO Y GESTIÓN PÚBLICA -->

      <article class="news-card news-section-horizontal">
        <a class="news-card-image-link" href="{{ '/analisis/gestion-publica/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}"
            alt="Gobierno y gestión pública">
        </a>

        <div class="news-card-content">
          <span class="news-card-type">02. GOBIERNO Y GESTIÓN PÚBLICA</span>
          <h3 class="news-card-title">Gobierno y gestión pública</h3>
          <p class="news-card-description">
            Evaluación de las decisiones gubernamentales, la administración pública, la gestión de recursos, la capacidad institucional y los resultados de la acción pública.
          </p>
          <a class="news-card-link" href="{{ '/analisis/gestion-publica/' | relative_url }}">
            Explorar gestión pública →
          </a>
          <a class="news-card-link" href="{{ '/analisis/politicas-publicas/' | relative_url }}">
            Explorar políticas públicas →
          </a>
        </div>
      </article>

      <!-- 03. ECONOMÍA Y POLÍTICAS ECONÓMICAS -->

      <article class="news-card news-section-horizontal">
        <a class="news-card-image-link" href="{{ '/analisis/economia-politicas-economicas/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/ECONOM%C3%8DA%20Y%20DESARROLLO.png' | relative_url }}"
            alt="Economía y políticas económicas">
        </a>

        <div class="news-card-content">
          <span class="news-card-type">03. ECONOMÍA Y DESARROLLO</span>
          <h3 class="news-card-title">Economía y políticas económicas</h3>
          <p class="news-card-description">
            Estudio de los modelos económicos, las políticas fiscales y monetarias, la inversión, el comercio, la diversificación productiva y las estrategias de desarrollo.
          </p>
          <a class="news-card-link" href="{{ '/analisis/economia-politicas-economicas/' | relative_url }}">
            Explorar economía y políticas económicas →
          </a>
        </div>
      </article>

      <!-- 04. GOBERNANZA Y ORGANIZACIÓN DEL ESTADO -->

      <article class="news-card news-section-horizontal">
        <a class="news-card-image-link" href="{{ '/analisis/gobernanza/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}"
            alt="Gobernanza y organización del Estado">
        </a>

        <div class="news-card-content">
          <span class="news-card-type">04. GOBERNANZA Y ADMINISTRACIÓN</span>
          <h3 class="news-card-title">Gobernanza y organización del Estado</h3>
          <p class="news-card-description">
            Análisis de la arquitectura institucional, la capacidad administrativa, la coordinación pública, la transparencia, la responsabilidad y la modernización del Estado.
          </p>
          <a class="news-card-link" href="{{ '/analisis/gobernanza/' | relative_url }}">
            Explorar gobernanza y administración →
          </a>
        </div>
      </article>

      <!-- 05. RELACIONES INTERNACIONALES Y GEOPOLÍTICA -->

      <article class="news-card news-section-horizontal">
        <a class="news-card-image-link" href="{{ '/analisis/relaciones-internacionales-geopolitica/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/%C3%81FRICA%20Y%20EL%20MUNDO.png' | relative_url }}"
            alt="Relaciones internacionales y geopolítica">
        </a>

        <div class="news-card-content">
          <span class="news-card-type">05. GEOPOLÍTICA Y RELACIONES INTERNACIONALES</span>
          <h3 class="news-card-title">Relaciones internacionales y geopolítica</h3>
          <p class="news-card-description">
            Estudio de las relaciones entre Estados, la diplomacia, la geopolítica, la cooperación internacional, el comercio exterior y las transformaciones del orden mundial.
          </p>
          <a class="news-card-link" href="{{ '/analisis/relaciones-internacionales-geopolitica/' | relative_url }}">
            Explorar relaciones internacionales y geopolítica →
          </a>
        </div>
      </article>

      <!-- 06. SOCIEDAD Y DESARROLLO HUMANO -->

      <article class="news-card news-section-horizontal">
        <a class="news-card-image-link" href="{{ '/analisis/sociedad-desarrollo-humano/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/SOCIEDAD%2C%20JUVENTUD%20Y%20POBLACI%C3%93N.png' | relative_url }}"
            alt="Sociedad y desarrollo humano">
        </a>

        <div class="news-card-content">
          <span class="news-card-type">06. SOCIEDAD Y DESARROLLO HUMANO</span>
          <h3 class="news-card-title">Sociedad y desarrollo humano</h3>
          <p class="news-card-description">
            Análisis de la población, la educación, el empleo, la juventud, la salud, las oportunidades, la cohesión social y las condiciones de vida.
          </p>
          <a class="news-card-link" href="{{ '/analisis/sociedad-desarrollo-humano/' | relative_url }}">
            Explorar sociedad y desarrollo humano →
          </a>
        </div>
      </article>

      <!-- 07. PENSAMIENTO ESTRATÉGICO -->

      <article class="news-card news-section-horizontal">
        <a class="news-card-image-link" href="{{ '/analisis/pensamiento-estrategico-alternativas/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/AN%C3%81LISIS%20E%20INVESTIGACI%C3%93N.png' | relative_url }}"
            alt="Pensamiento estratégico y alternativas">
        </a>

        <div class="news-card-content">
          <span class="news-card-type">07. PENSAMIENTO ESTRATÉGICO</span>
          <h3 class="news-card-title">Pensamiento estratégico y alternativas</h3>
          <p class="news-card-description">
            Diagnóstico estructural, análisis de escenarios, planificación de futuro y formulación de alternativas para responder a los desafíos institucionales, económicos y sociales.
          </p>
          <a class="news-card-link" href="{{ '/analisis/pensamiento-estrategico-alternativas/' | relative_url }}">
            Explorar pensamiento estratégico y alternativas →
          </a>
        </div>
      </article>

      <!-- 08. ÁFRICA Y TRANSFORMACIÓN CONTINENTAL -->

      <article class="news-card news-section-horizontal">
        <a class="news-card-image-link" href="{{ '/analisis/africa-transformacion-continental/' | relative_url }}">
          <img
            class="news-card-image"
            src="{{ '/assets/img/%C3%81FRICA%20Y%20EL%20MUNDO.png' | relative_url }}"
            alt="África y transformación continental">
        </a>

        <div class="news-card-content">
          <span class="news-card-type">08. ÁFRICA Y TRANSFORMACIÓN CONTINENTAL</span>
          <h3 class="news-card-title">África y transformación continental</h3>
          <p class="news-card-description">
            Estudio de la integración africana, la soberanía económica, la transformación productiva, el desarrollo institucional y la posición del continente en el escenario internacional.
          </p>
          <a class="news-card-link" href="{{ '/analisis/africa-transformacion-continental/' | relative_url }}">
            Explorar África y transformación continental →
          </a>
        </div>
      </article>

    </div>
  </section>

  <!-- 04. ACTUALIDAD Y PUBLICACIONES -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Actualidad y publicaciones de análisis</h2>
      <p>
        Artículos, estudios y publicaciones relacionados con los procesos políticos, institucionales, económicos y sociales.
      </p>
    </div>

    {% if analisis_posts.size > 0 %}

      {% if analisis_destacada %}
        <!-- PUBLICACIÓN DESTACADA -->

        <article class="analysis-featured-publication">
          {% if analisis_destacada.image %}
            <a
              class="analysis-featured-publication-image-link"
              href="{{ analisis_destacada.url | relative_url }}">
              <img
                class="analysis-featured-publication-image"
                src="{{ analisis_destacada.image | relative_url }}"
                alt="{{ analisis_destacada.image_alt | default: analisis_destacada.title }}">
            </a>
          {% endif %}

          <div class="analysis-featured-publication-content">
            <span class="news-card-type">PUBLICACIÓN DESTACADA · {{ analisis_destacada.content_type | default: "ANÁLISIS" }}</span>

            <h3 class="news-card-title">
              <a href="{{ analisis_destacada.url | relative_url }}">
                {{ analisis_destacada.title }}
              </a>
            </h3>

            <p class="news-card-description">
              {{ analisis_destacada.subtitle | default: analisis_destacada.excerpt | strip_html | truncate: 220 }}
            </p>

            <a class="news-card-link" href="{{ analisis_destacada.url | relative_url }}">
              Leer publicación completa →
            </a>
          </div>
        </article>
      {% endif %}

      <!-- RESTO DE PUBLICACIONES, SIN DUPLICAR LA DESTACADA -->

      <div class="news-grid">
        {% assign publicaciones_restantes = analisis_posts | where_exp: "post", "post.url != analisis_destacada.url" %}

        {% for post in publicaciones_restantes limit: 9 %}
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
              <span class="news-card-type">{{ post.content_type | default: "ANÁLISIS" }}</span>

              <h3 class="news-card-title">
                <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
              </h3>

              <p class="news-card-description">
                {{ post.subtitle | default: post.excerpt | strip_html | truncate: 180 }}
              </p>

              <a class="news-card-link" href="{{ post.url | relative_url }}">Leer publicación</a>
            </div>

          </article>
        {% endfor %}
      </div>

    {% else %}
      <p>
        Las publicaciones de análisis se incorporarán progresivamente a este espacio conforme se desarrollen y documenten nuevos trabajos editoriales.
      </p>
    {% endif %}
  </section>

  <!-- 05. ANÁLISIS SOBRE GUINEA ECUATORIAL -->

  <section class="news-section">
    <div class="news-feature">
      <div class="news-feature-image-link">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/guinea-ecuatorial-ciudad.jpg' | relative_url }}"
          alt="Guinea Ecuatorial">
      </div>

      <div class="news-feature-content">
        <span class="news-card-type">PERSPECTIVA NACIONAL</span>
        <h2 class="news-feature-title">Evaluar los procesos nacionales desde las necesidades y los resultados</h2>
        <p class="news-feature-description">
          Análisis de la realidad política, institucional, económica y social de Guinea Ecuatorial, atendiendo a sus desafíos, capacidades y alternativas de desarrollo.
        </p>
        <a class="news-card-link" href="{{ '/guinea-ecuatorial/' | relative_url }}">
          Explorar Guinea Ecuatorial →
        </a>
      </div>
    </div>
  </section>

  <!-- 06. PERSPECTIVA AFRICANA -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>África y los procesos de transformación</h2>
    </div>

    <p>
      Los procesos nacionales se desarrollan en un entorno continental e internacional. La integración económica, la cooperación regional, la transformación productiva y la evolución de las relaciones internacionales constituyen dimensiones fundamentales para comprender los desafíos africanos.
    </p>

    <p>
      <a class="news-card-link" href="{{ '/africa/' | relative_url }}">Consultar actualidad y análisis de África →</a>
    </p>
  </section>

  <!-- 07. INVESTIGACIÓN Y DOCUMENTACIÓN -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Investigación y documentación</h2>
      <p>
        El análisis necesita evidencia, fuentes verificables y una base documental que permita contrastar las interpretaciones.
      </p>
    </div>

    <div class="news-grid">

      <article class="news-card">
        <div class="news-card-image-link">
          <img
            class="news-card-image"
            src="{{ '/assets/img/AN%C3%81LISIS%20E%20INVESTIGACI%C3%93N.png' | relative_url }}"
            alt="Investigación y análisis">
        </div>
        <div class="news-card-content">
          <span class="news-card-type">INVESTIGACIÓN</span>
          <h3 class="news-card-title">Estudios e investigaciones</h3>
          <p class="news-card-description">
            Trabajos de investigación, estudios temáticos, informes y análisis especializados sobre Guinea Ecuatorial, África y el mundo.
          </p>
          <a class="news-card-link" href="{{ '/investigacion/' | relative_url }}">Consultar investigación →</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-image-link">
          <img
            class="news-card-image"
            src="{{ '/assets/img/DOCUMENTACI%C3%93N%20Y%20CONOCIMIENTO.png' | relative_url }}"
            alt="Documentación y conocimiento">
        </div>
        <div class="news-card-content">
          <span class="news-card-type">DOCUMENTACIÓN</span>
          <h3 class="news-card-title">Fuentes y referencias documentales</h3>
          <p class="news-card-description">
            Documentos, estadísticas, legislación, archivos y referencias para el estudio y la comprensión de los procesos públicos.
          </p>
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

    <p>
      El Gobierno es objeto de evaluación por razón de sus responsabilidades públicas; Guinea Ecuatorial es el objeto de nuestro compromiso.
    </p>

    <p>
      La actividad editorial no se dirige contra personas ni depende de la existencia de adversarios. Se fundamenta en cuestionar y evaluar los resultados de la gestión pública, confrontándolos con las necesidades del país y desarrollando alternativas desde una infraestructura intelectual y editorial propia.
    </p>

    <p>
      Los análisis deben identificar sus fuentes, distinguir los hechos de las interpretaciones y reconocer las limitaciones de la información disponible. Las opiniones y propuestas se presentan como tales, sin confundirlas con hechos acreditados.
    </p>
  </section>

  <!-- 09. NAVEGACIÓN A OTRAS SECCIONES -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Explorar Noticias de Guinea Ecuatorial</h2>
      <p>
        Acceso a otras áreas de información, investigación y conocimiento.
      </p>
    </div>

    <div class="news-grid">

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Guinea Ecuatorial</h3>
          <p class="news-card-description">
            Actualidad nacional, instituciones, sociedad y acontecimientos de interés público.
          </p>
          <a class="news-card-link" href="{{ '/guinea-ecuatorial/' | relative_url }}">Explorar Guinea Ecuatorial →</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Economía</h3>
          <p class="news-card-description">
            Actividad económica, comercio, inversiones, empresas, finanzas y diversificación productiva.
          </p>
          <a class="news-card-link" href="{{ '/economia/' | relative_url }}">Explorar economía →</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Tecnología</h3>
          <p class="news-card-description">
            Innovación, inteligencia artificial, economía digital e infraestructuras tecnológicas.
          </p>
          <a class="news-card-link" href="{{ '/tecnologia/' | relative_url }}">Explorar tecnología →</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Biblioteca</h3>
          <p class="news-card-description">
            Libros, publicaciones, ensayos, documentos y materiales para el conocimiento y la investigación.
          </p>
          <a class="news-card-link" href="{{ '/biblioteca/' | relative_url }}">Explorar biblioteca →</a>
        </div>
      </article>

    </div>
  </section>

  <!-- 10. CIERRE EDITORIAL -->

  <footer class="news-footer" style="text-align:center;">
    <p><strong>Noticias de Guinea Ecuatorial™</strong></p>
    <p>Información. Análisis. Investigación. Documentación.</p>
  </footer>

</div>
