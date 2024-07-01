export const membershipBannerData = (data: any) => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-whatson-banner",
      variant: "bottom-left",
      showArrow: false,
      data: [
        {
          breadcrumb: "/membership",
          img: "/img/dummy/bg_membership.jpg",
          label: "",
          imgHeight: "h-500px",
          variant: "basic",
          imgOverlay: "0",
          title: "ATLAS MEMBERSHIPS",
          text: "Embrace Exclusive Access with Our Beach Club Membership!",
          button: {
            variant: "link",
            text: "Membership Benefit",
          },
        },
      ],
    },
    section_name: "banner",
  }
}
