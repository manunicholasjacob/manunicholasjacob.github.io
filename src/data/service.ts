export type ServiceEntry = {
  role: string;
  org: string;
  detail: string;
  period: string;
  /** Venue tier, where there is a real one. Same vocabulary as the research page. */
  tag?: string;
  /** Public proof, where a public URL exists. Never a page that is not up yet. */
  link?: { label: string; href: string };
  /**
   * The venue, where the heading names a single submission instead. Only the
   * "Review venues" count on /service reads this, so that three reviews at one
   * journal do not read as three journals.
   */
  venue?: string;
};

/**
 * Peer review and artifact evaluation at research venues. Kept separate from
 * competition judging below because they are not the same credential.
 *
 * Wording rule, and it has three steps that are not interchangeable: being in
 * the reviewer database, being assigned a submission, and having delivered a
 * review. Say which one, every time. A delivered review is also not an
 * accepted paper; the recommendation goes to an editor, who decides.
 */
export const peerReview: ServiceEntry[] = [
  {
    role: 'Program committee, reviews due February 2027',
    org: 'LTB 2027',
    venue: 'LTB 2027',
    detail:
      'The 15th International Workshop on Load Testing and Benchmarking of Software Systems, co-located with the ACM/SPEC International Conference on Performance Engineering (ICPE 2027). Added to the program committee by the workshop chair in December 2026; the review period runs 2 to 22 February 2027.',
    link: {
      label: 'The program committee',
      href: 'https://ltb2027.github.io/',
    },
    period: '2027',
    tag: 'Workshop',
  },
  {
    role: 'Artifact Evaluation Committee, reviews delivered',
    // The venue renamed for 2026: it is now the ACM SIGOPS Annual Technical
    // Conference, the continuation of USENIX ATC. The chair's invitation and
    // the HotCRP site both carry the ACM SIGOPS name; CORE rates the
    // conference A under its USENIX name, so say the lineage, not just the tag.
    org: "ATC '26 (ACM SIGOPS)",
    venue: 'ACM SIGOPS ATC',
    detail:
      "Appointed by the committee chair after an open call, serving as an independent researcher, on the annual technical conference now run by ACM SIGOPS as the continuation of USENIX ATC, which CORE rates A under that name. The work is assessing submitted research artifacts for availability, functionality and reproducibility. Both assigned artifact reviews were delivered inside the window, on 27 September and 2 October 2026; the committee's badge decisions are the committee's, and are not claimed here.",
    link: {
      label: 'The committee roster',
      href: 'https://sysartifacts.github.io/atc2026/committee',
    },
    period: '2026',
    tag: 'CORE A',
  },
  {
    role: 'Reviewer, review delivered',
    org: 'IEEE Internet of Things Journal',
    venue: 'IEEE Internet of Things Journal',
    detail:
      'Invited by an associate editor and accepted on 2 November 2026; the review was delivered on 16 November. Peer review is confidential, so that is all this entry will ever say about it.',
    period: '2026',
  },
  {
    role: 'Reviewer, paper published',
    org: 'JOSS: Optiland',
    venue: 'Journal of Open Source Software',
    detail:
      'An open-source optical design package. All 31 checklist items worked and the recommendation sent to the editor on 19 August 2026. Three issues went to the authors and all three were resolved: a benchmark script behind a published table that was not in the repository, a paper example that could not run as a script, and a throughput collapse on a 4 GB card that shows up well before the memory actually runs out. The last of those came from building the package and running its own GPU benchmark rather than reading the number in the paper, and the maintainer reproduced it on a different card. The paper was accepted and published on 4 November 2026 as doi:10.21105/joss.11170.',
    period: '2026',
    link: {
      label: 'The review, in the open',
      href: 'https://github.com/openjournals/joss-reviews/issues/11170',
    },
  },
  {
    role: 'Reviewer, paper published',
    org: 'JOSS: nsEVDx',
    venue: 'Journal of Open Source Software',
    detail:
      'A Python library for non-stationary extreme value distributions, assigned 20 August 2026. The review filed three substantive issues against the samplers, verified the fixes against a fresh install from PyPI, and completed on 2 September; the paper was published on 5 September 2026 as doi:10.21105/joss.11187, with the review public under the published paper.',
    period: '2026',
    link: {
      label: 'The review, in the open',
      href: 'https://github.com/openjournals/joss-reviews/issues/11187',
    },
  },
  {
    role: 'Reviewer, paper published',
    org: 'JOSS: PySlyde',
    venue: 'Journal of Open Source Software',
    detail:
      'A toolkit for preprocessing digital pathology whole-slide images, review opened 24 August 2026. One of three reviewers on it. The interesting part of this one is that the claims are about throughput and memory on slides too large to hold at once, which is the same question as everything else here in a different domain. The paper was published on 9 December 2026 as doi:10.21105/joss.11196.',
    period: '2026',
    link: {
      label: 'The review, in the open',
      href: 'https://github.com/openjournals/joss-reviews/issues/11196',
    },
  },
  {
    role: 'Reviewer, checklist complete',
    org: 'JOSS: Battflow',
    venue: 'Journal of Open Source Software',
    detail:
      'An automated workflow for predicting battery electrolyte properties. Assigned at pre-review in August; the review itself opened 1 October 2026, one of two reviewers on it.',
    period: '2026',
    link: {
      label: 'The review, in the open',
      href: 'https://github.com/openjournals/joss-reviews/issues/11374',
    },
  },
  {
    role: 'Reviewer, checklist complete',
    org: 'JOSS: spherical',
    venue: 'Journal of Open Source Software',
    detail:
      'A database and automated pipeline for VLT/SPHERE high-contrast imaging, review opened 3 September 2026. One of two reviewers. This one started as a volunteer note to the editor rather than an inbound assignment.',
    period: '2026',
    link: {
      label: 'The review, in the open',
      href: 'https://github.com/openjournals/joss-reviews/issues/11243',
    },
  },
  {
    role: 'Reviewer, checklist complete',
    org: 'JOSS: graph-pes',
    venue: 'Journal of Open Source Software',
    detail:
      'Graph-based machine-learning models for potential-energy surfaces, assigned 5 September 2026. One of three reviewers on it. The performance claims are the familiar question again: what governs throughput, and was it measured or assumed.',
    period: '2026',
    link: {
      label: 'The review, in the open',
      href: 'https://github.com/openjournals/joss-reviews/issues/9329',
    },
  },
  {
    role: 'Reviewer, paper published',
    org: 'JOSS: NN-Lite',
    venue: 'Journal of Open Source Software',
    detail:
      'Automated benchmarking of PyTorch models on Android devices, review opened 16 October 2026, one of two reviewers. Directly next to the Android measurement work on this bench, which is exactly why the assignment landed here. The paper was published on 4 December 2026 as doi:10.21105/joss.11419.',
    period: '2026',
    link: {
      label: 'The review, in the open',
      href: 'https://github.com/openjournals/joss-reviews/issues/11419',
    },
  },
  {
    role: 'Listed reviewer',
    org: 'JOSS reviewer database',
    venue: 'Journal of Open Source Software',
    detail:
      'In the database since 17 August 2026, listed under performance engineering, benchmarking and embedded systems. Seven assignments from seven different editors have followed, and the seven entries above are all of them.',
    period: '2026',
    link: {
      label: 'reviewers.joss.theoj.org',
      href: 'https://reviewers.joss.theoj.org/',
    },
  },
];

/** Competition and hackathon judging. */
export const judging: ServiceEntry[] = [
  {
    role: 'Judge',
    org: 'HackTX, UT Austin',
    detail: "Judging panel at HackTX, a student hackathon at UT Austin.",
    period: '2025',
  },
  {
    role: 'Judge and Judge Advisor',
    org: 'VEX Robotics',
    detail:
      'Repeat judge and judge advisor across V5 competition events, including guiding first-time judging panels.',
    period: 'Ongoing',
  },
  {
    role: 'Mentor and judge',
    org: 'University hackathons',
    detail:
      'Mentoring hardware and embedded teams, with a standing interest in judging at events nationally.',
    period: 'Ongoing',
  },
];

/**
 * Only things still live or actually delivered. The PyTorch Conference NA 2026
 * poster ("What actually governs edge inference on a Raspberry Pi 5") was
 * declined on 17 August 2026 for capacity, so it came off rather than sitting
 * here reading as pending.
 *
 * The Austin Python Meetup talk ("What Your GGUF File Name Does Not Tell You")
 * was booked for 9 December 2026, but the group turned that evening into a
 * Build Night with no speaker talks, so it came off on 21 December. Add it
 * back once a 2027 date is booked.
 */
export const speaking: ServiceEntry[] = [
  {
    role: 'Talk, accepted',
    org: 'Embedded Vision Summit 2027',
    detail:
      'Accepted September 2026: "Beyond FLOPs: What Really Governs Vision Inference on a Raspberry Pi 5", a 20-minute session at the 2027 Embedded Vision Summit, San Francisco, 2 to 4 February 2027. The curated program reviews speaker slides in three draft rounds before the event.',
    period: 'Feb 2027',
  },
];

export type Volunteer = {
  org: string;
  role: string;
  blurb: string;
  /** Photo in /public/img. */
  image?: string;
  imageAlt?: string;
};

export const volunteering: Volunteer[] = [
  {
    org: 'Lovedale Foundation',
    role: 'Teaching maths and science',
    blurb:
      'Taught grades 7 to 10 at the Banyan School, which serves children from marginalised backgrounds including children of bonded labourers and orphans, and coached the tenth-grade cohort through board exams.',
    image: '/img/lovedale.jpg',
    imageAlt:
      'Manu with the student cohort he taught at the Banyan School, gathered in a school corridor',
  },
  {
    org: 'Diya Foundation',
    role: 'Training adults with learning disabilities',
    blurb:
      'Trained an adult trainee in video production end to end, and produced promotional material for the foundation’s digitisation and multimedia department. Also worked on fundraising for the TCS 10K run.',
  },
  {
    org: 'Yuvalok Foundation',
    role: 'Video production',
    blurb:
      'Produced a film about daily life at a school serving street children, children from slums, and rescued child labourers.',
  },
];
