---
layout: portfolio
title: About
permalink: /
---

<section class="profile" aria-labelledby="intro-title">
  <div class="profile-copy">
    <h1 id="intro-title">Andrews Agyemang-Duah</h1>
    <p class="profile-intro"><span>I am a senior physics major at Gettysburg College focused on experimental particle and nuclear physics. My work spans searching for long-lived particles using CMS Run-3 muon detector data at Fermilab and measuring proton energy loss through thin films on Gettysburg's particle accelerator. I am currently applying to physics PhD programs for Fall 2027.</span></p>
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
    <a class="work-card" href="{{ '/research/' | relative_url }}">Research</a>
    <a class="work-card" href="{{ '/projects/' | relative_url }}">Projects</a>
    <a class="work-card" href="{{ '/presentations/' | relative_url }}">Presentations</a>
  </div>
</section>
