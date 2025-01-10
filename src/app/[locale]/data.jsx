export const cellTypes = [
    {
        name: "Cancer Cell",
        icon: '/images/cancer-cell.svg'
    },
    {
        name: "Natural Killer (NK) Cell",
        icon: '/images/natural-killer.svg'
    },
    {
        name: "T-Cell",
        icon: '/images/t-cell.svg'
    },
    {
        name: "Tumor-Associated Macrophages",
        icon: '/images/tumor-associated-macrophages.svg'
    },
    {
        name: "Dendritic Cell",
        icon: '/images/dendritic-cell.svg'
    }
];

export const getOverviewImmuneStates = (imageSet = true) => [
    {
      heading: "Elevated Immunity",
      content: [
        "The EI Tumor is 'Hot' from the immunological standpoint",
        "The immune system has detected the tumor and is in active state.",
        "This is shown via high immune cell presence in the TME.",
      ],
      color:"#FD8C58",
      imageSrc: imageSet ? '/images/elevated-immunity.svg' : '/images/elevated-immunity-clinical-utility.svg',
    },
    {
      heading: "Moderate Immunity",
      content: [
        "The MI Tumor is 'Intermediate' from the immunological standpoint.",
        "The Tumor is able mostly progress undetected by the immune system.",
        "This is shown via reduced immune cell presence in the TME versus the EI Tumor.",
      ],
      color:"#754C29",
      imageSrc: imageSet ? '/images/moderate-immunity.svg' : '/images/moderate-immunity.svg',
    },
    {
      heading: "Suppressed Immunity",
      content: [
        "The SI Tumour is Cold from the immunological standpoint.",
        "The tumor has suppressed immune system activity within the TME.",
        "The tumor has suppressed immune system activity within the TME.",
      ],
      color:"#8601B0",
      imageSrc: imageSet ? '/images/suppressed-immunity.svg' : '/images/suppressed-immunity.svg',
    },
  ];
