export const whatsonBannerData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-whatson-banner",
      variant: "bottom-left",
      showArrow: false,
      data: [
        {
          breadcrumb: "/events",
          img: "/img/whats-on/img_whats-on-banner-2.jpg",
          label: "",
          imgHeight: "h-500px",
          variant: "basic",
          imgOverlay: "0",
          title: "MEMORIES THAT LAST A LIFETIME",
          text: "Capture every smile, every dance move, and every unforgettable memories",
        },
      ],
    },
    section_name: "banner",
  }
}

export const whatsonEventData = () => {
  return {
    type: "four-column-default",
    section_component: "SectionGeneral",
    args: {
      sectionName: "sc-whatson-event-list",
      tabsVariant: "capsule",
      imgRatio: "r-1-1",
      title: "",
      text: "",
      firstCardLarge: true,
      data: [
        {
          img: "/img/whats-on/img_whatson-card.jpg",
          label: "SAT, 6 AUG 2023",
          title: "Alan Walker",
          className: "cursor-pointer",
          content: {
            place: "ATLAS BEACH CLUB",
            description:
              "Ain’t no comeback like the comeback of the phenomenon world-class DJ, Alan Walker. Are you ready to witness his comeback performance on paradise island?",
            button: {
              text: "Reserve",
              link: "https://www.google.com",
            },
          },
        },
        {
          img: "/img/whats-on/img_whatson-card.jpg",
          label: "SAT, 8 AUG 2023",
          title: "Alan Walker 2",
          className: "cursor-pointer",
          content: {
            place: "ATLAS SUPER CLUB",
            description:
              "Ain’t no comeback like the comeback of the phenomenon world-class DJ, Alan Walker. Are you ready to witness his comeback performance on paradise island?",
            button: {
              text: "Reserve",
              link: "https://www.google.com",
            },
          },
        },
      ],
    },
    section_name: "event_list",
  }
}
