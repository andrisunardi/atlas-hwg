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
          breadcrumb: "VIP & PRIVATE BOOKINGS",
          img: "/img/private-events/bg_private-events-2.jpg",
          imgOverlay: "0",
          label: "",
          variant: "basic",
          title: "CELEBRATE WITH ATLAS",
          contentMaxWidth: "mw-md-100",
          text: "live up your special moments THROUGH EXCEPTIONAL EXPERIENCE",
          textClassName: "text-uppercase",
        },
      ],
    },
    section_name: "banner",
  }
}

export const privateEventsEventsData = () => {
  return {
    breadcrumb: "/vip-private-bookings",
    imgBg: "/img/private-events/bg_events-2.jpg",
    imgBgMobile: "/img/private-events/bg_events-2-mobile.jpg",
    title1: "MOMENTS",
    title2: "YOU’LL NEVER",
    title3: "FORGET",
    text: "Celebrate your special moment at Bali’s most undeniably stylish and deeply rooted in local culture. Atlas Beach Fest is unlike anything else on the island.",
    eventList: [
      {
        title: "WEDDING",
        text: "Exchange vows amidst the whispers of the ocean breeze and the golden glow of the setting sun. Our intimate wedding banquets redefine romance, with the vast beach as your canvas and the world's largest beach club as your backdrop.",
        price: "IDR10.000.000",
        button: {
          text: "See Detail",
          link: "/beach-club/vip-private-bookings/wedding-at-atlas",
          dataLayer: {
            event: "contact_us_private_event",
            title: "WEDDING",
          },
        },
      },
      {
        title: "CORPORATE GATHERING",
        text: "Our exclusive service offers a professional oasis where business meets luxury, with cutting-edge facilities and personalized services. Blending productivity with the unparalleled beauty of Bali's beachfront sophistication.",
        price: "IDR10.000.000",
        button: {
          text: "Contact Us",
          link: "/beach-club/offers/hotel-partners/contact-us?no_hotel=1",
          dataLayer: {
            event: "contact_us_private_event",
            title: "VIP",
          },
        },
      },
      {
        title: "PRIVATE PARTY",
        text: "Transform our expansive beachfront or luxurious poolside into your personal playground, where every corner is infused with playful energy. From birthday, to bachelorette parties, you name it. Dive into the ultimate celebration, where your private occasion becomes an unforgettable tropical escapade.",
        price: "IDR10.000.000",
        button: {
          text: "Contact Us",
          link: "/beach-club/contact-us",
          dataLayer: {
            event: "contact_us_private_event",
            title: "BANQUET",
          },
        },
      },
      // {
      //   title: "CORPORATE",
      //   text: "Host impactful events fostering innovation and collaboration merge with a seaside relaxation",
      //   price: "IDR10.000.000",
      //   button: {
      //     text: "Contact Us",
      //     link: "/beach-club/contact-us",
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
          img: "/img/private-events/bg_wedding-4.jpg",
          imgOverlay: 0,
          label: "WEDDING AT ATLAS",
          variant: "basic",
          title: "WHERE LUXURY MEETS BEAUTY",
          text: "Our exquisite venues, created exclusively for intimate weddings, provide the perfect setting for your dream sunset nuptials.",
          buttons: [
            {
              text: "See Detail",
              link: {
                url: "/beach-club/vip-private-bookings/wedding-at-atlas",
              },
              dataLayer: {
                event: "see_detail_private_wedding",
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
      //   },
      //   {
      //     img: "/img/dummy/img_jesslyn.jpg",
      //     title: "Jesslyn, 27",
      //     text: "Bachelor Party",
      //   },
      //   {
      //     img: "/img/dummy/img_kevin.jpg",
      //     title: "Kevin, 24",
      //     text: "Wedding",
      //   },
      //   {
      //     img: "/img/dummy/img_michael.jpg",
      //     title: "Michael, 34",
      //     text: "Corporate Events",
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
                url: "/beach-club/contact-us",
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
