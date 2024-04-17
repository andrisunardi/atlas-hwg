export const whatsonBannerData = (data: any) => {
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
          img: data.image_url,
          label: "",
          imgHeight: "h-500px",
          variant: "basic",
          imgOverlay: "0",
          title: data.title,
          text: data.description,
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
      firstCardLarge: false,
      data: data.events,
    },
    section_name: "event_list",
  }
}
