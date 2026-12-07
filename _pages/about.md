---
layout: portfolio
title: About
permalink: /
---

<section class="profile" aria-labelledby="intro-title">
  <div class="profile-copy">
    <p class="metadata">Physics · Gettysburg College</p>
    <h1 id="intro-title">Andrews Agyemang-Duah</h1>
    <p class="profile-intro">I’m a physics undergraduate at Gettysburg College interested in particle physics, detector data, and scientific computing. My research includes a search for long-lived particles with CMS at Fermilab and measurements of proton energy loss through thin films at Gettysburg.</p>
    <div class="actions">
      <a class="button button-primary" href="{{ '/research/' | relative_url }}">Research</a>
      <a class="button button-secondary" href="{{ '/cv/' | relative_url }}">Curriculum vitae</a>
    </div>
  </div>
  {% assign profile_photo = site.static_files | where: "path", "/assets/portfolio/andrews-fermilab.jpg" | first %}
  {% unless profile_photo %}
    {% assign profile_photo = site.static_files | where: "path", "/assets/portfolio/andrews-fermilab.jpeg" | first %}
  {% endunless %}
  {% if profile_photo %}
    <figure class="profile-photo">
      <img src="{{ profile_photo.path | relative_url }}" alt="Andrews Agyemang-Duah presenting his CMS research at Fermilab" width="768" height="1024">
      <figcaption>Presenting CMS research at Fermilab.</figcaption>
    </figure>
  {% endif %}
</section>

<section class="home-section" aria-labelledby="work-title">
  <div class="section-heading">
    <h2 id="work-title">Selected work</h2>
  </div>
  <div class="work-grid">
    <article class="work-card">
      <p class="metadata">Particle physics</p>
      <h3><a href="{{ '/research/' | relative_url }}">CMS and accelerator research</a></h3>
      <p>Long-lived particle searches at Fermilab and thin-film measurements at Gettysburg.</p>
    </article>
    <article class="work-card">
      <p class="metadata">Scientific computing</p>
      <h3><a href="{{ '/projects/' | relative_url }}">Projects</a></h3>
      <p>Machine learning for collision data, a double-pendulum simulation, and electronics.</p>
    </article>
    <article class="work-card">
      <p class="metadata">Conferences</p>
      <h3><a href="{{ '/presentations/' | relative_url }}">Talks and posters</a></h3>
      <p>Conference presentations, research materials, and poster awards.</p>
    </article>
  </div>
</section>
