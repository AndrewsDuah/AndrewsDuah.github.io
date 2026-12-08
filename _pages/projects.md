---
layout: portfolio
title: Projects
eyebrow: Selected projects
permalink: /projects/
description: Machine learning for collider physics, computational simulation, and hands-on electronics.
---

<div class="project-grid">
  {% for project in site.data.portfolio_projects %}
    <article class="project-card{% if project.featured %} project-featured{% endif %}">
      <div class="project-media{% if project.image_url or project.image_path %} project-diagram{% endif %}">
        {% assign local_image = '/assets/portfolio/' | append: project.image | append: '.webp' %}
        {% assign image_src = project.image_url | default: project.image_path | default: local_image %}
        {% unless image_src contains '://' %}{% assign image_src = image_src | relative_url %}{% endunless %}
        {% capture thumbnail %}
          <img src="{{ image_src | escape }}" alt="{{ project.alt | escape }}" width="{{ project.width | default: 617 }}" height="{{ project.height | default: 411 }}" loading="lazy">
        {% endcapture %}
        {% if project.url %}
          <a class="project-thumbnail-link" href="{{ project.url | escape }}" tabindex="-1" aria-hidden="true">{{ thumbnail }}</a>
        {% else %}
          {{ thumbnail }}
        {% endif %}
        {% if project.featured %}<span class="featured-badge">Featured</span>{% endif %}
      </div>
      <div class="project-body">
        <p class="tag">{{ project.category }}</p>
        <h2>{{ project.title }}</h2>
        {% if project.metrics %}
          <ul class="chip-list chip-list-accent" aria-label="Results">
            {% for metric in project.metrics %}<li>{{ metric }}</li>{% endfor %}
          </ul>
        {% endif %}
        <div class="project-description">{{ project.description | markdownify }}</div>
        <p class="project-tools">{{ project.tools }}</p>
        {% if project.image_credit %}
          <a class="image-credit" href="{{ project.image_url | escape }}">Image: {{ project.image_credit }}</a>
        {% endif %}
        {% if project.url %}
          <a class="text-link" href="{{ project.url }}" aria-label="View {{ project.title | escape }} on GitHub">View on GitHub <span aria-hidden="true">→</span></a>
        {% endif %}
      </div>
    </article>
  {% endfor %}
</div>
<p class="image-credit">The smart car and calculator thumbnails are illustrative.</p>
