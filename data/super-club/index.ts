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
          label: "",
          variant: "basic",
          imgHeight: "h-vh-100",
          imgOverlay: 30,
          contentMaxWidth: "w-100",
          // revealEffect: true,
          titleLine1: "THE BEST DAY", // editable
          titleLine2: "OF YOUR LIFE.", // editable
          text: "<p>Start your journey of multiple wonders in <br class='d-lg-none' /> the biggest beach club in the world.</p> ", // editable
          buttons: [
            {
              text: "Reserve",
              link: {
                url: "https://reservation.atlasbeachfest.com/",
              },
              size: "lg",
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
      link: "https://reservation.atlasbeachfest.com/events?_gl=1*135bohl*_ga*MTIwNjk2MzEwOC4xNjg3NTEwNjUw*_ga_1HE4F95LJY*MTY4OTIzMzI4NS44LjEuMTY4OTIzNDAzNy4yOC4wLjA",
    },
    events: data.events,
  }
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
        category: "Atlas Night Club",
        list: [
          {
            title: "VIP Sofa",
            img: "/img/home/rsvp/VIP-Sofa-min.jpeg",
            capacity: "5 - 12 Persons",
            price: "IDR7.500.000",
          },
          {
            title: "1st Floor Sofa",
            img: "/img/home/rsvp/1st-floor-sofa.jpeg",
            capacity: "4 - 8 Persons",
            price: "IDR6.000.000",
          },
          {
            title: "2nd Floor Sofa",
            img: "/img/home/rsvp/2nd-floor-sofa.jpeg",
            capacity: "8 Persons",
            price: "IDR5.000.000",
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
