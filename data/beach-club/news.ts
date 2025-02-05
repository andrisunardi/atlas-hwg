export const newsBannerData = (data: any, pathUrl: any) => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    section_name: "banner",
    args: {
      sectionName: "sc-news-banner",
      variant: "bottom-left",
      showArrow: false,
      data: [
        {
          // breadcrumb: "/news",
          breadcrumb: pathUrl,
          img: data.image_url,
          label: "",
          imgOverlay: "radial",
          variant: "basic",
          title: data.title,
          text: data.description,
          textClassName: "mb-4",
        },
      ],
    },
  }
}

export const newsListData = (data: any) => {
  return {
    type: "four-column-default",
    section_component: "SectionGeneral",
    args: {
      sectionName: "sc-news-news-for-you",
      tabsVariant: "capsule",
      imgRatio: "r-1-1",
      title: "",
      text: "",
      dataTabs: [
        { name: "All", target: "all" },
        { name: "Beach Club", target: "beach-club" },
        { name: "Super Club", target: "night-club" },
      ],
      data: data,
    },
    section_name: "news_for_you",
  }
}
