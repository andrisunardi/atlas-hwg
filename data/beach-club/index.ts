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
          video: "/video/home/video_home-cover.mp4", // editable
          label: "Welcome to",
          variant: "basic",
          imgHeight: "h-vh-100",
          imgOverlay: 30,
          contentMaxWidth: "w-100",
          revealEffect: true,
          titleLine1: "THE BIGGEST", // editable
          titleLine2: "BEACH CLUB", // editable
          titleLine3: "IN THE WORLD", // editable
          text: "", // editable
          buttons: [], // editable
        },
      ],
    },
    section_name: "banner",
  }

  return data
}

export const homeOffersData = () => {
  return [
    "/img/home/img_home-offer.jpg",
    "/img/home/img_home-offer-2.jpg",
    "/img/home/img_home-offer-3.jpg",
    "/img/home/img_home-offer-4.jpg",
  ]
}

export const homeRsvpData = () => {
  return {
    title: "Daybeds, sofas, and venues.",
    text: "Book ahead to save. Price shown is for non-event days. Payment is 100% included as credits for your purchases while you visit.",
    buttonLeft: {
      url: "https://reservation.atlasbeachfest.com/",
      text: "Reserve",
    },
    buttonRight: {
      url: "https://atlasbeachfest.com/beach-club/",
      text: "View All",
    },
    rsvp: [
      {
        category: "Atlas Beach Club",
        list: [
          {
            title: "VVIP & VIP Sofa",
            img: "/img/home/rsvp/VIP-VVIP.jpg",
            capacity: "8 - 12 Persons",
            price: "IDR6.000.000",
          },
          {
            title: "Ground Daybed",
            img: "/img/home/rsvp/ground-daybed.jpg",
            capacity: "4 Persons",
            price: "IDR2.500.000",
          },
          {
            title: "Island daybed",
            img: "/img/home/rsvp/Island-Daybed.webp",
            capacity: "4 Persons",
            price: "IDR1.750.000",
          },
          {
            title: "Backstage Area",
            img: "/img/home/rsvp/Backstage-Area.webp",
            capacity: "20 Persons",
            price: "IDR9.000.000",
          },
          {
            title: "Lagoon Daybed",
            img: "/img/home/rsvp/lagoon-daybed.jpg",
            capacity: "4 Persons",
            price: "IDR2.000.000",
          },
          {
            title: "Sliding Pool Daybed",
            img: "/img/home/rsvp/Sliding-Pool-Daybed.webp",
            capacity: "4 Persons",
            price: "IDR2.000.000",
          },
        ],
      },
    ],
  }
}

export const homeMenuData = () => {
  return {
    list: [
      {
        img: "/img/home/menu/menu-1.jpg",
        title: "Food & Beverages",
        text: "Amazing Cuisine Selection",
        url: "",
      },
      {
        img: "/img/home/menu/menu-1.jpg",
        title: "Food & Beverages",
        text: "Amazing Cuisine Selection",
        url: "",
      },
      {
        img: "/img/home/menu/menu-1.jpg",
        title: "Food & Beverages",
        text: "Amazing Cuisine Selection",
        url: "",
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
