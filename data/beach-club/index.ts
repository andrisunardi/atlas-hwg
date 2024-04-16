export const homeBannerData = (data: any) => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-home-cover",
      variant: "middle-center",
      showArrow: false,
      data: [
        {
          video: data.video_url, // editable
          img: data.image_url || "/img/home/img_home-video.jpg",
          label: data.title,
          variant: "basic",
          imgHeight: "h-vh-100",
          imgOverlay: 30,
          contentMaxWidth: "w-100",
          // revealEffect: true,
          titleLine1: data.headlines ? data.headlines[0] : "",
          titleLine2: data.headlines ? data.headlines[1] : "",
          titleLine3: data.headlines ? data.headlines[2] : "",
          text: "",
          buttons: [
            {
              text: "Reserve",
              link: {
                url: "/beach-club/reservation",
              },
              size: "lg",
              dataLayer: {
                event: "reserve",
                content_title: "reserve",
              },
              click: () => {
                localStorage.setItem("item_reserve", "reserve")
                localStorage.setItem("item_name", "Reserve")
              },
            },
          ], // editable
        },
      ],
    },
    section_name: "banner",
  }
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

export const homeOffersData = (data: any) => {
  return {
    title: "Special Offers",
    button: {
      text: "View All",
      link: "/beach-club/offers",
    },
    list: data.offers,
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
          contentMaxWidth: "mw-md-600px",
          variant: "basic",
          imgOverlay: 10,
          label: "",
          titleLine1: "EXPERIENCE",
          titleLine2: "ATLAS BEACH CLUB",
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
export const homeMenuData = (data: any) => {
  return {
    list: data.menuFeatured,
    // list: [
    //   {
    //     img: "/img/menu/beach-club-food.jpg",
    //     title: "Food",
    //     text: "Amazing Cuisine Selection",
    //     url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8001/FOOD.pdf",
    //   },
    //   {
    //     img: "/img/menu/beach-club-beverages.jpg",
    //     title: "Beverage",
    //     text: "Amazing Cuisine Selection",
    //     url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8001/BEVERAGE.pdf",
    //   },
    //   {
    //     img: "/img/menu/beach-club-cigar.jpg",
    //     title: "Cigars",
    //     text: "exquisite collection of cigars",
    //     url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8001/CIGAR.pdf",
    //   },
    // ],
  }
}

export const homeAccessData = (data: any) => {
  return {
    background: data.banner_url, // "/img/home/access/img_home-access-banner.jpg",
    label: data.sub_title, //"UNLIMITED ACCESS, NEVER ENDING FUN",
    title1: data.title, // "VISIT ANY TIME",
    title2: "", // "WITHOUT BOOKING",
    accessPrice: [
      {
        label: data.name_weekday, // "ONE DAY PASS",
        text: data.price_weekday, // "IDR150.000",
      },
      {
        label: data.name_weekend, // "ONE DAY PASS",
        text: data.price_weekend, // "IDR150.000",
      },
    ],
    notes: data.description,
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
