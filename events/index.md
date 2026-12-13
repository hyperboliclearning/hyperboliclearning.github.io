---
title: Events
layout: default
permalink: /events/
stylesheet: /assets/events.css
description: "Tutorials and workshops on hyperbolic learning, with presentation slides, schedules and accepted papers."
archive:
  - day: "2026-08-09"
    type: Tutorials
    venue: KDD
    city: Jeju
    title: "Hyperbolic Learning for Structured Data, Knowledge, and Memory"
    url: "/events/kdd2026tutorial"
    resources:
      - label: "Topics"
        url: "/events/kdd2026tutorial#tutorial-topics"
  - day: "2026-01-20"
    type: Tutorials
    venue: AAAI
    city: Singapore
    title: "Hyperbolic Geometry for Foundation Models"
    url: "/events/aaai2026tutorial"
    resources:
      - label: "Outline"
        url: "/events/aaai2026tutorial#tutorial-outline"
  - day: "2025-08-04"
    type: Tutorials
    venue: KDD
    city: Toronto
    title: "Hyperbolic Deep Learning for Foundation Models"
    url: "/events/kdd2025tutorial"
    resources:
      - label: "Slides (PDF)"
        url: "/events/materials/kdd25.pdf"
  - day: "2023-08-06"
    type: Tutorials
    venue: KDD
    city: Long Beach
    title: "Hyperbolic Graph Neural Networks: A Tutorial on Methods and Applications"
    url: "https://hyperbolicgnn.github.io/"
    resources:
      - label: "Slides (PDF)"
        url: "https://github.com/hyperbolicgnn/hyperbolicgnn.github.io/blob/master/HGNN-Tutorial-KDD2023.pdf"
  - day: "2026-08-09"
    type: Workshops
    venue: KDD
    city: Jeju
    title: "Geometric Space, Architecture and Learning Objectives for Large Pre-Trained Models (GALOP)"
    url: "/events/kdd2026workshop"
    resources:
      - label: "Program"
        url: "/events/kdd2026workshop#program"
      - label: "Papers"
        url: "/events/kdd2026workshop#accepted-papers"
  - day: "2025-12-07"
    type: Workshops
    venue: NeurIPS
    city: San Diego
    title: "Non-Euclidean Foundation Models and Geometric Learning (NEGEL)"
    url: "/events/neurips2025negelworkshop"
    resources:
      - label: "Schedule"
        url: "/events/neurips2025negelworkshop#4-tentative-schedule-san-diego-local-time"
      - label: "Speakers"
        url: "/events/neurips2025negelworkshop#5-invited-speakers-and-panelists"
  - day: "2025-04-29"
    type: Workshops
    venue: TheWebConf
    city: Sydney
    title: "Non-Euclidean Foundation Models and Geometric Learning (NEGEL)"
    url: "/events/www2025workshop"
    resources:
      - label: "Agenda"
        url: "/events/www2025workshop#workshop-agenda"
      - label: "Papers"
        url: "/events/www2025workshop#accepted-papers"
---

<article class="event-directory">
  <header class="event-heading">
    <h1>Events</h1>
    <nav aria-label="On this page">
      <a href="#past-tutorials">Past tutorials</a>
      <a href="#workshops">Workshops</a>
      <a href="#community-and-resources">Resources</a>
    </nav>
  </header>

  {% assign today = site.time | date: "%Y-%m-%d" %}
  <section id="tutorials" class="event-feature" aria-labelledby="wsdm-heading">
    <p class="event-date">{% if today < "2027-02-15" %}Upcoming tutorial{% elsif today == "2027-02-15" %}Today{% else %}Featured tutorial{% endif %}</p>
    <h2 id="wsdm-heading"><a href="{{ '/events/wsdm2027tutorial' | relative_url }}">WSDM 2027 Tutorial</a></h2>
    <p class="event-name">Hyperbolic Foundation Models for Web Search, Recommendation, and Structured Retrieval</p>
    <p class="event-when"><time datetime="2027-02-15">February 15, 2027</time> &nbsp;·&nbsp; Hong Kong</p>
    <a class="event-details" href="{{ '/events/wsdm2027tutorial' | relative_url }}">View tutorial <span aria-hidden="true">→</span></a>
  </section>

  {% assign types = "Tutorials,Workshops" | split: "," %}
  {% for type in types %}
  {% assign anchor = type | downcase %}
  {% if type == "Tutorials" %}{% assign anchor = "past-tutorials" %}{% endif %}
  {% assign entries = page.archive | where: "type", type | sort: "day" | reverse %}
  <section class="event-archive" aria-labelledby="{{ anchor }}">
    <h2 id="{{ anchor }}">{% if type == 'Tutorials' %}Past tutorials{% else %}Workshops{% endif %}</h2>
    <ul>
    {% for event in entries %}
      <li>
        <div class="event-place">
          <strong>{{ event.venue }} {{ event.day | date: "%Y" }}</strong>
          <span><time datetime="{{ event.day }}">{{ event.day | date: "%b %-d" }}</time> · {{ event.city }}</span>
        </div>
        <h3><a href="{{ event.url | relative_url | escape }}">{{ event.title | escape }}{% if event.url contains 'https://' %} <span aria-hidden="true">↗</span>{% endif %}</a></h3>
        <div class="event-materials">
        {% for link in event.resources %}
          <a href="{{ link.url | relative_url | escape }}" aria-label="{{ event.venue }} {{ event.day | date: '%Y' }} {{ link.label }}">{{ link.label }} <span aria-hidden="true">{% if link.url contains 'https://' %}↗{% else %}→{% endif %}</span></a>
        {% endfor %}
        </div>
      </li>
    {% endfor %}
    </ul>
  </section>
  {% endfor %}

  <section class="event-resources" aria-labelledby="community-and-resources">
    <h2 id="community-and-resources">Community and resources</h2>
    <p>Join the <a href="https://join.slack.com/t/hyperboliclearning/shared_invite/zt-1qcqgtwfr-HpsRSzDhvkAEal6dOnKDvA">Hyperbolic Learning Slack group</a> for event announcements and research discussions. For background reading, explore the <a href="{{ '/survey/' | relative_url }}">survey</a> or search the <a href="{{ '/collection' | relative_url }}#collection-search">Paper Collection</a>.</p>
  </section>
</article>
