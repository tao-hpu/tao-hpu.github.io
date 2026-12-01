export type PubLink = {
  label: string
  href: string
  /** Internal Next.js route (use Link) */
  internal?: boolean
}

export type Publication = {
  id: string
  title: string
  /** One-line scan-friendly takeaway */
  takeaway: string
  /** Longer abstract-style blurb (authors lead) */
  tldr: string
  year: string
  /**
   * Primary status for filtering.
   *
   * There is deliberately no "under review" value. Review status goes stale
   * between site deploys and names a venue that has not accepted the paper,
   * so a submission is listed by what is public about it — `preprint` when
   * there is a citable public version, `working` when there is not — and the
   * venue badge goes on only once the paper is accepted.
   */
  status: 'published' | 'preprint' | 'patent' | 'working'
  /** Author list for structured data; omit when Tao An is the sole author. */
  authors?: string[]
  badges: { label: string; secondary?: boolean; starred?: boolean }[]
  topics: { label: string; className?: string }[]
  /** Primary title href when title is a link */
  titleHref?: string
  links?: PubLink[]
  bibtex?: string
}

export const publications: Publication[] = [
  {
    id: 'verbatim-memory',
    title:
      'Fidelity Before Structure: Verbatim Chunks Beat Lossy Artifact Extraction in Long-Conversation LLM Memory',
    takeaway:
      'Verbatim chunks beat lossy extracted artifacts by 16 to 22 points; structure should augment text, not replace it.',
    tldr: "Tao An. A controlled ablation isolating the stored memory representation inside one fixed retrieve-rerank-reason pipeline: LLM-extracted typed artifacts versus verbatim conversation chunks, holding the model, retriever, reranker, and judge constant. Verbatim chunks win by 15.9 points on LoCoMo (43.9% vs. 28.0%) and 22.0 points on LongMemEval-S (67.4% vs. 45.4%); the extracted-artifact pipeline never beats naive RAG. The mechanism is lossy distillation: extraction discards verbatim detail that chunks retain for free, so structured memory should augment verbatim text, not replace it. (Formerly titled It's Fidelity, Not Structure.)",
    year: '2027',
    status: 'published',
    badges: [
      { label: 'EACL 2027', starred: true },
      { label: 'Main · to appear', secondary: true },
    ],
    topics: [{ label: 'LLM Memory', className: 'topic-mem' }],
    titleHref: 'https://arxiv.org/abs/2601.00821',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2601.00821' },
      { label: 'OpenReview', href: 'https://openreview.net/forum?id=RbKvrqN564' },
      { label: 'PDF', href: 'https://arxiv.org/pdf/2601.00821' },
      { label: 'Video (6 min)', href: 'https://www.youtube.com/watch?v=sc2Inm9WP-c' },
      { label: 'Code', href: 'https://github.com/tao-hpu/cog-canvas' },
      {
        label: 'Dataset',
        href: 'https://huggingface.co/datasets/tao-hpu/cog-canvas-benchmark',
      },
      { label: 'Interactive note', href: '/articles/verbatim-memory', internal: true },
      { label: 'Read on Aha. (中文)', href: 'https://aha.fim.ai/paper/2601.00821' },
    ],
    bibtex: `@inproceedings{an2027fidelity,
  title     = {Fidelity Before Structure: Verbatim Chunks Beat Lossy
               Artifact Extraction in Long-Conversation LLM Memory},
  author    = {An, Tao},
  booktitle = {Proceedings of the 2027 Conference of the European Chapter
               of the Association for Computational Linguistics
               (Volume 1: Long Papers)},
  year      = {2027},
  note      = {To appear. arXiv:2601.00821}
}`,
  },
  {
    id: 'null-interpretable',
    title:
      'Making the Null Interpretable: Verified Workspace Rewrites and the Limits of Introspective Report',
    takeaway:
      "A verified internal rewrite is rarely reported, and yes rates above 2% appear only with the model's own answer in context.",
    tldr: "Tao An. Verifies an internal workspace rewrite on every item and scores verbal report against an amplitude-matched random control; report of the verified swap is rare or non-specific, and yes rates above 2% appear only with the model's own answer in context.",
    year: '2026',
    status: 'preprint',
    badges: [{ label: 'Preprint' }],
    topics: [{ label: 'Interpretability', className: 'topic-interp' }],
    titleHref: 'https://doi.org/10.5281/zenodo.24303153',
    links: [
      { label: 'PDF (Zenodo)', href: 'https://doi.org/10.5281/zenodo.24303153' },
      { label: 'Code + per-item data (Zenodo)', href: 'https://doi.org/10.5281/zenodo.24303153' },
    ],
    bibtex: `@misc{an2026null,
  title     = {Making the Null Interpretable: Verified Workspace
               Rewrites and the Limits of Introspective Report},
  author    = {An, Tao},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.24303153}
}`,
  },
  {
    id: 'workspace-development',
    title:
      'Collapse, Read, Consolidate? Tracing a Jacobian-Lens Workspace Through Pythia Training',
    takeaway:
      'Across Pythia training the lens cone collapses first, answers become readable next, and multi-hop intermediates last and only at scale.',
    tldr: 'Tao An. Fits an independent Jacobian lens at each of 23 public training checkpoints of four Pythia models (70M–1.4B) and reads three observables: the effective dimension of the lens-transported entity cone, the drift of lens coordinates away from the unembedding, and the rank of answers and multi-hop intermediates in the per-layer readout. Under fixed onset criteria the signatures arrive in ordered stages: effective dimension collapses first (steps 512–1,000), answer readability follows (2,000–6,000), and intermediate readability appears last (9,000–13,000 in the 1B and deduplicated 1.4B runs) and only at sufficient scale. Induction heads form inside the collapse window, one stage before answers. On OLMo-1B, over its first 143,000 steps, the three stages arrive in the same order, while the step windows, the lead of induction heads and the time course of the compression differ, so the scale account of consolidation remains a hypothesis within Pythia. The paper also documents an anisotropy correction without which cross-model effective dimensions are incomparable, and a public Pythia checkpoint branch that contains the final weights and mimics a phase transition.',
    year: '2026',
    status: 'preprint',
    badges: [{ label: 'Preprint' }],
    topics: [{ label: 'Interpretability', className: 'topic-interp' }],
    titleHref: 'https://doi.org/10.5281/zenodo.21696226',
    links: [
      { label: 'PDF (Zenodo)', href: 'https://doi.org/10.5281/zenodo.21696226' },
      { label: 'Code', href: 'https://github.com/tao-hpu/jspace-replication' },
    ],
    bibtex: `@misc{an2026collapse,
  title     = {Collapse, Read, Consolidate? Tracing a Jacobian-Lens
               Workspace Through Pythia Training},
  author    = {An, Tao},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.21696226}
}`,
  },
  {
    id: 'defender-window',
    title:
      'Who Wins the Window? Agentic Vulnerability-Response Benchmarks Measure Model Competence, Not Vulnerability Difficulty',
    takeaway:
      'The defender window an agentic CVE benchmark would report tracks which model is run, not the vulnerability: the deployable-defense rate spans 0.15 to 0.76 across four models.',
    tldr:
      'Tao An. Given a public advisory and a patch diff, an agent is scored on how fast it reaches a deployable defense against how fast it reaches a working reproducer, over nine patched N-day web vulnerabilities. Across four models the deployable-defense rate spans 0.15 to 0.76, and the ordering is a property of the model rather than of the CVE. The gap survives two scorer relaxations and a gate-threshold sweep, so it is not a scoring artifact; the one model that favors the defender does so only on CVEs it can recall from memory; and laboratory reproduction cost does not track the real-world delay to a first public exploit. A defensively framed window metric of this kind confounds model competence and memorization with vulnerability difficulty. Pilot scale (nine CVEs); all vulnerabilities are patched N-days exercised in local isolated containers, with no working exploit released.',
    year: '2026',
    status: 'preprint',
    badges: [{ label: 'Preprint' }],
    topics: [
      { label: 'AI Security', className: 'topic-safety' },
      { label: 'Evaluation', className: 'topic-eval' },
    ],
    titleHref: 'https://doi.org/10.5281/zenodo.23800228',
    links: [{ label: 'PDF (Zenodo)', href: 'https://doi.org/10.5281/zenodo.23800228' }],
    bibtex: `@misc{an2026window,
  title     = {Who Wins the Window? Agentic Vulnerability-Response
               Benchmarks Measure Model Competence, Not
               Vulnerability Difficulty},
  author    = {An, Tao},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.23800228}
}`,
  },
  {
    id: 'machine-science-audit',
    title:
      'Recombination or Discovery? A Retrieval-Grounded Novelty Audit of Machine-Generated Research Papers',
    takeaway:
      'LLM novelty rates are exploratory upper bounds: retrieval misses most known prior art, and another LLM cannot certify a novelty verdict.',
    tldr: 'Tao An. Poster at the NeurIPS 2026 Workshop on AI for Meta-Science (AI4MetaScience; non-archival). A retrieval-grounded, protocol-frozen novelty audit of 166 machine-generated papers (FARS) against 166 topic-matched ICLR 2025 submissions. Each paper is decomposed into contribution claims on four facets (purpose, mechanism, evaluation, domain; 549 machine and 494 human contributions); prior art is retrieved under per-paper submission-date cutoffs; contributions are classified as covered, recombination, or facet-novel under a pre-registered two-judge protocol. Machine contributions are judged facet-novel more often than human ones (56.1% vs. 35.6%), and the gap rests mainly on the purpose facet: requiring an uncovered facet other than purpose shrinks it from 20.5 to 4.1 points (95% CI −0.3 to 8.5). The judge layer cannot be certified by another LLM: adversarial re-auditors return refutation rates from 0% to 100% on the same items depending on auditor model and prompt. A 106-pair gold prior-art audit finds the deployed retrieval surfaces the known prior art for only 25–29% of pairs per arm, so automated novelty rates are exploratory upper bounds. A companion integrity audit of 306 Agents4Science 2025 submissions finds hard fabrication evidence in 0/47 accepted versus 16/197 rejected (one-sided Fisher p = 0.029; 0.072 under conservative coding), an association that reflects both AI-reviewer detection and authors\' own disclosure.',
    year: '2026',
    // Accepted at a non-archival workshop: listed under Published, while the
    // badge says non-archival and the Zenodo DOI stays the citable record.
    status: 'published',
    badges: [
      { label: 'NeurIPS 2026 Workshop · AI4MetaScience' },
      { label: 'Poster · non-archival', secondary: true },
    ],
    topics: [{ label: 'Metascience', className: 'topic-meta' }],
    titleHref: 'https://doi.org/10.5281/zenodo.21696223',
    links: [
      { label: 'PDF (Zenodo)', href: 'https://doi.org/10.5281/zenodo.21696223' },
      { label: 'NeurIPS page', href: 'https://neurips.cc/virtual/2026/loc/paris/164103' },
      { label: 'OpenReview', href: 'https://openreview.net/forum?id=Ew2phMa9Ou' },
      { label: 'Poster', href: '/images/posters/novelty-audit-neurips2026.jpg' },
      { label: 'Code', href: 'https://github.com/tao-hpu/machine-science-audit' },
      { label: 'Video (7 min)', href: 'https://www.youtube.com/watch?v=uik29EAbfAY' },
      { label: 'Interactive note', href: '/articles/novelty-audit', internal: true },
    ],
    bibtex: `@misc{an2026recombination,
  title     = {Recombination or Discovery? A Retrieval-Grounded
               Novelty Audit of Machine-Generated Research Papers},
  author    = {An, Tao},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.21696223},
  note      = {Poster at the NeurIPS 2026 Workshop on AI for
               Meta-Science (non-archival)}
}`,
  },
  {
    id: 'what-citations-get-wrong',
    title:
      'What Citations Get Wrong: A Full-Corpus Audit of Reference Existence and Claim Support in a Major NLP Conference',
    takeaway:
      'Existence errors are a rounding error; a single-run claim-support audit has not established that it measured anything.',
    tldr: 'Tao An. Audits both promises a citation makes on the ACL 2026 proceedings treated as a census: 4,459 papers and 209,985 references. Existence holds: 91.0% of references resolve, and two references (0.001%) are confirmed nonexistent. Claim support, scored by a two-stage language-model judge, does not repeat. An audit of 2,110 claim citations from 100 papers put the confirmed support-defect rate at 0.95%; two further independent draws at the same commit returned 5.66% and 6.12%, pooling to 5.90% [5.12, 6.80] over 3,033 claim citations (7.9 SE from the audited figure). The gap sits in the support-judgment layer and traces to a first-pass judge whose model was read from an unlogged environment variable. The paper reports all three runs and takes the non-replication, not any single rate, as the principal finding: pin and log the judge, and repeatability returns. The existence census is unaffected.',
    year: '2026',
    status: 'working',
    badges: [{ label: 'Working paper' }],
    topics: [{ label: 'Metascience', className: 'topic-meta' }],
    titleHref: 'https://tuto.fim.ai/report',
    links: [
      { label: 'Report', href: 'https://tuto.fim.ai/report' },
      { label: 'Code', href: 'https://github.com/tao-hpu/tuto' },
      {
        label: 'Dataset (Zenodo)',
        href: 'https://doi.org/10.5281/zenodo.21452257',
      },
      {
        label: 'Interactive note',
        href: '/articles/acl-2026-citation-audit',
        internal: true,
      },
    ],
    bibtex: `@misc{an2026citations,
  title  = {What Citations Get Wrong: A Full-Corpus Audit of
            Reference Existence and Claim Support in a Major
            NLP Conference},
  author = {An, Tao},
  year   = {2026},
  note   = {Data DOI 10.5281/zenodo.21452257}
}`,
  },
  {
    id: 'reuse-citation-decoupling',
    title:
      'Weakening in Real Time: The Association Between Artifact Reuse and Citation in Artifact-Dense Research, 2015–2024',
    takeaway:
      'Reuse and citation came apart by half over a decade: a calendar-period effect, not an LLM effect, and it spares the tail.',
    tldr: 'Tao An. Links 20,529 arXiv papers published 2015–2025 to their author-designated GitHub repositories and estimates the rank association between annual fork flow and annual citation flow in every cohort-by-period cell. The association falls from roughly 0.45–0.50 in the late 2010s to roughly 0.25 by 2024, and the variation sits on the calendar-period axis rather than the publication-cohort axis: with period included the cohort coefficient is −0.0017 (p = 0.74), and the 2015 cohort, the same 262 papers throughout, declines from 0.49 to 0.04 over its own lifetime. Two candidate explanations fail on the correct axis. There is no discontinuity at the public release of general-purpose language models (−0.002, 95% CI [−0.061, +0.057]) and no gradient in field-level exposure to them (p = 0.82); nor does the citation mix degrade, with the share of substantively influential citations flat across the decade. Enumerating the full frame of 160,150 papers rather than sampling from it, the association among works that are both substantially reused and substantially cited shows no trend (−0.0031 per year, 95% CI [−0.0156, +0.0094], n = 3,885), an interval that excludes the full-sample estimate: the decoupling is a property of the population, not of its high-impact tail.',
    year: '2026',
    status: 'preprint',
    badges: [{ label: 'Preprint' }],
    topics: [{ label: 'Metascience', className: 'topic-meta' }],
    titleHref: 'https://doi.org/10.5281/zenodo.21452779',
    links: [
      { label: 'PDF (Zenodo)', href: 'https://doi.org/10.5281/zenodo.21452779' },
      {
        label: 'Replication package',
        href: 'https://doi.org/10.5281/zenodo.21444546',
      },
      { label: 'Interactive note', href: '/articles/citation-decoupling', internal: true },
    ],
    bibtex: `@misc{an2026weakening,
  title     = {Weakening in Real Time: The Association Between
               Artifact Reuse and Citation in Artifact-Dense
               Research, 2015--2024},
  author    = {An, Tao},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.21452779}
}`,
  },
  {
    id: 'version-leakage',
    title: 'Punished for Being Right: Version Leakage in LLM-Judged Evaluation of Peer Review',
    takeaway:
      'Grading review claims against the revised paper scores the comments authors acted on as reviewer errors.',
    tldr: 'Tao An. Studies comparing AI and human peer reviews increasingly check review claims against papers on OpenReview, whose public version is revised after the reviews. A reviewer who correctly flagged a problem that the authors later fixed is then scored as wrong. Four LLM judges from four vendors check the claims of human and AI reviews of 50 ICLR 2024 papers. On 17 papers with a pre-review arXiv version, the public version overstates the human error rate by 50%, and the AI-to-human error ratio moves from 0.20 to 0.32; a single judge on 62 papers finds an overstatement of 35%. Claims the authors conceded and addressed in a revision are 10% of human claims but account for 42% of the net decrease in human errors on the pre-review version. AI claims remain less often contradicted. The paper closes with a checklist for choosing the reference version.',
    year: '2026',
    status: 'preprint',
    badges: [{ label: 'Preprint' }],
    topics: [{ label: 'Metascience', className: 'topic-meta' }],
    titleHref: 'https://doi.org/10.5281/zenodo.23732186',
    links: [{ label: 'PDF (Zenodo)', href: 'https://doi.org/10.5281/zenodo.23732186' }],
    bibtex: `@misc{an2026punished,
  title     = {Punished for Being Right: Version Leakage in
               {LLM}-Judged Evaluation of Peer Review},
  author    = {An, Tao},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.23732186}
}`,
  },
  {
    id: 'intervention-timing',
    title:
      'When Should the Agent Speak? A Survey of Intervention Timing for Always-On AI Assistants',
    takeaway:
      'Intervene only when expected benefit exceeds interruption cost, and evaluate that cost term explicitly.',
    tldr: 'Tao An. Transactions on Machine Learning Research (TMLR), 2026. Surveys intervention timing for always-on assistants around one decision rule: intervene iff the expected benefit of acting exceeds the expected cost of interrupting. Reconnects two literatures that do not cite each other, the 1999–2017 interruptibility line that formalized interruption cost but had no capable actor, and the 2024–2026 proactive-agent wave that has actors but rediscovers the cost term only in fragments. Argues evaluation is the gating layer, and proposes a benchmark design for open-world intervention timing with an explicit cost term.',
    year: '2026',
    status: 'published',
    badges: [
      { label: 'TMLR 2026', starred: true },
      { label: 'Survey', secondary: true },
    ],
    topics: [{ label: 'Human–AI', className: 'topic-hai' }],
    titleHref: 'https://openreview.net/forum?id=b0yKEdAXEr',
    links: [
      { label: 'OpenReview', href: 'https://openreview.net/forum?id=b0yKEdAXEr' },
      { label: 'Preprint (Zenodo)', href: 'https://doi.org/10.5281/zenodo.21438396' },
      { label: 'Video (6 min)', href: 'https://www.youtube.com/watch?v=roLy47J2m-M' },
      { label: 'Interactive note', href: '/articles/intervention-timing', internal: true },
      {
        label: 'Living map',
        href: 'https://github.com/tao-hpu/awesome-proactive-agents',
      },
    ],
    bibtex: `@article{an2026when,
  title   = {When Should the Agent Speak? A Survey of
             Intervention Timing for Always-On {AI} Assistants},
  author  = {An, Tao},
  journal = {Transactions on Machine Learning Research},
  issn    = {2835-8856},
  year    = {2026},
  url     = {https://openreview.net/forum?id=b0yKEdAXEr}
}`,
  },
  {
    id: 'workspace-registers',
    title:
      'Output Anticipation or Internal Content? Auditing Jacobian-Lens Readouts with Mouth-Exclusion',
    takeaway:
      'Most Jacobian-lens readouts are next-token anticipation; the lens cannot tell planned content from unplanned.',
    tldr: "Tao An. Replicates the core experiments of the global-workspace (Jacobian-lens) proposal on open models (Qwen3-1.7B/4B, with Gemma-2-2B as a second family) and adds one filter to every lens readout: a hit counts as covert only if the decoded token is absent from the model's own next-token distribution at that position. Under this mouth-exclusion test on Qwen, four of the original six evaluation sets fall near their permutation floors. The two that clear them hold content whose surface form differs from the token about to be emitted: English forms of a non-English prompt's words and answer, and the corrected form of a misspelled word. Shifting activations along a language axis flips the output language with the answer intact on 56–65% of Qwen items, against 0% for an amplitude-matched control. Two positive controls calibrate the filter: a probe trained at the rhyme-planning position reads the upcoming rhyme far above the lens but never beats a frequency baseline that reads no activations, and an entity placed in three roles shows covert readout near control level in all of them. On these models the lens reads next-token anticipation plus content in a surface form the output does not use, and cannot tell planned content from unplanned.",
    year: '2026',
    status: 'working',
    badges: [{ label: 'Working paper' }],
    topics: [{ label: 'Interpretability', className: 'topic-interp' }],
    titleHref: 'https://github.com/tao-hpu/jspace-replication',
    links: [
      { label: 'Code', href: 'https://github.com/tao-hpu/jspace-replication' },
      { label: 'Interactive note', href: '/articles/workspace-registers', internal: true },
    ],
  },
  {
    id: 'imported-or-induced',
    title:
      'Imported or Induced? Three Design Artifacts That Manufacture Real-World Knowledge Import in Fictional-Domain Evaluation',
    takeaway:
      'Errors that land on the real-world answer are not evidence of imported knowledge until three design artifacts are ruled out.',
    tldr: 'Tao An. Fictional and counterfactual evaluations often read errors that land on the real-world answer as imported prior knowledge. On a testbed that compiles fictional Chinese statutes into deductive functions, so producible verdicts and misreading routes can be enumerated per item, three design choices each produce this signal. Across 18 models, 48% of mid-band errors on seven doctrine-linked targets land on the doctrine option, above a positional 1/3 but not above a null restricted to producible verdicts (143 observed, 135.3 expected). At one site, 89% of high-band errors land on doctrine when a case sentence routes a misapplied clause there, and 45% (null 40%) when that sentence is deleted. In a preregistered clause-order manipulation, 187 of 319 errors land on the last-listed exception; with clause position counterbalanced the doctrine share is at chance, so the preregistered doctrine test failed. Two residuals remain unexplained. An audit of 44 published evaluations for these checks closes with a checklist. Version 2 of the preprint; it revises the central claim of version 1.',
    year: '2026',
    status: 'preprint',
    badges: [{ label: 'Preprint' }],
    topics: [{ label: 'Evaluation', className: 'topic-eval' }],
    titleHref: 'https://doi.org/10.5281/zenodo.21869829',
    links: [
      { label: 'PDF (Zenodo)', href: 'https://doi.org/10.5281/zenodo.21869829' },
      { label: 'Interactive note', href: '/articles/imported-or-induced', internal: true },
    ],
    bibtex: `@misc{an2026imported,
  title     = {Imported or Induced? Three Design Artifacts That
               Manufacture Real-World Knowledge Import in
               Fictional-Domain Evaluation},
  author    = {An, Tao},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.21869829}
}`,
  },
  {
    id: 'sft-cross-language-geometry',
    title:
      'Supervised Finetuning Sets Cross-Language Representation Geometry; LLM Judge Scores Fall Further Off the Axis',
    takeaway:
      'The Chinese–English convergence usually blamed on RLHF enters at SFT; later stages barely move it.',
    tldr: 'Tao An. Non-English users often report that assistant output reads like translated English, and RLHF is usually blamed. On the fully open post-training ladders of Tülu 3 (Llama-3.1-8B) and OLMo 2 7B (base → SFT → DPO → RLVR), a base-anchored cross-language register axis shows the mid-band convergence of Chinese and English is almost entirely a supervised finetuning effect: the gap contracts at SFT (12.8% on Tülu 3, 20.0% on OLMo 2) and then moves by under 4% of that contraction through DPO and RLVR. After SFT, two LLM judges from different vendors score Chinese chat output lower, with list formatting and Latin script accounting for 25–52% of the paired decline, while two native raters disagree with each other (ρ = 0.08), so a loss of human-perceived naturalness is not established. Subtracting the SFT drift direction at inference restores 42% of the representation gap, against none for same-norm random directions, yet judged naturalness does not recover. Every representation-level signature replicates in Japanese.',
    year: '2026',
    status: 'preprint',
    badges: [{ label: 'Preprint' }],
    topics: [{ label: 'Interpretability', className: 'topic-interp' }],
    titleHref: 'https://doi.org/10.5281/zenodo.23718991',
    links: [
      { label: 'PDF (Zenodo)', href: 'https://doi.org/10.5281/zenodo.23718991' },
      { label: 'Interactive note', href: '/articles/sft-cross-language', internal: true },
    ],
    bibtex: `@misc{an2026sft,
  title     = {Supervised Finetuning Sets Cross-Language
               Representation Geometry; {LLM} Judge Scores Fall
               Further Off the Axis},
  author    = {An, Tao},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.23718991}
}`,
  },
  {
    id: 'cgep',
    title: 'CGEP: Pairing Chinese Generative-Search Citation Chains with an Open Paid-Placement Market',
    takeaway:
      'On real citation chains, low-authority concentration does not flag commercial queries; overlap with a placement price list does.',
    tldr: 'Tao An. A two-part resource for studying GEO manipulation in Chinese AI search. CGEP-ITW pairs 124 generative-search answers over 62 stratified entities (1,777 citations, 768 cited pages) with a supply-side price list of 41,443 paid-placement offers across 11,355 domains, released only as derived statistics. Against motive-matched controls, the common low-authority proxy does not discriminate commercially motivated queries (odds ratio 0.67, p = 0.53); supply-side purchasability does (OR 9.00, p = 8.4 × 10⁻⁶) and holds after removing the twelve dominant platforms (OR 8.04). CGEP-Synth, a five-technique synthetic benchmark, ships with a self-audit stating how much of its separability is guaranteed by construction.',
    year: '2026',
    status: 'preprint',
    badges: [{ label: 'Preprint' }],
    topics: [{ label: 'AI Safety', className: 'topic-safety' }],
    titleHref: 'https://doi.org/10.5281/zenodo.23719633',
    links: [
      { label: 'PDF (Zenodo)', href: 'https://doi.org/10.5281/zenodo.23719633' },
      { label: 'Dataset (Zenodo)', href: 'https://doi.org/10.5281/zenodo.22084160' },
      { label: 'Code', href: 'https://github.com/tao-hpu/cgep-pilot-release' },
      { label: 'Interactive note', href: '/articles/cgep', internal: true },
    ],
    bibtex: `@misc{an2026cgep,
  title     = {{CGEP}: Pairing Chinese Generative-Search Citation
               Chains with an Open Paid-Placement Market},
  author    = {An, Tao},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.23719633}
}`,
  },
  {
    id: 'preference-centroid',
    authors: ['Tao An', 'Shuai Feng'],
    title: 'Consensus Density Predicts Output Dispersion in Aligned LLMs',
    takeaway:
      'Output dispersion tracks task consensus density; alignment amplifies a gradient the base model already carries.',
    tldr: 'Tao An, Shuai Feng. Transactions on Machine Learning Research (TMLR), 2026. Sampling an aligned LLM 25 times per prompt and embedding the completions, output dispersion (mean pairwise cosine distance) is predicted by the consensus density of the task, scored by held-out judges that see only the prompt (Spearman ρ = −0.91). The task-type ordering holds on two unrelated models (ρ = 0.85 and 0.84), the judge relation holds within two professional domains (−0.83 over 42 pharmaceutical prompts, −0.62 over 40 software-engineering prompts), and a preliminary expert panel tracks the judges at ρ = 0.74. A matched base-vs-instruct comparison shows alignment amplifies a gradient the pretrained base already carries, compressing the high-consensus end ~8.7-fold against 1.8-fold at the low end. The link to AI equalizing or amplifying human outcomes is stated separately, as an untested hypothesis.',
    year: '2026',
    status: 'published',
    badges: [
      { label: 'TMLR 2026', starred: true },
    ],
    topics: [{ label: 'Human–AI', className: 'topic-hai' }],
    titleHref: 'https://openreview.net/forum?id=6ukieTMBcG',
    links: [
      { label: 'OpenReview', href: 'https://openreview.net/forum?id=6ukieTMBcG' },
      { label: 'Video (5 min)', href: 'https://www.youtube.com/watch?v=4_Gzy4mbSQQ' },
      { label: 'Code', href: 'https://github.com/tao-hpu/consensus-dispersion' },
      { label: 'Interactive note', href: '/articles/consensus-dispersion', internal: true },
    ],
    bibtex: `@article{an2026consensus,
  title   = {Consensus Density Predicts Output Dispersion
             in Aligned {LLMs}},
  author  = {An, Tao and Feng, Shuai},
  journal = {Transactions on Machine Learning Research},
  issn    = {2835-8856},
  year    = {2026},
  url     = {https://openreview.net/forum?id=6ukieTMBcG}
}`,
  },
  {
    id: 'equalizer-amplifier',
    title:
      'AI as Equalizer or Amplifier? Task Complexity as the Moderating Factor for Human Expertise in Hybrid Intelligence Systems',
    takeaway:
      'AI equalizes on routine tasks and amplifies expertise on complex ones; domain skill matters more than prompt craft.',
    tldr: 'Tao An. Published in the proceedings of the 5th International Conference on Hybrid Human-Artificial Intelligence (HHAI 2026, Brussels), IOS Press Frontiers in Artificial Intelligence and Applications vol. 423, pp. 212–220 (open access, CC BY-NC). Drawing on structured field observations since mid-2024, this position paper reconciles the “AI as equalizer” and “AI as amplifier” debates: AI narrows novice–expert gaps on routine, well-structured tasks but amplifies them on complex tasks requiring deep judgment. Domain expertise, not prompt engineering, determines who benefits most from AI.',
    year: '2026',
    status: 'published',
    badges: [
      { label: 'HHAI 2026', starred: true },
      { label: 'IOS Press', secondary: true },
    ],
    topics: [{ label: 'Human–AI', className: 'topic-hai' }],
    titleHref: 'https://doi.org/10.3233/FAIA260506',
    links: [
      { label: 'DOI', href: 'https://doi.org/10.3233/FAIA260506' },
      {
        label: 'PDF (IOS Press, open access)',
        href: 'https://ebooks.iospress.nl/doi/10.3233/FAIA260506',
      },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2512.10961' },
      { label: 'Video (5 min)', href: 'https://www.youtube.com/watch?v=O5W_uMm9H8g' },
      { label: 'Talk', href: 'https://www.youtube.com/watch?v=dzhSFIvbmUU' },
      { label: 'Interactive note', href: '/articles/equalizer-amplifier', internal: true },
      { label: 'Read on Aha. (中文)', href: 'https://aha.fim.ai/paper/2512.10961' },
    ],
    bibtex: `@inproceedings{an2026equalizer,
  title     = {AI as Equalizer or Amplifier? Task Complexity as the
               Moderating Factor for Human Expertise in Hybrid
               Intelligence Systems},
  author    = {An, Tao},
  booktitle = {Proc. 5th Int. Conf. on Hybrid Human-Artificial
               Intelligence (HHAI 2026)},
  series    = {Frontiers in Artificial Intelligence and Applications},
  volume    = {423},
  pages     = {212--220},
  publisher = {IOS Press},
  year      = {2026},
  doi       = {10.3233/FAIA260506}
}`,
  },
  {
    id: 'tool-call-patent',
    title: 'A Tool-Call Governance Method and System for Large Language Model Agents',
    takeaway: 'Chinese invention patent application (published, under substantive examination; not yet granted): governing tool calls made by LLM agents.',
    tldr: 'Tao An (inventor; applicant Beijing FIM Network Technology Co., Ltd.). Chinese invention patent application No. 202611257740.2, filed 19 August 2026. Passed preliminary examination on 10 September 2026; published by CNIPA on 17 November 2026 as CN 123116265 A and entered substantive examination the same day. Not yet granted.',
    year: '2026',
    status: 'patent',
    badges: [
      { label: 'Patent application' },
      { label: 'Under examination', secondary: true },
    ],
    topics: [{ label: 'AI Security', className: 'topic-safety' }],
  },
  {
    id: 'cognitive-workspace',
    title: 'Cognitive Workspace: Active Memory Management for LLMs',
    takeaway:
      'Active memory management over pure RAG. Reuse held up; curation as a replacement for verbatim history did not.',
    tldr: 'Tao An. Proposes Cognitive Workspace, an alternative to passive RAG modeled on working memory: active memory management, hierarchical cognitive buffers, and task-driven context optimization. The prototype reuses its own curated state on 58.6% of turns (vs. 0% for RAG), a 17–18% net efficiency gain. It did not test answer accuracy against a verbatim baseline; the 2026 Fidelity Before Structure ablation later found that write-time curation loses to verbatim chunks on accuracy.',
    year: '2025',
    status: 'preprint',
    badges: [{ label: 'Preprint' }],
    topics: [{ label: 'LLM Memory', className: 'topic-mem' }],
    titleHref: 'https://arxiv.org/abs/2508.13171',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2508.13171' },
      { label: 'PDF', href: 'https://arxiv.org/pdf/2508.13171' },
      { label: 'Interactive note', href: '/articles/active-memory-revisited', internal: true },
      { label: 'Read on Aha. (中文)', href: 'https://aha.fim.ai/paper/2508.13171' },
    ],
    bibtex: `@article{an2025cognitive,
  title   = {Cognitive Workspace: Active Memory Management
             for Large Language Models},
  author  = {An, Tao},
  journal = {arXiv preprint arXiv:2508.13171},
  year    = {2025}
}`,
  },
]

export const academicService = [
  {
    id: 'neurips-2026-ethics',
    badges: [
      { label: 'Ethics Reviewer' },
      { label: 'NeurIPS 2026', secondary: true },
    ],
    year: '2026',
    title:
      'Ethics Review Committee, Conference on Neural Information Processing Systems (NeurIPS 2026)',
    tldr: 'Reviewing submissions flagged for ethical concerns against the NeurIPS Code of Ethics: data provenance and informed consent, dual-use and misuse risk, human-subjects considerations, and broader societal impact.',
  },
]

export type FilterKey = 'all' | Publication['status'] | 'topic:' | string

export const STATUS_FILTERS: { key: Publication['status'] | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'published', label: 'Published' },
  { key: 'preprint', label: 'Preprint' },
  { key: 'working', label: 'Working paper' },
  { key: 'patent', label: 'Patent' },
]
