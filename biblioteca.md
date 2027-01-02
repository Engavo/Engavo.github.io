---
layout: page
title: Biblioteca Digital
subtitle: Fondo bibliográfico y catálogo digital de la obra de Javier Clemente Engonga Avomo.
permalink: /biblioteca/
---

<div class="news-container">

  <section class="news-section">
    <div class="news-feature">
      <div class="news-feature-image-link">
        <img
          class="news-feature-image"
          src="{{ '/assets/img/DOCUMENTACI%C3%93N%20Y%20CONOCIMIENTO.png' | relative_url }}"
          alt="Biblioteca Digital: libros, conocimiento y patrimonio intelectual"
          loading="eager">
      </div>
      <div class="news-feature-content">
        <span class="news-card-type">BIBLIOTECA DIGITAL · FONDO BIBLIOGRÁFICO</span>
        <h2 class="news-feature-title">La obra intelectual de Javier Clemente Engonga Avomo</h2>
        <p class="news-feature-description">
          Esta biblioteca digital reúne y organiza libros, manuscritos, ensayos, investigaciones, informes y otras publicaciones vinculadas a la producción intelectual de Javier Clemente Engonga Avomo. Es un espacio de consulta, preservación y difusión del conocimiento, con especial atención a Guinea Ecuatorial, África y sus relaciones con el mundo.
        </p>
      </div>
    </div>
  </section>

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Una biblioteca de pensamiento, investigación y creación</h2>
    </div>
    <p>
      Este fondo reúne y preserva la producción intelectual desarrollada por Javier Clemente Engonga Avomo a lo largo de distintas etapas y en varios idiomas. Sus obras exploran la historia, la política, la economía, la sociedad, la cultura, la filosofía y la tecnología, con especial atención a Guinea Ecuatorial, África y sus relaciones con el mundo. En ellas se abordan, desde distintas perspectivas, la identidad y la memoria africanas, la evolución de las instituciones, los modelos de desarrollo y las transformaciones que configuran el presente y el futuro de nuestras sociedades.
    </p>
    <p>
      Su contenido abarca una amplia diversidad de géneros y disciplinas: libros, ensayos, investigaciones, análisis, estudios, informes, documentos estratégicos, textos de divulgación y obras literarias y creativas. La colección incorpora asimismo trabajos dedicados a la innovación, la inteligencia artificial, la economía digital, el comercio, la gobernanza y la transformación social. Esta diversidad permite aproximarse a una obra transversal, construida en torno a preguntas, ideas y propuestas que conectan el pensamiento con los grandes desafíos de nuestro tiempo.
    </p>
    <p>
      El catálogo conserva también distintas ediciones, traducciones y materiales complementarios. Cuando una obra cuenta con varias versiones, estas se identifican y revisan bibliográficamente para distinguir con claridad las ediciones lingüísticas y los formatos digitales, evitar duplicidades y ofrecer al lector una referencia documental cada vez más precisa. La catalogación se actualiza progresivamente conforme se verifican los datos de cada publicación.
    </p>
  </section>

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Áreas temáticas del fondo</h2>
      <p>Una colección transversal organizada en torno a los principales campos de reflexión y producción editorial.</p>
    </div>
    <div class="news-grid">
      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">HISTORIA · IDENTIDAD · CULTURA</span>
          <h3 class="news-card-title">Guinea Ecuatorial y memoria africana</h3>
          <p class="news-card-description">Historia, memoria colectiva, identidad, patrimonio, pensamiento africano, sociedades y procesos de transformación de Guinea Ecuatorial y del continente.</p>
        </div>
      </article>
      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">POLÍTICA · ESTADO · GOBERNANZA</span>
          <h3 class="news-card-title">Instituciones y organización política</h3>
          <p class="news-card-description">Estado, administración pública, gobernanza, liderazgo, políticas públicas, instituciones, soberanía y modelos de organización nacional.</p>
        </div>
      </article>
      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">ECONOMÍA · COMERCIO · DESARROLLO</span>
          <h3 class="news-card-title">Economía y transformación productiva</h3>
          <p class="news-card-description">Comercio, inversión, empresa, diversificación, recursos naturales, integración económica, desarrollo y estrategias de creación de valor.</p>
        </div>
      </article>
      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">TECNOLOGÍA · CIENCIA · INNOVACIÓN</span>
          <h3 class="news-card-title">Tecnología y futuro digital</h3>
          <p class="news-card-description">Inteligencia artificial, transformación digital, soberanía tecnológica, innovación, conocimiento científico y nuevas formas de organización económica y social.</p>
        </div>
      </article>
      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">FILOSOFÍA · ÉTICA · PENSAMIENTO</span>
          <h3 class="news-card-title">Filosofía y reflexión humanística</h3>
          <p class="news-card-description">Ética, consciencia, espiritualidad, filosofía, reflexión sobre la condición humana y búsqueda de sentido.</p>
        </div>
      </article>
      <article class="news-card">
        <div class="news-card-content">
          <span class="news-card-type">LITERATURA · CREACIÓN · DIVULGACIÓN</span>
          <h3 class="news-card-title">Literatura y expresión creativa</h3>
          <p class="news-card-description">Narrativa, poesía, textos creativos, obras de divulgación y publicaciones dirigidas a lectores de distintas edades, lenguas y contextos.</p>
        </div>
      </article>
    </div>
  </section>

  {% assign inventario = site.data.biblioteca_libros %}
  {% assign registros_libros = inventario.registros %}
  {% assign total_libros = registros_libros | size %}

  <section class="news-section" id="catalogo-bibliografico">
    <div class="news-section-heading">
      <h2>Inventario digital de publicaciones</h2>
      <p>Consulta los libros, revistas, informes, estudios, expedientes y otros documentos digitales incorporados al inventario.</p>
    </div>

    {% if total_libros > 0 %}
      <p>
        <strong>Archivos registrados:</strong> {{ total_libros }}.
        <strong>Portadas asociadas:</strong> {{ inventario.total_portadas | default: 0 }}.
        <strong>Archivos sin portada:</strong> {{ inventario.total_sin_portada | default: 0 }}. <strong>Grupos con posible duplicado:</strong> {{ inventario.possible_duplicate_groups | default: 0 }}.
      </p>
      {% if inventario.actualizado %}
        <p><small>Inventario actualizado: {{ inventario.actualizado | date: "%d/%m/%Y %H:%M" }} UTC.</small></p>
            <p><small>La clasificación del tipo documental se infiere provisionalmente del título del archivo y debe confirmarse mediante revisión del PDF. Los registros con nombres coincidentes se conservan y se señalan para cotejo; no se eliminan automáticamente.</small></p>
{% endif %}

      <div class="biblioteca-search" style="margin:1.25rem 0 1.5rem;padding:1rem;border:1px solid #d9e1e8;border-radius:8px;background:#f7f9fb;">
        <label for="biblioteca-search-input" style="display:block;font-weight:700;margin-bottom:.45rem;">Buscar en las publicaciones</label>
        <input id="biblioteca-search-input" type="search" placeholder="Escribe un título, tema, idioma o tipo de documento…" autocomplete="off"
               style="display:block;width:100%;max-width:100%;padding:.8rem .9rem;border:1px solid #9aa9b7;border-radius:6px;background:#fff;color:#172b3a;font:inherit;">
        <div id="biblioteca-catalog-filters" class="biblioteca-catalog-filters" role="group" aria-label="Filtrar publicaciones por tipo documental">
          <button type="button" class="biblioteca-filter-btn is-active" data-document-filter="ALL" aria-pressed="true">Todos</button>
          <button type="button" class="biblioteca-filter-btn" data-document-filter="LIBRO" aria-pressed="false">Libros</button>
          <button type="button" class="biblioteca-filter-btn" data-document-filter="INFORME" aria-pressed="false">Informes</button>
          <button type="button" class="biblioteca-filter-btn" data-document-filter="MANUAL / GUÍA" aria-pressed="false">Manuales / guías</button>
          <button type="button" class="biblioteca-filter-btn" data-document-filter="REVISTA" aria-pressed="false">Revistas</button>
          <button type="button" class="biblioteca-filter-btn" data-document-filter="DOSSIER" aria-pressed="false">Dossiers</button>
        </div>
        <p id="biblioteca-search-count" aria-live="polite" style="margin:.6rem 0 0;font-size:.9rem;color:#52616f;">Mostrando {{ total_libros }} publicaciones.</p>
      </div>
      <p id="biblioteca-search-empty" hidden style="display:none;padding:1rem;text-align:center;color:#52616f;">No se encontraron publicaciones con ese criterio.</p>
      <div class="news-grid" id="biblioteca-catalogo-resultados">
        {% for libro in registros_libros %}
          <article class="news-card" data-biblioteca-card data-document-type="{{ libro.document_type | default: 'PUBLICACIÓN' | escape }}" data-search-text="{{ libro.display_title | default: libro.title | escape }} {{ libro.document_type | default: 'PUBLICACIÓN' | escape }}">
            <div class="news-card-image-link"
                 style="aspect-ratio:3/4;overflow:hidden;background:#eef1f4;display:flex;align-items:center;justify-content:center;">
              {% if libro.cover_url and libro.cover_url != "" %}
                <img src="{{ libro.cover_url | escape }}"
                     alt="Portada de {{ libro.display_title | default: libro.title | escape }}"
                     loading="lazy"
                     style="display:block;width:100%;height:100%;object-fit:contain;">
              {% else %}
                <span style="padding:1rem;color:#52616f;text-align:center;">PORTADA NO DISPONIBLE</span>
              {% endif %}
            </div>
            <div class="news-card-content">
              <span class="news-card-type">{{ libro.document_type | default: 'PUBLICACIÓN' | escape }} · ARCHIVO DIGITAL</span>
              <h3 class="news-card-title">{{ libro.display_title | default: libro.title | escape }}</h3>
              <a class="news-card-link" href="{{ '/biblioteca/catalogo/' | append: libro.catalog_slug | append: '/' | relative_url }}">Consultar ficha individual →</a>
              {% if libro.drive_url and libro.drive_url != "" %}
                <a class="news-card-link"
                   href="{{ libro.drive_url | escape }}"
                   target="_blank" rel="noopener noreferrer">Consultar archivo en Google Drive →</a>
              {% else %}
                <p><strong>Enlace de consulta:</strong> no consta en el inventario.</p>
              {% endif %}
            </div>
          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>El catálogo se mostrará aquí cuando se complete la sincronización del inventario bibliográfico.</p>
    {% endif %}
  </section>

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Fichas bibliográficas de referencia</h2>
    </div>
    <p>
      Además del inventario de archivos digitales, la Biblioteca mantiene 26 fichas individuales de obras y publicaciones. Sus datos editoriales se completan únicamente cuando pueden cotejarse con una fuente documental.
    </p>
    <p><a class="news-card-link" href="{{ '/biblioteca/libros/#fichas-editoriales' | relative_url }}">Consultar las 26 fichas bibliográficas →</a></p>
  </section>

  <section class="news-section">
    <div class="news-section-heading">
      <h2>Sobre el catálogo y las condiciones de consulta</h2>
    </div>
    <p>
      Los registros se alimentan del inventario digital y conservan los enlaces de origen asociados a cada archivo. La disponibilidad de un documento depende de los permisos de acceso configurados en su ubicación de almacenamiento. Si un enlace no permite abrir un archivo, puede deberse a que sus permisos todavía no sean públicos o a que el documento esté sujeto a revisión.
    </p>
    <p>
      La presencia de una ficha o de una portada no significa, por sí sola, que la obra sea de libre reproducción, descarga, distribución o explotación comercial. Los derechos de autor y las condiciones legales de cada publicación deben respetarse. Los datos bibliográficos se completarán y corregirán progresivamente conforme se verifiquen las autorías, ediciones, idiomas y demás metadatos.
    </p>
    <p>
      Esta biblioteca tiene una vocación de preservación y acceso al conocimiento. Su propósito es facilitar que lectores, investigadores, estudiantes e instituciones puedan descubrir la producción intelectual reunida en el fondo, identificar sus materiales y consultar aquellos archivos cuyo acceso esté habilitado.
    </p>
  </section>

  <footer class="news-footer" style="text-align:center;">
    <p><strong>Biblioteca Digital de Guinea Ecuatorial™</strong></p>
    <p>Fondo bibliográfico de Javier Clemente Engonga Avomo</p>
    <p>Conocimiento. Memoria. Pensamiento. Creación.</p>
  </footer>

<script>
(function () {
  function initBibliotecaSearch() {
    var input = document.getElementById('biblioteca-search-input');
    var grid = document.getElementById('biblioteca-catalogo-resultados');
    var count = document.getElementById('biblioteca-search-count');
    var empty = document.getElementById('biblioteca-search-empty');
    if (!input || !grid || !count || !empty) return;

    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-biblioteca-card]'));
    var filterButtons = Array.prototype.slice.call(document.querySelectorAll('[data-document-filter]'));
    var total = cards.length;
    var activeType = 'ALL';
    function normalize(value) {
      return String(value || '').toLocaleLowerCase('es')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    }
    function updateFilterLabels() {
      var labels = {
        ALL: 'Todos', LIBRO: 'Libros', INFORME: 'Informes',
        'MANUAL / GUÍA': 'Manuales / guías', REVISTA: 'Revistas', DOSSIER: 'Dossiers'
      };
      filterButtons.forEach(function (button) {
        var type = button.getAttribute('data-document-filter');
        var amount = type === 'ALL' ? total : cards.filter(function (card) {
          return (card.getAttribute('data-document-type') || '').toUpperCase() === type;
        }).length;
        button.textContent = labels[type] + ' (' + amount + ')';
      });
    }
    function filter() {
      var query = normalize(input.value);
      var visible = 0;
      cards.forEach(function (card) {
        var text = normalize(card.getAttribute('data-search-text') || card.textContent);
        var type = (card.getAttribute('data-document-type') || '').toUpperCase();
        var matches = (!query || text.indexOf(query) !== -1) &&
          (activeType === 'ALL' || type === activeType);
        card.style.display = matches ? '' : 'none';
        if (matches) visible++;
      });
      count.textContent = 'Mostrando ' + visible + ' de ' + total + ' publicaciones.';
      empty.hidden = visible !== 0;
    }
    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        activeType = button.getAttribute('data-document-filter') || 'ALL';
        filterButtons.forEach(function (item) {
          var selected = item === button;
          item.classList.toggle('is-active', selected);
          item.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
        filter();
      });
    });
    updateFilterLabels();
    input.addEventListener('input', filter);
    filter();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBibliotecaSearch);
  } else {
    initBibliotecaSearch();
  }
})();
</script>

</div>
