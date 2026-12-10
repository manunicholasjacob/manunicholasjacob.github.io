/**
 * The /now page: what is actually in flight, right now.
 *
 * Update `updated` every time this file changes; the page prints it, and a
 * stale date is worse than no page. Keep entries to things genuinely active.
 */

export const updated = '2026-12-04';

export type NowItem = {
  title: string;
  detail: string;
  status: string;
};

export const current: NowItem[] = [
  {
    title: 'Six manuscripts in review, five being revised',
    detail:
      'In review: five at IEEE journals (Transactions on Mobile Computing, the Internet of Things Journal, Embedded Systems Letters twice, and Design & Test) and one at HotMobile 2027, whose decision is due 16 December. Seven came back between 21 October and 4 December: the LLM wake study and the CNN memory-wall study from ACM TECS, the anytime-inference study from IEEE TETC, the break-even study from IEEE Transactions on Computers, the thread-scaling study from IEEE Transactions on Parallel and Distributed Systems, the max-clock energy study from Elsevier SUSCOM, and the decode-roofline study from the IEEE Internet of Things Journal. Five are being revised against their reviews for new venues. The energy study is retired, and its valid measurements now sit inside the break-even study.',
    status: 'In review',
  },
  {
    title: 'A first study in a second field',
    detail:
      'A weekend research sprint on multi-agent AI safety: what anti-collusion levers actually cost in a simulated LLM seller market. Submitted 24 October with the code and report public and every reported number recomputed from the raw runs by a claim checker; it placed in the top quarter of more than 390 entries. A larger follow-up replication then moved the baseline and withdrew two of the report\u2019s supported levers, in public. A workshop paper rebuilt around that non-replication was declined by SC4AI 2027 on 3 December; the organisers cited the workshop\u2019s scope, clarity and a limited contribution.',
    status: 'Declined',
  },
  {
    title: 'Embedded Vision Summit 2027: talk accepted',
    detail:
      'Accepted in September. The program reviews speaker slides in rounds, and the next version is due 7 December; the deck is checked by a 95-assertion gate against the measured data.',
    status: 'Preparing',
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
      'Seven reviews, every checklist complete. Four of the papers are published: nsEVDx, 5 September, doi:10.21105/joss.11187; Optiland, 4 November, doi:10.21105/joss.11170; NN-Lite (benchmarking PyTorch models on Android devices), 4 December, doi:10.21105/joss.11419; and PySlyde, a pathology preprocessing toolkit, 9 December, doi:10.21105/joss.11196. graph-pes (graph-based potential-energy models) has been recommended for acceptance. spherical (VLT/SPHERE high-contrast imaging) and Battflow, a battery-electrolyte workflow, are still with their editors. Seven assignments, seven different editors.',
    status: 'Reviewing',
  },
  {
    title: 'Open-source contributions',
    detail:
      "Twenty-nine pull requests merged into other people's projects, across thirteen repositories: seven into ai-dynamo AIPerf, three into NVIDIA garak, three into Arm Learning Paths, six into nsEVDx during its JOSS review, two into pyslyde, and one each into NVIDIA go-nvml, NVIDIA nvbench, google/benchmark, psf/pyperf, mozilla-ai llamafile, raspberrypi/utils, k3d and geerlingguy/pi-overvolt. ML Systems Lab shipped 0.2.3. llama-roofline is on PyPI, and the quantized-GEMV kernel study is public: twelve CUDA kernels plus Triton, each measured against its own bandwidth roof on five NVIDIA GPUs.",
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
