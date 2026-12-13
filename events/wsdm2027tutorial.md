---
title: "WSDM 2027 Tutorial: Hyperbolic Foundation Models for Web Search, Recommendation, and Structured Retrieval"
layout: page
permalink: /events/wsdm2027tutorial
stylesheet: /assets/wsdm2027.css
description: "A half-day tutorial in Hong Kong on using hyperbolic geometry for search, recommendation, and structured retrieval."
---

<p class="tutorial-lead">Join us at <a href="https://www.wsdm-conference.org/2027/">WSDM 2027</a> on <strong><time datetime="2027-02-15">Monday, February 15, 2027</time></strong> in <strong>Hong Kong</strong>. In this half-day tutorial, we’ll explore how the shape of a product catalog or a knowledge graph can guide the design of a retrieval system.</p>

<div class="tutorial-banner">
  <div class="banner-text">
    <span>WSDM 2027</span>
    <strong>Hyperbolic Foundation Models</strong>
    <span>Hong Kong · February 15</span>
  </div>
</div>

## Important Information

<dl class="tutorial-info">
  <dt>Conference</dt>
  <dd><a href="https://www.wsdm-conference.org/2027/accepted-tutorials.html">WSDM 2027 · Tutorial 06 <span aria-hidden="true">↗</span></a></dd>
  <dt>Date</dt>
  <dd><time datetime="2027-02-15">Monday, February 15, 2027</time></dd>
  <dt>Format</dt>
  <dd>Half-day tutorial</dd>
  <dt>Conference venue</dt>
  <dd><a href="https://www.wsdm-conference.org/2027/travel-venue.html">Cordis, Hong Kong</a>, 555 Shanghai Street, Mong Kok</dd>
  <dt>Time and room</dt>
  <dd>To be announced</dd>
</dl>

## Tutorial Introduction

A shopper searching for “cameras” may want to compare several categories. A shopper searching for a specific camera model may want an exact match. How can a retrieval system represent the relationship between these queries without losing the difference in intent?

We’ll use this example to examine when a hierarchy is useful for retrieval. We’ll then follow the same question into recommendation, knowledge graphs, retrieval-augmented generation, and the memories of AI agents.

## Tutorial Topics

1. **Finding hierarchy in the data.** Trace paths from broad queries to specific products and check whether those paths match the relationships a model needs to learn.
2. **Choosing a geometry.** Compare the Poincaré ball and the Lorentz model. Explore product spaces for data that combine hierarchical and nonhierarchical relationships.
3. **Adapting a foundation model.** Compare four ways to introduce hyperbolic geometry through a training objective, an output head, an adapter, or the model’s internal layers.
4. **Evaluating the tradeoffs.** Compare equally sized hyperbolic and Euclidean models. Check retrieval quality on rare items alongside overall accuracy, numerical stability, latency, and memory use.

## Target Audience and Prerequisites

This tutorial is for researchers and practitioners working on search, ranking, recommendation, or foundation models. Familiarity with embeddings, neural networks, and basic linear algebra will help. For a visual introduction to hyperbolic distance and projection, try the [interactive figures]({{ '/' | relative_url }}#geometry-interactive).

## Tutors

<ul class="tutor-names">
  <li><a href="https://misc-lab.cse.cuhk.edu.hk/sciencex_teams/jiahong-liu/">Jiahong Liu</a> (The Chinese University of Hong Kong) studies graph representation learning and hyperbolic geometry.</li>
  <li><a href="https://yangmenglinsite.github.io/">Menglin Yang</a> (HKUST Guangzhou) works on geometric learning, graph representations, and foundation models.</li>
  <li><a href="https://www.lucasvinhtran.com/">Lucas Vinh Tran</a> (JPMorganChase) works on personalization, ranking, and recommender systems.</li>
  <li><a href="https://engineering.yale.edu/research-and-faculty/faculty-directory/rex-zhitao-ying">Rex Ying</a> (Yale University) studies graph neural networks and methods for explaining their predictions.</li>
  <li><a href="https://www.cse.cuhk.edu.hk/irwin.king/">Irwin King</a> (The Chinese University of Hong Kong) works on graph neural networks, social computing, and recommender systems.</li>
</ul>

## Contact and Resources

For questions about the tutorial, contact the tutors through their profiles above or join the [Hyperbolic Learning Slack group]({{ '/events/' | relative_url }}#community-and-resources).

For further reading, see the [survey]({{ '/survey/' | relative_url }}), search the [Paper Collection]({{ '/collection' | relative_url }}#collection-search), or browse [previous tutorials]({{ '/events/' | relative_url }}#tutorials).
