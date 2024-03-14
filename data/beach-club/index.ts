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
          img: "/img/home/img_home-video.jpg",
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

export const homeOffersData = (data: any) => {
  return {
    title: "Special Offers",
    button: {
      text: "View All",
      link: "/beach-club/offers",
    },
    list: data.offers,
    // list: [
    //   {
    //     img: "/img/offers/img-offers-1.jpg",
    //     title: "50% OFF FOR 3 MONTHS IN ADVANCE RSVP",
    //     content: {
    //       date: "",
    //       place: "",
    //       price: "",
    //       numberPeople: "",
    //       description:
    //         "Book earlier, save later! Plan your trip ahead to get a crazy deal of our facilities, including VIP Sofa and Daybed experience.",
    //       tnc: [
    //         "Valid for regular days only. Not valid for event days.",
    //         "Get Discount 10% MC Sofa/Daybed/Lagoon 1 month before",
    //         "Get Discount 30% MC Sofa/Daybed/Lagoon 2 month before",
    //         "Get Discount 50% MC Sofa/Daybed/Lagoon 3 month before",
    //         "Booking via Email or Whatsapp Customer Service",
    //         "Full payment in advance and cannot be refundable and non cancellation",
    //         "Pax depends on booking area",
    //         "Theres no time limit to arrive/check-in, and no late check-in policy",
    //         "No time limit to stay at the beach club",
    //         "Rescheduling is only allowed for certain situations by providing evidence, and only allowed to reschedule to a date after the original reservation date",
    //       ],
    //       button: {
    //         label: "Book Now",
    //         link: "/beach-club/contact-us",
    //       },
    //     },
    //   },

    //   {
    //     img: "/img/offers/img-offers-2.jpg",
    //     title: "SIP & DIP",
    //     content: {
    //       date: "",
    //       place: "",
    //       price: "",
    //       numberPeople: "",
    //       description:
    //         "Everyday is a celebration at our beach club! Join us for Happy Hour from 10 AM to 5 PM and let the good times roll with refreshing drinks and beachfront vibes. Sip, relax, and soak up the joy – your daily dose of happiness awaits!",
    //       tnc: [
    //         "Valid for regular days only. Not valid for event days.",
    //         "Promo Available from 10am - 5pm everyday",
    //         "Promo unavailable for selected Special events date",
    //         "Spirit Bottle and house pour liquor Promotion already included with mixers",
    //         "Price is excluded with goverment tax and service tax",
    //         "FlyHWG apps member discount is not applicable for this promotion",
    //       ],
    //     },
    //   },
    //   {
    //     img: "/img/offers/img-offers-3.jpg",
    //     title: "The Lost Blue Pearl",
    //     link: "/beach-club/offers/hotel-partners",
    //   },
    //   {
    //     img: "/img/home/offers/home-offer-1-new.jpg",
    //     title: "ATLAS NYE 2024 MEGA EARLY BIRD",
    //     content: {
    //       date: "",
    //       place: "",
    //       price: "",
    //       numberPeople: "",
    //       description:
    //         "Here is a chance for you get a Mega Early Bird Price with only IDR 1 million. Dedicated to our beloved festival crowd with General Admission ticket (standing, with no seat).\n\n We will announce the headliner in August 2024. Come spend your NYE not only with the best, but the biggest beach club in the world.",
    //       tnc: [
    //         "This price is valid only until 31 August 2024.",
    //         "⁠This price is applied for General Admission ticket only (standing, with no seat).",
    //         "⁠This price cannot be applied for daybed and/or sofa.",
    //         "⁠100% refund is available until 31 August 2024.",
    //         "⁠There will be limited quota of the tickets. So make sure to grab it fast!",
    //         "Transaction will only be valid through Atlas official account on Megatix.",
    //       ],
    //     },
    //   },
    // ],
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
