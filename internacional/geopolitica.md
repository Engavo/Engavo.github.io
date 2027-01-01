---
layout: page
title: "Geopolítica y seguridad internacional"
subtitle: "Conflictos y prevención, competencia estratégica, seguridad marítima, rutas comerciales y cambios en el equilibrio de poder."
permalink: /internacional/geopolitica/
---

<div class="news-container">
  <section class="news-section"><div class="news-section-heading"><span class="news-card-type">INTERNACIONAL · ÁREA GEOPOLÍTICA Y SEGURIDAD INTERNACIONAL</span><h2>Geopolítica y seguridad internacional</h2><p>Conflictos y prevención, competencia estratégica, seguridad marítima, rutas comerciales y cambios en el equilibrio de poder.</p></div></section>
  <section class="news-section"><div class="news-section-heading"><h2>Noticias y análisis</h2><p>Publicaciones específicas de esta área, ordenadas de más recientes a más antiguas.</p></div>
  {% assign area_posts = site.posts | where: "section", "internacional-geopolitica" | sort: "date" | reverse %}
  {% if area_posts.size > 0 %}<div class="news-grid">{% for post in area_posts %}<article class="news-card"><div class="news-card-content"><div class="news-card-meta"><span class="news-card-type">{{ post.content_type | default: "NOTICIA" | upcase }}</span><time>{{ post.date | date: "%d/%m/%Y" }}</time></div><h3 class="news-card-title"><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h3><p class="news-card-description">{{ post.subtitle }}</p><a class="news-card-link" href="{{ post.url | relative_url }}">LEER PUBLICACIÓN →</a></div></article>{% endfor %}</div>{% else %}<p>Las publicaciones de esta área aparecerán aquí una vez verificadas y publicadas.</p>{% endif %}
  </section>
  <p><a href="/internacional/">← Volver a Internacional</a></p>
</div>
