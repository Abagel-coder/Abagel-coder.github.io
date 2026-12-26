// Everything on the desktop. The order here is the order of the icons.
// Each section can have a heading, years, a list of points and a code link.
const GITHUB = 'https://github.com/Abagel-coder'

export const profile = {
  name: 'Anish Baghel',
  intro:
    'I study Computer Engineering at UC San Diego. I test how AI agents use tools, and I want to work in AI safety.',
  email: 'anbaghel@ucsd.edu',
  github: GITHUB,
  linkedin: 'https://linkedin.com/in/anish-baghel'
}

const apps = [
  { id: 'home', name: 'Home', icon: 'home', color: '#7fb4ff' },
  {
    id: 'ucsd',
    name: 'UCSD',
    icon: 'geisel',
    color: '#ffd93b',
    title: 'Computer Engineering',
    meta: 'UC San Diego, B.S. expected June 2029',
    sections: [
      {
        heading: 'Before UCSD',
        points: [
          'I took CS 61C, Great Ideas in Computer Architecture, at UC Berkeley in summer 2025.',
          'I went to Foothill High School in Pleasanton from 2022 to 2026.',
          'My GPA was 3.86 unweighted and 4.34 weighted.'
        ]
      }
    ]
  },
  {
    id: 'salimi',
    name: 'Salimi Lab',
    icon: 'agent',
    color: '#cbb0ff',
    title: 'Undergraduate researcher',
    meta: '2026 to present',
    activity: 'grader',
    sections: [
      {
        points: [
          'I run tau-bench and CAR-bench on AWS Bedrock to test how well LLM agents use tools.',
          'I work with two graduate students and two undergraduates on LLM agents and post-training.'
        ]
      }
    ]
  },
  {
    id: 'paper',
    name: 'AI paper',
    icon: 'paper',
    color: '#ffb3cb',
    title: 'Lead student researcher',
    meta: 'Aspiring Scholars Directed Research Program, 2022 to 2025',
    sections: [
      {
        points: [
          'I was first author on a paper in the Journal of Emerging Investigators.',
          'It compares explainable AI methods on medical data.',
          "I also ran the group's servers and cut latency by 40%."
        ]
      }
    ]
  },
  {
    id: 'robotics',
    name: 'Robotics',
    icon: 'turret',
    color: '#ff8f9f',
    title: 'Triton Robotics, autonomy team',
    meta: '2026 to present',
    activity: 'range',
    sections: [
      {
        points: [
          "I set up the team's servers.",
          'I built a synthetic data pipeline with NVIDIA Omniverse Replicator. It generated 1,350 images of armor panels.',
          'I labeled a dataset and trained a YOLO detector on it.'
        ]
      }
    ]
  },
  {
    id: 'cpu',
    name: 'CPU tools',
    icon: 'chip',
    color: '#8be6a8',
    title: 'ISA toolchain and simulator',
    meta: '2026',
    activity: 'pipeline',
    repo: `${GITHUB}/assembler_cpu_emulator`,
    sections: [
      {
        points: [
          'I wrote a compiler, assembler, emulator and debugger in C for a custom 32-bit instruction set.',
          'I wrote a 5-stage pipeline simulator. Forwarding made 4 benchmarks run 1.34x faster.',
          'I modeled 4 branch predictors and two levels of cache. Gshare reached 99.4% on correlated branches. Bimodal reached 79.8%.',
          'I checked the simulator with 37 timing assertions.'
        ]
      }
    ]
  },
  {
    id: 'synergyplus',
    name: 'SynergyPlus',
    icon: 'notebook',
    color: '#ffc27a',
    title: 'Student grade portal',
    meta: '2024 to 2026',
    repo: `${GITHUB}/synergyplus`,
    sections: [
      {
        points: [
          'It has 3,000+ monthly users.',
          "I worked out the school district's undocumented grade API and built the portal on it.",
          'I built it alone at first, and later with younger students.',
          'I used feedback to cut unused features and lower login latency by 30%.'
        ]
      }
    ]
  },
  {
    id: 'orate',
    name: 'Orate',
    icon: 'mic',
    color: '#ff9dbb',
    title: 'Speech practice app',
    meta: '2026',
    repo: `${GITHUB}/orate`,
    image: { src: '/orate.png', alt: 'Orate results screen with scores and filler words' },
    sections: [
      {
        points: [
          'It grades 2-minute talks on random Wikipedia topics with the Gemini API.',
          'It catches filler words live with 93% accuracy against manual counts.'
        ]
      }
    ]
  },
  {
    id: 'csclub',
    name: 'CS Club',
    icon: 'laptop',
    color: '#a9c4ff',
    title: 'Club president',
    meta: 'Foothill High School, 2023 to 2025',
    sections: [
      {
        points: [
          'I taught Python, data structures and algorithms to 30+ students in weekly workshops.',
          'I organized a hackathon with 200+ participants.'
        ]
      }
    ]
  },
  {
    id: 'scioly',
    name: 'SciOly',
    icon: 'flask',
    color: '#9df0bd',
    title: 'Engineering captain, then secretary',
    meta: 'Science Olympiad, 2024 to 2026',
    sections: [
      {
        points: [
          'I organized a mock competition for 5 schools and about 300 students.',
          'I built Robot Tour robots with motor encoders and PID control.',
          'I built an Arduino weight sensor with a Wheatstone bridge.'
        ]
      }
    ]
  },
  {
    id: 'skills',
    name: 'Skills',
    icon: 'toolbox',
    color: '#ff9db0',
    title: 'Skills',
    sections: [
      { heading: 'Languages', tags: ['C', 'C++', 'Python', 'JavaScript', 'Java', 'SQL'] },
      {
        heading: 'Computer architecture',
        tags: [
          'RISC-V',
          'ISA and datapath design',
          '5-stage pipelining',
          'Hazard detection',
          'Forwarding',
          'Branch prediction',
          'Cache design'
        ]
      },
      { heading: 'Hardware', tags: ['Arduino', 'Logisim'] },
      {
        heading: 'Tools and ML',
        tags: ['Git', 'Linux', 'Docker', 'Valgrind', 'TensorFlow', 'Scikit-Learn', 'OpenCV', 'YOLO']
      }
    ]
  },
  {
    id: 'awards',
    name: 'Awards',
    icon: 'trophy',
    color: '#ffe57a',
    title: 'Awards',
    sections: [
      {
        points: [
          'USACO Platinum, the top competitive programming tier',
          'AIME Qualifier',
          'We the People Civics Competition, National Champion',
          'Science Olympiad, 10+ regional and invitational medals'
        ]
      }
    ]
  },
  { id: 'contact', name: 'Contact', icon: 'letter', color: '#ffb3b9', title: 'Write to me', contact: true }
]

export default apps
