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
          img: "/img/private-events/super-club/img_private-events-banner.jpg",
          imgOverlay: "radial",
          label: "",
          variant: "basic",
          titleLine1: "CREATE YOUR",
          titleLine2: "LUXURIOUS EXCLUSIVITY",
          contentMaxWidth: "mw-md-100",
          text: "CELEBRATE AMIDST NIGHTCLUB HAVEN LIKE NO OTHER",
        },
      ],
    },
    section_name: "banner",
  }
}

export const privateEventsEventsData = () => {
  return {
    breadcrumb: "/vip-private-bookings",
    imgBg: "/img/private-events/super-club/img_private-events-contact.jpg",
    imgBgMobile:
      "/img/private-events/super-club/img_private-events-contact-mobile.jpg",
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
        url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8001/CIGAR.pdf",
      },
    ],
    eventList: [
      {
        title: "LVL3 PRIVATE SPACE",
        text: "Welcome to the pinnacle of party perfection. Why settle for ordinary when our 3rd floor offers the extraordinary? Imagine an intimate space where every laugh and beat resonates with your favorite people. A playful night out indeed!",
        price: "IDR10.000.000",
        button: {
          text: "See Detail",
          link: "/super-club/vip-private-bookings#private-room",
          dataLayer: {
            event: "contact_us_private_event",
            title: "LVL3 PRIVATE SPACE",
          },
        },
      },
      // {
      //   title: "VIP",
      //   text: "Elevate your stay with our VIP service, tailored to provide a lavish experience in our beach club",
      //   price: "IDR10.000.000",
      //   button: {
      //     text: "Contact Us",
      //     link: "/super-club/contact-us",
      //     dataLayer: {
      //       event: "contact_us_private_event",
      //       title: "VIP",
      //     },
      //   },
      // },
      // {
      //   title: "BANQUET",
      //   text: "From intimate celebrations to grand feasts, we promise a delightful culinary journey in a picturesque setting",
      //   price: "IDR10.000.000",
      //   button: {
      //     text: "Contact Us",
      //     link: "/super-club/contact-us",
      //     dataLayer: {
      //       event: "contact_us_private_event",
      //       title: "BANQUET",
      //     },
      //   },
      // },
      // {
      //   title: "CORPORATE",
      //   text: "Host impactful events fostering innovation and collaboration merge with a seaside relaxation",
      //   price: "IDR10.000.000",
      //   button: {
      //     text: "Contact Us",
      //     link: "/super-club/contact-us",
      //     dataLayer: {
      //       event: "contact_us_private_event",
      //       title: "CORPORATE",
      //     },
      //   },
      // },
    ],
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
          breadcrumb: "/super-club/vip-private-bookings",
          img: "/img/private-events/super-club/img_private-events-contact.jpg",
          imgOverlay: 30,
          imgHeight: "h-vh-100",
          label: "LVL 3 PRIVATE SPACE",
          variant: "basic",
          contentMaxWidth: "mw-md-100",
          titleLine1: "EXCLUSIVE",
          titleLine2: "NIGHTLIFE EXPERIENCE",
          text: "Welcome to the pinnacle of party perfection. Why settle for ordinary when our 3rd floor offers the extraordinary? Imagine an intimate space where every laugh and beat resonates with your favorite people. A playful night out indeed!",
          buttons: [
            {
              text: "See Detail",
              link: {
                url: "/super-club/vip-private-bookings#private-room",
              },
              dataLayer: {
                event: "click_private_room",
                content_title: "EXCLUSIVE NIGHTLIFE EXPERIENCE",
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

export const privateEventsStoriesData = (data: any) => {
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
      data,
      // data: [
      //   {
      //     img: "/img/dummy/img_patricia.jpg",
      //     title: "Patricia, 26",
      //     text: "Private Party",
      //     button: {
      //       text: "Contact Us",
      //       link: "/super-club/contact-us",
      //     },
      //   },
      //   {
      //     img: "/img/dummy/img_jesslyn.jpg",
      //     title: "Jesslyn, 27",
      //     text: "Bachelor Party",
      //     button: {
      //       text: "Contact Us",
      //       link: "/super-club/contact-us",
      //     },
      //   },
      //   {
      //     img: "/img/dummy/img_kevin.jpg",
      //     title: "Kevin, 24",
      //     text: "Wedding",
      //     button: {
      //       text: "Contact Us",
      //       link: "/super-club/contact-us",
      //     },
      //   },
      //   {
      //     img: "/img/dummy/img_michael.jpg",
      //     title: "Michael, 34",
      //     text: "Corporate Events",
      //     button: {
      //       text: "Contact Us",
      //       link: "/super-club/contact-us",
      //     },
      //   },
      // ],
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
                url: "/super-club/contact-us",
              },
              dataLayer: {
                event: "contact_us",
              },
              size: "lg",
            },
          ],
        },
      ],
    },
    section_name: "contact",
  }
}
