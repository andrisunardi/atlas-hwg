export const privateEventsBannerData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-privateevents-banner",
      variant: "bottom-left",
      showArrow: true,
      data: [
        {
          breadcrumb: "/vip-private-bookings",
          img: "/img/dummy/bg_private-events-banner.jpg",
          imgOverlay: "radial",
          label: "",
          variant: "basic",
          titleLine1: "CELEBRATE",
          titleLine2: "WITH ATLAS",
          contentMaxWidth: "mw-md-100",
          text: "LIVE UP YOUR SPECIAL MOMENTS THROUGH EXCEPTIONAL EXPERIENCE",
        },
      ],
    },
    section_name: "banner",
  }
}

export const privateEventsEventsData = () => {
  return {
    imgBg: "/img/private-events/bg_events.jpg",
    title1: "MOMENTS",
    title2: "YOU’LL NEVER",
    title3: "FORGET",
    text: "Celebrate your special moment at Bali’s most undeniably stylish and deeply rooted in local culture. Atlas Beach Fest is unlike anything else on the island.",
    buttons: [
      {
        text: "Contact Us",
        variant: "primary",
        url: "/contact-us",
        dataLayer: {
          event: "contact_us_private_event",
        },
      },
      {
        text: "Download Brochure",
        variant: "link",
        url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8001/TENANT.pdf",
      },
    ],
    eventList: [
      {
        title: "WEDDING",
        text: "Celebrate love amidst the soothing sounds of waves, where we turn dreams into cherished memories",
        price: "IDR10.000.000",
      },
      {
        title: "VIP",
        text: "Elevate your stay with our VIP service, tailored to provide a lavish experience in our beach club",
        price: "IDR10.000.000",
      },
      {
        title: "BANQUET",
        text: "From intimate celebrations to grand feasts, we promise a delightful culinary journey in a picturesque setting",
        price: "IDR10.000.000",
      },
      {
        title: "CORPORATE",
        text: "Host impactful events fostering innovation and collaboration merge with a seaside relaxation",
        price: "IDR10.000.000",
      },
  }
}

export const privateEventsWeddingData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-privateevents-wedding",
      variant: "bottom-left",
      showArrow: false,
      data: [
        {
          img: "/img/dummy/bg_private-events-wedding.jpg",
          imgOverlay: 10,
          label: "WEDDING AT ATLAS",
          variant: "basic",
          title: "WHERE LUXURY MEETS BEAUTY",
          text: "Our exquisite venues, created exclusively for intimate weddings, provide the perfect setting for your dream sunset nuptials.",
          buttons: [
            {
              text: "See Detail",
              link: {
                url: "/vip-private-bookings/wedding-at-atlas",
              },
              variant: "link-alt",
            },
          ],
        },
      ],
    },
    section_name: "wedding",
  }
}

export const privateEventsStoriesData = () => {
  return {
    section_component: "SectionGeneral",
    type: "four-column-default",
    args: {
      sectionName: "sc-home-special-offers",
      title: "THEIR STORIES",
      titleClassName: "section-title",
      text: "",
      cardVariant: "overlay",
      imgRatio: "r-3-4",
      data: [
        {
          img: "/img/dummy/img_patricia.jpg",
          title: "Patricia, 26",
          text: "Private Party",
        },
        {
          img: "/img/dummy/img_jesslyn.jpg",
          title: "Jesslyn, 27",
          text: "Bachelor Party",
        },
        {
          img: "/img/dummy/img_kevin.jpg",
          title: "Kevin, 24",
          text: "Wedding",
        },
        {
          img: "/img/dummy/img_michael.jpg",
          title: "Michael, 34",
          text: "Corporate Events",
        },
      ],
    },
    section_name: "stories",
  }
}

export const privateEventsContactData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-privateevents-contact",
      variant: "middle-center",
      showArrow: false,
      data: [
        {
          imgMd: "/img/dummy/bg_private-events-contact.jpg",
          img: "/img/dummy/bg_private-events-contact-mobile.jpg",
          imgHeight: "h-350px h-md-300px",
          label: "",
          variant: "basic",
          title: "READY TO CELEBRATE WITH US?",
          text: "Let’s plan your event together and make it a moment to remember.",
          buttons: [
            {
              text: "Contact Us",
              link: {
                url: "/contact-us",
              },
              size: "lg",
              dataLayer: {
                event: "contact_us",
              },
            },
          ],
        },
      ],
    },
    section_name: "contact",
  }
}
