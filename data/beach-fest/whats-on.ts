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
          breadcrumb: "/whats-on",
          img: "/img/home/about/Atlas-Night-Club.jpg",
          label: "",
          imgHeight: "h-500px",
          variant: "basic",
          imgOverlay: "radial",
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
    type: "four-column-thumbnail",
    section_component: "SectionGeneral",
    args: {
      sectionName: "sc-whatson-event-list",
      tabsVariant: "capsule",
      imgRatio: "r-1-1",
      title: "",
      text: "",
      firstCardLarge: true,
      dataTabs: [
        { name: "All", target: "all" },
        { name: "Beach Club", target: "beach-club" },
        { name: "Super Club", target: "night-club" },
        { name: "wew Club", target: "wew-club" },
      ],
      data: [
        {
          id: "all",
          list: [
            {
              img: "/img/whats-on/img_whatson-card.jpg",
              label: "SAT, 6 AUG 2023",
              title: "Alan Walker",
              content: {
                type: "single-date",
                place: "ATLAS BEACH CLUB",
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
        {
          id: "beach-club",
          list: [
            {
              img: "/img/whats-on/img_whatson-card.jpg",
              label: "5 JULY 2023 - 6 JULY 2023",
              title: "Alan Walker",
              content: {
                type: "multiple-date",
                place: "ATLAS BEACH CLUB",
                description:
                  "Ain’t no comeback like the comeback of the phenomenon world-class DJ, Alan Walker. Are you ready to witness his comeback performance on paradise island?",
                events: [
                  {
                    date: "FRIDAY, 5 JULY 2023",
                    monthDate: "JUL",
                    dayDate: "05",
                    place: "Atlas Beach Club • Open gate at 21:00",
                    button: {
                      text: "Reserve",
                      link: "https://www.google.comƒ",
                    },
                  },
                  {
                    date: "FRIDAY, 6 JULY 2023",
                    monthDate: "JUL",
                    dayDate: "06",
                    place: "Atlas Beach Club • Open gate at 21:00",
                    button: {
                      text: "Reserve",
                      link: "https://www.google.comƒ",
                    },
                  },
                ],
              },
            },
          ],
        },
        {
          id: "night-club",
          list: [
            {
              img: "/img/whats-on/img_whatson-card.jpg",
              label: "SAT, 6 AUG 2023",
              title: "Alan Walker 3",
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
          ],
        },
      ],
    },
    section_name: "event_list",
  }
}
