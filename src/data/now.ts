/**
 * The /now page: what is actually in flight, right now.
 *
 * Update `updated` every time this file changes; the page prints it, and a
 * stale date is worse than no page. Keep entries to things genuinely active.
 */

export const updated = '2026-12-16';

export type NowItem = {
  title: string;
  detail: string;
  status: string;
};

export const current: NowItem[] = [
  {
    title: 'Fifteen manuscripts in review, none accepted yet',
    detail:
      'Ten are at journals, three at conferences and two at workshops. Eight of them went out on 15 and 16 December. The IEEE Design & Test article went back on 16 December as a revision, after a major-revision request; a revision is not an acceptance. One study was desk-rejected on 16 December and is moving to another journal. The energy study is retired, and its valid measurements now sit inside the break-even study.',
    status: 'In review',
  },
  {
    title: 'A first study in a second field',
    detail:
      'A weekend research sprint on multi-agent AI safety: what anti-collusion levers actually cost in a simulated LLM seller market. Submitted 24 October with the code and report public and every reported number recomputed from the raw runs by a claim checker; it placed in the top quarter of more than 390 entries. A larger follow-up replication then moved the baseline and withdrew two of the report\u2019s supported levers, in public. A workshop paper rebuilt around that non-replication was declined by SC4AI 2027 on 3 December; the organisers cited the workshop\u2019s scope, clarity and a limited contribution. A revised version is being prepared for a journal.',
    status: 'Revising',
  },
  {
    title: 'Embedded Vision Summit 2027: talk accepted',
    detail:
      'Accepted in September. The slides are done. The summit runs 2 to 4 February 2027 in San Francisco.',
    status: 'Accepted',
  },
  {
    title: 'A first journal manuscript to review',
    detail:
      'Invited by an IEEE Internet of Things Journal associate editor on 2 November and accepted; the review was delivered on 16 November. The first journal assignment after seven at JOSS.',
    status: 'Delivered',
  },
  {
    title: 'JOSS reviewing, seven assignments deep',
    detail:
      'Seven reviews, every checklist complete. Four of the papers are published: nsEVDx, 5 September, doi:10.21105/joss.11187; Optiland, 4 November, doi:10.21105/joss.11170; NN-Lite (benchmarking PyTorch models on Android devices), 4 December, doi:10.21105/joss.11419; and PySlyde, a pathology preprocessing toolkit, 9 December, doi:10.21105/joss.11196. graph-pes (graph-based potential-energy models) has been recommended for acceptance. For Battflow, a battery-electrolyte workflow, the review recommended publication on 15 December. spherical (VLT/SPHERE high-contrast imaging) is still with its editor. Seven assignments, seven different editors.',
    status: 'Reviewing',
  },
  {
    title: 'Open-source contributions',
    detail:
      "Thirty pull requests merged into other people's projects, across thirteen repositories: seven into ai-dynamo AIPerf, four into NVIDIA garak, three into Arm Learning Paths, six into nsEVDx during its JOSS review, two into pyslyde, and one each into NVIDIA go-nvml, NVIDIA nvbench, google/benchmark, psf/pyperf, mozilla-ai llamafile, raspberrypi/utils, k3d and geerlingguy/pi-overvolt. ML Systems Lab shipped 0.2.3. llama-roofline is on PyPI, and the quantized-GEMV kernel study is public: twelve CUDA kernels plus Triton, each measured against its own bandwidth roof on five NVIDIA GPUs. On 15 and 16 December three study repositories got new Zenodo releases with the records behind the new submissions.",
    status: 'In motion',
  },
  {
    title: 'Server-class measurement',
    detail:
      'Bringing the Cisco UCS bench up for NUMA and CPU-inference energy work: the same memory-wall thesis, one scale up, on hardware old enough to be honest about.',
    status: 'Building',
  },
];

export const notDoing: string[] = [
  'Adding a newsletter',
  'Chasing model-of-the-week benchmarks',
  'Writing about tools I have not measured',
];
