---
layout: portfolio
title: Projects
permalink: /projects/
description: Machine learning, computational physics, and hands-on electronics.
---

<div class="project-grid">
  {% for project in site.data.portfolio_projects %}
    <article class="project-card{% if forloop.first %} project-featured{% endif %}">
      <div class="project-media">
        <img src="{{ '/assets/portfolio/' | append: project.image | append: '.webp' | relative_url }}" alt="{{ project.alt | escape }}" width="617" height="411" {% unless forloop.first %}loading="lazy"{% endunless %}>
      </div>
      <div class="project-body">
        <p class="tag">{{ project.category }}</p>
        <h2>{{ project.title }}</h2>
        <div class="project-description">{{ project.description | markdownify }}</div>
        <p class="project-tools">{{ project.tools }}</p>
        {% if project.url %}
          <a class="project-link" href="{{ project.url }}" aria-label="View {{ project.title | escape }} on GitHub">View on GitHub</a>
        {% endif %}
      </div>
    </article>
  {% endfor %}
</div>
<p class="image-credit">Project thumbnails are illustrative.</p>
