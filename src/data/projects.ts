import { links } from './site';

const gh = (slug: string) => `${links.github}/${slug}`;

/**
 * The flagship platform: gets a full-width feature on /projects and a card on
 * the homepage. Everything here is quoted from the repo README; keep in sync.
 *
 * The repo enforces its own half of that with `tests/test_readme_claims.py`, which
 * recomputes each figure from the shipped records. Nothing enforces this half, and
 * it has already drifted once: the agreement figure sat at 1.6% here for weeks
 * after the repo corrected it to 1.7%, because 1.6 came from the most flattering
 * of three denominators. When a number here changes, run that test file and copy
 * what it asserts, and quote the least flattering denominator as it does. The
 * homepage card in `pages/index.astro` repeats this figure; change both.
 *
 * The containerisation figures below are covered by that test file too, as of
 * v0.2.0: it reads results/containerization/summary.json and fails if the README
 * table and the records disagree. So the same rule applies to them. Do not round
 * the +2.3% to "about 2" or the 64% to "roughly two thirds" here; a number that
 * cannot be matched against the assertion is a number that will drift.
 */
export const flagship = {
  name: 'ML Systems Lab',
  slug: 'ml-systems-lab',
  url: gh('ml-systems-lab'),
  doi: '10.5281/zenodo.21867055',
  tagline: 'One config file, one command, every machine on the bench.',
  description:
    'A reproducible benchmarking framework for ML inference across heterogeneous hardware. One YAML config drives llama.cpp and ONNX Runtime sweeps on laptops, Raspberry Pi over SSH, GPUs, and Kubernetes pods, sequentially or across every machine at once; every run produces a self-describing record carrying the hardware, backend versions, measured metrics, the cgroup ceilings that applied, and the physical state of the machine while they were measured: power, temperature, clocks, throttle flags, utilization. The analysis layer turns a directory of records into publication-quality tables and figures.',
  architecture: [
    { step: 'config.yaml', detail: 'machines, models, and the sweep matrix, declared once' },
    { step: 'RunSpecs', detail: 'deterministic run ids; interrupted campaigns resume by skipping what is on disk' },
    { step: 'Device', detail: 'local subprocess, agent pushed over SSH, or agent streamed into a Kubernetes pod; a new machine is a config block, not code, and no backend knows which kind it is talking to' },
    { step: 'Agent', detail: 'pure standard library, runs on the device under test; nothing crosses the network inside a measurement window' },
    { step: 'Scheduler', detail: 'optional concurrent sweeps with per-device limits, resource groups for devices that are secretly the same machine, circuit breakers, and retries only for transport failures' },
    { step: 'RunRecord', detail: 'raw output parsed on the host, so a parser bug is a re-parse, not a re-run; failures are records too, and a run under a CPU quota carries the quota it actually ran under' },
    { step: 'Observability', detail: 'Prometheus exporter and a checked-in Grafana dashboard for watching a sweep; the records stay the result, the exporter is never in the write path' },
    { step: 'Analysis', detail: 'text, Markdown and LaTeX tables; roofline and scaling figures' },
  ],
  hardware: [
    'Raspberry Pi 5, Cortex-A76: SSH agent, PMIC per-rail power, throttle bits, DVFS control',
    'i7-12700H laptop, Windows: local agent, 20-thread sweeps, models up to 7B',
    'RTX 3050 via ONNX Runtime DirectML: modeled as its own device',
    'Kubernetes pods on k3s: cgroup ceilings read from inside the container, not copied from the config',
  ],
  result:
    'Reproduces the roofline fits of the decode-roofline paper exactly (Pi 5: 10.7 GB/s effective, R² = 0.980; i7-12700H: 35.7 GB/s, R² = 0.980), and two campaigns run natively by the framework re-measured the same quantities independently and agreed within 1.7%. Same config shows the GPU losing at batch 1 (dispatch overhead) and winning 29x at batch 64. Used it to measure what containerisation costs a benchmark: across 50 runs a pod is within +2.3% of a bare process and 14 of 15 comparisons cannot be separated from noise, while a CPU quota set below the thread count costs 64.1% and is resolved on every point. The ranking of five quantizations is identical in all five arms.',
  related: [
    { title: 'The Memory Wall at the Edge of Language', href: '/research#edge-llm' },
    { title: 'The Memory Wall Governs Edge DNN Inference', href: '/research#memory-wall' },
    { title: 'The Cold-Start Tax', href: '/research#cold-start' },
    { title: 'Kubernetes did not slow my benchmark down', href: '/writing/quota-not-the-container' },
  ],
  stack: ['Python', 'llama.cpp', 'ONNX Runtime', 'Kubernetes', 'Docker', 'Prometheus', 'SSH agents', 'PMIC / RAPL telemetry'],
} as const;

export type Repo = {
  slug: string;
  name: string;
  blurb: string;
  /** The measured result, if there is one. Renders in mono. */
  result?: string;
  stack: string[];
  url: string;
  doi?: string;
  /** Full card on /projects; everything else renders as an index row. */
  featured?: boolean;
  kind: 'artifact' | 'tool' | 'lab';
};

export const repos: Repo[] = [
  {
    slug: 'llm-collusion-lever-costs',
    featured: true,
    name: 'llm-collusion-lever-costs',
    blurb:
      'What anti-collusion levers cost in a simulated LLM seller market: a warning notice, a communications ban, an oversight monitor and a no-regret competitor, each measured against buyer welfare rather than assumed to be free. 30 report numbers recomputed from the raw runs by a claim checker before submission.',
    result: 'The monitor fired on innocent markets in up to 48% of runs; the notice cost buyers 22%',
    stack: ['Python', 'Multi-agent', 'AI safety'],
    url: 'https://github.com/manunicholasjacob/llm-collusion-lever-costs',
    doi: '10.5281/zenodo.23622463',
    kind: 'artifact',
  },
  {
    slug: 'edge-decode-thread-scaling',
    name: 'edge-decode-thread-scaling',
    blurb:
      'LLM decode thread scaling on a hybrid-core i7-12700H and a Raspberry Pi 5: the raw records, the analysis, and the macros the manuscript compiles from.',
    stack: ['Python', 'llama.cpp', 'perf'],
    url: 'https://github.com/manunicholasjacob/edge-decode-thread-scaling',
    kind: 'artifact',
  },
  // One artifact card is withheld for now; see the note in research.ts.
  {
    slug: 'qgemv-roofline',
    featured: true,
    name: 'qgemv-roofline',
    blurb:
      'A quantized GEMV kernel ladder measured against its own bandwidth roof: 12 CUDA kernels plus Triton for batch-1 LLM decode, on five NVIDIA GPUs from sm_60 to sm_89.',
    stack: ['CUDA', 'Triton', 'Python'],
    url: 'https://github.com/manunicholasjacob/qgemv-roofline',
    doi: '10.5281/zenodo.22164007',
    kind: 'lab',
  },
  {
    slug: 'rpi5-quantization-benchmark',
    featured: true,
    name: 'rpi5-quantization-benchmark',
    blurb:
      'INT8 latency and energy measurements for nine networks on a Raspberry Pi 5 (Cortex-A76), released as raw records.',
    stack: ['Python', 'ONNX Runtime', 'perf'],
    url: gh('rpi5-quantization-benchmark'),
    doi: '10.5281/zenodo.21844863',
    kind: 'artifact',
  },
  {
    slug: 'edge-llm-memory-wall',
    name: 'edge-llm-memory-wall',
    blurb:
      'Decode-side roofline for on-device language models, plus the KV-cache capacity wall and an energy-aware serving policy.',
    result: 'Decode roofline R^2 = 0.98, on Arm and on x86',
    stack: ['llama.cpp', 'C++', 'Python'],
    url: gh('edge-llm-memory-wall'),
    doi: '10.5281/zenodo.21844855',
    kind: 'artifact',
  },
  {
    slug: 'edge-cold-start-tax',
    name: 'edge-cold-start-tax',
    blurb:
      'Wake-transient characterisation for duty-cycled edge inference, including GD-Tax, a tax-aware cache policy that beats LRU and LFU.',
    result: '5x to 23x cold-start tax, >80x past the eviction cliff',
    stack: ['Python', 'Linux', 'PMIC telemetry'],
    url: gh('edge-cold-start-tax'),
    doi: '10.5281/zenodo.21844857',
    kind: 'artifact',
  },
  {
    slug: 'pi5-thermal-proxy',
    name: 'pi5-thermal-proxy',
    blurb:
      'Software-only thermal proxy for commodity SBCs, released with an open 13-hour telemetry dataset intended for reuse.',
    result: 'Cross-validated coupling law, no added sensors',
    stack: ['Python', 'Telemetry', 'Open data'],
    url: gh('pi5-thermal-proxy'),
    doi: '10.5281/zenodo.21844859',
    kind: 'artifact',
  },
  {
    slug: 'edge-thermal-margin-control',
    name: 'edge-thermal-margin-control',
    blurb:
      'Convex thermal-margin allocation for multi-tenant edge inference, with the operating regimes where it fails reported alongside the ones where it wins.',
    stack: ['Python', 'Convex optimisation'],
    url: gh('edge-thermal-margin-control'),
    doi: '10.5281/zenodo.21844861',
    kind: 'artifact',
  },
  {
    slug: 'latency-elastic-edge-inference',
    name: 'latency-elastic-edge-inference',
    blurb:
      'Model-predictive thread allocation that holds a latency service objective while the platform is under thermal and contention pressure.',
    result: '~3.4x reduction in p99 latency under load',
    stack: ['Python', 'MPC', 'ONNX Runtime'],
    url: gh('latency-elastic-edge-inference'),
    doi: '10.5281/zenodo.21844865',
    kind: 'artifact',
  },
  {
    slug: 'edge-format-tax',
    featured: true,
    name: 'edge-format-tax',
    blurb:
      'Matched-byte comparison of GGUF quantization formats on three CPU microarchitectures, with per-token energy from the Pi 5 PMIC. The label on the file turns out to be a poor predictor of what it costs to run.',
    result: 'Matched-byte data and harness on three CPU microarchitectures',
    stack: ['llama.cpp', 'Python', 'PMIC telemetry'],
    url: gh('edge-format-tax'),
    doi: '10.5281/zenodo.21938812',
    kind: 'artifact',
  },
  {
    slug: 'edge-breakeven-speedup',
    name: 'edge-breakeven-speedup',
    blurb:
      'When multithreading saves energy on an edge CPU: PMIC-measured campaigns on a Raspberry Pi 5 that measure the static power floor at every operating point instead of assuming it.',
    result: 'Static power floor measured at every operating point',
    stack: ['Python', 'ONNX Runtime', 'PMIC telemetry'],
    url: gh('edge-breakeven-speedup'),
    doi: '10.5281/zenodo.21987261',
    kind: 'artifact',
  },
  {
    slug: 'thermal-aware-anytime-inference',
    name: 'thermal-aware-anytime-inference',
    blurb:
      'Operating-regime study of thermal-aware anytime (early-exit) inference on a Raspberry Pi 5: when early-exit selection controls temperature, and when it does not. Negative results are shipped with the rest.',
    stack: ['Python', 'ONNX Runtime', 'PMIC telemetry'],
    url: gh('thermal-aware-anytime-inference'),
    doi: '10.5281/zenodo.22163329',
    kind: 'artifact',
  },
  {
    slug: 'gguf-faultscope',
    name: 'gguf-faultscope',
    blurb:
      'What one flipped bit does to a block-quantized language model, and where in the GGUF file it has to land to matter.',
    stack: ['Python', 'llama.cpp', 'GGUF'],
    url: gh('gguf-faultscope'),
    doi: '10.5281/zenodo.22163327',
    kind: 'artifact',
  },
  {
    slug: 'barrier-spin-crossover',
    name: 'barrier-spin-crossover',
    blurb:
      'Throughput and energy cost of thread-barrier spin-wait thresholds in CPU LLM inference, measured on Cortex-A76 and on a hybrid Alder Lake part.',
    stack: ['Python', 'llama.cpp', 'PMIC telemetry'],
    url: gh('barrier-spin-crossover'),
    doi: '10.5281/zenodo.22163331',
    kind: 'artifact',
  },
  {
    slug: 'llama-roofline',
    name: 'llama-roofline',
    blurb:
      'A command-line tool that measures where a local LLM actually sits against the memory-bandwidth roofline on your own machine. Built out of the edge-LLM work; live on PyPI as pip install llama-roofline.',
    stack: ['Python', 'CLI', 'llama.cpp'],
    url: gh('llama-roofline'),
    doi: '10.5281/zenodo.21842493',
    kind: 'tool',
  },
  {
    slug: 'edge-sbc-reliability-lab',
    name: 'Edge-sbc-reliability-lab',
    blurb:
      'Cross-runtime characterisation harness for machine-learning workloads on single-board computers.',
    stack: ['Python', 'Bash', 'Linux'],
    url: gh('Edge-sbc-reliability-lab'),
    kind: 'lab',
  },
  {
    slug: 'edge-ai-colab-to-pi-pipeline',
    name: 'edge-ai-colab-to-pi-pipeline',
    blurb:
      'End-to-end path from training a model in Colab to running and measuring it on a Raspberry Pi, built so a result can be re-derived from scratch.',
    stack: ['Colab', 'ONNX', 'Raspberry Pi'],
    url: gh('edge-ai-colab-to-pi-pipeline'),
    kind: 'lab',
  },
  {
    slug: 'spectral-geometry-instability',
    name: 'spectral-geometry-instability',
    blurb:
      'Research pipeline treating covariance eigenspace rotation as an early risk signal.',
    stack: ['Python', 'NumPy'],
    url: gh('spectral-geometry-instability'),
    doi: '10.5281/zenodo.22163333',
    kind: 'lab',
  },
];

export type Build = {
  name: string;
  subtitle: string;
  /**
   * Only where a placing was actually confirmed. The Booth Beacon
   * "runner-up" was carried here for a while and could never be
   * corroborated against anything HackUMass published, so it came off.
   */
  award?: string;
  event: string;
  blurb: string;
  stack: string[];
  url?: string;
  /** Photo in /public/img. */
  image?: string;
  /** A short local demo clip; shown with `image` as its poster. */
  video?: string;
  imageAlt?: string;
  /** Demo / writeup links beyond the repo. */
  media?: { label: string; href: string }[];
};

export const builds: Build[] = [
  {
    name: 'WorldWide Rover',
    subtitle: 'Internet-controlled autonomous rover',
    award: 'Best Embedded System',
    event: 'HackUMass XII',
    blurb:
      'A rover anyone could drive from anywhere over the internet, with onboard obstacle avoidance and maze solving when nobody was steering.',
    stack: ['Python', 'Flask', 'React', 'AWS', 'Raspberry Pi'],
    url: gh('worldwide-rover'),
    image: '/img/rover.jpg',
    imageAlt: 'The WorldWide Rover: a 3D-printed chassis with yellow wheels and ultrasonic sensors',
    // 8-second phone-steered hallway demo, compressed to ~700KB; nothing
    // downloads until the reader presses play (preload=none, poster above).
    video: '/video/rover-demo.mp4',
    media: [
      { label: 'Watch it drive', href: 'https://www.youtube.com/watch?v=sQPTRrqMgYs' },
      { label: 'Devpost', href: 'https://devpost.com/software/worldwide-rover' },
    ],
  },
  {
    name: '4Sight',
    subtitle: 'Navigation aid for visually impaired users',
    award: 'Best Hardware Hack + Best Circuit Hack',
    event: 'HackUMass X',
    blurb:
      'A wearable that turns ultrasonic distance readings into haptic feedback, so obstacles are felt rather than heard.',
    stack: ['Raspberry Pi Pico', 'Ultrasonic sensing', 'Haptics'],
    url: gh('4sight'),
    image: '/img/4sight.jpg',
    imageAlt: 'The 4Sight device: a handheld 3D-printed unit with an array of ultrasonic sensors',
    media: [{ label: 'Devpost', href: 'https://devpost.com/software/the-spidey-sense' }],
  },
  {
    name: 'Booth Beacon',
    subtitle: 'Live dining-hall seating',
    event: 'HackUMass IX',
    blurb:
      'RFID and distance sensors on dining-hall booths, surfaced as a live seat-availability map. First real 3D-printing and Raspberry Pi build.',
    stack: ['Raspberry Pi', 'Python', 'Flask', 'SQL'],
    image: '/img/booth-beacon.jpg',
    imageAlt:
      'The Booth Beacon prototype: a 3D-printed enclosure holding a Raspberry Pi and breadboard, with an ultrasonic range finder and an RFID-RC522 reader on the front',
  },
];

/** Larger engineering projects that were not hackathons. */
export const engineering = [
  {
    name: 'Pothole Detection System',
    org: 'ECE senior design · UMass Amherst · Sep 2024 to May 2025',
    blurb:
      'Potholes cause billions of dollars in damage a year, and drivers swerving or braking to avoid them is its own hazard. This year-long capstone detects them in real time instead: stereo cameras build a depth point cloud of the road, a CNN detects potholes from the visual and depth data on Raspberry Pi hardware, and an in-vehicle display gives the driver an immediate visual alert. The prototype hit 80 to 90% detection accuracy at speeds up to 35 to 45 mph, with ultrasonic sensors for multi-modal sensing and a custom PCB handling power, sensor interfacing and Pi connectivity. Self-contained, installable in most vehicles, and built to stay affordable.',
    result: '80-90% detection accuracy, operational at 35-45 mph',
    stack: ['Stereo vision', 'CNN', 'Raspberry Pi', 'Ultrasonic sensors', 'Custom PCB'],
    images: [
      {
        src: '/img/senior-design-1.jpg',
        alt: 'Concept illustration: windshield stereo camera and dash display alerting the driver to potholes ahead',
      },
      {
        src: '/img/senior-design-2.jpg',
        alt: 'Exploded hardware view: Raspberry Pi with M.2 HAT, custom PCB and power module',
      },
    ],
  },
] as const;

/* The systems essays now live as markdown in src/content/writing/. */

/**
 * Open pull requests to upstream projects. Public and verifiable; update
 * states as they land. Merged ones graduate to a "merged" note.
 */
export type Upstream = {
  project: string;
  org: string;
  why: string;
  /** Merged ones lead the list. Verified against the GitHub API before listing. */
  /** Full card on /projects; the one-PR repos render in the ledger. */
  featured?: boolean;
  /** Where the merged work now lives or is used, each checked at the source. */
  links?: { label: string; href: string }[];
  prs: { number: number; title: string; url: string; merged?: boolean }[];
};

export const upstream: Upstream[] = [
  {
    project: 'AIPerf',
    featured: true,
    org: 'ai-dynamo',
    why: 'The NVIDIA Dynamo benchmarking tool for LLM inference. Telemetry work from the same measurement habits: host and CPU power collection, NVML energy counters, AMD GPU telemetry, and packaging fixes.',
    prs: [
      {
        number: 1340,
        title: 'test: stop asserting across a Rich line wrap in aggregation output',
        url: 'https://github.com/ai-dynamo/aiperf/pull/1340',
        merged: true,
      },
      {
        number: 1350,
        title: 'feat(telemetry): probe the NVML energy counter once, fall back cleanly',
        url: 'https://github.com/ai-dynamo/aiperf/pull/1350',
        merged: true,
      },
      {
        number: 1470,
        title: 'fix(logging): keep log lines a Windows console cannot encode',
        url: 'https://github.com/ai-dynamo/aiperf/pull/1470',
        merged: true,
      },
      {
        number: 1320,
        title: 'build: make crick an optional dependency',
        url: 'https://github.com/ai-dynamo/aiperf/pull/1320',
        merged: true,
      },
      {
        number: 1341,
        title: 'feat(telemetry): add a host telemetry collector with a RAPL power path',
        url: 'https://github.com/ai-dynamo/aiperf/pull/1341',
      },
      {
        number: 1472,
        title: 'fix(sweep): write pareto_sweep.json and read the requested stat on single-trial sweeps',
        url: 'https://github.com/ai-dynamo/aiperf/pull/1472',
      },
      {
        number: 1473,
        title: 'fix(dashboard): show live GPU telemetry after the pane is toggled',
        url: 'https://github.com/ai-dynamo/aiperf/pull/1473',
        merged: true,
      },
      {
        number: 1474,
        title: 'fix(gpu-telemetry): keep DCGM endpoint credentials out of records, status and logs',
        url: 'https://github.com/ai-dynamo/aiperf/pull/1474',
        merged: true,
      },
      {
        number: 1437,
        title: 'feat(telemetry): add AMD DME remote GPU telemetry',
        url: 'https://github.com/ai-dynamo/aiperf/pull/1437',
      },
      {
        number: 1438,
        title: 'fix(telemetry): read the DCGM hostname label',
        url: 'https://github.com/ai-dynamo/aiperf/pull/1438',
        merged: true,
      },
    ],
  },
  {
    project: 'vLLM',
    org: 'vllm-project',
    why: 'The serving engine much of production LLM inference runs on. Fixes and docs from reproducing real failures: tokenizer edge cases, FlashInfer JIT preflight, MoE tuning robustness, WSL2 gotchas.',
    prs: [
      {
        number: 61833,
        title: 'Cap auto OpenMP thread binding at the cgroup CPU quota',
        url: 'https://github.com/vllm-project/vllm/pull/61833',
      },
      {
        number: 50751,
        title: 'Troubleshooting: FlashInfer JIT failure on a GPU newer than the local CUDA toolkit',
        url: 'https://github.com/vllm-project/vllm/pull/50751',
      },
      {
        number: 50784,
        title: 'Troubleshooting: add a WSL2 section (pinned memory gates, lingering workers)',
        url: 'https://github.com/vllm-project/vllm/pull/50784',
      },
    ],
  },
  {
    project: 'garak',
    featured: true,
    org: 'NVIDIA',
    why: 'NVIDIA’s LLM vulnerability scanner. Correctness fixes found by reading the code the way a root-cause engineer reads a failing system.',
    prs: [
      {
        number: 2014,
        title: 'fix(detectors): honour config_root in goodside.RileyIsnt',
        url: 'https://github.com/NVIDIA/garak/pull/2014',
        merged: true,
      },
      {
        number: 2011,
        title: 'fix: restore unreachable no-default-class error in load_plugin',
        url: 'https://github.com/NVIDIA/garak/pull/2011',
        merged: true,
      },
      {
        number: 2012,
        title: 'fix(probes): guard badchars ASCII selection against max_ascii bounds',
        url: 'https://github.com/NVIDIA/garak/pull/2012',
        merged: true,
      },
      {
        number: 2013,
        title: 'fix(detectors): pass response text to the Refusal judge',
        url: 'https://github.com/NVIDIA/garak/pull/2013',
        merged: true,
      },
      {
        number: 2030,
        title: 'harnesses: skip falsy intents instead of registering them',
        url: 'https://github.com/NVIDIA/garak/pull/2030',
        merged: true,
      },
      {
        number: 2031,
        title: 'analyze: count prompt characters, not dict length, in count_tokens',
        url: 'https://github.com/NVIDIA/garak/pull/2031',
      },
      {
        number: 2032,
        title: 'fix the lite-config hint guard and its masked AttributeError',
        url: 'https://github.com/NVIDIA/garak/pull/2032',
      },
    ],
  },
  {
    project: 'Arm Learning Paths',
    featured: true,
    org: 'ArmDeveloperEcosystem',
    why: "Arm's official developer tutorials. Two new Learning Paths, both published on learn.arm.com with an author credit: measuring whether LLM decode is memory-bound on an Arm CPU, and measuring llama.cpp energy per token on a Raspberry Pi 5 from the on-board PMIC.",
    links: [
      {
        label: 'Measure LLM decode bandwidth limits on Arm with llama-roofline',
        href: 'https://learn.arm.com/learning-paths/cross-platform/llm-decode-roofline/',
      },
      {
        label: 'Measure llama.cpp energy per token on a Raspberry Pi 5',
        href: 'https://learn.arm.com/learning-paths/cross-platform/rpi5-energy-per-token/',
      },
    ],
    prs: [
      {
        number: 3848,
        title: 'New Learning Path: Measure whether LLM decode is memory-bound on an Arm CPU',
        url: 'https://github.com/ArmDeveloperEcosystem/arm-learning-paths/pull/3848',
        merged: true,
      },
      {
        number: 3898,
        title: 'Perf install guide: separate Debian/Raspberry Pi OS source-build dependencies',
        url: 'https://github.com/ArmDeveloperEcosystem/arm-learning-paths/pull/3898',
        merged: true,
      },
      {
        number: 3908,
        title: 'New Learning Path: Measure llama.cpp energy per token on a Raspberry Pi 5',
        url: 'https://github.com/ArmDeveloperEcosystem/arm-learning-paths/pull/3908',
        merged: true,
      },
    ],
  },
  {
    project: 'go-nvml',
    featured: true,
    org: 'NVIDIA',
    why: "NVIDIA's official Go bindings for NVML. The supported memory and graphics clock lists now actually come back to the caller, and the NVIDIA GPU Operator's GPU-settings code on its main branch calls both functions.",
    links: [
      {
        label: 'GPU Operator, main branch: the two calls',
        href: 'https://github.com/NVIDIA/gpu-operator/blob/main/internal/gpuconfig/apply/nvmllib/nvmllib.go',
      },
    ],
    prs: [
      {
        number: 216,
        title: 'nvml: return the clock lists from GetSupportedMemoryClocks and GetSupportedGraphicsClocks',
        url: 'https://github.com/NVIDIA/go-nvml/pull/216',
        merged: true,
      },
    ],
  },
  {
    project: 'nvbench',
    org: 'NVIDIA',
    why: "NVIDIA's CUDA kernel benchmarking library. A benchmark axis over a scoped enum now compiles without the optional type-strings macro, as the library's own example says it should.",
    prs: [
      {
        number: 489,
        title: 'Fix default type_strings for enum class without NVBENCH_DECLARE_ENUM_TYPE_STRINGS',
        url: 'https://github.com/NVIDIA/nvbench/pull/489',
        merged: true,
      },
    ],
  },
  {
    project: 'pyperf',
    org: 'psf',
    why: "The Python Software Foundation's benchmarking toolkit. Run metadata now records the Linux cgroup CPU quota, so a result taken in a container says what it ran under.",
    prs: [
      {
        number: 265,
        title: 'metadata: add cpu_quota (Linux cgroup CPU bandwidth limit)',
        url: 'https://github.com/psf/pyperf/pull/265',
        merged: true,
      },
    ],
  },
  {
    project: 'benchmark',
    org: 'google',
    why: "Google's C++ microbenchmark library. The reducing-variance guide now has an Android section, written from the Galaxy M21 bench work.",
    prs: [
      {
        number: 2356,
        title: 'Add an Android section to reducing_variance',
        url: 'https://github.com/google/benchmark/pull/2356',
        merged: true,
      },
    ],
  },
  {
    project: 'llamafile',
    org: 'mozilla-ai',
    why: 'Single-file LLM distribution. The built-in server shell tools now work on Windows; the fix was verified on both platforms before review.',
    prs: [
      {
        number: 1069,
        title: 'server: fix built-in shell tools on Windows',
        url: 'https://github.com/mozilla-ai/llamafile/pull/1069',
        merged: true,
      },
    ],
  },
  {
    project: 'raspberrypi/utils',
    org: 'raspberrypi',
    why: 'The Raspberry Pi command-line utilities. The vcgencmd man page now documents the Pi 5 PMIC commands used for on-board power measurement.',
    prs: [
      {
        number: 220,
        title: 'vcgencmd: document pmic_read_adc and measure_temp pmic, fix exit status',
        url: 'https://github.com/raspberrypi/utils/pull/220',
        merged: true,
      },
    ],
  },
  {
    project: 'k3d',
    org: 'k3d-io',
    why: 'Runs K3s Kubernetes clusters in Docker. A docs guide for the K3s embedded registry mirror (Spegel).',
    prs: [
      {
        number: 1729,
        title: 'docs: add guide for the K3s embedded registry mirror (Spegel)',
        url: 'https://github.com/k3d-io/k3d/pull/1729',
        merged: true,
      },
    ],
  },
  {
    project: 'pi-overvolt',
    org: 'geerlingguy',
    why: 'Raspberry Pi overvolting scripts. The stats script now reports the PMIC-measured core voltage next to the requested one.',
    prs: [
      {
        number: 10,
        title: 'stats.sh: report PMIC VDD_CORE voltage alongside the requested voltage (fixes #2)',
        url: 'https://github.com/geerlingguy/pi-overvolt/pull/10',
        merged: true,
      },
    ],
  },
];
