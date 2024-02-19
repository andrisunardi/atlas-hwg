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
}

export const homeEventsData = (data: any) => {
  return {
    title: "Upcoming Events",
    button: {
      text: "View All",
      link: "/events",
    },
    // events: data.events,
    events: [
      {
        img: "/img/home/img_home-event-1.jpg",
        title: "Peggy Gou",
        label: "SAT, 6 DEC 2023",
        theme: "light",
        link: "https://reservation.atlasbeachfest.com/events/5101/nina-kraviz-2024-01-04-at-atlas-beach-fest",
      },
      {
        img: "/img/home/img_home-event-5.jpg",
        title: "ALAN WALKER",
        label: "SAT, 12 DEC 2023",
        theme: "light",
        link: "https://reservation.atlasbeachfest.com/events/5101/nina-kraviz-2024-01-04-at-atlas-beach-fest",
      },
      {
        img: "/img/home/img_home-event-6.jpg",
        title: "R3HAB",
        label: "SAT, 16 DEC 2023",
        theme: "light",
        link: "https://reservation.atlasbeachfest.com/events/5101/nina-kraviz-2024-01-04-at-atlas-beach-fest",
      },
      {
        img: "/img/home/img_home-event-4.jpg",
        title: "SNAKEHIPS",
        label: "SAT, 20 DEC 2023",
        theme: "light",
        link: "https://reservation.atlasbeachfest.com/events/5101/nina-kraviz-2024-01-04-at-atlas-beach-fest",
      },
    ],
  }
}

export const homeOffersData = () => {
  return {
    title: "Special Offers",
    button: {
      text: "View All",
      link: "/offers",
    },
    list: [
      {
        img: "/img/home/offers/home-offer-new.jpg",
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
        img: "/img/home/offers/home-offer-2.webp",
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
        img: "/img/home/offers/home-offer-3.webp",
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
        img: "/img/home/offers/home-offer-4.webp",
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

export const homeRsvpData = () => {
  return {
    rsvp: [
      {
        title: "Daybeds, sofas, and venues.",
        text: "Book ahead to save. Price shown is for non-event days. Payment is 100% included as credits for your purchases while you visit.",
        buttonLeft: {
          url: "https://reservation.atlasbeachfest.com/",
          text: "Reserve",
        },
        buttonRight: {
          url: "/beach-club/experience",
          text: "View All",
        },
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
        title: "Daybeds, sofas, and venues. 2",
        text: "Book ahead to save. Price shown is for non-event days. Payment is 100% included as credits for your purchases while you visit. 2",
        buttonLeft: {
          url: "https://reservation.atlasbeachfest.com/",
          text: "Reserve 2",
        },
        buttonRight: {
          url: "/super-club/experience",
          text: "View All 2",
        },
        category: "Atlas Super Club",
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
