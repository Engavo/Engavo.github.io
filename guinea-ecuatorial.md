---
layout: page
title: Guinea Ecuatorial
subtitle: Actualidad nacional, instituciones, sociedad y acontecimientos de interés público.
permalink: /guinea-ecuatorial/
---

<div class="news-container">

  <!-- 01. APERTURA EDITORIAL -->

  <section class="news-section">
    <div class="news-feature">

      <div class="news-feature-image-link">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/guinea-ecuatorial-ciudad.jpg' | relative_url }}"
          alt="Guinea Ecuatorial, territorio, sociedad e instituciones nacionales">
      </div>

      <div class="news-feature-content">
        <span class="news-card-type">ACTUALIDAD NACIONAL</span>
        <h2 class="news-feature-title">Guinea Ecuatorial: actualidad, sociedad e instituciones</h2>
        <p class="news-feature-description">
          Información, análisis, investigación y documentación sobre los acontecimientos nacionales y los procesos que configuran la realidad del país.
        </p>
      </div>

    </div>
  </section>

  <!-- 02. PRESENTACIÓN -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>La actualidad de Guinea Ecuatorial</h2>
    </div>

    <p>
      La actualidad de Guinea Ecuatorial constituye el principal ámbito de atención de Noticias de Guinea Ecuatorial™.
    </p>

    <p>
      Esta sección reúne información, análisis, investigaciones y documentación sobre los acontecimientos nacionales, la actividad institucional y los procesos políticos, económicos y sociales que afectan al país.
    </p>

    <p>
      Nuestro trabajo editorial busca ofrecer elementos para comprender la realidad nacional, examinar la gestión pública y documentar los acontecimientos desde una perspectiva informativa, analítica e independiente.
    </p>
  </section>

  <!-- 03. ACTUALIDAD NACIONAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Última hora y actualidad nacional</h2>
      <p>Seguimiento de los acontecimientos y decisiones de interés público en Guinea Ecuatorial.</p>
    </div>

    {% assign noticias_nacionales = site.posts | where: "section", "guinea-ecuatorial" %}

    {% if noticias_nacionales.size > 0 %}
      <div class="news-grid">
        {% for post in noticias_nacionales limit: 6 %}
          <article class="news-card">

            {% if post.image %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img class="news-card-image" src="{{ post.image | relative_url }}" alt="{{ post.image_alt | default: post.title }}">
              </a>
            {% endif %}

            <div class="news-card-content">
              <span class="news-card-type">GUINEA ECUATORIAL</span>
              <h3 class="news-card-title">
                <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
              </h3>
              <p class="news-card-description">
                {{ post.subtitle | default: post.excerpt | strip_html | truncate: 170 }}
              </p>
              <a class="news-card-link" href="{{ post.url | relative_url }}">Leer información</a>
            </div>

          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>
        Las noticias nacionales se incorporarán progresivamente a esta sección mediante publicaciones editoriales clasificadas por ámbito temático.
      </p>
    {% endif %}
  </section>

  <!-- 04. ÁMBITOS DE COBERTURA -->

  <section class="news-section" id="ambitos-cobertura-guinea">
    <div class="news-section-heading">
      <h2>Ámbitos de cobertura</h2>
      <p>Las principales áreas de información, análisis e investigación sobre Guinea Ecuatorial.</p>
    </div>

    <div class="news-grid">

      <article class="news-card">
        <a class="news-card-image-link" href="{{ '/guinea-ecuatorial/politica-instituciones/' | relative_url }}">
          <img class="news-card-image"
               src="{{ '/assets/img/POL%C3%8DTICA%20E%20INSTITUCIONES.png' | relative_url }}"
               alt="Política e instituciones">
        </a>
        <div class="news-card-content">
          <span class="news-card-type">ESTADO E INSTITUCIONES</span>
          <h3 class="news-card-title">Política e instituciones</h3>
          <p class="news-card-description">
            Seguimiento de las instituciones nacionales, actividad pública, decisiones gubernamentales, administración y organización del Estado.
          </p>
          <a class="news-card-link" href="{{ '/guinea-ecuatorial/politica-instituciones/' | relative_url }}">Acceder a la sección</a>
        </div>
      </article>

      <article class="news-card">
        <a class="news-card-image-link" href="{{ '/guinea-ecuatorial/sociedad-ciudadania/' | relative_url }}">
          <img class="news-card-image"
               src="{{ '/assets/img/SOCIEDAD%2C%20JUVENTUD%20Y%20POBLACI%C3%93N.png' | relative_url }}"
               alt="Sociedad y ciudadanía">
        </a>
        <div class="news-card-content">
          <span class="news-card-type">SOCIEDAD</span>
          <h3 class="news-card-title">Sociedad y ciudadanía</h3>
          <p class="news-card-description">
            Acontecimientos sociales, educación, cultura, juventud, población, derechos ciudadanos y condiciones de vida.
          </p>
          <a class="news-card-link" href="{{ '/guinea-ecuatorial/sociedad-ciudadania/' | relative_url }}">Acceder a la sección</a>
        </div>
      </article>

      <article class="news-card">
        <a class="news-card-image-link" href="{{ '/economia/' | relative_url }}">
          <img class="news-card-image"
               src="{{ '/assets/img/ECONOM%C3%8DA%20Y%20DESARROLLO.png' | relative_url }}"
               alt="Economía nacional">
        </a>
        <div class="news-card-content">
          <span class="news-card-type">ACTIVIDAD ECONÓMICA</span>
          <h3 class="news-card-title">Economía nacional</h3>
          <p class="news-card-description">
            Actividad económica, finanzas públicas, comercio, inversiones, empresas, empleo, producción y diversificación económica.
          </p>
          <a class="news-card-link" href="{{ '/economia/' | relative_url }}">Acceder a la sección</a>
        </div>
      </article>

      <article class="news-card">
        <a class="news-card-image-link" href="{{ '/guinea-ecuatorial/administracion-gestion-publica/' | relative_url }}">
          <img class="news-card-image"
               src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}"
               alt="Administración y gestión pública">
        </a>
        <div class="news-card-content">
          <span class="news-card-type">GESTIÓN INSTITUCIONAL</span>
          <h3 class="news-card-title">Administración y gestión pública</h3>
          <p class="news-card-description">
            Políticas públicas, servicios, gestión administrativa, evaluación de resultados, responsabilidades institucionales y propuestas de mejora.
          </p>
          <a class="news-card-link" href="{{ '/guinea-ecuatorial/administracion-gestion-publica/' | relative_url }}">Acceder a la sección</a>
        </div>
      </article>

      <article class="news-card">
        <a class="news-card-image-link" href="{{ '/guinea-ecuatorial/territorio-infraestructuras/' | relative_url }}">
          <img class="news-card-image"
               src="{{ '/assets/img/guinea-ecuatorial-ciudad.jpg' | relative_url }}"
               alt="Territorio e infraestructuras">
        </a>
        <div class="news-card-content">
          <span class="news-card-type">TERRITORIO Y DESARROLLO</span>
          <h3 class="news-card-title">Territorio e infraestructuras</h3>
          <p class="news-card-description">
            Infraestructuras, energía, transporte, comunicaciones, desarrollo local y transformación de las distintas regiones del país.
          </p>
          <a class="news-card-link" href="{{ '/guinea-ecuatorial/territorio-infraestructuras/' | relative_url }}">Acceder a la sección</a>
        </div>
      </article>

      <article class="news-card">
        <a class="news-card-image-link" href="{{ '/guinea-ecuatorial/educacion-ciencia-conocimiento/' | relative_url }}">
          <img class="news-card-image"
               src="{{ '/assets/img/CIENCIA%2C%20TECNOLOG%C3%8DA%20E%20INNOVACI%C3%93N.png' | relative_url }}"
               alt="Educación, ciencia y conocimiento">
        </a>
        <div class="news-card-content">
          <span class="news-card-type">CONOCIMIENTO</span>
          <h3 class="news-card-title">Educación, ciencia y conocimiento</h3>
          <p class="news-card-description">
            Sistema educativo, formación profesional, investigación, desarrollo científico, universidades y generación de capacidades nacionales.
          </p>
          <a class="news-card-link" href="{{ '/guinea-ecuatorial/educacion-ciencia-conocimiento/' | relative_url }}">Acceder a la sección</a>
        </div>
      </article>

      <article class="news-card">
        <a class="news-card-image-link" href="{{ '/guinea-ecuatorial/cultura-identidad/' | relative_url }}">
          <img class="news-card-image"
               src="{{ '/assets/img/DOCUMENTACI%C3%93N%20Y%20CONOCIMIENTO.png' | relative_url }}"
               alt="Cultura e identidad nacional">
        </a>
        <div class="news-card-content">
          <span class="news-card-type">CULTURA Y PATRIMONIO</span>
          <h3 class="news-card-title">Cultura e identidad nacional</h3>
          <p class="news-card-description">
            Patrimonio cultural, historia, literatura, lenguas, expresiones artísticas y manifestaciones de la diversidad cultural del país.
          </p>
          <a class="news-card-link" href="{{ '/guinea-ecuatorial/cultura-identidad/' | relative_url }}">Acceder a la sección</a>
        </div>
      </article>

      <article class="news-card">
        <a class="news-card-image-link" href="{{ '/guinea-ecuatorial/investigacion-documentacion/' | relative_url }}">
          <img class="news-card-image"
               src="{{ '/assets/img/AN%C3%81LISIS%20E%20INVESTIGACI%C3%93N.png' | relative_url }}"
               alt="Investigación y documentación">
        </a>
        <div class="news-card-content">
          <span class="news-card-type">INVESTIGACIÓN</span>
          <h3 class="news-card-title">Investigación y documentación</h3>
          <p class="news-card-description">
            Informes, investigaciones, antecedentes, documentos y materiales de referencia sobre asuntos de interés nacional.
          </p>
          <a class="news-card-link" href="{{ '/guinea-ecuatorial/investigacion-documentacion/' | relative_url }}">Acceder a la sección</a>
        </div>
      </article>

    </div>
  </section>

  <!-- 05. ANÁLISIS E INVESTIGACIÓN -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Análisis e investigación nacional</h2>
      <p>Contexto, evaluación y documentación para comprender los procesos que afectan al país.</p>
    </div>

    <div class="news-grid">

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Instituciones y gestión pública</h3>
          <p class="news-card-description">
            Análisis de las responsabilidades institucionales, las políticas públicas, la administración y los resultados de la gestión del Estado.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Desarrollo económico y social</h3>
          <p class="news-card-description">
            Investigación sobre producción, empleo, servicios, oportunidades económicas y condiciones de vida de la población.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Territorio y capacidades nacionales</h3>
          <p class="news-card-description">
            Estudios sobre infraestructuras, recursos, conectividad, formación y capacidades para el desarrollo territorial.
          </p>
        </div>
      </article>

      <article class="news-card">
        <div class="news-card-content">
          <h3 class="news-card-title">Antecedentes y documentación</h3>
          <p class="news-card-description">
            Recuperación y contextualización de documentos, acontecimientos, datos y antecedentes relevantes para la comprensión de la realidad nacional.
          </p>
        </div>
      </article>

    </div>
  </section>

  <!-- 06. ÚLTIMAS PUBLICACIONES -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Publicaciones de Guinea Ecuatorial</h2>
      <p>Noticias, investigaciones, artículos y documentos relacionados con el país.</p>
    </div>

    {% assign publicaciones_nacionales = site.posts | where: "section", "guinea-ecuatorial" %}

    {% if publicaciones_nacionales.size > 0 %}
      <div class="news-grid">
        {% for post in publicaciones_nacionales limit: 6 %}
          <article class="news-card">

            {% if post.image %}
              <a class="news-card-image-link" href="{{ post.url | relative_url }}">
                <img class="news-card-image" src="{{ post.image | relative_url }}" alt="{{ post.image_alt | default: post.title }}">
              </a>
            {% endif %}

            <div class="news-card-content">
              <span class="news-card-type">GUINEA ECUATORIAL</span>
              <h3 class="news-card-title">
                <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
              </h3>
              <p class="news-card-description">
                {{ post.subtitle | default: post.excerpt | strip_html | truncate: 170 }}
              </p>
              <a class="news-card-link" href="{{ post.url | relative_url }}">Leer publicación</a>
            </div>

          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>
        Las publicaciones nacionales se incorporarán progresivamente al archivo editorial.
      </p>
    {% endif %}
  </section>

  <!-- 07. MULTIMEDIA -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Guinea Ecuatorial en imágenes y vídeos</h2>
      <p>Un espacio para documentar el territorio, la sociedad, las instituciones y los acontecimientos nacionales.</p>
    </div>

    <div class="news-feature">
      <div class="news-feature-image-link">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/guinea-ecuatorial-ciudad.jpg' | relative_url }}"
          alt="Entorno urbano y territorio de Guinea Ecuatorial">
      </div>

      <div class="news-feature-content">
        <h3 class="news-feature-title">El país en imágenes</h3>
        <p class="news-feature-description">
          Fotografías, vídeos y materiales visuales para contextualizar los acontecimientos y documentar la realidad nacional.
        </p>
      </div>
    </div>
  </section>

  <!-- 08. PERSPECTIVA EDITORIAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Perspectiva editorial</h2>
    </div>

    <p>
      El análisis de la realidad nacional exige distinguir entre los acontecimientos, las decisiones institucionales, sus resultados y las consecuencias que producen en la sociedad.
    </p>

    <p>
      Por ello, esta sección presta atención tanto a los hechos como a los procesos que permiten comprenderlos. La evaluación de la gestión pública debe considerar las responsabilidades de las instituciones y su relación con las necesidades del país.
    </p>

    <blockquote>
      <p>
        <strong>El Gobierno es objeto de evaluación por razón de sus responsabilidades públicas; Guinea Ecuatorial es el objeto de nuestro compromiso.</strong>
      </p>
    </blockquote>
  </section>

  <!-- 09. ARCHIVO NACIONAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Archivo de Guinea Ecuatorial</h2>
      <p>Memoria documental y seguimiento de los acontecimientos nacionales.</p>
    </div>

    <p>
      Este espacio reunirá documentos, informes, investigaciones, estadísticas, referencias institucionales y materiales de consulta sobre la historia reciente y la evolución política, económica y social del país.
    </p>
  </section>

  <!-- 10. IDENTIDAD EDITORIAL -->

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Información, análisis e investigación independiente</h2>
    </div>

    <p>
      Cada publicación deberá contribuir a informar, contextualizar, analizar o documentar un asunto de interés nacional.
    </p>

    <p>
      Noticias de Guinea Ecuatorial™ desarrolla su actividad editorial con atención a la precisión de los datos, la identificación de las fuentes y la diferenciación entre hechos, declaraciones, alegaciones, opiniones y análisis.
    </p>
  </section>

  <!-- 11. CIERRE -->

  <footer class="news-footer" style="text-align:center;">
    <p><strong>Noticias de Guinea Ecuatorial™</strong></p>
    <p>Información. Análisis. Investigación. Documentación.</p>
  </footer>

</div>
