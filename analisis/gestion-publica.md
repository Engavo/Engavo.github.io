---
layout: page
title: Política y gestión pública
subtitle: Decisiones gubernamentales, evaluación institucional y resultados de la administración
permalink: /analisis/gestion-publica/
---

<div class="news-home">

<!-- APERTURA EDITORIAL -->

<section style="margin-bottom:35px;">
  <img
    src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}"
    alt="Instituciones y gestión pública"
    style="width:100%; max-height:440px; object-fit:cover; display:block;">

  <h2 style="margin-top:25px;">Política y gestión pública</h2>

  <p>Análisis de las decisiones políticas, las actuaciones gubernamentales y los resultados de la gestión de los asuntos públicos.</p>
</section>

<hr>

<!-- PRESENTACIÓN -->

<section>
  <h2>Las instituciones, sus responsabilidades y sus resultados</h2>

  <p>Examinamos las prioridades nacionales, los programas gubernamentales, la ejecución de las políticas, el funcionamiento de las instituciones y la correspondencia entre los compromisos públicos, los recursos disponibles y los resultados obtenidos.</p>

  <p>La gestión pública debe entenderse como una responsabilidad institucional cuyo desempeño puede y debe analizarse mediante información, documentación, indicadores y resultados verificables.</p>
</section>

<hr>

<!-- ACTUALIDAD -->

<section>
  <h2>Actualidad y evaluación de la gestión pública</h2>

  {% assign public_management_posts = site.posts | where: "section", "gestion-publica" %}

  {% if public_management_posts.size > 0 %}

    {% for post in public_management_posts limit:6 %}

      <article style="margin-bottom:28px; padding-bottom:20px; border-bottom:1px solid #DCE2E8;">

        {% if post.image and post.image != "" %}
          <img
            src="{{ post.image | relative_url }}"
            alt="{{ post.image_alt | default: post.title }}"
            style="width:100%; max-height:300px; object-fit:cover;">
        {% endif %}

        <h3>
          <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
        </h3>

        {% if post.subtitle %}
          <p>{{ post.subtitle }}</p>
        {% endif %}

        <p>
          <a href="{{ post.url | relative_url }}">LEER PUBLICACIÓN →</a>
        </p>

      </article>

    {% endfor %}

  {% else %}

    <p>Este espacio reunirá noticias, análisis, investigaciones, evaluaciones, informes y documentación sobre decisiones gubernamentales, políticas institucionales y resultados de la administración pública nacional e internacional.</p>

    <p>Las publicaciones se incorporarán conforme se desarrolle la actividad informativa, analítica y documental de esta área.</p>

  {% endif %}
</section>

<hr>

<!-- ÁREAS DE ANÁLISIS -->

<section>
  <h2>Áreas de análisis</h2>

  <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(250px,1fr)); gap:25px;">

    <article id="gestion-gubernamental">
      <img
        src="{{ '/assets/img/instituciones-publicas.jpg' | relative_url }}"
        alt="Gestión gubernamental"
        style="width:100%; height:190px; object-fit:cover;">
      <h3>Gestión gubernamental</h3>
      <p>Programas de gobierno, prioridades políticas, decisiones ejecutivas, coordinación institucional y cumplimiento de objetivos públicos.</p>
      <a href="#evaluacion-institucional">ACCEDER AL ANÁLISIS →</a>
    </article>

    <article id="evaluacion-resultados">
      <img
        src="{{ '/assets/img/ECONOMÍA Y DESARROLLO.png' | relative_url }}"
        alt="Evaluación de resultados de la gestión pública"
        style="width:100%; height:190px; object-fit:cover;">
      <h3>Evaluación de resultados</h3>
      <p>Resultados de la gestión pública, indicadores de desempeño, cumplimiento de compromisos, eficiencia del gasto y efectos de las decisiones gubernamentales.</p>
      <a href="#evaluacion-institucional">ACCEDER AL ANÁLISIS →</a>
    </article>

    <article id="administracion-estado">
      <img
        src="{{ '/assets/img/POLÍTICA E INSTITUCIONES.png' | relative_url }}"
        alt="Administración del Estado"
        style="width:100%; height:190px; object-fit:cover;">
      <h3>Administración del Estado</h3>
      <p>Organización administrativa, competencias institucionales, funcionamiento de los órganos públicos, coordinación entre administraciones y prestación de servicios.</p>
      <a href="#evaluacion-institucional">ACCEDER AL ANÁLISIS →</a>
    </article>

    <article id="presupuesto-recursos">
      <img
        src="{{ '/assets/img/ECONOMÍA Y DESARROLLO.png' | relative_url }}"
        alt="Presupuesto y gestión de recursos públicos"
        style="width:100%; height:190px; object-fit:cover;">
      <h3>Presupuesto y gestión de recursos públicos</h3>
      <p>Asignación presupuestaria, ejecución del gasto, inversión pública, gestión de recursos nacionales, planificación financiera y rendición de cuentas.</p>
      <a href="#evaluacion-institucional">ACCEDER AL ANÁLISIS →</a>
    </article>

    <article id="prioridades-nacionales">
      <img
        src="{{ '/assets/img/guinea-ecuatorial-ciudad.jpg' | relative_url }}"
        alt="Decisiones y prioridades nacionales"
        style="width:100%; height:190px; object-fit:cover;">
      <h3>Decisiones y prioridades nacionales</h3>
      <p>Agendas gubernamentales, planificación estratégica, políticas sectoriales, prioridades de desarrollo y respuesta institucional a las necesidades del país.</p>
      <a href="#evaluacion-institucional">ACCEDER AL ANÁLISIS →</a>
    </article>

    <article id="transparencia-institucional">
      <img
        src="{{ '/assets/img/DOCUMENTACIÓN Y CONOCIMIENTO.png' | relative_url }}"
        alt="Responsabilidad y transparencia institucional"
        style="width:100%; height:190px; object-fit:cover;">
      <h3>Responsabilidad y transparencia institucional</h3>
      <p>Responsabilidad pública, acceso a la información, mecanismos de supervisión, integridad institucional y evaluación de la actuación administrativa.</p>
      <a href="#evaluacion-institucional">ACCEDER AL ANÁLISIS →</a>
    </article>

    <article id="resultados-sectoriales">
      <img
        src="{{ '/assets/img/investigacion-documentacion.jpg' | relative_url }}"
        alt="Evaluación sectorial de la gestión pública"
        style="width:100%; height:190px; object-fit:cover;">
      <h3>Resultados sectoriales</h3>
      <p>Evaluación de la gestión pública en economía, educación, sanidad, infraestructuras, energía, agricultura, comercio, tecnología y desarrollo social.</p>
      <a href="#evaluacion-institucional">ACCEDER AL ANÁLISIS →</a>
    </article>

  </div>
</section>

<hr>

<!-- CRITERIOS DE EVALUACIÓN -->

<section id="evaluacion-institucional">
  <h2>Evaluar la gestión pública</h2>

  <p>La gestión pública debe examinarse a partir de sus responsabilidades, objetivos, recursos utilizados y resultados verificables. La evaluación institucional permite identificar avances, dificultades, deficiencias y oportunidades de mejora.</p>

  <p>El análisis de las políticas y actuaciones gubernamentales no depende de afinidades personales ni de posiciones partidistas. Su fundamento es el interés público, la evidencia disponible y la correspondencia entre la acción institucional y las necesidades de la sociedad.</p>

  <blockquote>
    <p><strong>El Gobierno es objeto de evaluación por razón de sus responsabilidades públicas; Guinea Ecuatorial es el objeto de nuestro compromiso.</strong></p>
  </blockquote>
</section>

<hr>

<!-- MULTIMEDIA -->

<section id="multimedia-gestion-publica">
  <h2>Gestión pública en imágenes y vídeos</h2>

  <img
    src="{{ '/assets/img/ÁFRICA EN IMÁGENES Y VÍDEOS.png' | relative_url }}"
    alt="Instituciones y gestión pública en imágenes y vídeos"
    style="width:100%; max-height:340px; object-fit:cover;">

  <p>Espacio destinado a contenidos audiovisuales sobre actuaciones institucionales, programas públicos, infraestructuras, servicios, comparecencias y acontecimientos relacionados con la administración pública.</p>
</section>

<hr>

<!-- DOCUMENTACIÓN -->

<section id="archivo-gestion-publica">
  <h2>Documentación y archivo institucional</h2>

  <img
    src="{{ '/assets/img/DOCUMENTACIÓN Y CONOCIMIENTO.png' | relative_url }}"
    alt="Documentación y archivo institucional"
    style="width:100%; max-height:300px; object-fit:cover;">

  <p>Repositorio editorial de presupuestos, informes de ejecución, leyes, decretos, planes nacionales, estadísticas oficiales, auditorías, evaluaciones y documentos de interés público.</p>

  <p>La documentación permitirá contrastar los compromisos institucionales con las decisiones adoptadas y los resultados disponibles.</p>
</section>

<hr>

<!-- PERSPECTIVA EDITORIAL -->

<section>
  <h2>Perspectiva editorial</h2>

  <p>Nuestra actividad no se dirige contra personas ni depende de la existencia de adversarios. Se fundamenta en cuestionar y evaluar los resultados de la gestión pública, confrontándolos con las necesidades del país y desarrollando alternativas desde una infraestructura intelectual y editorial propia.</p>

  <p>La evaluación de la gestión pública es una herramienta de conocimiento, responsabilidad institucional y mejora de las condiciones de vida de la sociedad.</p>
</section>

<hr>

<footer style="text-align:center; color:#FFFFFF; background:#102A43; padding:22px;">
  <p style="color:#FFFFFF;"><strong>Noticias de Guinea Ecuatorial™</strong></p>
  <p style="color:#FFFFFF;">Información. Análisis. Investigación. Documentación.</p>
</footer>

</div>
