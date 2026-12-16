---
layout: default
title: Contact
permalink: /contact/
description: Available for international remote Solutions Architect roles and architectural advisory.
---

<section class="page-intro">
  <p class="eyebrow">Contact &amp; Inquiries</p>
  <h1 class="page-intro__title">Let&rsquo;s discuss your architecture.</h1>
  <p class="page-intro__lead">
    Available for international remote Solutions Architect roles, architectural reviews, and technical advisory.
  </p>
</section>

<section class="contact-grid">
  <div class="contact-grid__channels">
    <div class="contact-section-head">
      <p class="eyebrow">01</p>
      <h2>Direct Channels</h2>
    </div>
    <p class="home-hero__copy">
      Select the most direct channel to schedule a conversation or send an inquiry.
    </p>

    <ul class="contact-channels-list">
      <li class="contact-channels-list__item">
        <a class="editorial-link" href="https://calendly.com/silverio-bernal" target="_blank" rel="noopener">
          Schedule a call via Calendly &rarr;
        </a>
      </li>
      {% if site.whatsapp_url %}
      <li class="contact-channels-list__item">
        <a class="editorial-link" href="{{ site.whatsapp_url }}" target="_blank" rel="noopener">
          Message on WhatsApp &rarr;
        </a>
      </li>
      {% endif %}
      {% if site.email %}
      <li class="contact-channels-list__item">
        <a class="editorial-link" href="mailto:{{ site.email }}">
          Send an email directly ({{ site.email }}) &rarr;
        </a>
      </li>
      {% endif %}
    </ul>
  </div>

  <div class="contact-grid__scope">
    <div class="contact-section-head">
      <p class="eyebrow">02</p>
      <h2>Engagement Scope</h2>
    </div>

    <div>
      <article class="contact-scope-list__item">
        <h3>Architecture Reviews &amp; Due Diligence</h3>
        <p class="home-hero__copy">
          Evaluation of distributed systems, scalability bottlenecks, resilience patterns, and domain boundaries before major milestones.
        </p>
      </article>

      <article class="contact-scope-list__item">
        <h3>Platform Modernization Roadmaps</h3>
        <p class="home-hero__copy">
          Incremental strategies for decoupling legacy monoliths, adopting cloud-native infrastructure, and establishing clear service contracts without halting delivery.
        </p>
      </article>

      <article class="contact-scope-list__item">
        <h3>Principal-Level Remote Leadership</h3>
        <p class="home-hero__copy">
          Embedded architectural guidance bridging product strategy with hands-on systems design and engineering mentorship.
        </p>
      </article>
    </div>
  </div>
</section>

<section class="contact-form-section" aria-label="Written Inquiry Form">
  <p class="eyebrow">Alternative Written Inquiry</p>
  <p class="home-hero__copy">
    Prefer writing directly? You can also send a message below.
  </p>

  <form class="editorial-form" action="https://formspree.io/f/xpwzazyg" method="POST">
    <div>
      <label class="editorial-form__label" for="contact-name">Your Name</label>
      <input id="contact-name" class="editorial-form__input" type="text" name="name" required>
    </div>
    <div>
      <label class="editorial-form__label" for="contact-email">Your Email</label>
      <input id="contact-email" class="editorial-form__input" type="email" name="_replyto" required>
    </div>
    <div>
      <label class="editorial-form__label" for="contact-message">Your Message</label>
      <textarea id="contact-message" class="editorial-form__input" name="message" rows="5" required></textarea>
    </div>
    <button type="submit" class="editorial-form__submit">Send Message</button>
  </form>
</section>
