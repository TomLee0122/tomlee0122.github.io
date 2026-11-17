---
title: "Minimaxity in Robust Nonparametric Regression: from Heavy-Tailed to Sub-Gaussian Assumptions"
excerpt: |
  <div>
  <span style="font-size:0.9em;color: #808080">With Matey Neykov</span>
  </div>
  
  <div class="excerpt-image-container" style="max-width: 60%; position: relative;">
    
    <img src='/assets/images/Research/nonparametric-regression/excerpt.png' 
         alt='Research excerpt light' 
         class="img-light" 
         style='width: 100%; height: auto; display: block;'>
    
    <img src='/assets/images/Research/nonparametric-regression/excerpt_invert.png' 
         alt='Research excerpt dark' 
         class="img-dark" 
         style='width: 100%; height: auto; position: absolute; top: 0; left: 0;'>
         
  </div>
  <hr style="width: 100%; height: 2px; background-color:#b8b8b8; border: none;">
categories:
  - Research
tags:
  - Minimax
layout: single
classes: wide
mathjax: true
author_profile: true
authors:
  - yikun
related: false
read_time: false
last_modified_at: 2026-11-15
toc: false
permalink: /research-tags/nonparametric-regression
---

# <span style="color: #8E403A;">Authors</span>

<b><a href="https://tomlee0122.github.io/" class="custom-link-3">Yikun Li</a></b><br> 
<b>Affiliation</b>: Department of Statistics and Data Science, Northwestern University<br>
<b>Email</b>: <a href="mailto:YikunLi2028@u.northwestern.edu" class="custom-link-3">YikunLi2028@u.northwestern.edu</a>

<b><a href="https://mateyneykov.com/" class="custom-link-3">Matey Neykov</a></b><br>
<b>Affiliation</b>: Department of Statistics and Data Science, Northwestern University<br>
<b>Email</b>: <a href="mailto:mneykov@northwestern.edu" class="custom-link-3">mneykov@northwestern.edu</a>

# <span style="color: #8E403A;">Abstract</span>

We study nonparametric regression over star-shaped function classes under strong adversarial contamination. The clean (original) observations $(\tilde{X} _{i},\tilde{Y} _{i}) _{i=1} ^{n}$ are i.i.d. and satisfy $\tilde{Y} _{i}=f ^{\star}(\tilde{X} _{i})+\xi _{i}$, where $f ^{\star}\in \mathcal{F}$, $\tilde{X}$ is distributed as $\mathbb{P} _{X}$, and the noise is conditionally centered. An adversary may inspect the clean sample and replace at most $\lfloor \epsilon n\rfloor$ observation pairs. We assume that $\mathcal{F}\subset L _{2}(\mathbb{P} _{X})$ is star-shaped with finite diameter $d$.

Under a Bernstein-type moment condition on function increments and a bounded conditional second moment for the noise, we establish the matching lower and upper bounds of order $\left((\eta ^{\star}) ^{2} \vee \epsilon \right)\wedge d ^{2}$, uniformly over admissible star-shaped function classes, therefore characterizing the minimax rate of estimation error, where
\\[
    \eta ^{\star}:=\sup\left\\{\eta >0: n\eta^2\leq\log \mathcal M _{\mathcal{F}}^{\text{loc}}(\eta,c)\right\\}.
\\]
Here $\log \mathcal{M} _{\mathcal{F}} ^{\text{loc}}(\eta,c)$ denotes the local metric entropy of $\mathcal{F}$ in $L _2(\mathbb{P} _{X})$, and $c$ is a sufficiently large constant. Under a uniform relative sub-Gaussian condition on function increments and noise, the lower bound is adjusted to $\left((\eta ^{\star})^{2}\vee \epsilon ^{2}\right)\wedge d ^{2}$ while the upper bound improves to $\left((\eta ^{\star})^{2}\vee \epsilon ^{2}\log ^{2}\left(\frac{e}{\epsilon }\right)\right)\wedge d ^{2}$, yielding minimax optimality up to logarithmic factors.

<div style="text-align: center;">
  
  <div class="blog-image-wrapper" style="max-width: 75%;">
    
    <a href="/assets/images/Research/nonparametric-regression/excerpt.png" 
       class="link-light">
      <img src="/assets/images/Research/nonparametric-regression/excerpt.png" 
           alt="Main concepts light">
    </a>

    <a href="/assets/images/Research/nonparametric-regression/excerpt_invert.png" 
       class="link-dark">
      <img src="/assets/images/Research/nonparametric-regression/excerpt_invert.png" 
           alt="Main concepts dark">
    </a>
    
  </div>

  <figcaption style="margin-top: 1em; margin-bottom: 1.3em;">
    The image illustrating the main concepts of the work.
  </figcaption>
</div>

# <span style="color: #8E403A;">Availability</span>

The preprint of this work is available <a href="https://arxiv.org/abs/2611.17744" class="custom-link-3">here</a>, or you can find the up-to-date PDF file <a href="/assets/pdf/Research/nonparametric-regression/main_arXiv.pdf" class="custom-link-3">here.

<button id="back-to-top" title="Back to top">↑</button>