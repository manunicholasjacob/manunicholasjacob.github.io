/**
 * The /now page: what is actually in flight, right now.
 *
 * Update `updated` every time this file changes; the page prints it, and a
 * stale date is worse than no page. Keep entries to things genuinely active.
 */

export const updated = '2027-01-01';

export type NowItem = {
  title: string;
  detail: string;
  status: string;
};

export const current: NowItem[] = [
  {
    title: 'Twenty-six manuscripts on this site in review, none accepted yet',
    detail:
      'Twenty-three are at journals and magazines and three at workshops. The four newest went to Parallel Computing, the Journal of Computational Science, the Journal of Software: Evolution and Process and European Science Editing on 1 January 2027. Three went out on 28 December, to the Journal of Artificial Intelligence Research, IEEE Transactions on Emerging Topics in Computing and IEEE Transactions on Cloud Computing. Eight others went out on 27 December: three to the Journal of Data-centric Machine Learning Research, and one each to Performance Evaluation, Pervasive and Mobile Computing, IEEE Pervasive Computing, the Journal of Systems and Software, and IEEE Instrumentation & Measurement Magazine. The Performance Evaluation and Pervasive and Mobile Computing papers are the thermal-margin and language-model wake studies, rebuilt after they were declined elsewhere in December. The IEEE Design & Test article went back on 15 December as a revision, after a major-revision request; a revision is not an acceptance. The continuous-integration study was declined at e-Informatica on 27 December. The INT8 paper is a rebuilt version of a study declined at IEEE Embedded Systems Letters on 21 December. The SkillsBench paper is an extended version of an audit declined at Information and Software Technology on 1 January.',
    status: 'In review',
  },
  {
    title: 'A first study in a second field',
    detail:
      'A weekend research sprint on multi-agent AI safety: what anti-collusion levers actually cost in a simulated LLM seller market. Submitted 24 October with the code and report public and every reported number recomputed from the raw runs by a claim checker; it placed in the top quarter of more than 390 entries. A larger follow-up replication then moved the baseline and withdrew two of the report\u2019s supported levers, in public. A workshop paper rebuilt around that non-replication was declined by SC4AI 2027 on 3 December; the organisers cited the workshop\u2019s scope, clarity and a limited contribution. A revised version is being prepared for a journal.',
    status: 'Revising',
  },
  {
    title: 'llama-roofline results covered by CNX Software and Adafruit',
    detail:
      'On 22 December 2026 CNX Software published "When 2 cores are faster than 4: LLM decoding on Raspberry Pi 5", built on llama-roofline output from a Raspberry Pi 5 and linking the Arm Learning Path, and the Adafruit blog ran the same results the same day, crediting CNX Software.',
    status: 'Published',
  },
  {
    title: 'Embedded Vision Summit 2027: talk accepted',
    detail:
      'Accepted in September: "Beyond FLOPs: What Really Governs Vision Inference on a Raspberry Pi 5", a 20-minute session. Final slides were delivered on 23 December. The summit runs 2 to 4 February 2027 in San Francisco.',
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
      "In total, 23 merged pull requests into 11 outside projects, excluding journal-review repairs and list additions: seven into ai-dynamo AIPerf, five into NVIDIA garak, three into Arm Learning Paths, and one each into NVIDIA go-nvml, NVIDIA nvbench, google/benchmark, psf/pyperf, mozilla-ai llamafile, raspberrypi/utils, k3d and geerlingguy/pi-overvolt. Two of the Arm pull requests are new Learning Paths, now published on learn.arm.com with an author credit: Measure LLM decode bandwidth limits on Arm with llama-roofline, and Measure llama.cpp energy per token on a Raspberry Pi 5. NVIDIA GPU Operator code on its main branch now calls the two go-nvml clock-list functions that the go-nvml fix repaired. ML Systems Lab shipped 0.2.3. llama-roofline is on PyPI, and the quantized-GEMV kernel study is public: twelve CUDA kernels plus Triton, each measured against its own bandwidth roof on five NVIDIA GPUs. On 15 and 16 December three study repositories got new Zenodo releases with the records behind the new submissions.",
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
