---
title: "Hyperbolic and Non-Euclidean Geometric Learning in the Era of LLM"
display_date: "2026-12-13"
home: true
# Selected group publications. The full Paper Collection is updated independently.
recent_papers:
  - title: "Hyperbolic Language Models: From Zipf to Compute-Optimal Scaling"
    venue: NeurIPS 2026
    url: https://neurips.cc/virtual/2026/poster/148771
  - title: Riemannian Large Language Modeling
    venue: EMNLP Findings 2026
    url: https://aclanthology.org/2026.findings-emnlp.2087/
  - title: A Survey of Non-Euclidean Geometric Learning from Hyperbolic to Mixed-Curvature Spaces
    venue: Survey 2026
    url: /survey/
  - title: "HypRAG: Hyperbolic Dense Retrieval for Retrieval Augmented Generation"
    venue: ICML 2026
    url: https://arxiv.org/pdf/2602.07739
stylesheet: /assets/home.css
layout: home
permalink: /
---

## Introduction

A query for “camera” can match thousands of products. “Mirrorless camera” narrows the search to a branch of the catalog, and a model number may identify a single item. An embedding used for retrieval should keep related items close while preserving distinctions between branches. It may also need to tell us **which concept is more general**. Distance alone cannot answer that question because it is symmetric.

Hyperbolic geometry offers a way to represent these two kinds of information. In a rooted hierarchy, distance from a chosen origin can encode depth, while direction can separate branches. Poincaré embeddings made this idea practical for learning taxonomies such as WordNet {% include home-cite.html ids="poincare" %}. Other relationships call for different geometry. A product space, for example, can represent a hierarchy in one component and a continuous attribute in another {% include home-cite.html ids="mixed" %}.

Where should a language model use this geometry? We start with the growth of a disk, follow a point through two coordinate systems, and build an attention layer. We then compare models that change the Transformer itself with those that change an adapter, the vocabulary scores, or the retriever. The [survey]({{ '/survey/' | relative_url }}) develops the broader geometric framework {% include home-cite.html ids="survey" %}, and the [Paper Collection]({{ '/collection' | relative_url }}#collection-search) indexes the literature.

<figure class="fig-container">
  <a href="{{ '/survey/geometry.png' | relative_url }}"><img src="{{ '/survey/geometry.png' | relative_url }}" width="4724" height="1275" alt="Geodesic triangles in hyperbolic, Euclidean, and spherical geometry, followed by a product of the three spaces." loading="lazy" decoding="async"></a>
  <figcaption class="fig-cap"><strong>Figure 1 · How curvature changes triangles.</strong> From left to right, the angle sum is less than, equal to, and greater than $\pi$ in the hyperbolic, Euclidean, and spherical examples. The last panel combines the three geometries. Here $c$ denotes the signed curvature $\kappa$ used below. See the <a href="{{ '/survey/' | relative_url }}">survey</a> for the full comparison.</figcaption>
</figure>

## 1. Hyperbolic Geometry

Hyperbolic space $\mathbb{H}^n_\kappa$ for $n\geq 2$ is the complete, simply connected Riemannian manifold of constant sectional curvature $\kappa<0$. A geodesic is the analogue of a straight line. In hyperbolic space, any two points determine a unique shortest geodesic segment {% include home-cite.html ids="geometry" %}.

<div class="notation-note" markdown="1">
**Notation.** We use signed curvature $\kappa$ and write $R=1/\sqrt{-\kappa}$ for the curvature radius. The examples use $\kappa=-1$, so $R=1$. The Euclidean norm is $\lVert\cdot\rVert$, and $g^E$ denotes the Euclidean metric.
</div>

### 1.1 Key Properties of Hyperbolic Space

**Exponential area growth.** In the hyperbolic plane, a disk of geodesic radius $r$ has area

<div class="math-block">
$$A_\kappa(r)=\frac{2\pi}{-\kappa}\left[\cosh\!\left(\sqrt{-\kappa}\,r\right)-1\right].$$
</div>

For $r$ much smaller than $R$, the first nonzero term of the expansion is $\pi r^2$. Close to the center, a Euclidean approximation therefore works well. At large radii the area grows exponentially in $r/R$. With $\kappa=-1$ and $r=3$, the hyperbolic disk has area $56.97$ to two decimal places. A Euclidean disk of the same radius has area $28.27$. Try changing the radius in [Figure 2](#geometry-interactive).

**Triangle angle deficit.** For a geodesic triangle with interior angles $\alpha,\beta,\gamma$, the Gauss–Bonnet theorem gives area $(\pi-\alpha-\beta-\gamma)/(-\kappa)$ {% include home-cite.html ids="geometry" %}. At fixed curvature, a larger area means a larger shortfall from $\pi$.

**An infinite space inside a disk.** The Poincaré disk draws the entire hyperbolic plane inside a circle. At $\kappa=-1$, a point with Euclidean coordinate norm $\rho=\lVert\mathbf{x}\rVert<1$ has hyperbolic distance

<div class="math-block">
$$d_{\mathbb{B}}(\mathbf{0},\mathbf{x})=2\operatorname{artanh}(\rho)=\log\!\frac{1+\rho}{1-\rho}.$$
</div>

Increasing $\rho$ from $0.8$ to $0.9$ adds about $0.75$ units of hyperbolic distance from the origin. Increasing it from $0.9$ to $0.99$ adds about $2.35$ units, even though the change in coordinates is smaller. The boundary is infinitely far away.

<figure class="fig-container" id="geometry-interactive">
  <div class="geometry-charts">
    <div class="geometry-chart" data-geometry-chart="area">
      <p class="chart-title">More room for branching structure</p>
      <svg viewBox="0 0 480 300" role="img" aria-label="Hyperbolic and Euclidean disk area as a function of geodesic radius"></svg>
      <div class="chart-controls"><label>Geodesic radius r: <output class="chart-coordinate">3.00</output><input type="range" min="0" max="5" step="0.01" value="3" aria-label="Geodesic radius for disk area"></label><button class="chart-play" type="button" aria-label="Animate disk area" aria-pressed="false">Play</button></div>
      <div class="chart-values"><span class="hyp-value">Hyperbolic disk area: <output data-value="hyperbolic"></output></span><br><span class="eu-value">Euclidean disk area: <output data-value="euclidean"></output></span></div>
    </div>
    <div class="geometry-chart" data-geometry-chart="distance">
      <p class="chart-title">A finite disk represents infinite distance</p>
      <svg viewBox="0 0 480 300" role="img" aria-label="Hyperbolic and Euclidean distances from the origin at the same coordinate norm; hyperbolic distance grows without bound near the unit boundary"></svg>
      <div class="chart-controls"><label>Poincaré norm ρ: <output class="chart-coordinate">0.800</output><input type="range" min="0" max="0.999" step="0.001" value="0.8" aria-label="Poincaré coordinate norm for distance"></label><button class="chart-play" type="button" aria-label="Animate distance from the origin" aria-pressed="false">Play</button></div>
      <div class="chart-values"><span class="hyp-value">Hyperbolic distance: <output data-value="distance"></output></span><br><span class="eu-value">Euclidean distance: <output data-value="euclidean-distance"></output></span></div>
      <p class="chart-help">The boundary ρ = 1 is excluded; hyperbolic distance tends to infinity.</p>
    </div>
  </div>
  <p class="chart-help">Hover over a plot, drag the slider, or press Play to explore. Sliders also support arrow keys.</p>
  <noscript><img src="{{ '/images/figs/hyperbolic-area-and-distance.svg' | relative_url }}" width="1160" height="425" alt="Static plots of disk area and distance from the origin."></noscript>
  <figcaption class="fig-cap"><strong>Figure 2 · Two different radii.</strong> The area plot holds geodesic radius $r$ fixed across geometries. The distance plot holds coordinate norm $\rho$ fixed. Red shows curvature $\kappa=-1$ and black shows the Euclidean comparison. The curves are computed from the formulas above.</figcaption>
</figure>

### 1.2 Why Hyperbolic Geometry for AI?

In a rooted tree where each node has $b$ children for the first $d$ levels, depth $d$ contains $b^d$ nodes. A catalog with ten subcategories per category already has 10,000 entries at depth four. Hyperbolic space provides exponentially more room as radius increases, so it can separate many descendants while keeping their common ancestor nearby.

{% include guide-figure.html file="catalog-hierarchy" width="720" height="298" split="365" number="3"
   title="From a catalog to a disk."
   alt="The camera category sits at the center. Mirrorless and compact cameras occupy opposite branches, each with two models farther out."
   caption="Trace M1 and M2 back to their shared category, Mirrorless. On the disk, both sit on the same outer ring as C1 and C2. Radius shows depth, while direction separates the two camera families." %}

This intuition has a precise counterpart. A finite weighted tree admits a low-distortion embedding in the hyperbolic plane after a suitable rescaling {% include home-cite.html ids="trees" %}. The coordinate precision needed to realize it can grow with tree depth, branching, and the desired accuracy {% include home-cite.html ids="tradeoffs" %}. In learned embeddings, the loss and the choice of origin determine whether radius actually tracks depth.

One useful diagnostic is to compare shortest-path distances in the data with embedding distances. For graphs, Gromov hyperbolicity measures a form of metric tree-likeness {% include home-cite.html ids="gromov,networks" %}. A separate test should measure whether the representation improves the task, for instance ranking a relevant product above a sibling from a different category.

## 2. Hyperbolic Models

The Poincaré ball, Lorentz hyperboloid, Klein ball, and upper half-space are coordinate models of the same geometry {% include home-cite.html ids="geometry" %}. At fixed curvature, an isometry converts one representation into another while preserving distances. The choice affects how we visualize points and which computations are convenient.

### 2.1 Poincaré Ball Model

A point in the Poincaré ball is an ordinary coordinate vector of norm less than $R$. The metric rescales lengths by a factor that depends on position.

<div class="math-block">
$$\mathbb{B}_\kappa^n=\left\{\mathbf{x}\in\mathbb{R}^n:\lVert\mathbf{x}\rVert<\frac{1}{\sqrt{-\kappa}}\right\},\qquad g_{\mathbf{x}}^{\mathbb{B}}=\left(\frac{2}{1+\kappa\lVert\mathbf{x}\rVert^2}\right)^2g^E.$$
</div>

The length factor $\lambda_{\mathbf{x}}^\kappa=2/(1+\kappa\lVert\mathbf{x}\rVert^2)$ multiplies every direction equally at a given point. This is why the picture preserves angles. In a two-dimensional section, geodesics follow diameters or circular arcs orthogonal to the boundary. The distance between two points is

<div class="math-block">
$$d_{\mathbb{B},\kappa}(\mathbf{x},\mathbf{y})=\frac{1}{\sqrt{-\kappa}}\operatorname{arcosh}\!\left(1-\frac{2\kappa\lVert\mathbf{x}-\mathbf{y}\rVert^2}{(1+\kappa\lVert\mathbf{x}\rVert^2)(1+\kappa\lVert\mathbf{y}\rVert^2)}\right).$$
</div>

With $\mathbf{y}=\mathbf{0}$ and $\kappa=-1$, this reduces to the radial distance in Section 1.1. The denominator explains the sensitivity to rounding as either point approaches the boundary.

{% include guide-figure.html file="poincare-ball" width="700" height="290" split="294" number="4"
   title="Equal steps in the Poincaré ball."
   alt="Three equal hyperbolic steps from the center reach coordinate radii one third, three fifths and seven ninths inside a unit sphere."
   caption="The shaded disk is a central slice of the three-dimensional ball. Each step along the radius has hyperbolic length $\log 2$. The coordinate gaps shrink from $1/3$ to $4/15$ to $8/45$. The open circle marks the excluded boundary." %}

### 2.2 Lorentz (Hyperboloid) Model

<p>The Lorentz model adds one coordinate. Write $\mathbf{X}=(X_0,\mathbf{X}_s)$, where $\mathbf{X}_s$ contains the $n$ spatial coordinates. The ambient bilinear form is $\langle\mathbf{X},\mathbf{Y}\rangle_{\mathcal L}=-X_0Y_0+\mathbf{X}_s^\top\mathbf{Y}_s$. Points lie on the upper sheet of a hyperboloid {% include home-cite.html ids="lorentz" %}.</p>

<div class="math-block">
$$\mathbb{H}_\kappa^n=\left\{\mathbf{X}\in\mathbb{R}^{n+1}:\langle\mathbf{X},\mathbf{X}\rangle_{\mathcal L}=-R^2,\quad X_0>0\right\}.$$
</div>

Although this bilinear form is indefinite in the ambient space, its restriction to each tangent space is positive definite. A single Lorentz inner product determines the intrinsic distance.

<div class="math-block">
$$d_{\mathbb{H},\kappa}(\mathbf{X},\mathbf{Y})=R\,\operatorname{arcosh}\!\left(-\frac{\langle\mathbf{X},\mathbf{Y}\rangle_{\mathcal L}}{R^2}\right).$$
</div>

Substituting $\mathbf{Y}=\mathbf{X}$ gives $\operatorname{arcosh}(1)=0$. This identity is also a useful numerical check. When the coordinates are large, cancellation between the time and spatial terms can spoil it {% include home-cite.html ids="stability" %}.

{% include guide-figure.html file="lorentz-model" width="700" height="326" split="344" number="5"
   title="The Lorentz hyperboloid."
   alt="A mesh on the upper sheet and its vertical cross-section both show the geodesic from the tip to a point with spatial coordinate 0.75 and time coordinate 1.25."
   caption="Cut the surface through $X_2=0$ to obtain the curve on the right. The orange segment from $O=(1,0,0)$ to $X=(1.25,0.75,0)$ has length $\log 2$, the first step in <a href='#poincare-ball'>Figure 4</a>." %}

### 2.3 Klein Model

Project a Lorentz point from the ambient origin onto the plane $X_0=R$. The spatial coordinates $\mathbf{z}=R\mathbf{X}_s/X_0$ lie in a ball of radius $R$. Geodesics appear as straight chords, which makes interpolation paths easy to draw. Angles and distances along those chords still require the hyperbolic metric.

{% include guide-figure.html file="geodesic-models" width="700" height="285" number="6"
   title="One geodesic in two coordinate systems."
   alt="A geodesic between A and B appears as an arc in the Poincaré disk and a straight chord in the Klein disk."
   caption="The orange point $M$ is halfway from $A$ to $B$ in hyperbolic distance. For the unit disk, the conversion $\mathbf{z}=2\mathbf{u}/(1+\lVert\mathbf{u}\rVert^2)$ moves all three points while preserving their intrinsic distances." %}

### 2.4 Poincaré Half-Plane Model

In the upper half-space, the last coordinate is a height $h>0$ and the metric is $g^{\mathbb U}=R^2g^E/h^2$. A vertical geodesic from height $h$ to $2h$ always has length $R\log 2$. Thus each doubling of height corresponds to the same intrinsic step. Other geodesics are semicircles perpendicular to the boundary plane.

### 2.5 Inter-Model Mappings

For $\kappa=-1$, project a Lorentz point $\mathbf{X}$ from the pole $S=(-1,\mathbf{0})$ onto the plane $X_0=0$. This gives the Poincaré coordinate $\mathbf{u}=\mathbf{X}_s/(1+X_0)$. The inverse is

<div class="math-block">
$$\mathbf{X}=\left(\frac{1+\lVert\mathbf{u}\rVert^2}{1-\lVert\mathbf{u}\rVert^2},\frac{2\mathbf{u}}{1-\lVert\mathbf{u}\rVert^2}\right).$$
</div>

**Try the same point in both models.** [Figure 7](#projection-interactive) starts at $X_s=0.75$, the point highlighted in [Figure 5](#lorentz-model). Drag the point to explore other coordinates, then press Reset to return to this example. At this point $X_0=1.25$ and $u=1/3$. The Lorentz distance from $(1,0)$ is $\operatorname{arcosh}(5/4)$. The Poincaré distance from zero is $2\operatorname{artanh}(1/3)$. Both equal $\log 2$.

{% include projection-demo.html %}

## 3. Hyperbolic Neural Networks

Consider a graph in which each product is connected to its category and to related products. A graph layer must decide how to transform each neighbor, how much weight to give it, and where to average the messages. In hyperbolic space, even the last step involves a choice of geometry.

### 3.1 Hyperbolic Embeddings

A lookup table assigns a point $\mathbf{x}_i$ to each entity. One way to train the table is to give the true parent $p$ of item $i$ a higher score than sampled alternatives in a candidate set $C_i$ containing $p$. With score $-d(\mathbf{x}_i,\mathbf{x}_j)$, the loss for one example is

<div class="math-block">
$$\mathcal{L}_i=-\log\frac{\exp[-d(\mathbf{x}_i,\mathbf{x}_p)]}{\sum_{j\in C_i}\exp[-d(\mathbf{x}_i,\mathbf{x}_j)]}.$$
</div>

The loss brings an item closer to its parent relative to competing candidates {% include home-cite.html ids="poincare" %}. Exchanging the arguments leaves the distance unchanged. To predict the direction of an “is a” relation, a model can also use the difference in radius or a directional constraint.

### 3.2 Hyperbolic Neural Layers

**Tangent spaces.** At a reference point $\mathbf{p}$, the logarithmic map turns a point $\mathbf{x}$ into a vector pointing along the geodesic from $\mathbf{p}$ to $\mathbf{x}$. The vector’s Riemannian norm equals the distance traveled. The exponential map takes that vector back to $\mathbf{x}$. A layer can therefore transform features in a common vector space before returning them to the manifold.

**Möbius layers.** In the Poincaré ball, a matrix can act on tangent vectors at the origin through Möbius matrix multiplication {% include home-cite.html ids="gyro,hnn" %}.

<div class="math-block">
$$\mathbf{M}\otimes_\kappa\mathbf{x}=\exp^\kappa_{\mathbf{0}}\!\left(\mathbf{M}\log^\kappa_{\mathbf{0}}(\mathbf{x})\right).$$
</div>

An optional bias enters through Möbius addition. HNN++ develops alternatives for fully connected layers, classification, convolution, and attention {% include home-cite.html ids="hnnpp" %}.

**Lorentz layers.** Another approach predicts spatial coordinates $\mathbf{z}$ and sets the time coordinate to $X_0=\sqrt{R^2+\lVert\mathbf{z}\rVert^2}$. Substitution gives $-X_0^2+\lVert\mathbf{z}\rVert^2=-R^2$, so the output lies on the upper sheet. This constraint leaves the model free to change distances between points {% include home-cite.html ids="hybonet" %}.

<figure class="fig-container fig-compact">
  <a href="{{ '/images/figs/survey-manifold-operations.png' | relative_url }}"><img src="{{ '/images/figs/survey-manifold-operations.png' | relative_url }}" width="1055" height="325" alt="Exponential and logarithmic maps between a manifold and its tangent space, and parallel transport of tangent vectors along a geodesic." loading="lazy" decoding="async"></a>
  <figcaption class="fig-cap"><strong>Figure 8 · Moving points and vectors.</strong> The exponential map follows a geodesic from a base point in the direction of a tangent vector. The logarithmic map recovers that vector. Parallel transport moves a vector along a chosen path while preserving its norm. See the <a href="{{ '/survey/' | relative_url }}">survey</a> for derivations.</figcaption>
</figure>

### 3.3 Key Architectures

**Graph message passing.** HGNN and HGCN adapt neighborhood aggregation to hyperbolic embeddings {% include home-cite.html ids="hgnn,hgcn" %}. For a node $i$ with neighbors $\mathcal N(i)$, one possible update takes a weighted step in the tangent space at the receiving node.

<div class="math-block">
$$\mathbf{x}'_i=\exp_{\mathbf{x}_i}\!\left(\sum_{j\in\mathcal N(i)} a_{ij}\log_{\mathbf{x}_i}(\mathbf{x}_j)\right).$$
</div>

For one neighbor with weight $1/2$, the update moves halfway along the connecting geodesic. With several neighbors, the vectors share a base point, so their sum is well defined. Changing the base point can change the result.

{% include guide-figure.html file="neighbor-update" width="708" height="292" number="9"
   title="A graph update with two neighbors."
   alt="Two tangent vectors with opposite horizontal components average to a vertical vector. The exponential map places the updated point above the origin."
   caption="With equal weights, the horizontal components cancel. At the origin of the unit disk, the exponential map takes the mean vector $(0,0.6)$ to the orange point $(0,\tanh 0.6)\approx(0,0.537)$." %}

**Curvature across layers.** HGCN lets layers learn different curvature scales {% include home-cite.html ids="hgcn" %}. The $\kappa$-GCN framework uses stereographic coordinates to extend graph convolution across negative, zero, and positive curvature {% include home-cite.html ids="kgcn" %}. This offers a way to test which geometry suits a particular graph.

### 3.4 Hyperbolic Activation Functions

An activation such as ReLU acts on coordinates. One can choose a basis in a tangent space and define $\sigma_{\mathcal M}(\mathbf{x})=\exp_{\mathbf{p}}(\sigma(\log_{\mathbf{p}}(\mathbf{x})))$ {% include home-cite.html ids="hnn" %}. The basis matters because a coordinatewise nonlinearity generally changes under rotation. In the Lorentz model, applying a nonlinearity to spatial features and rebuilding $X_0$ is another way to keep the output on the manifold.

### 3.5 Optimization in Hyperbolic Space

<p>A model can have both ordinary weight matrices and manifold-valued parameters. For a constrained parameter $\mathbf{x}_t$, let $f_{\mathcal B_t}$ be the loss on a randomly sampled minibatch $\mathcal B_t$. Riemannian stochastic gradient descent takes a step in the tangent space and follows a geodesic back to the manifold {% include home-cite.html ids="rsgd" %}.</p>

<div class="math-block">
$$\mathbf{x}_{t+1}=\exp_{\mathbf{x}_t}\!\left(-\eta_t\,\operatorname{grad} f_{\mathcal B_t}(\mathbf{x}_t)\right).$$
</div>

Here $\eta_t>0$ is the learning rate. In the Poincaré ball, $\operatorname{grad} f=(\lambda_{\mathbf{x}}^\kappa)^{-2}\nabla f$, which compensates for the metric’s local scale. Momentum introduces another requirement. A stored velocity lives in the previous tangent space and must be transported before it can be combined with the new gradient {% include home-cite.html ids="adam" %}.
