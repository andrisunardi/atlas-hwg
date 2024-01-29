export const homeBannerData = () => {
  const data = {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-home-cover",
      variant: "middle-center",
      showArrow: false,
      data: [
        {
          video: "/video/home/beach-club.mp4", // editable
          label: "Welcome to",
          variant: "basic",
          imgHeight: "h-vh-100",
          imgOverlay: 30,
          contentMaxWidth: "w-100",
          // revealEffect: true,
          titleLine1: "THE BIGGEST", // editable
          titleLine2: "BEACH CLUB", // editable
          titleLine3: "IN THE WORLD", // editable
          text: "", // editable
          buttons: [
            {
              text: "Reserve",
              link: {
                url: "https://reservation.atlasbeachfest.com/",
              },
              size: "lg",
              dataLayer: {
                event: "reserve",
                content_title: "reserve",
              },
            },
          ], // editable
        },
      ],
    },
    section_name: "banner",
  }

  return data
}

export const homeEventsData = (data: any) => {
  return {
    title: "Upcoming Events",
    button: {
      text: "View All",
      link: "/beach-club/events",
    },
    events: data.events,
  }
}

export const homeOffersData = () => {
  return {
    title: "Special Offers",
    button: {
      text: "View All",
      link: "/beach-club/offers",
    },
    list: [
      {
        img: "/img/offers/img-offers-1.jpg",
        title: "The Lost Blue Pearl",
        content: {
          date: "31 December 2023",
          place: "Atlas Super Club",
          price: "IDR1.000.000",
          numberPeople: "2 People",
          description: "Pre-order your floating feast now for IDR500K off!",
          tnc: [
            "Orders must be placed in advance.",
            "Default package will be for 2 pax for IDR 1,000,000 nett.",
            "Additional package is available for IDR 750,000 nett.",
            "Pre-order at least 30 days before your visit to get 500K off.",
            "Floating feast will be delivered to your table at requested time.",
          ],
          button: {
            label: "Book Now",
            link: "/beach-club/contact-us",
          },
        },
      },
      {
        img: "/img/offers/img-offers-2.jpg",
        title: "The Lost Blue Pearl",
        content: {
          date: "31 December 2023",
          place: "Atlas Super Club",
          price: "IDR1.000.000",
          numberPeople: "2 People",
          description: "Pre-order your floating feast now for IDR500K off!",
          tnc: [
            "Orders must be placed in advance.",
            "Default package will be for 2 pax for IDR 1,000,000 nett.",
            "Additional package is available for IDR 750,000 nett.",
            "Pre-order at least 30 days before your visit to get 500K off.",
            "Floating feast will be delivered to your table at requested time.",
          ],
        },
      },
      {
        img: "/img/offers/img-offers-3.jpg",
        title: "The Lost Blue Pearl",
        link: "/beach-club/offers/hotel-partners",
        content: {
          date: "31 December 2023",
          place: "Atlas Super Club",
          price: "IDR1.000.000",
          numberPeople: "2 People",
          description: "Pre-order your floating feast now for IDR500K off!",
          tnc: [
            "Orders must be placed in advance.",
            "Default package will be for 2 pax for IDR 1,000,000 nett.",
            "Additional package is available for IDR 750,000 nett.",
            "Pre-order at least 30 days before your visit to get 500K off.",
            "Floating feast will be delivered to your table at requested time.",
          ],
        },
      },
      {
        img: "/img/offers/img-offers-4.jpg",
        title: "The Lost Blue Pearl",
        content: {
          date: "31 December 2023",
          place: "Atlas Super Club",
          price: "IDR1.000.000",
          numberPeople: "2 People",
          description: "Pre-order your floating feast now for IDR500K off!",
          tnc: [
            "Orders must be placed in advance.",
            "Default package will be for 2 pax for IDR 1,000,000 nett.",
            "Additional package is available for IDR 750,000 nett.",
            "Pre-order at least 30 days before your visit to get 500K off.",
            "Floating feast will be delivered to your table at requested time.",
          ],
        },
      },
    ],
  }
}

export const homeRsvpData = (data: any) => {
  return {
    title: "Plan Your Visit",
    button: {
      url: "/beach-club/experience",
      text: "View All",
    },
    list: data.section,
    // list: [
    //   {
    //     title: "VVIP & VIP Sofa",
    //     img: "/img/home/rsvp/beach-club/vvip_vip-sofa.jpg",
    //     numberPeople: "8 - 12 Persons",
    //     price: "IDR6.000.000",
    //     description:
    //       "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
    //     inclusions: [
    //       "Public pool access",
    //       "Wi-Fi connection",
    //       "Free towel 4pcs",
    //     ],
    //     buttonText: "Reserve",
    //   },
    //   {
    //     title: "Ground Daybed",
    //     img: "/img/home/rsvp/beach-club/ground-daybed.jpg",
    //     numberPeople: "4 Persons",
    //     price: "IDR2.500.000",
    //     description:
    //       "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
    //     inclusions: [
    //       "Public pool access",
    //       "Wi-Fi connection",
    //       "Free towel 4pcs",
    //     ],
    //     buttonText: "Reserve",
    //   },
    //   {
    //     title: "Island daybed",
    //     img: "/img/home/rsvp/beach-club/island-daybed.jpg",
    //     numberPeople: "4 Persons",
    //     price: "IDR1.750.000",
    //     description:
    //       "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
    //     inclusions: [
    //       "Public pool access",
    //       "Wi-Fi connection",
    //       "Free towel 4pcs",
    //     ],
    //     buttonText: "Reserve",
    //   },
    //   {
    //     title: "Backstage Area",
    //     img: "/img/home/rsvp/beach-club/backstage-area.jpg",
    //     numberPeople: "20 Persons",
    //     price: "IDR9.000.000",
    //     description:
    //       "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
    //     inclusions: [
    //       "Public pool access",
    //       "Wi-Fi connection",
    //       "Free towel 4pcs",
    //     ],
    //     buttonText: "Reserve",
    //   },
    //   {
    //     title: "Lagoon Daybed",
    //     img: "/img/home/rsvp/beach-club/lagoon-daybed.jpg",
    //     numberPeople: "4 Persons",
    //     price: "IDR2.000.000",
    //     description:
    //       "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
    //     inclusions: [
    //       "Public pool access",
    //       "Wi-Fi connection",
    //       "Free towel 4pcs",
    //     ],
    //     buttonText: "Reserve",
    //   },
    //   {
    //     title: "Sliding Pool Daybed",
    //     img: "/img/home/rsvp/Sliding-Pool-Daybed.webp",
    //     numberPeople: "4 Persons",
    //     price: "IDR2.000.000",
    //     description:
    //       "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
    //     inclusions: [
    //       "Public pool access",
    //       "Wi-Fi connection",
    //       "Free towel 4pcs",
    //     ],
    //     buttonText: "Reserve",
    //   },
    // ],
  }
}

export const homeMapData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-about-360-map",
      variant: "middle-center",
      showArrow: false,
      data: [
        {
          img: "/img/about/bg_about-360-map.jpg",
          imgHeight: "h-350px h-md-400px",
          contentMaxWidth: "mw-md-550px",
          variant: "basic",
          imgOverlay: 10,
          label: "",
          titleLine1: "EXPERIENCE",
          titleLine2: "ATLAS BEACH FEST",
          text: "",
          buttons: [
            {
              text: "SEE 360° VIEW",
              link: {
                url: "https://360.atlasbeachfest.com/?_gl=1*eqrv1y*_ga*MTIwNjk2MzEwOC4xNjg3NTEwNjUw*_ga_1HE4F95LJY*MTY4OTIzMzI4NS44LjEuMTY4OTIzNDk0MS42MC4wLjA",
              },
              size: "lg",
              dataLayer: {
                event: "click_360view",
              },
            },
          ],
        },
      ],
    },
    section_name: "360_view",
  }
}
export const homeMenuData = () => {
  return {
    list: [
      {
        img: "/img/home/menu/menu-1.jpg",
        title: "Food",
        text: "Amazing Cuisine Selection",
        url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8001/FOOD.pdf",
      },
      {
        img: "https://menu.atlasbeachfest.com/images/thumbnail/beach-club/thumbnail-beverage.webp",
        title: "Beverage",
        text: "Amazing Cuisine Selection",
        url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8001/BEVERAGE.pdf",
      },
      {
        img: "/img/home/menu/menu-3.jpg",
        title: "Cigars",
        text: "exquisite collection of cigars",
        url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8001/CIGAR.pdf",
      },
    ],
  }
}

export const homeAccessData = () => {
  return {
    background: "/img/home/access/img_home-access-banner.jpg",
    label: "UNLIMITED ACCESS, NEVER ENDING FUN",
    title1: "VISIT ANY TIME",
    title2: "WITHOUT BOOKING",
    accessPrice: [
      {
        label: "GENERAL ADMISSION*",
        text: "IDR150.000",
      },
      {
        label: "FIRST DRINK CHARGE*",
        text: "IDR250.000",
      },
    ],
    notes: [
      "*Free entry for children under 120cm. Children are not allowed on the beach club area after 9 PM.",
      "**Includes a welcome drink (infused water), regular tumblr, brochure guide, and a redeemable for selected drink at Atlas Beach Club.",
    ],
  }
}

export const homeGalleryData = () => {
  return {
    title1: "LIFE IS BETTER",
    title2: "AT ATLAS",
    text: "Discover Bali's beachfront gem, Atlas Beach Club. Your tropical paradise awaits!",
    url: "https://www.instagram.com/atlasbeachfest/",
    gallery: [
      "/img/home/gallery/img_home-gallery-1.jpg",
      "/img/home/gallery/img_home-gallery-2.jpg",
      "/img/home/gallery/img_home-gallery-3.jpg",
      "/img/home/gallery/img_home-gallery-4.jpg",
      "/img/home/gallery/img_home-gallery-1.jpg",
      "/img/home/gallery/img_home-gallery-2.jpg",
      "/img/home/gallery/img_home-gallery-3.jpg",
      "/img/home/gallery/img_home-gallery-4.jpg",
    ],
  }
}
