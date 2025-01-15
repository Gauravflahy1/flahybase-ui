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

  export const clinicalUtilityStates = [
    {
      heading: "Elevated Immunity",
      content: [
        "The EI Tumor has elevated immune cell signalling and immune signal transduction.",
        "The active immune system status gives these tumours the best overall prognosis versus SI and MI tumours.",
        "Importantly the EI tumour has a positive prognosis under immune checkpoint inhibitor administration. This is due to Immune Infiltration within the TME and increased expression of immune checkpoint, due to late stage activation or exhaustion of Immune-Cells. With checkpoint inhibition, the immune cells can effectively recognize the tumour cells.",
      ],
      color:"#FD8C58",
      bgColor:"#fd8c585c",
      imageSrc: '/images/elevated-immunity-clinical-utility.svg',
    },
    {
      heading: "Suppressed Immunity",
      content: [
        "The SI tumour has suppressed immune cell signalling and signal transduction. ",
        "The SI tumours have a worse overall prognosis versus EI & MI tumours.",
        "Given the suppressed nature of the TME, it is beneficial to assess these tumours as frequently and thoroughly as possible, for accurate response assessment and in-time clinical management changes. Combination therapies that targeted the immune-suppressive cells are likely to improve treatment outcomes. ",
      ],
      color:"#8601B0",
      bgColor:"#8601b042",
      imageSrc: '/images/suppressed-immunity.svg',
    },
    {
      heading: "Moderate Immunity",
      content: [
        "The MI tumor has moderate immune cell signalling and signalling transduction. The immune cells are not activated, there is reduced checkpoint expression versus EI Tumors.",
        "These tumours have a better overall prognosis and survival than the SI tumor.",
        "Given the inactive status of the immune cells, combination treatment procedures that include activation of T-Cells, followed by checkpoint inhibition may improve treatment outcome. ",
      ],
      color:"#754C29",
      bgColor:"#754c295c",
      imageSrc: '/images/moderate-immunity.svg',
    },
  ];
