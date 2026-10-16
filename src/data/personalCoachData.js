// Scripted prototype content. Responses are intentionally fixed and do not call an AI service.
export const coachPrompts = [
  {
    id: 'suggested-review',
    label: 'Quiz me on my Suggested Review',
    responseTitle: 'Instrumentation check',
    response:
      'Your Suggested Review includes guidewire positioning. Before drilling, what should be confirmed about the guidewire trajectory?',
    source: 'Suggested Review · Compression FT learning path',
    followUp: {
      label: 'Show the answer',
      response:
        'Confirm the guidewire trajectory in two planes before drilling. Use the approved technique guide and company training for the complete procedural sequence.',
    },
  },
  {
    id: 'guidewire-placement',
    label: 'Explain guidewire placement',
    responseTitle: 'Guidewire placement overview',
    response:
      'In the approved Compression FT educational content, guidewire placement establishes the intended screw path. The key learning point is to confirm trajectory in two planes before drilling and to follow the approved technique guide for the full sequence.',
    source: 'Compression FT Education Guide · Procedure review',
    followUp: {
      label: 'What should I review next?',
      response:
        'Next, review instrumentation sequence and screw-path preparation, then complete the procedure knowledge check in the learning path.',
    },
  },
  {
    id: 'tomorrows-case',
    label: 'Review tomorrow’s case',
    responseTitle: 'Tomorrow’s preparation plan',
    response:
      'Tomorrow’s fictional schedule includes a Compression FT Screw System case at 8:30 AM. Your Learning Readiness is 82% while this learning path is 0% complete, so start with the Suggested Review on instrumentation, then review procedure workflow and complications.',
    source: 'Upcoming Schedule · Learning Readiness · Learning Path Progress',
    followUp: {
      label: 'Take me to the learning path',
      route: '/library/foot-ankle/compression-ft',
    },
  },
  {
    id: 'expert-advice',
    label: 'Ask about Dr. Smith’s expert advice',
    responseTitle: 'Expert Advice in context',
    response:
      'Dr. Michael Smith’s approved Expert Advice emphasizes confirming guidewire trajectory in two planes before drilling. Personal Coach is summarizing attributed educational content; it is not speaking as Dr. Smith or providing a clinical recommendation.',
    source:
      'Expert Learning Profile · Dr. Michael Smith · Approved Expert Advice',
    followUp: {
      label: 'Connect this to my Suggested Review',
      response:
        'This advice aligns with your instrumentation Suggested Review. Focus on guidewire positioning, trajectory confirmation, and the approved instrumentation sequence.',
    },
  },
]

export const coachDisclaimer =
  'Personal Coach supports education only. It does not replace professional judgment, company training, approved instructions, or clinical expertise.'
