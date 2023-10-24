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
        { name: "Night Club", target: "night-club" },
      ],
      data: [
        {
          id: "all",
          list: [
            {
              label: "tab 1",
              title: "Title 1",
              img: "/img/whats-on/img_whatson-card.jpg",
            },
            { label: "tab 1", title: "Title 2" },
          ],
        },
        {
          id: "beach-club",
          list: [
            { label: "tab 2", title: "Title 1" },
            { label: "tab 2", title: "Title 2" },
            { label: "tab 2", title: "Title 3" },
          ],
        },
        {
          id: "night-club",
          list: [
            { label: "tab 3", title: "Title 1" },
            { label: "tab 3", title: "Title 2" },
            { label: "tab 3", title: "Title 3" },
            { label: "tab 3", title: "Title 4" },
            { label: "tab 1", title: "Title 5" },
            { label: "tab 1", title: "Title 6" },
            { label: "tab 1", title: "Title 7" },
          ],
        },
      ],
    },
    section_name: "event_list",
  }
}
