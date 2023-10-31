export const homeBannerData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-home-cover",
      variant: "middle-center",
      showArrow: false,
      data: [
        {
          video: "/video/home/video_home-cover-2.mp4", // editable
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
