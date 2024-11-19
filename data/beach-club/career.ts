export const careerBannerData = (data: any) => {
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
          img: "img/career/banner.jpg",
          label: "",
          imgHeight: "h-500px",
          variant: "basic",
          imgOverlay: "0",
          title: "WORK WITH US",
          text: "Join us and make waves in a vibrant beachside team.",
        },
      ],
    },
    section_name: "banner",
  }
}
