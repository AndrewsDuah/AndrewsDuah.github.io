---
layout: portfolio
title: Contact
eyebrow: Get in touch
permalink: /contact/
description: I’m applying to physics PhD programs for Fall 2027 and always happy to talk research. Email is the best way to reach me.
---

<div class="contact-grid">
  <div class="work-card">
    <h2>Email</h2>
    <a class="card-link" href="mailto:{{ site.data.socials.email }}">{{ site.data.socials.email }}</a>
    <button class="pill" type="button" data-copy="{{ site.data.socials.email }}" hidden>Copy email</button>
  </div>
  <a class="work-card" href="https://www.linkedin.com/in/{{ site.data.socials.linkedin_username }}">
    <h2>LinkedIn</h2>
    <span class="card-link">View profile</span>
  </a>
  <a class="work-card" href="https://github.com/{{ site.data.socials.github_username }}">
    <h2>GitHub</h2>
    <span class="card-link">Browse repositories</span>
  </a>
</div>
