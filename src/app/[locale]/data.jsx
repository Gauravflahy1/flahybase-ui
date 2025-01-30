
export const getOverviewImmuneStates = (t) => [
  {
    heading: `${t('immuneStates.suppressed.label')}`,
    content: [
      `${t('immuneStates.suppressed.content1')}`,
      `${t('immuneStates.suppressed.content2')}`,
      `${t('immuneStates.suppressed.content3')}`,
    ],
    bgColor: "#8601b042",
    color: "#8601B0",
    imageSrc: '/images/suppressed-immunity.svg',
  }, 
  {
    heading: `${t('immuneStates.moderate.label')}`,
    content: [
      `${t('immuneStates.moderate.content1')}`,
      `${t('immuneStates.moderate.content2')}`,
      `${t('immuneStates.moderate.content3')}`,
    ],
    bgColor: "#754c295c",
    color: "#754C29",
    imageSrc: '/images/moderate-immunity.svg',
  },
  {
    heading: `${t('immuneStates.elevated.label')}`,
    content: [
      `${t('immuneStates.elevated.content1')}`,
      `${t('immuneStates.elevated.content2')}`,
      `${t('immuneStates.elevated.content3')}`,
    ],
    bgColor: "#fd8c585c",
    color: "#FD8C58",
    imageSrc: '/images/elevated-immunity.svg',
  },
  
];

export const clinicalUtilityStates=(t) => [
  {
    heading: `${t('immuneStates.elevated.label')}`,
    content: [
      `${t('immuneStates.elevated.content1')}`,
      `${t('immuneStates.elevated.content2')}`,
      `${t('immuneStates.elevated.content3')}`,
    ],
    color: "#FD8C58",
    bgColor: "#F7E1D3",
    imageSrc: '/images/elevated-immunity-clinical-utility.svg',
  },
  {
    heading: `${t('immuneStates.suppressed.label')}`,
    content: [
      `${t('immuneStates.suppressed.content1')}`,
      `${t('immuneStates.suppressed.content2')}`,
      `${t('immuneStates.suppressed.content3')}`,
      ],
    color: "#8601B0",
    bgColor: "#E0C5E5",
    imageSrc: '/images/suppressed-immunity.svg',
  },
  {
    heading: `${t('immuneStates.moderate.label')}`,
    content: [
      `${t('immuneStates.moderate.content1')}`,
      `${t('immuneStates.moderate.content2')}`,
      `${t('immuneStates.moderate.content3')}`,
    ],
    color: "#754C29",
    bgColor: "#DCD4CA",
    imageSrc: '/images/moderate-immunity.svg',
  },
];
