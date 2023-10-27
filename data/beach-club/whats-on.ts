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
          img: "/img/whats-on/img_whats-on-banner-2.jpg",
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
          label: "tab 1",
          title: "Title 1",
          img: "/img/whats-on/img_whatson-card.jpg",
        },
        { label: "tab 1", title: "Title 2" },
      ],
    },
    section_name: "event_list",
  }
}
