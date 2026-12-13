---
title: "Hyperbolic and Non-Euclidean Geometric Learning in the Era of LLM · Page 2"
home: true
stylesheet: /assets/home.css
layout: home
permalink: /page/2/
---

## 4. Hyperbolic Transformers

A Transformer uses attention to decide which tokens should influence each other {% include home-cite.html ids="transformer" %}. Moving this computation to a curved space raises two distinct questions. How does a query score a key? How do the resulting weights combine the values into a valid output point?

### 4.1 Hyperbolic Attention Mechanisms

**Score the keys.** Standard scaled dot-product attention uses the score $\mathbf{q}_i^\top\mathbf{k}_j/\sqrt{d_k}$, where $d_k$ is the key dimension. A distance-based alternative assigns higher scores to closer keys {% include home-cite.html ids="attention" %}. With inverse temperature $\beta>0$ and $N$ keys, one choice is

<div class="math-block">
$$\alpha_{ij}=\frac{\exp[-\beta\,d(\mathbf{q}_i,\mathbf{k}_j)]}{\sum_{\ell=1}^{N}\exp[-\beta\,d(\mathbf{q}_i,\mathbf{k}_\ell)]}.$$
</div>

**Combine the values.** The weights are nonnegative and sum to one. In Euclidean space, a weighted sum gives the mean. On the Lorentz hyperboloid that sum generally violates the constraint. One intrinsic alternative is the weighted Fréchet mean, the point minimizing the weighted sum of squared geodesic distances {% include home-cite.html ids="frechet" %}.

<div class="math-block">
$$\mathbf{o}_i=\underset{\mathbf{z}\in\mathbb H_\kappa^n}{\operatorname{argmin}}\;\sum_{j=1}^{N}\alpha_{ij}\,d(\mathbf{z},\mathbf{v}_j)^2.$$
</div>

With two keys at distances $1$ and $2$ and $\beta=1$, the nearer key receives weight $1/(1+e^{-1})\approx0.731$. For two values the Fréchet mean lies on their connecting geodesic. Starting from $\mathbf{v}_1$, travel 26.9% of the geodesic length toward $\mathbf{v}_2$ to reach the output.

{% include guide-figure.html file="hyperbolic-attention" id="attention-example" width="680" height="292" number="10"
   title="One query, two keys."
   alt="The query lies at distances one and two from the keys. The weighted mean lies closer to the value associated with the first key."
   caption="Applying softmax to the negative distances gives weights of $0.731$ and $0.269$. The orange point lies closer to the first value because its key is closer to the query." %}

The example separates scoring from aggregation. Published architectures make different choices. Hyperbolic Attention Networks uses an Einstein midpoint in Klein coordinates {% include home-cite.html ids="attention" %}. HyboNet normalizes a weighted Lorentz sum {% include home-cite.html ids="hybonet" %}. Hypformer uses the product $Q_s(K_s^\top V_s)$ in its linear variant, avoiding a full pairwise attention matrix {% include home-cite.html ids="hypformer" %}.

### 4.2 Multi-Resolution Processing

A query for “camera” and a query for a particular model refer to the same branch at different levels of detail. If radius tracks specificity, a head could attend to a category for broad context and another head to a nearby product for detail. A direct test is to measure attention to ancestors, siblings, and unrelated nodes at each depth while controlling for token frequency and sequence position.

### 4.3 Hyperbolic Position Encodings

A token’s sequence index and its position in a hierarchy carry different information. HELM’s hyperbolic rotary positional encoding rotates pairs of spatial coordinates in the query and key while leaving the time coordinate fixed {% include home-cite.html ids="helm" %}. Each rotation preserves the spatial norm, so the point stays on the hyperboloid. Applying position-dependent rotations changes the score through the relative angle.

### 4.4 Notable Hyperbolic Transformer Models

The table follows the model names used in the papers, ordered by conference year. The first two rows describe variants evaluated in the same study {% include home-cite.html ids="helm" %}.

<div class="model-table-wrap" role="region" aria-label="Hyperbolic Transformer model comparison">
<table class="model-table" role="table">
  <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Name used in the paper</th><th scope="col" role="columnheader">Key characteristics</th><th scope="col" role="columnheader">Venue</th><th scope="col" role="columnheader">Year</th></tr></thead>
  <tbody role="rowgroup">
    <tr role="row"><th scope="row" role="rowheader"><a href="https://arxiv.org/abs/2505.24722">HELM-MiCE</a></th><td role="cell">A learned router combines experts with different negative curvatures. Hyperbolic multi-head latent attention compresses cached keys and values. Evaluated at 120M and 1B parameters.</td><td role="cell"><a href="https://proceedings.neurips.cc/paper_files/paper/2025/hash/d1e2f808a51842eedaf6ef0099d716c6-Abstract-Conference.html">NeurIPS</a></td><td role="cell">2025</td></tr>
    <tr role="row"><th scope="row" role="rowheader"><a href="https://arxiv.org/abs/2505.24722">HELM-D</a></th><td role="cell">Dense decoder with hyperbolic rotary positions and RMS normalization. Evaluated at 115M parameters.</td><td role="cell"><a href="https://proceedings.neurips.cc/paper_files/paper/2025/hash/d1e2f808a51842eedaf6ef0099d716c6-Abstract-Conference.html">NeurIPS</a></td><td role="cell">2025</td></tr>
    <tr role="row"><th scope="row" role="rowheader"><a href="https://arxiv.org/abs/2407.01290">Hypformer</a></th><td role="cell">Linear attention reassociates spatial matrix products, then reconstructs the Lorentz time coordinate. The paper studies large graphs and sequences.</td><td role="cell"><a href="https://doi.org/10.1145/3637528.3672039">KDD</a></td><td role="cell">2024</td></tr>
    <tr role="row"><th scope="row" role="rowheader"><a href="https://arxiv.org/abs/2105.14686">HyboNet</a></th><td role="cell">Direct Lorentz transformations, attention scores based on a squared Lorentzian distance surrogate, and normalized Lorentz centroids. Evaluated on translation and syntax.</td><td role="cell"><a href="https://aclanthology.org/2022.acl-long.389/">ACL</a></td><td role="cell">2022</td></tr>
    <tr role="row"><th scope="row" role="rowheader"><a href="https://arxiv.org/abs/1805.09786">Hyperbolic Transformer</a></th><td role="cell">The translation model uses hyperbolic distances to score keys and an Einstein midpoint to combine values. Other Transformer components remain Euclidean.</td><td role="cell"><a href="https://iclr.cc/virtual/2019/poster/805">ICLR</a></td><td role="cell">2019</td></tr>
  </tbody>
</table>
</div>

## 5. Hyperbolic Foundation Models

The phrase “hyperbolic model” can describe very different systems. In one, every Transformer block processes hyperbolic states. In another, a conventional language model reads passages selected by a hyperbolic retriever. The distinction determines what to train, what to measure, and which baseline makes the comparison informative.

{% include guide-figure.html file="foundation-model-geometry" id="geometry-in-foundation-models" width="760" height="352" number="11"
   title="Where geometry enters the system."
   alt="HELM uses hyperbolic layers, HypLoRA adds a geometric update alongside a frozen layer, and HypRAG uses a geometric retriever to supply passages to a generator."
   caption="Teal marks the hyperbolic component. The middle row shows a single adapted layer. The bottom row follows retrieved passages into a generator that can remain unchanged." %}

### 5.1 Hyperbolic Large Language Models

**Pretraining.** HELM-D uses a dense hyperbolic decoder. HELM-MiCE learns to route token representations among experts operating at different negative curvatures {% include home-cite.html ids="helm" %}. The authors evaluated the dense model at 115 million parameters and the mixture at 120 million and 1 billion. The smaller pair offers the closer comparison of the two architectures.

**Adaptation.** [HypLoRA]({{ '/work/hyplora/' | relative_url }}) freezes the original weights and trains a low-rank update that transforms representations in Lorentz space {% include home-cite.html ids="hyplora" %}. Its experiments cover arithmetic and commonsense reasoning. To test the contribution of geometry, compare it with Euclidean LoRA at the same rank, using the same base model and training examples.

**Vocabulary prediction.** HypTip changes the geometry of the language model’s output layer. On OpenWebText, the hyperbolic readout achieved lower validation loss in 17 of 20 matched configurations spanning 86 million to 1.32 billion parameters {% include home-cite.html ids="hyptip" %}. This comparison isolates a narrower question than replacing the entire decoder. A related approach, rLLM, learns a positive diagonal metric that depends on the token context {% include home-cite.html ids="rllm" %}. Such a local metric need not have constant negative curvature.

### 5.2 Hyperbolic Vision Foundation Models

Imagine an image search for “camera” followed by “mirrorless camera.” A useful embedding should retrieve a range of camera types for the first query and separate visually similar models for the second. Early work on hyperbolic image embeddings studied classification, image retrieval, and few-shot recognition {% include home-cite.html ids="image" %}.

A pretrained vision encoder can also supply features to a hyperbolic embedding head. Hyperbolic Vision Transformers maps the encoder output into a Poincaré ball and trains with a pairwise metric-learning objective {% include home-cite.html ids="vit" %}. The relevant comparison keeps the encoder fixed in design and varies the output geometry and loss separately.

### 5.3 Hyperbolic Multi-Modal Models

A caption usually omits details visible in its paired image. For example, “a camera” could describe many images, while a particular photograph fixes a model, viewpoint, and background. A symmetric distance can reward a match, yet the relationship between the description and the image is directional.

MERU maps image and text features onto a shared Lorentz hyperboloid {% include home-cite.html ids="meru" %}. A contrastive objective scores pairs by negative geodesic distance. An entailment loss also penalizes an image embedding when it falls outside the cone associated with its caption. This second term gives the model a training signal for which representation is more specific.

<h3 id="54-hyperbolic-retrieval-and-generation"><span id="54-key-advantages">5.4 Hyperbolic Retrieval and Generation</span></h3>

For a query about the battery that fits a particular camera, a retriever must distinguish the right manual from manuals for closely related models. A generator then has to extract the correct part number from the selected text.

HypRAG compares two ways to build the retriever {% include home-cite.html ids="hyprag" %}. HyTE-H projects pretrained Euclidean representations into Lorentz space, while HyTE-FH encodes text with a fully hyperbolic Transformer. Both use an outward Einstein midpoint to pool token representations. Evaluate retrieval first by measuring whether the right passage appears in the top $k$ results. Then hold the generator fixed and check whether the answer is correct and supported by that passage.

## 6. Challenges and Opportunities

**Numerical precision.** The Poincaré ball compresses distant points into a narrow band near its boundary. The Lorentz model can lose precision when large terms nearly cancel {% include home-cite.html ids="stability" %}. Monitor the distance of each point to itself, errors after a round trip between models, and the fraction of values that require clipping.

**Curvature and scale.** The area law in Section 1 depends on $r/R$. Changing the curvature radius therefore changes the scale at which branching becomes visible. Compare learned curvature with fixed-curvature models that can tune embedding scale and attention temperature.

**Evaluation.** A comparison of attention layers should keep the projection dimensions, training data, and optimization budget comparable. Vary the score and the aggregation rule separately. For retrieval, report recall by hierarchy depth alongside latency and memory use. A gain concentrated in deep categories can disappear in a single average.

**Mixed geometry.** A catalog combines a taxonomy with attributes such as price and weight. A product space can assign one factor to the hierarchy and another to continuous features {% include home-cite.html ids="mixed" %}. Under the standard Riemannian product metric,

<div class="math-block">
$$\mathcal{M}=\mathcal{M}_1\times\cdots\times\mathcal{M}_m,$$
$$d_{\mathcal{M}}(\mathbf{x},\mathbf{y})^2=\sum_{j=1}^{m}d_{\mathcal{M}_j}(\mathbf{x}_j,\mathbf{y}_j)^2.$$
</div>

This decomposition lets us inspect how much each factor contributes to a retrieval decision. For the camera example, changing the query’s price range should affect the attribute component while leaving the requested category intact.

{% include guide-figure.html file="product-ranking" width="720" height="238" number="12"
   title="How price changes a ranking."
   alt="With a target price of 800 dollars, Model A has squared distance ten and Model B has squared distance five."
   caption="Model A wins on category alone. If every 100 dollars of price difference counts as one unit, Model B wins overall. The ranking depends on how we scale price relative to category distance. Both models are hypothetical." %}

## 7. Conclusion

A category, an individual product, and a passage in its manual have different relationships to the same query. Hyperbolic geometry provides room for branching, while the training objective determines how a model uses that room. To understand a result, identify where the model uses curvature, what relation the loss rewards, and which comparison isolates the effect of geometry.

The [survey]({{ '/survey/' | relative_url }}) develops the mathematics in more detail. Browse the [Paper Collection]({{ '/collection' | relative_url }}#collection-search) for individual studies or the [tutorials and workshops]({{ '/events/' | relative_url }}) for teaching materials.

## Contributors

Menglin Yang, Neil He, Hiren Madhu, Ngoc Bui, Ali Maatouk, Rishabh Anand, Yifei Zhang, Jialin Chen, Jiahong Liu, Bo Xiong, Min Zhou, Irwin King, Melanie Weber, Rex Ying

Invited Speakers: Philip S. Yu, Shirui Pan, Min Zhou, Pascal Mettes, Smita Krishnaswamy

## References

<ol class="refs-list">
{% for ref in site.data.home_references %}
  {% assign marker = "|" | append: ref.id | append: "|" %}
  <li id="ref-{{ ref.id }}">{{ ref.authors | escape }} ({{ ref.year }}). <a href="{{ ref.url | relative_url | escape }}">{{ ref.title | escape }}</a>. <span class="ref-venue">{{ ref.venue | escape }}</span>.{% if ref.extra %} <a href="{{ ref.extra | relative_url | escape }}">{{ ref.label }}</a>{% endif %}
    <a class="ref-return" href="{% unless cited_keys contains marker %}{{ '/' | relative_url }}{% endunless %}#cite-{{ ref.id }}" aria-label="Back to text at citation {{ forloop.index }}" title="Back to text"><span aria-hidden="true">↩</span><span class="return-label"> Back to text</span></a>
  </li>
{% endfor %}
</ol>
