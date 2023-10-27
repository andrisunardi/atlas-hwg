export const offersBannerData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-offers-banner",
      variant: "bottom-left",
      showArrow: true,
      data: [
        {
          breadcrumb: "/offers",
          img: "/img/dummy/bg_offers-landing.jpg",
          label: "",
          variant: "basic",
          titleLine1: "TASTEBUDS,",
          titleLine2: "TIME TO FEAST",
          text: "HAPPY HOURS EVERYDAY AT 10AM - 5PM",
          buttons: [
            {
              text: "See Detail",
              variant: "link-alt",
              link: {
                url: "https://reservation.atlasbeachfest.com/",
              },
              size: "lg",
            },
          ],
        },
      ],
    },
    section_name: "banner",
  }
}

export const offersPromoData = () => {
  return {
    type: "four-column-default",
    section_component: "SectionGeneral",
    args: {
      sectionName: "sc-offers-promos",
      tabsVariant: "capsule",
      imgRatio: "r-316-499",
      cardVariant: "overlay",
      title: "",
      text: "",
      dataTabs: [
        { name: "All", target: "all" },
        { name: "Beach Club", target: "beach-club" },
        { name: "Night Club", target: "night-club" },
      ],
      data: [
        {
          img: "/img/home/img_home-offer.jpg",
        },
        {
          img: "/img/home/img_home-offer-2.jpg",
        },
        {
          img: "/img/home/img_home-offer-3.jpg",
        },
        {
          img: "/img/home/img_home-offer-4.jpg",
        },
        {
          img: "/img/home/img_home-offer.jpg",
        },
        {
          img: "/img/home/img_home-offer-3.jpg",
        },
        {
          img: "/img/home/img_home-offer-2.jpg",
        },
        {
          img: "/img/home/img_home-offer-4.jpg",
        },
      ],
    },
    section_name: "promos",
  }
}
