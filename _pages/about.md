---
layout: portfolio
title: About
permalink: /
description: >-
  Andrews Agyemang-Duah — physics undergraduate at Gettysburg College working in experimental particle and nuclear physics, applying to PhD programs for
  Fall 2027.
---

<section class="hero" aria-labelledby="intro-title">
  <canvas class="tracks" aria-hidden="true"></canvas>
  <div class="shell hero-inner">
    <div class="hero-copy">
      <p class="status-pill"><span class="status-dot" aria-hidden="true"></span>Applying to physics PhD programs · Fall 2027</p>
      <h1 id="intro-title">Andrews <span class="gradient-text">Agyemang-Duah</span></h1>
      <p class="hero-role">Experimental particle &amp; nuclear physics · Gettysburg College, B.S. Physics ’27</p>
      <p class="profile-intro">
        I search for physics beyond the Standard Model in collider data. At Fermilab, I hunted for long-lived particles in CMS Run 3 data using showers in
        the muon system; at Gettysburg, I measured how protons lose energy in nanometer-thin metal films for a NIST neutron-lifetime effort. I bring the
        same toolkit to both: careful detector work, rigorous background estimation, and Python/ROOT analysis pipelines.
      </p>
      <div class="actions">
        <a class="button button-primary" href="{{ '/research/' | relative_url }}">Explore my research <span aria-hidden="true">→</span></a>
        <a class="button button-secondary" href="{{ '/assets/pdf/Andrews_Agyemang_Duah_CV.pdf' | relative_url }}">Download CV</a>
        <a class="button button-ghost" href="{{ '/contact/' | relative_url }}">Get in touch</a>
      </div>
    </div>
    {% assign profile_photo = site.static_files | where: "path", "/assets/portfolio/andrews-fermilab.jpg" | first %}
    {% unless profile_photo %}
      {% assign profile_photo = site.static_files | where: "path", "/assets/portfolio/andrews-fermilab.jpeg" | first %}
    {% endunless %}
    {% if profile_photo %}
      <figure class="profile-photo">
        <div class="photo-frame">
          <img
            src="{{ profile_photo.path | relative_url }}"
            alt="Andrews Agyemang-Duah presenting his CMS research poster at Fermilab"
            width="768"
            height="1024"
          >
        </div>
        <figcaption>Presenting the CMS long-lived particle search at Fermilab, July 2026.</figcaption>
      </figure>
    {% endif %}
  </div>
</section>

<section class="shell stats" aria-label="Highlights">
  <div class="stat">
    <span class="stat-value">~5000×</span>
    <span class="stat-label">background rejection in the CMS long-lived particle search</span>
  </div>
  <div class="stat">
    <span class="stat-value">10<sup>−3</sup></span>
    <span class="stat-label">expected sensitivity on BR(H → SS)</span>
  </div>
  <div class="stat">
    <span class="stat-value">5</span>
    <span class="stat-label">conference presentations at Fermilab, APS, and NSBP–NSHP</span>
  </div>
  <div class="stat">
    <span class="stat-value">2</span>
    <span class="stat-label">poster awards in 2025–2026</span>
  </div>
</section>

<section class="shell home-section" aria-labelledby="interests-title">
  <div class="section-heading">
    <p class="eyebrow">Research interests</p>
    <h2 id="interests-title">What I want to work on in graduate school</h2>
  </div>
  <div class="interest-grid">
    <article class="interest-card">
      <span class="interest-icon" aria-hidden="true">◎</span>
      <h3>Searches beyond the Standard Model</h3>
      <p>Long-lived particles, exotic Higgs decays, and unconventional detector signatures at the LHC.</p>
    </article>
    <article class="interest-card">
      <span class="interest-icon" aria-hidden="true">⌁</span>
      <h3>Detectors, triggers &amp; FPGAs</h3>
      <p>Hardware and firmware for the CMS and ATLAS detectors: trigger systems that pick out rare events in real time, and FPGA-based electronics.</p>
    </article>
    <article class="interest-card">
      <span class="interest-icon" aria-hidden="true">⟁</span>
      <h3>Machine learning for physics</h3>
      <p>Classifiers that separate signal from background while staying interpretable in physics terms.</p>
    </article>
  </div>
</section>

<section class="shell home-section" aria-labelledby="research-title">
  <div class="section-heading section-heading-row">
    <div>
      <p class="eyebrow">Research experience</p>
      <h2 id="research-title">Featured research</h2>
    </div>
    <a class="text-link" href="{{ '/research/' | relative_url }}">All research <span aria-hidden="true">→</span></a>
  </div>
  <div class="feature-grid">
    <a class="feature-card" href="{{ '/research/long-lived-particles/' | relative_url }}">
      <div class="feature-media feature-media-light">
        <img src="{{ '/assets/portfolio/research-cms.png' | relative_url }}" alt="Labeled cutaway of the CMS detector" width="1120" height="791" loading="lazy">
      </div>
      <div class="feature-body">
        <p class="metadata">Fermilab · CMS · Summer 2026</p>
        <h3>Search for long-lived particles with muon detector showers</h3>
        <p>
          Searched CMS Run 3 data (2022–2024) for displaced decays in the cathode strip chambers, cutting ~3.4M events to 675 and validating the
          background with the ABCD method.
        </p>
        <ul class="chip-list" aria-label="Tools">
          <li>ROOT</li>
          <li>Coffea</li>
          <li>Uproot</li>
          <li>ABCD method</li>
        </ul>
      </div>
    </a>
    <a class="feature-card" href="{{ '/research/proton-energy-loss/' | relative_url }}">
      <div class="feature-media feature-media-light">
        <img
          src="{{ '/assets/portfolio/research-xsig.png' | relative_url }}"
          alt="Cross-Disciplinary Science Institute (XSIG) logo"
          width="447"
          height="447"
          loading="lazy"
        >
      </div>
      <div class="feature-body">
        <p class="metadata">Gettysburg College · XSIG · Summer 2025</p>
        <h3>Proton energy loss through thin metal films</h3>
        <p>
          Measured the energy loss of 40–200 keV protons in nanometer-scale films on a Van de Graaff accelerator, supporting NIST’s neutron-lifetime
          measurement and agreeing with SRIM simulations.
        </p>
        <ul class="chip-list" aria-label="Tools">
          <li>Proton accelerator</li>
          <li>Vacuum evaporation</li>
          <li>Python</li>
          <li>SRIM</li>
        </ul>
      </div>
    </a>
  </div>
</section>

<section class="shell home-section" aria-labelledby="timeline-title">
  <div class="split">
    <div>
      <div class="section-heading">
        <p class="eyebrow">Highlights</p>
        <h2 id="timeline-title">Recent milestones</h2>
      </div>
      <ol class="timeline">
        <li>
          <time datetime="2026-09">Sep 2026</time>
          <p><strong>Lab Teaching Assistant</strong> for advanced physics labs: RC circuits, e/m of the electron, and the Stefan–Boltzmann law.</p>
        </li>
        <li>
          <time datetime="2026-07">Jul 2026</time>
          <p>
            <strong>Outstanding Poster Award</strong>, 59th Annual Fermilab Users and Affiliates Meeting, and a talk at the New Perspectives Meeting.
          </p>
        </li>
        <li>
          <time datetime="2026-05">May 2026</time>
          <p>Began a <strong>CMS research internship at Fermilab</strong> searching for long-lived particles.</p>
        </li>
        <li>
          <time datetime="2026">2026</time>
          <p>Named a <strong>Thomas D. Rossing Physics Scholar</strong> (Evangelical Lutheran Church in America), 2026–2027.</p>
        </li>
        <li>
          <time datetime="2025-11">Nov 2025</time>
          <p><strong>Best Undergraduate Poster</strong> in Nuclear and Particle Physics, NSBP–NSHP Joint Annual Conference.</p>
        </li>
        <li>
          <time datetime="2025-10">Oct 2025</time>
          <p>Presented thin-film energy-loss results at the <strong>APS Division of Nuclear Physics</strong> Fall Meeting.</p>
        </li>
        <li>
          <time datetime="2025">2025</time>
          <p>Inducted into <strong>Sigma Pi Sigma</strong>, the physics honor society.</p>
        </li>
      </ol>
    </div>
    <div>
      <div class="section-heading">
        <p class="eyebrow">Selected project</p>
        <h2>Machine learning for SUSY</h2>
      </div>
      <a class="project-spotlight" href="{{ '/projects/' | relative_url }}">
        <div class="spotlight-media">
          <img
            src="{{ '/assets/portfolio/susy-mssm.jpg' | relative_url }}"
            alt="Standard Model particles alongside their supersymmetric partners in the MSSM"
            width="502"
            height="398"
            loading="lazy"
          >
        </div>
        <div class="spotlight-body">
          <h3>SUSY Signal Classification</h3>
          <p>Stacked ensembles and a PyTorch network separating supersymmetric signal from Standard Model background on 50K simulated LHC events.</p>
          <div class="mini-stats">
            <span><strong>0.8732</strong> ROC-AUC</span>
            <span><strong>80.0%</strong> accuracy</span>
          </div>
          <span class="text-link">See all projects <span aria-hidden="true">→</span></span>
        </div>
      </a>
    </div>
  </div>
</section>

<section class="shell home-section" aria-labelledby="game-title">
  <div class="game-teaser">
    <div>
      <p class="eyebrow">Take a break</p>
      <h2 id="game-title">Can you complete <span class="formula teaser-formula"><i>F</i> = ?</span></h2>
      <p>Formula Lab is a ten-question game on introductory physics formulas. See how many you get on the first try.</p>
    </div>
    <a class="button button-primary" href="{{ '/play/' | relative_url }}">Play Formula Lab <span aria-hidden="true">→</span></a>
  </div>
</section>

<section class="shell home-section">
  <div class="cta">
    <div>
      <h2>Looking for a PhD student in experimental particle physics?</h2>
      <p>I’m applying to programs for Fall 2027 and would love to talk about research in your group.</p>
    </div>
    <div class="actions">
      <a class="button button-light" href="mailto:{{ site.data.socials.email }}">Email me</a>
      <a class="button button-outline-light" href="{{ '/cv/' | relative_url }}">View CV</a>
    </div>
  </div>
</section>
