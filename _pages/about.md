---
layout: portfolio
title: About
permalink: /
---

<section class="hero" aria-labelledby="intro-title">
  <div class="hero-copy">
    <p class="hero-label">Physics · Gettysburg College</p>
    <h1 id="intro-title">Andrews<br> Agyemang-Duah</h1>
    <p class="hero-intro">I study particle physics and build tools for scientific computing, from analyzing CMS detector data to simulating chaotic systems.</p>
    <div class="actions">
      <a class="button button-light" href="{{ '/research/' | relative_url }}">Explore my research</a>
      <a class="button button-outline" href="{{ '/cv/' | relative_url }}">View CV</a>
    </div>
  </div>
  <div class="hero-image">
    <img src="{{ '/assets/portfolio/detector.webp' | relative_url }}" alt="" width="617" height="411" fetchpriority="high">
  </div>
</section>

<section class="home-section" aria-labelledby="work-title">
  <div class="section-heading">
    <h2 id="work-title">Selected work</h2>
    <p>Research, scientific software, and conference presentations.</p>
  </div>
  <div class="work-grid">
    <a class="work-card" href="{{ '/research/' | relative_url }}">
      <span class="tag">Research</span>
      <h3>Particle physics &amp; accelerator experiments</h3>
      <p>Searching for long-lived particles at Fermilab and measuring proton energy loss at Gettysburg.</p>
      <span class="card-link">Explore research</span>
    </a>
    <a class="work-card" href="{{ '/projects/' | relative_url }}">
      <span class="tag">Projects</span>
      <h3>Scientific computing &amp; electronics</h3>
      <p>Machine learning for collision data, a double-pendulum simulation, and Arduino prototypes.</p>
      <span class="card-link">Browse projects</span>
    </a>
    <a class="work-card" href="{{ '/presentations/' | relative_url }}">
      <span class="tag">Presentations</span>
      <h3>Conference talks &amp; posters</h3>
      <p>Presentations at Fermilab, the American Physical Society, and the NSBP–NSHP joint conference.</p>
      <span class="card-link">View presentations</span>
    </a>
  </div>
</section>
