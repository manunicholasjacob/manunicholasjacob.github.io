/**
 * The /now page: what is actually in flight, right now.
 *
 * Update `updated` every time this file changes; the page prints it, and a
 * stale date is worse than no page. Keep entries to things genuinely active.
 */

export const updated = '2026-11-22';

export type NowItem = {
  title: string;
  detail: string;
  status: string;
};

export const current: NowItem[] = [
  {
    title: 'Nine manuscripts in review, four being revised',
    detail:
      'In review: seven at IEEE journals (Transactions on Mobile Computing, Transactions on Parallel and Distributed Systems, the Internet of Things Journal twice, Embedded Systems Letters twice, and Design & Test), one at Elsevier SUSCOM, and one at HotMobile 2027, whose decision is due 16 December. Four came back between 21 October and 20 November: the LLM wake study and the CNN memory-wall study from ACM TECS, the anytime-inference study from IEEE TETC, and the break-even study from IEEE Transactions on Computers. Each is being revised against its reviews for a new venue.',
    status: 'In review',
  },
  {
    title: 'A first study in a second field',
    detail:
      'A weekend research sprint on multi-agent AI safety: what anti-collusion levers actually cost in a simulated LLM seller market. Submitted 24 October with the code and report public and every reported number recomputed from the raw runs by a claim checker; it placed in the top quarter of more than 390 entries. A larger follow-up replication then moved the baseline and withdrew two of the report\u2019s supported levers, in public, and the workshop version in preparation is being rebuilt around that non-replication.',
    status: 'Submitted',
  },
  {
    title: 'Embedded Vision Summit 2027: talk accepted',
    detail:
      'Accepted in September. The next slide draft is due 4 November, the final on 2 December; the deck is built, checked by a 95-assertion gate against the measured data.',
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
      'Four reviews completed: nsEVDx, published 6 September as doi:10.21105/joss.11187; Optiland, published 4 November as doi:10.21105/joss.11170; and spherical (VLT/SPHERE high-contrast imaging) and graph-pes (graph-based potential-energy models), each with the full checklist complete. Two are in progress: PySlyde, a pathology preprocessing toolkit, and Battflow, a battery-electrolyte workflow. The seventh, NN-Lite (benchmarking PyTorch models on Android devices), was assigned on 16 October. Seven assignments, seven different editors.',
    status: 'Reviewing',
  },
  {
    title: 'Open-source contributions',
    detail:
      "Twenty-seven pull requests merged into other people's projects, across twelve repositories: six into ai-dynamo AIPerf, three into NVIDIA garak, three into Arm Learning Paths, six into nsEVDx during its JOSS review, two into pyslyde, and one each into NVIDIA go-nvml, google/benchmark, mozilla-ai llamafile, raspberrypi/utils, k3d and more. ML Systems Lab shipped 0.2.3. llama-roofline is on PyPI, and the quantized-GEMV kernel study is public: twelve CUDA kernels plus Triton, each measured against its own bandwidth roof on five NVIDIA GPUs.",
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
