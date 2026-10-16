export const competencyCategories = [
  { key: 'anatomy', label: 'Anatomy', startingScore: 90 },
  { key: 'procedure', label: 'Procedure', startingScore: 85 },
  { key: 'instrumentation', label: 'Instrumentation', startingScore: 72 },
  { key: 'deviceKnowledge', label: 'Device Knowledge', startingScore: 88 },
  { key: 'complications', label: 'Complications', startingScore: 75 },
]

export const dashboardDemo = {
  userName: 'Sydney',
  role: 'Sales Representative',
  streakDays: 12,
  focus: {
    title: 'Compression FT Screw',
    region: 'Foot & Ankle',
    reason: "Preparing for Dr. Smith's case tomorrow",
    estimatedMinutes: 14,
    suggestedReview: 'Instrumentation',
    caseTime: 'Tomorrow · 8:30 AM',
    route: '/library/foot-ankle/compression-ft',
  },
  case: {
    surgeon: 'Dr. Smith',
    product: 'Compression FT Screw System',
    procedure: '5th Metatarsal Fracture Fixation',
    facility: 'Mercy Medical Center',
    time: '8:30 AM',
  },
  expert: {
    initials: 'MS',
    name: 'Dr. Michael Smith',
    specialty: 'Foot & Ankle Expert Learning Profile',
    advice:
      'When placing the Compression FT Screw, I always confirm guidewire trajectory in two planes before drilling.',
  },
}

export const anatomicalRegions = [
  [
    'Foot & Ankle',
    'Procedures, anatomy, devices, and expert content',
    82,
    'Active Focus',
    'footprints',
  ],
  [
    'Hand & Wrist',
    'Fracture fixation, tendon repair, arthrodesis, and reconstruction',
    64,
    'In Progress',
    'bone',
  ],
  [
    'Trauma',
    'Fracture fixation, plating systems, and trauma principles',
    71,
    'In Progress',
    'bone',
  ],
  [
    'Knee',
    'Arthroplasty, sports medicine, and reconstruction',
    58,
    'Developing',
    'activity',
  ],
  [
    'Hip',
    'Arthroplasty, fracture care, and surgical approaches',
    46,
    'Developing',
    'bone',
  ],
  [
    'Shoulder',
    'Arthroscopy, repair, reconstruction, and implants',
    35,
    'Building',
    'dumbbell',
  ],
  [
    'Spine',
    'Anatomy, fixation, approaches, and instrumentation',
    18,
    'Foundational',
    'activity',
  ],
].map(([name, description, competency, status, icon]) => ({
  name,
  description,
  competency,
  status,
  icon,
}))

export const futureProcedures = [
  'MIS Bunion',
  'Lapidus',
  'Ankle Fusion',
  'Hammertoe',
  'Forefoot Trauma',
]

export const compressionSections = [
  [
    'anatomy-review',
    'anatomy',
    'Anatomy',
    'bone',
    2,
    'Review key midfoot and hindfoot structures including the talus, calcaneus, navicular, cuboid, cuneiforms, metatarsals, and common fixation targets.',
  ],
  [
    'procedure-review',
    'procedure',
    'Procedure Workflow',
    'activity',
    2,
    'Review the sequence from guidewire placement and imaging confirmation through measurement, drilling, screw insertion, and final imaging.',
  ],
  [
    'instrumentation-review',
    'instrumentation',
    'Instrumentation',
    'wrench',
    3,
    'Review guidewires, cannulated drills, depth measurement, profile drills, drill guides, and the appropriate drivers used with the system.',
  ],
  [
    'device-review',
    'deviceKnowledge',
    'Device Knowledge',
    'brain',
    2,
    'Review headless design, cannulation, compression principles, thread geometry, and how device characteristics relate to intended use.',
  ],
  [
    'complications-review',
    'complications',
    'Pitfalls & Complications',
    'shield',
    3,
    'Review common procedural pitfalls, fragment distraction, insertion resistance, prominence concerns, and troubleshooting principles.',
  ],
].map(([id, category, title, icon, points, content]) => ({
  id,
  category,
  title,
  icon,
  points,
  content,
}))

export const compressionQuestions = [
  [
    'quiz-anatomy',
    'anatomy',
    'Which two bones form the subtalar joint?',
    [
      'Talus and tibia',
      'Talus and calcaneus',
      'Calcaneus and cuboid',
      'Navicular and cuneiform',
    ],
    1,
  ],
  [
    'quiz-procedure',
    'procedure',
    'Why is the full screw path reviewed and prepared before insertion?',
    [
      'To reduce the need for imaging',
      'To support controlled insertion and reduce fragment distraction',
      'To eliminate the guidewire',
      'To increase screw diameter',
    ],
    1,
  ],
  [
    'quiz-instrumentation',
    'instrumentation',
    'Which driver is associated with the 7.0 mm system in this demo?',
    ['T10', 'T15', 'T20', 'T25'],
    3,
  ],
  [
    'quiz-device',
    'deviceKnowledge',
    'What is a major benefit of a headless screw design?',
    [
      'Eliminates all drilling',
      'Reduces hardware prominence',
      'Eliminates imaging',
      'Prevents all nonunions',
    ],
    1,
  ],
  [
    'quiz-complications',
    'complications',
    'If unexpected resistance or distraction occurs during insertion, what concept should be reviewed?',
    [
      'Continue advancing regardless',
      'Troubleshoot the prepared path before continuing',
      'Remove all imaging',
      'Immediately increase screw diameter',
    ],
    1,
  ],
].map(([id, category, question, answers, correct]) => ({
  id,
  category,
  question,
  answers,
  correct,
}))

export const compressionResources = [
  {
    id: 'case-notes',
    name: 'Dr. Smith Case Notes',
    type: 'Case Note',
    status: 'Demo resource',
  },
  {
    id: 'surgical-technique',
    name: 'Compression FT Surgical Technique.pdf',
    type: 'Surgical Technique',
    status: 'Demo resource',
  },
  {
    id: 'planning-image',
    name: 'Pre-op Planning Image',
    type: 'Image',
    status: 'Demo resource',
  },
]

export const procedureSteps = [
  'Establish entry point and place guidewire',
  'Confirm trajectory and depth with imaging',
  'Measure guidewire length',
  'Prepare the entry site',
  'Drill the intended screw path',
  'Insert the appropriate screw',
  'Confirm final placement with imaging',
]
