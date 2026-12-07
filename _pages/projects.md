---
layout: portfolio
title: Projects
permalink: /projects/
description: Machine learning, computational physics, and hands-on electronics.
---

<div class="project-grid">
  {% for project in site.data.portfolio_projects %}
    <article class="project-card">
      <div class="project-media{% if project.image_url %} project-diagram{% endif %}">
        {% assign local_image = '/assets/portfolio/' | append: project.image | append: '.webp' | relative_url %}
        {% capture thumbnail %}
          <img src="{{ project.image_url | default: local_image | escape }}" alt="{{ project.alt | escape }}" width="617" height="411" loading="lazy">
        {% endcapture %}
        {% if project.link_thumbnail %}
          <a class="project-thumbnail-link" href="{{ project.url | escape }}" aria-label="View {{ project.title | escape }} on GitHub">{{ thumbnail }}</a>
        {% else %}
          {{ thumbnail }}
        {% endif %}
      </div>
      <div class="project-body">
        <p class="tag">{{ project.category }}</p>
        <h2>{{ project.title }}</h2>
        <div class="project-description">{{ project.description | markdownify }}</div>
        <p class="project-tools">{{ project.tools }}</p>
        {% if project.image_credit %}
          <a class="image-credit" href="{{ project.image_url | escape }}">{{ project.image_credit }}</a>
        {% endif %}
        {% if project.url %}
          <a class="project-link" href="{{ project.url }}" aria-label="View {{ project.title | escape }} on GitHub">View on GitHub</a>
        {% endif %}
      </div>
    </article>
  {% endfor %}
</div>
<p class="image-credit">The collision display, smart car, and calculator thumbnails are illustrative.</p>
