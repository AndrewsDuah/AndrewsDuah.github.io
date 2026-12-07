---
layout: portfolio
title: Research
permalink: /research/
description: Experimental particle physics at Fermilab and accelerator-based measurements at Gettysburg College.
---

<div class="research-list">
  <article class="research-card" aria-labelledby="cms-title">
    <a class="research-thumbnail" href="{{ '/research/long-lived-particles/' | relative_url }}" aria-labelledby="cms-title">
      {% assign cms_image = site.static_files | where: "path", "/assets/portfolio/research-cms.png" | first %}
      {% if cms_image %}
        <img src="{{ cms_image.path | relative_url }}" alt="Labeled cutaway of the CMS particle detector" width="1120" height="791">
      {% else %}
        <span class="research-mark metadata" aria-hidden="true">CMS</span>
      {% endif %}
    </a>
    <div class="research-content">
      <p class="metadata"><time datetime="2026-05">May</time>–<time datetime="2026-07">July 2026</time> · CMS Research Intern</p>
      <h2 id="cms-title"><a href="{{ '/research/long-lived-particles/' | relative_url }}">Search for New Long-Lived Particles</a></h2>
      <p class="research-affiliation">Fermi National Accelerator Laboratory · Batavia, Illinois</p>
      <p class="research-summary">Searched CMS Run 3 collision data for long-lived particle decays in the muon system.</p>
    </div>
  </article>
  <article class="research-card" aria-labelledby="thin-films-title">
    <a class="research-thumbnail" href="{{ '/research/proton-energy-loss/' | relative_url }}" aria-labelledby="thin-films-title">
      {% assign xsig_image = site.static_files | where: "path", "/assets/portfolio/research-xsig.png" | first %}
      {% if xsig_image %}
        <img src="{{ xsig_image.path | relative_url }}" alt="Cross-Disciplinary Science Institute (XSIG) logo" width="447" height="447">
      {% else %}
        <span class="research-mark metadata" aria-hidden="true">XSIG</span>
      {% endif %}
    </a>
    <div class="research-content">
      <p class="metadata"><time datetime="2025-05">May</time>–<time datetime="2025-07">July 2025</time> · Research Assistant</p>
      <h2 id="thin-films-title"><a href="{{ '/research/proton-energy-loss/' | relative_url }}">Measuring Proton Energy Loss Through Thin Films</a></h2>
      <p class="research-affiliation">Cross-Disciplinary Science Institute, Gettysburg College · Gettysburg, Pennsylvania</p>
      <p class="research-summary">Measured the energy lost by 40–200 keV protons passing through nanometer-scale metal films.</p>
    </div>
  </article>
</div>
