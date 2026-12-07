---
layout: portfolio
title: Research
permalink: /research/
description: Experimental particle physics at Fermilab and accelerator-based measurements at Gettysburg College.
---

<div class="research-list">
  <article class="research-card" aria-labelledby="cms-title">
    <div class="research-thumbnail">
      {% assign cms_image = site.static_files | where: "path", "/assets/portfolio/research-cms.png" | first %}
      {% if cms_image %}
        <img src="{{ cms_image.path | relative_url }}" alt="Labeled cutaway of the CMS particle detector" width="1887" height="1333">
      {% else %}
        <span class="research-mark metadata" aria-hidden="true">CMS</span>
      {% endif %}
    </div>
    <div class="research-content">
      <p class="metadata"><time datetime="2026-05">May</time>–<time datetime="2026-07">July 2026</time> · CMS Research Intern</p>
      <h2 id="cms-title">Search for New Long-Lived Particles</h2>
      <p class="research-affiliation">Fermi National Accelerator Laboratory · Batavia, Illinois</p>
      <p class="research-affiliation">Mentor: Daniel Guerrero</p>
      <ul class="research-findings">
        <li>Searched <strong>CMS Run 3 data (2022–2024)</strong> for showers from long-lived particle decays in cathode strip chambers of the CMS muon system.</li>
        <li>Applied successive cluster-level background rejection, reducing the selected sample from about <strong>3.4 million events to 675</strong>.</li>
        <li>Validated the background estimate with the <strong>data-driven ABCD method</strong> before interpreting the signal region.</li>
        <li>Reached expected sensitivity near 10<sup>−3</sup> for the branching ratio BR(H → SS).</li>
      </ul>
      <ul class="research-tags" aria-label="Tools and methods">
        <li>CMS</li>
        <li>Python</li>
        <li>ROOT</li>
        <li>ABCD method</li>
      </ul>
      <div class="research-links">
        <a class="pill" href="https://drive.google.com/drive/folders/1HCG9VwNChHdISsbN0Ei-sCPY_VK-WHOu?usp=sharing">Poster and slides</a>
        <a class="pill" href="{{ '/presentations/' | relative_url }}#cms">Related presentations</a>
      </div>
    </div>
  </article>

  <article class="research-card" aria-labelledby="thin-films-title">
    <div class="research-thumbnail">
      {% assign xsig_image = site.static_files | where: "path", "/assets/portfolio/research-xsig.png" | first %}
      {% if xsig_image %}
        <img src="{{ xsig_image.path | relative_url }}" alt="Cross-Disciplinary Science Institute (XSIG) logo" width="447" height="447">
      {% else %}
        <span class="research-mark metadata" aria-hidden="true">XSIG</span>
      {% endif %}
    </div>
    <div class="research-content">
      <p class="metadata"><time datetime="2025-05">May</time>–<time datetime="2025-07">July 2025</time> · Research Assistant</p>
      <h2 id="thin-films-title">Measuring Proton Energy Loss Through Thin Films</h2>
      <p class="research-affiliation">Cross-Disciplinary Science Institute, Gettysburg College · Gettysburg, Pennsylvania</p>
      <p class="research-affiliation">Research collaborator: B. Crawford</p>
      <ul class="research-findings">
        <li>Measured energy loss for <strong>40–200 keV protons</strong> passing through nanometer-scale metal films with a Van de Graaff proton accelerator, contributing to NIST’s neutron-lifetime study.</li>
        <li>Deposited films by vacuum evaporation and measured their thicknesses with a 3D optical profiler to support energy-loss calibration models.</li>
        <li>Built a <strong>Python</strong> pipeline to extract energy loss from spectral peak shifts between bare and coated detectors. Results agreed with <strong>SRIM simulations</strong> across multiple beam energies and film thicknesses.</li>
      </ul>
      <ul class="research-tags" aria-label="Tools and methods">
        <li>Python</li>
        <li>SRIM</li>
        <li>Proton accelerator</li>
        <li>Optical profilometry</li>
      </ul>
      <div class="research-links">
        <a class="pill" href="https://meetings-archive.aps.org/dnp/2025/h01/94/">APS poster abstract</a>
        <a class="pill" href="{{ '/presentations/' | relative_url }}#thin-films">Related presentations</a>
      </div>
    </div>
  </article>
</div>
