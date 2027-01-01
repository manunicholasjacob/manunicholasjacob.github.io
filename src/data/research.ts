/**
 * The publication record.
 *
 * Source of truth: the private edge-inference-research-portfolio repo
 * (PAPERS_STATUS.md). Ordered submitted-first, in submission order, then the
 * submission-ready set in queue order. Statuses are kept current by hand.
 *
 * Only manuscripts that are submitted or actively being prepared are listed.
 */

export type Paper = {
  id: string;
  title: string;
  /** The one-line claim. Say what was found, not what was studied. */
  claim: string;
  /** The number a reviewer would remember. */
  headline: string;
  venue: string;
  venueTier: 'Journal' | 'Magazine' | 'Letters' | 'Conference' | 'Workshop';
  status: string;
  /** Submission date or target, shown in the meta column. */
  dateline: string;
  /**
   * ISO submission date, used only to place the paper on the cadence axis.
   * `dateline` above stays the human-readable source of truth. Where the
   * record only preserves the month, this is the 15th, and the axis is
   * labelled by month so the approximation is never shown as a precise day.
   */
  submitted?: string;
  /** A future fixed deadline, drawn on the axis as an open mark. */
  deadline?: string;
  /**
   * Spec-table rows for the anchor slot on the home page. Only numbers that
   * already appear elsewhere on the site; this is presentation, not new claims.
   */
  facts?: readonly (readonly [string, string])[];
  year: string;
  topics: string[];
  artifact?: { repo?: string; doi?: string };
  featured?: boolean;
};

export const papers: Paper[] = [
  /* ── Submitted, in submission order ─────────────────────────────── */
  {
    id: 'thermal-proxy',
    title: 'CPU Utilization as a Software-Only Thermal Proxy',
    claim:
      'A cross-validated CPU-temperature coupling law that needs no extra sensors, released with an open 13-hour telemetry dataset so others can re-run it.',
    headline: 'Open 13-hour telemetry dataset, no added hardware',
    venue: 'IEEE Embedded Systems Letters',
    venueTier: 'Letters',
    // IEEE-ESL-Sep-26-0719. The July manuscript (0569) was desk-declined on
    // 3 Sep for a missing SOTA comparison; the revision added one on the
    // released dataset and went back the same week.
    status: 'Under review',
    dateline: 'Revised and resubmitted 5 Sep 2026',
    year: '2026',
    topics: ['Thermal', 'Telemetry', 'Open dataset'],
    submitted: '2026-09-05',
    artifact: { repo: 'pi5-thermal-proxy', doi: '10.5281/zenodo.21844859' },
  },
  {
    id: 'memory-wall',
    // Working title until Dec 2026: "The Memory Wall Governs Edge DNN Inference".
    title: 'DNN Inference on a Raspberry Pi 5: Runtime, Thread Scaling, and Multi-Tenant Interference',
    claim:
      'A calibrated hardware-counter proxy shows that solo workloads use only a fraction of the measured DRAM read ceiling. Under co-location, per-inference DRAM traffic rises substantially and aggregate throughput falls when a fourth tenant is added.',
    headline: 'Co-location raises per-inference DRAM traffic; a fourth tenant lowers total throughput',
    facts: [
      ['Models', '8 CNNs + ViT-Base/16 + DistilBERT'],
      ['Silicon', 'Arm Cortex-A76, revalidated on x86'],
      ['Instrumentation', 'perf counters + PMIC power'],
    ],
    // TECS-2026-0220, declined 11 Nov 2026 (three referees). Revised and
    // submitted to Springer Cluster Computing 15 Dec 2026; returned for
    // contact details and resubmitted 21 Dec (portal: technical check).
    venue: 'Cluster Computing',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 15 Dec 2026; resubmitted 21 Dec',
    year: '2026',
    topics: ['Roofline', 'Memory bandwidth', 'Cortex-A76'],
    submitted: '2026-12-15',
    artifact: { repo: 'pi5-dnn-inference-scaling', doi: '10.5281/zenodo.25277939' },
    featured: true,
  },
  /*
   * 'energy-optimal' ("Latency-Optimal Is Not Energy-Optimal") removed 3 Dec
   * 2026. Declined at ACM TECS (Sep) and at Elsevier SUSCOM (SUSCOM-D-26-03833,
   * 3 Dec), then retired as a standalone paper: its valid July thread-axis data
   * now appear inside the break-even paper. Its clock-axis result is not
   * carried forward: the 1500 MHz power readings are an artifact (the
   * break-even paper withdraws them) and 1800 MHz was never checked, so the
   * "~20% at max clock" headline is not claimed anywhere on the site.
   */
  {
    id: 'thermal-margin',
    title: 'A Thermal Cap Is a Queueing Decision: Request Dropping, Clock Limits and CPU Quotas for Multi-Tenant Inference on a Raspberry Pi 5',
    claim:
      'Several inference models share a Raspberry Pi 5 under a temperature limit. At a tight cap and medium load, fixed-clock CPU quotas met no latency targets because delayed requests queued; rejecting some requests or dropping late ones kept answers on time. A convex allocator that set each model\u2019s share by demand did not beat an equal split.',
    headline: 'Under a tight cap, reject excess requests or drop late ones; do not let throttled work queue',
    // Declined at IEEE ESL (3 Sep) and IoT-J (7 Sep). Rebuilt in full with
    // matched baselines and open-loop arrivals; the rebuilt result is more
    // honest than the original headline was. IEEE TSUSC desk-rejected it on
    // scope (10 Oct 2026); submitted to IEEE TMC on 16 Oct 2026 and declined
    // there 21 Dec 2026 (TMC-2026-10-4448, three reviews; TMC bars resubmission).
    // Rebuilt and submitted to Performance Evaluation 27 Dec 2026
    // (PEVA-D-26-00713).
    venue: 'Performance Evaluation',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 27 Dec 2026',
    year: '2026',
    topics: ['Thermal', 'Control', 'Multi-tenant'],
    submitted: '2026-12-27',
    artifact: { repo: 'edge-thermal-margin-control', doi: '10.5281/zenodo.21844861' },
  },
  {
    id: 'cold-start',
    title: 'The Cold-Start Tax',
    claim:
      'The first systematic characterisation of the duty-cycled wake transient on an edge SBC. The tax is weight-loading-bound, predictable from model size alone, and falls off an eviction cliff. Includes GD-Tax, a tax-aware cache that beats LRU and LFU.',
    headline: '5x to 23x wake tax, R^2 = 1.00 loading-bound fit, >80x blow-up past eviction',
    venue: 'IEEE Internet of Things Journal',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 6 Aug 2026',
    year: '2026',
    topics: ['Duty cycling', 'Cache policy', 'GD-Tax'],
    submitted: '2026-08-06',
    artifact: { repo: 'edge-cold-start-tax', doi: '10.5281/zenodo.21844857' },
    featured: true,
  },
  {
    id: 'edge-llm',
    // Retitled from "The Memory Wall at the Edge of Language" when the paper
    // was rebuilt for IoT-J; the artifact repo description matches.
    title: 'One Law, Two Memory Systems',
    claim:
      'The bandwidth ceiling that governs CNN inference governs on-device LLM decode too, and the KV cache turns it into a hard capacity wall. The same law holds on x86 at three times the bandwidth, so the same one-line roofline transfers between the two CPUs measured.',
    headline: 'Decode roofline R^2 = 0.98, unchanged on x86 at three times the bandwidth',
    // TC-2026-08-0905 declined 8 Sep 2026; TC bars modified versions, so the
    // paper is rehomed rather than revised for the same venue.
    // IoT-75150-2026 (submitted 22 Sep 2026) declined by letter dated 4 Dec
    // 2026; IoT-J also bars resubmission and any revision. Not under review
    // anywhere; status is 'Declined' because no revision plan is recorded.
    venue: 'Not under review',
    venueTier: 'Journal',
    status: 'Declined',
    dateline: 'Declined at the IEEE Internet of Things Journal, 4 Dec 2026',
    year: '2026',
    topics: ['LLM inference', 'KV cache', 'llama.cpp'],
    submitted: '2026-09-22',
    artifact: { repo: 'edge-llm-memory-wall', doi: '10.5281/zenodo.21844855' },
    // Featured from 3 Dec 2026, replacing the retired energy paper, so the
    // home-page grid keeps its anchor plus two cards.
    featured: true,
  },

  {
    // CAL-2026-08-0286, submitted 17 Aug 2026.
    id: 'hybrid-core',
    // Retitled from "The Hybrid-Core Decode Cliff" for the extended TPDS
    // version. The JPDC version withdraws the "predictability, not speed"
    // claim, so the card follows its abstract.
    title: 'How Many Threads for LLM Decode on an Edge CPU?',
    claim:
      'LLM decode thread scaling with llama.cpp on a hybrid-core i7-12700H laptop and a Raspberry Pi 5. Repeated sequential sweeps did not agree on the peak thread count; under a randomized protocol, unpinned decode of a 0.5B model peaked at 16 of the 20 logical processors. Randomizing the order of thread counts and timing every cell made the laptop results repeatable.',
    headline: 'Randomized sweeps make thread-count results repeatable',
    // TPDS-2026-09-0986, declined 2 Dec 2026 (R1 major, R2 reject, R3 major).
    // TPDS bars modified versions, so it was rehomed: JPDC-D-26-02776,
    // submitted 15 Dec 2026 under the title "How Many Threads for LLM Decode
    // on an Edge CPU?".
    venue: 'Journal of Parallel and Distributed Computing',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 15 Dec 2026',
    year: '2026',
    topics: ['LLM inference', 'Hybrid cores', 'Scheduling'],
    submitted: '2026-12-15',
    artifact: { repo: 'edge-decode-thread-scaling', doi: '10.5281/zenodo.25277941' },
  },
  {
    // DTSI-2026-08-0079, submitted 17 Aug 2026, special issue.
    // Major Revisions Required, letter dated 14 Dec 2026 (not an acceptance):
    // rewrite and summary of changes due within five weeks, reviewed again.
    // Revision submitted on IEEE REX 15 Dec 2026 (Revision 1; confirmation
    // email dated 15-Dec-2026); back in review.
    id: 'four-walls',
    title: 'Four Walls Before Hello: Deploying LLMs at the Edge',
    claim:
      'A deployment guide rather than a new measurement: the four limits that decide whether an on-device language model is viable at all, drawn together from the bandwidth, cold-start, quantization and energy results and written for people shipping hardware.',
    headline: 'Synthesises four measurement papers into one deployment guide',
    venue: 'IEEE Design & Test',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Revision submitted 15 Dec 2026',
    year: '2026',
    topics: ['LLM inference', 'Edge deployment', 'Special issue'],
    submitted: '2026-08-17',
  },
  {
    // Paper 2. Declined at IEEE CAL (23 Sep) and Wiley CCPE (29 Sep); not
    // selected for review at MLSys 2027 (#381, 19 Nov), which is why it was
    // withheld from this list while that double-blind review ran. Revised and
    // submitted to Springer The Journal of Supercomputing 15 Dec 2026
    // (submission id f52eee1a; journal manuscript number to follow).
    id: 'gpu-repro',
    title: 'Profiling Inference on a Consumer Laptop GPU: Run Order, Temperature Gating and SM Clock State',
    claim:
      'Several run protocols on an RTX 3050 Laptop GPU, from a blocked sweep to randomized orders with and without temperature or clock gating. In a blocked sweep, which model is measured is tied to when it runs; within one configuration, latency tracked the SM clock in the July campaign, more weakly in November and not at all in the overnight arms.',
    headline: 'The run protocol decides what a laptop-GPU latency number measures',
    venue: 'The Journal of Supercomputing',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 15 Dec 2026',
    year: '2026',
    topics: ['GPU', 'Methodology', 'Reproducibility'],
    submitted: '2026-12-15',
  },
  {
    // Intel4EC 2027, an IPDPS 2027 workshop (single-blind). Linklings
    // ws_intel101, submitted 16 Dec 2026; updatable until 15 Jan 2027 AoE.
    id: 'phone-state',
    title: 'Idle and Charging Is the Worst Time to Measure: Hidden Device State in On-Phone LLM Inference Benchmarks',
    claim:
      'Phones are usually benchmarked plugged in and idle, which is exactly when Android compiles installed apps in the background. On a Galaxy M21 that cut the measured memory ceiling by about a third while the usual scatter check still accepted the run. Includes a protocol that checks for a quiet device and records device state around each measurement.',
    headline: 'Background compilation cut the measured memory ceiling by about a third',
    venue: 'Intel4EC 2027, IPDPS workshop',
    venueTier: 'Workshop',
    status: 'Under review',
    dateline: 'Submitted 16 Dec 2026',
    year: '2026',
    topics: ['Mobile', 'Benchmarking', 'LLM inference'],
    submitted: '2026-12-16',
  },
  {
    // iWAPT 2027, an IPDPS 2027 workshop (single-blind). Linklings
    // ws_iwapt101, submitted 16 Dec 2026. Records in barrier-spin-crossover
    // v1.1.0; the paper cites the concept DOI below.
    id: 'barrier-spin',
    title: 'No Constant Fits: The Asymmetric Cost of a Barrier Spin Bound in CPU LLM Inference',
    claim:
      'Runtimes such as llama.cpp hit a thread barrier after every graph operation, so the spin bound is paid many times per token. On a Raspberry Pi 5 no fixed bound wins both idle and under contention, and spinning too long costs about 12 times as much as spinning too little.',
    headline: 'Under contention, long spins made decode up to 13x slower',
    venue: 'iWAPT 2027, IPDPS workshop',
    venueTier: 'Workshop',
    status: 'Under review',
    dateline: 'Submitted 16 Dec 2026',
    year: '2026',
    topics: ['Autotuning', 'LLM inference', 'Thread barriers'],
    submitted: '2026-12-16',
    artifact: { repo: 'barrier-spin-crossover', doi: '10.5281/zenodo.22163331' },
  },

  /* ── Submission-ready, in queue order ───────────────────────────── */
  {
    id: 'anytime',
    title: 'The Narrow Regime of Thermal-Aware Anytime Inference',
    claim:
      'Anytime inference is widely proposed for thermally constrained edge devices. This maps the narrow regime in which exit selection affects temperature at all, and shows quantization compresses the exit ladder enough to shrink the authority of the controller.',
    headline: 'Quantization compresses the exit ladder from 20.6x to 6.9x',
    /* Rebuilt around a measured state-of-the-art baseline, then submitted to
       IEEE TETC (Technical Track 5) on 18 Oct 2026; manuscript ID pending. */
    // TETC-2026-10-0573, desk rejected 18 Nov 2026. Revised and submitted to
    // the Springer Journal of Signal Processing Systems 15 Dec 2026.
    venue: 'Journal of Signal Processing Systems',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 15 Dec 2026',
    year: '2026',
    topics: ['Anytime inference', 'SLO', 'Thermal'],
    submitted: '2026-12-15',
  },
  {
    id: 'llm-cold-start',
    // Working title until Dec 2026: "The Cold-Start Tax at the Edge of Language".
    title: 'Storage-Bound or Setup-Bound? Cold Starts for On-Demand Language Models on a Small Device Near Its Memory Limit',
    claim:
      'Starting a language model on demand on a 2 GiB Raspberry Pi 5. Serving the model file from RAM removes more than 99% of the gap between a cold and a warm start, so the wait is mostly the file transfer from the card. When memory is short, one llama.cpp default, weight repacking, more than triples the cold start of a 1.5B model without faster decoding on these cores.',
    headline: 'One default setting can more than triple a cold start when memory is short',
    // TECS-2026-0241, submitted 17 Aug 2026. Venue moved from IEEE IoT-J.
    // Declined 21 Oct 2026. Revised and submitted to Elsevier JSA 16 Dec
    // 2026 (JSA-D-26-03170); desk-rejected the same day for novelty, then
    // submitted the same day to Elsevier Microprocessors and Microsystems
    // through the Elsevier transfer service (MICPRO-D-26-01308) under the
    // title "Storage-Bound or Setup-Bound? Duty-Cycled Language-Model Wakes
    // Near the Memory Capacity of an Edge Device". Desk-rejected there
    // 23 Dec 2026 (no bar stated); rebuilt and submitted to Pervasive and
    // Mobile Computing 27 Dec 2026 (PMC-D-26-02737).
    venue: 'Pervasive and Mobile Computing',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 27 Dec 2026',
    submitted: '2026-12-27',
    year: '2026',
    topics: ['LLM inference', 'Duty cycling', 'Storage'],
  },
  {
    id: 'int8-pays',
    title: 'When Does INT8 Help Meet a Frame Budget? Residual Conversions and Inference Time on Four CPU Cores',
    claim:
      'Seventeen image classifiers timed in FP32 and INT8 from identical files on an Arm Cortex-A76, two Intel hybrid cores and a Broadwell Xeon. INT8 was faster in 56 of 68 model and core pairs, and the losses differ between cores that all have an integer dot-product instruction. The conversions left in the optimized graph track speedup, but the correlation was not significant on the eight models chosen in advance.',
    headline: 'DenseNet-121: 1.45x faster in INT8 on a Cortex-A76, slowed to 0.76x on Golden Cove',
    // Journal of Computational Science JOCSCI-D-27-00005, submitted 1 Jan 2027 (rebuilt from
    // IEEE-ESL-Aug-26-0653, declined 21 Dec 2026).
    venue: 'Journal of Computational Science',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 1 Jan 2027',
    submitted: '2027-01-01',
    year: '2027',
    topics: ['Quantization', 'Cross-platform', 'ONNX Runtime'],
    artifact: { doi: '10.5281/zenodo.25875238' },
  },
  {
    id: 'break-even',
    title: 'The Break-Even Parallel Speedup',
    claim:
      'Running inference on every core is the default on edge CPUs. Whether it saves energy turns on the parallel speedup against the power ratio, and on whether the static power of the board is charged to the inference. Measured on a Raspberry Pi 5 with the static floor measured at every operating point.',
    headline: 'Break-even depends on what you charge to the inference',
    // TC-2026-09-1048, received 7 Sep 2026. The CAL Letter (0285) was
    // declined 5 Sep with one strongly positive review; the regular-paper
    // version answers the other two.
    // Declined 20 Nov 2026. Revised and submitted to IEEE TSUSC 16 Dec 2026
    // (TSUSC-2026-12-0436); records in v2.1.0,
    // 10.5281/zenodo.25260068.
    venue: 'IEEE Transactions on Sustainable Computing',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 16 Dec 2026',
    submitted: '2026-12-16',
    year: '2026',
    topics: ['Energy', 'Multithreading', 'Parallelism'],
    // Artifact went public after submission, so the manuscript does not cite it.
    artifact: { repo: 'edge-breakeven-speedup', doi: '10.5281/zenodo.21987261' },
  },
  {
    // hotmobile27.hotcrp.com submission 13, 22 Sep 2026. Not accepted,
    // 15 Dec 2026 (no bar stated). Submitted to PAISE 2027 (IPDPS workshop)
    // 18 Dec 2026, Linklings ws_paise101.
    id: 'format-tax',
    title: 'Your Quantization Format Is Not Free',
    claim:
      'Controlled measurements of GGUF quantization formats on three CPU microarchitectures. At small model sizes a format label predicts poorly what the file actually contains, and the community-default format pays a measurable cost.',
    headline: 'What a format label does and does not tell you',
    venue: 'PAISE 2027 (IPDPS workshop)',
    venueTier: 'Workshop',
    status: 'Under review',
    dateline: 'Submitted 18 Dec 2026',
    year: '2026',
    topics: ['Quantization', 'GGUF', 'Energy'],
    submitted: '2026-12-18',
    artifact: { repo: 'edge-format-tax', doi: '10.5281/zenodo.21938812' },
  },
  {
    // DMLR submission 373 (OpenReview, single-blind), 27 Dec 2026.
    id: 'arc-time-limits',
    title: 'Lower Caps, Higher Costs: Replaying Per-Task Time Limits for a Solver That Trains at Test Time',
    claim:
      'A solver that trains on each puzzle before answering pays a fixed setup cost, about 200 seconds a task here. Replaying logged runs over all 120 public ARC-AGI-2 evaluation tasks shows that setting the per-task time limit too low costs more than setting it too high.',
    headline: 'Half the best time limit keeps a median 0.66 of the credit; twice the limit keeps 0.92',
    venue: 'Journal of Data-centric Machine Learning Research',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 27 Dec 2026',
    year: '2026',
    topics: ['Test-time compute', 'ARC-AGI-2', 'Pre-registration'],
    submitted: '2026-12-27',
    artifact: { repo: 'arc-twelve-hours', doi: '10.5281/zenodo.25685870' },
  },
  {
    // DMLR submission 374 (OpenReview, single-blind), 27 Dec 2026.
    id: 'speed-scoreboards',
    title: 'Same Card, Different Number: Which Comparisons Does a Self-Reported LLM Speed Scoreboard Support?',
    claim:
      'Four public llama.cpp benchmark threads, 28 card and backend pairs, 79 people. Different people using the same card reported decode speeds with a median spread of 4% on CUDA, 6% on ROCm and 15% on Vulkan, so close results cannot show which card is faster.',
    headline: 'Vulkan results within a tenth of each other contradict the wider ordering 43% of the time',
    venue: 'Journal of Data-centric Machine Learning Research',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 27 Dec 2026',
    year: '2026',
    topics: ['Benchmarking', 'Data quality', 'llama.cpp'],
    submitted: '2026-12-27',
    artifact: { repo: 'llama-cpp-scoreboard-rows', doi: '10.5281/zenodo.25669121' },
  },
  {
    // DMLR submission 375 (OpenReview, single-blind), 27 Dec 2026.
    id: 'candidates-not-steering',
    title: 'More Candidates, Not Steering: An Agent Competition Campaign and Its Replay on Sixteen Datasets',
    claim:
      'Across 16 labelled datasets, an agent loop that steers on its own score beat a two-file control on 14, by 0.0015 AUC on average. A fixed menu with the same number of files did just as well, so most of the gain came from having more candidates, not from steering.',
    headline: 'Steering beat a same-size fixed menu by only 0.0001 AUC',
    venue: 'Journal of Data-centric Machine Learning Research',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 27 Dec 2026',
    year: '2026',
    topics: ['Agent benchmarks', 'Null results', 'Kaggle'],
    submitted: '2026-12-27',
    artifact: { repo: 'agent-nulls' },
  },
  {
    // IEEE Pervasive Computing PC-2026-12-0111, 27 Dec 2026.
    id: 'decode-prefill-brief',
    title: 'Edge LLM Benchmarks Should Report Decode and Prefill Separately',
    claim:
      'On a Raspberry Pi 5 running a 4-bit 0.5B model, text generation was fastest with two of the four cores, while prompt processing kept getting faster up to four. One tokens-per-second number cannot describe both.',
    headline: 'Decode peaks at two threads; prefill is 3.1 times as fast at four as at one',
    venue: 'IEEE Pervasive Computing',
    venueTier: 'Magazine',
    status: 'Under review',
    dateline: 'Submitted 27 Dec 2026',
    year: '2026',
    topics: ['LLM inference', 'Benchmarking', 'Raspberry Pi 5'],
    submitted: '2026-12-27',
    artifact: { repo: 'llama-roofline', doi: '10.5281/zenodo.23341323' },
  },
  {
    // Journal of Systems and Software JSSOFTWARE-D-26-03910, 27 Dec 2026.
    id: 'checkable-codes',
    title: 'Checkable model-made codes for literature audits, with a worked example on on-device LLM benchmarks',
    claim:
      'Language models can code papers for a review, but readers need a way to check the codes. Here every code carries evidence a script can test, applied to 60 reports of on-device LLM speed. The median report states 16% of the measurement conditions that apply to it.',
    headline: 'None of 60 on-device LLM reports says its run order was randomized or interleaved',
    venue: 'Journal of Systems and Software',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 27 Dec 2026',
    year: '2026',
    topics: ['Literature audit', 'Reporting practice', 'On-device LLMs'],
    submitted: '2026-12-27',
    artifact: { repo: 'llm-bench-audit', doi: '10.5281/zenodo.25669026' },
  },
  {
    // IEEE Instrumentation & Measurement Magazine IMM-D-26-00128, 27 Dec 2026.
    id: 'pmic-energy-tutorial',
    title: 'Measuring Energy per Token on a Raspberry Pi 5 Using Its On-Board Power-Management IC',
    claim:
      'A tutorial on turning the power readings built into a Raspberry Pi 5 into energy per generated token, with an uncertainty attached. The readings were not compared with an external meter, so the budget covers precision only.',
    headline: 'The largest uncertainty the readings reveal is on the Wi-Fi rail, which the workload does not use',
    venue: 'IEEE Instrumentation & Measurement Magazine',
    venueTier: 'Magazine',
    status: 'Under review',
    dateline: 'Submitted 27 Dec 2026',
    year: '2026',
    topics: ['Energy', 'Measurement uncertainty', 'Tutorial'],
    submitted: '2026-12-27',
    artifact: { doi: '10.5281/zenodo.25698585' },
  },
  {
    // Journal of Software: Evolution and Process SMR-27-00004, submitted 1 Jan 2027. The first
    // version (Information and Software Technology INFSOF-D-26-03353) was declined the same day.
    id: 'skillsbench-verifiers',
    title: 'Do Strict Output Checks Inflate the Gain from Agent Skills? An Audit of SkillsBench',
    claim:
      'SkillsBench measures how much written skills help AI agents, and most of its tests score 0 or 1. The official verifiers of 33 tasks rejected 104 of 117 correct outputs after one change of form, such as a renamed file. Counting failures on form alone as passes in 2,647 public runs still moves the gain of 21.6 points only to between 19.2 and 23.2, depending on how failures are classified.',
    headline: 'One change of form fails most correct outputs, yet the measured gain barely depends on it',
    venue: 'Journal of Software: Evolution and Process',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 1 Jan 2027',
    year: '2027',
    topics: ['Agent benchmarks', 'Test oracles', 'SkillsBench'],
    submitted: '2027-01-01',
    artifact: { repo: 'skills-verifier-audit' },
  },
  {
    // European Science Editing (ARPHA) submission 229867, 1 Jan 2027. No fee.
    id: 'reference-author-errors',
    title: 'How often do published references list the wrong authors? A cross-sectional audit of reference lists deposited with Crossref',
    claim:
      'A check of 667 references from open-access articles published in 2025, each with a matching title. Eight named the wrong authors (1.2%, 95% interval 0.3 to 2.3%), leaving aside omitted or reordered authors. Only 11% of the mismatches flagged by the automated comparison were errors of this kind.',
    headline: 'About one in 83 references that pass a title check has an author-list error',
    venue: 'European Science Editing',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 1 Jan 2027',
    year: '2027',
    topics: ['Citation accuracy', 'Crossref', 'Research integrity'],
    submitted: '2027-01-01',
    artifact: { doi: '10.5281/zenodo.25664180' },
  },
  {
    // JAIR 26746, 28 Dec 2026. No artifact link: the repositories are private.
    id: 'which-null',
    title: 'Which Null? Surrogate Tests for Transfer-Entropy Influence Graphs in AI Agent Conversations',
    claim:
      'Transfer entropy with a surrogate test can turn a group chat between AI agents into a graph of who influences whom. When only one agent speaks per turn, a common surrogate, the circular shift, also tests who replies to whom, so in some real chat windows it reports influence that is not there.',
    headline: 'The error rate depends on whether the null hypothesis fits the question and the data',
    venue: 'Journal of Artificial Intelligence Research',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 28 Dec 2026',
    year: '2026',
    topics: ['AI agents', 'Transfer entropy', 'Null results'],
    submitted: '2026-12-28',
  },
  {
    // IEEE TCC, 28 Dec 2026 (manuscript ID pending). Rebuilt from the CCGrid
    // 2027 paper declined the same day.
    id: 'cpu-limit-waiting',
    title: 'A CPU Limit Bills for Waiting: Predicting the Speed of Multithreaded Programs under Linux Bandwidth Control',
    claim:
      'Under a container CPU limit, Linux charges for the time threads spend waiting as well as the time they spend working. One run without the limit is then enough to predict speed under it: the median error is 1.5% over 354 settings on a Raspberry Pi 5 and cloud servers. The method fails on a laptop, and a short test shows which machines behave that way.',
    headline: 'On a Raspberry Pi 5 limited to two cores, four threads ran at less than half the speed of two',
    venue: 'IEEE Transactions on Cloud Computing',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 28 Dec 2026',
    year: '2026',
    topics: ['Containers', 'CPU limits', 'Linux scheduler'],
    submitted: '2026-12-28',
  },
  {
    // IEEE TETC TETC-2026-12-0766, 28 Dec 2026.
    id: 'long-context-decode',
    title: 'Why Decode Slows as Context Grows on Edge CPUs: Separating KV-Cache Traffic from Attention Work in llama.cpp',
    claim:
      'Token generation slows as the context gets longer, and reading the key-value cache from memory usually gets the blame. In a pre-registered study of seven models on a Raspberry Pi 5, a laptop and cloud CPUs, that explains only part of the slowdown for models with few key-value heads. Most of the rest is attention computation.',
    headline: 'Cache reads explain about 10 to 25% of the added time for most models with few key-value heads on the laptop and cloud',
    venue: 'IEEE Transactions on Emerging Topics in Computing',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 28 Dec 2026',
    year: '2026',
    topics: ['LLM inference', 'KV cache', 'Pre-registration'],
    submitted: '2026-12-28',
  },
  {
    // Parallel Computing PARCO-D-27-00003, 1 Jan 2027.
    id: 'gpu-power-readings',
    title: 'GPU power readings on a Tesla T4 and a laptop RTX 3050: a partial replication, and the effects of access route and polling',
    claim:
      'A 2024 study showed that the power sensor on some NVIDIA GPUs sees only part of the runtime. In a pre-registered partial replication on two other GPUs, the published 100 ms refresh period held on a Tesla T4 and the 100 ms averaging window did not. On a laptop GPU, the refresh period was 500 ms through Windows and 100 ms through WSL2 with the same driver. There was no external meter, so the study tests timing and agreement between readings, not accuracy in watts.',
    headline: 'Polling a Tesla T4 at 353 Hz raised its idle power by 62%',
    venue: 'Parallel Computing',
    venueTier: 'Journal',
    status: 'Under review',
    dateline: 'Submitted 1 Jan 2027',
    year: '2027',
    topics: ['GPU power', 'NVML', 'Replication'],
    submitted: '2027-01-01',
    artifact: { doi: '10.5281/zenodo.25868208' },
  },
  {
    // e-Informatica EISEJ-2026-0669, submitted and declined 27 Dec 2026 (no
    // reason given).
    id: 'ci-panels',
    title: 'Merged Without Running the Workflows: Approval-Held GitHub Actions in Merged Pull Requests',
    claim:
      'GitHub can hold a workflow until a maintainer approves it, and a held workflow adds nothing to the checks panel. In a pre-registered sample of 485 merged pull requests from 134 repositories, an exploratory estimate puts 0.8% as merged with a workflow that never ran and no failure shown (95% interval 0.2 to 2.0%).',
    headline: 'An empty checks panel is not evidence that the checks passed',
    venue: 'Not under review',
    venueTier: 'Journal',
    status: 'Declined',
    dateline: 'Declined at e-Informatica Software Engineering Journal, 27 Dec 2026',
    year: '2026',
    topics: ['Continuous integration', 'GitHub Actions', 'Mining repositories'],
    submitted: '2026-12-27',
    artifact: { repo: 'gh-ci-truth', doi: '10.5281/zenodo.25686781' },
  },
  /*
   * Papers under double-blind review (conference submissions; checked
   * 28 Dec 2026) are deliberately left off this list. Their status lives in
   * the private portfolio tracker; do not add one here without checking it.
   */
];

export const featuredPapers = papers.filter((p) => p.featured);
export const submittedCount = papers.filter((p) =>
  /under review/i.test(p.status),
).length;

/**
 * The through-line. The claim is deliberately repeated on both pages, but the
 * supporting paragraph is not: the home page says what the finding is, the
 * research page says what standard it was held to. An earlier version printed
 * the same four sentences in both places, which read as padding.
 */
export const researchThesis = {
  claim: 'The memory wall, not compute, governs deep-neural-network inference on real hardware.',
  /** Home page: what the result is. */
  intro: `The same bottleneck turns up in mobile CNNs, in Vision Transformers and in on-device language models. The machine spends its time moving weights, not multiplying them, so bandwidth predicts what a network will do and FLOPs do not. Every paper below follows that one idea from a Raspberry Pi to an x86 laptop, and next to enterprise servers.`,
  /** Research page: what standard it was held to. */
  body: `One physical idea carried across scales: from mobile CNNs, to Vision Transformers, to on-device language models, measured on Arm and revalidated on x86, and next headed for enterprise servers. Every headline number comes from real silicon, using hardware performance counters and on-board power instrumentation. Each paper reports what the data supports, negative results and the regimes where a method does not help included, and ships the data and harness so any number can be rechecked.`,
};
