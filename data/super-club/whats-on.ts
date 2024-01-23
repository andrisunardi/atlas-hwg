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

export const whatsonEventData = (data: any) => {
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
      data: data.events,
    },
    section_name: "event_list",
  }
}
