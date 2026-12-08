---
layout: portfolio
title: Research
eyebrow: Research experience
permalink: /research/
description: Searching for new physics in CMS collision data at Fermilab, and accelerator-based measurements of proton energy loss at Gettysburg College.
---

<div class="research-list">
  <article class="research-card" aria-labelledby="cms-title">
    <a class="research-thumbnail" href="{{ '/research/long-lived-particles/' | relative_url }}" tabindex="-1" aria-hidden="true">
      <img src="{{ '/assets/portfolio/research-cms.png' | relative_url }}" alt="" width="1120" height="791">
    </a>
    <div class="research-content">
      <p class="metadata"><time datetime="2026-05">May</time>–<time datetime="2026-07">July 2026</time> · CMS Research Intern</p>
      <h2 id="cms-title"><a href="{{ '/research/long-lived-particles/' | relative_url }}">Search for New Long-Lived Particles with Muon Detector Showers</a></h2>
      <p class="research-affiliation">Fermi National Accelerator Laboratory · Batavia, Illinois · Mentor: Daniel Guerrero</p>
      <p class="research-summary">
        Searched CMS Run 3 data (2022–2024) for long-lived particles that decay inside the cathode strip chambers of the CMS muon system, producing
        distinctive particle showers far from the collision point.
      </p>
      <dl class="key-results">
        <div><dt>3.4M → 675</dt><dd>events after successive cluster-level background rejection</dd></div>
        <div><dt>~5000×</dt><dd>background rejected</dd></div>
        <div><dt>~10<sup>−3</sup></dt><dd>expected sensitivity on BR(H → SS)</dd></div>
      </dl>
      <ul class="chip-list" aria-label="Methods and tools">
        <li>CMS Run 3</li>
        <li>ROOT / PyROOT</li>
        <li>Coffea</li>
        <li>Uproot</li>
        <li>ABCD background estimation</li>
      </ul>
      <a class="text-link" href="{{ '/research/long-lived-particles/' | relative_url }}">Read more <span aria-hidden="true">→</span></a>
    </div>
  </article>
  <article class="research-card" aria-labelledby="thin-films-title">
    <a class="research-thumbnail" href="{{ '/research/proton-energy-loss/' | relative_url }}" tabindex="-1" aria-hidden="true">
      <img src="{{ '/assets/portfolio/research-xsig.png' | relative_url }}" alt="" width="447" height="447">
    </a>
    <div class="research-content">
      <p class="metadata"><time datetime="2025-05">May</time>–<time datetime="2025-07">July 2025</time> · Research Assistant</p>
      <h2 id="thin-films-title"><a href="{{ '/research/proton-energy-loss/' | relative_url }}">Measuring Proton Energy Loss Through Thin Films</a></h2>
      <p class="research-affiliation">Cross-Disciplinary Science Institute (XSIG), Gettysburg College · Research collaborator: B. Crawford</p>
      <p class="research-summary">
        Measured how much energy 40–200 keV protons lose passing through nanometer-scale metal films on a Van de Graaff accelerator — an input to
        NIST’s neutron-lifetime study.
      </p>
      <dl class="key-results">
        <div><dt>40–200 keV</dt><dd>proton beam energies</dd></div>
        <div><dt>nm-scale</dt><dd>metal films deposited by vacuum evaporation</dd></div>
        <div><dt>SRIM</dt><dd>strong agreement across energies and thicknesses</dd></div>
      </dl>
      <ul class="chip-list" aria-label="Methods and tools">
        <li>Van de Graaff accelerator</li>
        <li>Optical 3D profiler</li>
        <li>Film evaporator</li>
        <li>Python</li>
        <li>SRIM</li>
      </ul>
      <a class="text-link" href="{{ '/research/proton-energy-loss/' | relative_url }}">Read more <span aria-hidden="true">→</span></a>
    </div>
  </article>
</div>
