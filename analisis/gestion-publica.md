---
layout: page
title: Política y gestión pública
subtitle: Decisiones gubernamentales, evaluación institucional y resultados de la administración
permalink: /analisis/gestion-publica/
---

<div class="news-container">

  <!-- 01. APERTURA EDITORIAL -->

  <section class="news-section">
    <div class="news-feature">
      <div class="news-feature-image-link">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}"
          alt="Instituciones y gestión pública">
      </div>

      <div class="news-feature-content">
        <span class="news-card-type">POLÍTICA Y GESTIÓN PÚBLICA</span>
        <h2 class="news-feature-title">Las decisiones públicas y sus resultados</h2>
        <p class="news-feature-description">
          Análisis de las decisiones políticas, las actuaciones gubernamentales y los resultados de la gestión de los asuntos públicos.
        </p>
      </div>
    </div>
  </section>

  <!-- 02. PRESENTACIÓN -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Las instituciones, sus responsabilidades y sus resultados</h2>
    </div>

    <p>
      Examinamos las prioridades nacionales, los programas gubernamentales, la ejecución de las políticas, el funcionamiento de las instituciones y la correspondencia entre los compromisos públicos, los recursos disponibles y los resultados obtenidos.
    </p>

    <p>
      La gestión pública debe entenderse como una responsabilidad institucional cuyo desempeño puede y debe analizarse mediante información, documentación, indicadores y resultados verificables.
    </p>
  </section>

  <!-- 03. ACTUALIDAD -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Actualidad y evaluación de la gestión pública</h2>
      <p>Noticias, análisis y documentación sobre las actuaciones de las instituciones públicas.</p>
    </div>

    {% assign public_management_posts = site.posts | where: "section", "gestion-publica" | sort: "date" | reverse %}

    {% if public_management_posts.size > 0 %}
      <div class="news-grid">
        {% for post in public_management_posts limit: 9 %}
          <article class="news-card">

            {% if post.image and post.image != "" %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img
                  class="news-card-image"
                  src="{{ post.image | relative_url }}"
                  alt="{{ post.image_alt | default: post.title }}">
              </a>
            {% endif %}

            <div class="news-card-content">
              <span class="news-card-type">{{ post.content_type | default: "GESTIÓN PÚBLICA" }}</span>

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
        Este espacio reunirá noticias, análisis, investigaciones, evaluaciones, informes y documentación sobre decisiones gubernamentales, políticas institucionales y resultados de la administración pública nacional e internacional.
      </p>

      <p>
        Las publicaciones se incorporarán conforme se desarrolle la actividad informativa, analítica y documental de esta área.
      </p>
    {% endif %}
  </section>

  <!-- 04. ÁREAS DE ANÁLISIS -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Áreas de análisis</h2>
      <p>Siete dimensiones para examinar las responsabilidades y los resultados de la gestión pública.</p>
    </div>

    <div class="news-grid">

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">01 · GOBIERNO</span>
          <h3 class="news-card-title">Gestión gubernamental</h3>
          <p class="news-card-description">
            Programas de gobierno, prioridades políticas, decisiones ejecutivas, coordinación institucional y cumplimiento de objetivos públicos.
          </p>
          <a class="news-card-link" href="#evaluacion-institucional">Acceder al análisis</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">02 · RESULTADOS</span>
          <h3 class="news-card-title">Evaluación de resultados</h3>
          <p class="news-card-description">
            Resultados de la gestión pública, indicadores de desempeño, cumplimiento de compromisos, eficiencia del gasto y efectos de las decisiones gubernamentales.
          </p>
          <a class="news-card-link" href="#evaluacion-institucional">Acceder al análisis</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">03 · ADMINISTRACIÓN</span>
          <h3 class="news-card-title">Administración del Estado</h3>
          <p class="news-card-description">
            Organización administrativa, competencias institucionales, funcionamiento de los órganos públicos, coordinación entre administraciones y prestación de servicios.
          </p>
          <a class="news-card-link" href="#evaluacion-institucional">Acceder al análisis</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">04 · FINANZAS PÚBLICAS</span>
          <h3 class="news-card-title">Presupuesto y gestión de recursos públicos</h3>
          <p class="news-card-description">
            Asignación presupuestaria, ejecución del gasto, inversión pública, gestión de recursos nacionales, planificación financiera y rendición de cuentas.
          </p>
          <a class="news-card-link" href="#evaluacion-institucional">Acceder al análisis</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">05 · PLANIFICACIÓN</span>
          <h3 class="news-card-title">Decisiones y prioridades nacionales</h3>
          <p class="news-card-description">
            Agendas gubernamentales, planificación estratégica, políticas sectoriales, prioridades de desarrollo y respuesta institucional a las necesidades del país.
          </p>
          <a class="news-card-link" href="#evaluacion-institucional">Acceder al análisis</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">06 · RESPONSABILIDAD</span>
          <h3 class="news-card-title">Responsabilidad y transparencia institucional</h3>
          <p class="news-card-description">
            Responsabilidad pública, acceso a la información, mecanismos de supervisión, integridad institucional y evaluación de la actuación administrativa.
          </p>
          <a class="news-card-link" href="#evaluacion-institucional">Acceder al análisis</a>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">07 · SECTORES PÚBLICOS</span>
          <h3 class="news-card-title">Resultados sectoriales</h3>
          <p class="news-card-description">
            Evaluación de la gestión pública en economía, educación, sanidad, infraestructuras, energía, agricultura, comercio, tecnología y desarrollo social.
          </p>
          <a class="news-card-link" href="#evaluacion-institucional">Acceder al análisis</a>
        </div>
      </article>

    </div>
  </section>

  <!-- 05. CRITERIOS DE EVALUACIÓN -->

  <section class="news-section" id="evaluacion-institucional">
    <div class="news-section-heading">
      <h2>Evaluar la gestión pública</h2>
    </div>

    <div class="news-feature">
      <div class="news-feature-image-link">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/ECONOM%C3%8DA%20Y%20DESARROLLO.png' | relative_url }}"
          alt="Evaluación del desarrollo y los resultados de la gestión pública">
      </div>

      <div class="news-feature-content">
        <h3 class="news-feature-title">Responsabilidades, recursos y resultados verificables</h3>
        <p class="news-feature-description">
          La evaluación institucional permite identificar avances, dificultades, deficiencias y oportunidades de mejora.
        </p>
      </div>
    </div>

    <p>
      La gestión pública debe examinarse a partir de sus responsabilidades, objetivos, recursos utilizados y resultados verificables.
    </p>

    <p>
      El análisis de las políticas y actuaciones gubernamentales no depende de afinidades personales ni de posiciones partidistas. Su fundamento es el interés público, la evidencia disponible y la correspondencia entre la acción institucional y las necesidades de la sociedad.
    </p>

    <p>La evaluación puede considerar, entre otros, los siguientes criterios:</p>

    <ul>
      <li>Correspondencia entre los objetivos anunciados y las actuaciones ejecutadas.</li>
      <li>Disponibilidad y utilización de los recursos públicos.</li>
      <li>Grado de cumplimiento de los programas y compromisos institucionales.</li>
      <li>Calidad, cobertura y continuidad de los servicios públicos.</li>
      <li>Resultados económicos y sociales de las decisiones adoptadas.</li>
      <li>Transparencia, responsabilidad y capacidad de rendición de cuentas.</li>
      <li>Identificación de problemas y medidas correctoras.</li>
    </ul>

    <blockquote>
      <p>
        <strong>El Gobierno es objeto de evaluación por razón de sus responsabilidades públicas; Guinea Ecuatorial es el objeto de nuestro compromiso.</strong>
      </p>
    </blockquote>
  </section>

  <!-- 06. MULTIMEDIA -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Gestión pública en imágenes y vídeos</h2>
    </div>

    <img
      class="news-feature-image"
      src="{{ '/assets/img/%C3%81FRICA%20EN%20IM%C3%81GENES%20Y%20V%C3%8DDEOS.png' | relative_url }}"
      alt="Instituciones y gestión pública en imágenes y vídeos">

    <p>
      Espacio destinado a contenidos audiovisuales sobre actuaciones institucionales, programas públicos, infraestructuras, servicios, comparecencias y acontecimientos relacionados con la administración pública.
    </p>
  </section>

  <!-- 07. DOCUMENTACIÓN Y ARCHIVO -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Documentación y archivo institucional</h2>
    </div>

    <img
      class="news-feature-image"
      src="{{ '/assets/img/DOCUMENTACI%C3%93N%20Y%20CONOCIMIENTO.png' | relative_url }}"
      alt="Documentación y archivo institucional">

    <p>
      Repositorio editorial de presupuestos, informes de ejecución, leyes, decretos, planes nacionales, estadísticas oficiales, auditorías, evaluaciones y documentos de interés público.
    </p>

    <p>
      La documentación permitirá contrastar los compromisos institucionales con las decisiones adoptadas y los resultados disponibles.
    </p>
  </section>

  <!-- 08. PERSPECTIVA EDITORIAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Perspectiva editorial</h2>
    </div>

    <p>
      Nuestra actividad no se dirige contra personas ni depende de la existencia de adversarios. Se fundamenta en cuestionar y evaluar los resultados de la gestión pública, confrontándolos con las necesidades del país y desarrollando alternativas desde una infraestructura intelectual y editorial propia.
    </p>

    <p>
      La evaluación de la gestión pública es una herramienta de conocimiento, responsabilidad institucional y mejora de las condiciones de vida de la sociedad.
    </p>

    <p>
      El análisis editorial distingue entre hechos documentados, declaraciones, alegaciones, interpretaciones y valoraciones. Cuando la información disponible no permite establecer una conclusión, esa limitación debe hacerse explícita.
    </p>
  </section>

  <!-- 09. NAVEGACIÓN -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Más análisis sobre las instituciones y las políticas públicas</h2>
    </div>

    <p>
      <a href="{{ '/analisis/' | relative_url }}">← Volver a Análisis</a>
    </p>

    <p>
      <a href="{{ '/analisis/gobernanza/' | relative_url }}">Consultar Gobernanza y administración →</a>
    </p>

    <p>
      <a href="{{ '/analisis/politicas-publicas/' | relative_url }}">Consultar Políticas públicas →</a>
    </p>
  </section>

  


  {% include section-articles.html section="analisis-gestion-publica" title="Artículos de Gestión pública" %}

<!-- 10. CIERRE EDITORIAL -->

  <footer class="news-footer" style="text-align:center;">
    <p><strong>Noticias de Guinea Ecuatorial™</strong></p>
    <p>Información. Análisis. Investigación. Documentación.</p>
  </footer>
</div>
