---
layout: portfolio
title: Search for New Long-Lived Particles
eyebrow: Fermilab · CMS Experiment · May–July 2026
permalink: /research/long-lived-particles/
description: Searching CMS Run 3 data for long-lived particles that decay in the muon system and leave a shower in the cathode strip chambers.
---

<a class="research-back" href="{{ '/research/' | relative_url }}">← All research</a>

<div class="detail-layout">
  <div class="research-detail">
    <h2>Overview</h2>
    <p>
      Many extensions of the Standard Model predict new particles that live long enough to travel meters before decaying. If such a particle decays
      inside the CMS muon system, the steel and detector layers turn its decay products into a dense shower of hits. As a CMS Research Intern at
      Fermilab, I searched Run 3 data for these muon detector showers in the cathode strip chambers (CSCs), targeting exotic Higgs decays to pairs of
      long-lived scalars, H → SS.
    </p>
    <h2>What I did</h2>
    <ul class="research-findings">
      <li>Searched <strong>CMS Run 3 data (2022–2024)</strong> for long-lived particle signatures using muon detector showers in the CSCs.</li>
      <li>
        Implemented successive <strong>cluster-level background rejection</strong> on ~3.4 million events passing event and cluster selection, reducing
        the sample to <strong>675 events</strong> — roughly <strong>5000× background rejection</strong>.
      </li>
      <li>Validated the background prediction with the <strong>data-driven ABCD method</strong> before interpreting results in the signal region.</li>
      <li>The analysis reached expected sensitivities close to <strong>10<sup>−3</sup></strong> on the branching ratio BR(H → SS).</li>
    </ul>
    <h2>Presented at</h2>
    <ul class="research-findings">
      <li>59th Annual Fermilab Users and Affiliates Meeting, July 2026 (poster) — <strong>Outstanding Poster Award</strong></li>
      <li>New Perspectives Meeting, Fermilab, July 2026 (talk)</li>
    </ul>
    <div class="actions">
      <a class="button button-primary" href="{{ '/presentations/' | relative_url }}#cms">Poster, talk &amp; materials</a>
      <a class="button button-secondary" href="https://indico.fnal.gov/event/73553/contributions/344368/">Fermilab abstract</a>
    </div>
  </div>
  <aside class="detail-aside">
    <figure class="detail-figure">
      <img src="{{ '/assets/portfolio/research-cms.png' | relative_url }}" alt="Labeled cutaway of the CMS particle detector" width="1120" height="791">
      <figcaption>The CMS detector. The search targets showers in the endcap muon system.</figcaption>
    </figure>
    <dl class="key-results key-results-stacked">
      <div><dt>3.4M → 675</dt><dd>events after background rejection</dd></div>
      <div><dt>~5000×</dt><dd>background rejected</dd></div>
      <div><dt>~10<sup>−3</sup></dt><dd>expected sensitivity on BR(H → SS)</dd></div>
    </dl>
    <div class="aside-card">
      <h3>Team</h3>
      <p>Mentor: Daniel Guerrero</p>
      <h3>Tools</h3>
      <ul class="chip-list">
        <li>ROOT / PyROOT</li>
        <li>Uproot</li>
        <li>Coffea</li>
        <li>NumPy</li>
        <li>Matplotlib</li>
      </ul>
    </div>
  </aside>
</div>
