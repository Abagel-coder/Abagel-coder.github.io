const projects = [
  {
    id: 'assembler',
    title: 'Custom ISA Toolchain & Microarchitecture Simulator',
    subtitle: 'Compiler, assembler, emulator, debugger, and pipeline simulator in C',
    years: '2026',
    tags: ['C', 'Computer Architecture', 'Compilers', 'Branch Prediction', 'Caches'],
    highlights: [
      'Built a dependency-free C toolchain for a custom 32-bit ISA: C-subset compiler, two-pass assembler, emulator, and debugger',
      'Wrote a 5-stage pipeline simulator with hazard detection and forwarding, speeding up execution 1.34x across 4 benchmarks',
      'Modeled 4 branch predictors and L1/L2 caches; gshare hit 99.4% accuracy on correlated branches vs. 79.8% for bimodal',
      'Verified the simulator against a reference CPU with 37 timing assertions, and matched host C compiler output on all test programs'
    ],
    mediaAlt: 'Assembler pipeline diagram',
    image: '/assembly-process.png',
    repo: 'https://github.com/Abagel-coder/assembler_cpu_emulator'
  },
  {
    id: 'synergyplus',
    title: 'SynergyPlus',
    subtitle: 'Student Grade Portal',
    years: '2024–2026',
    tags: ['JavaScript', 'Node.js', 'Docker'],
    highlights: [
      "Reverse-engineered the school district's undocumented grade API and built a full-stack portal on it, solo at first and later with underclassmen",
      'Grew it to 3,000+ monthly users by cutting unused features and reducing login latency 30% based on direct user feedback'
    ],
    mediaAlt: 'SynergyPlus screenshot',
    image: '/grade.png',
    repo: 'https://github.com/Abagel-coder/synergyplus'
  },
  {
    id: 'orate',
    title: 'Orate',
    subtitle: 'Speech Practice App',
    years: '2026',
    tags: ['React', 'Flask', 'Gemini API', 'Docker'],
    highlights: [
      'Built a speech practice app that grades 2-minute talks on random Wikipedia topics with the Gemini API, detecting filler words live with 93% accuracy vs. manual counts'
    ],
    mediaAlt: 'Orate results screen',
    image: '/orate.png',
    repo: 'https://github.com/Abagel-coder/orate'
  }
]

export default projects
