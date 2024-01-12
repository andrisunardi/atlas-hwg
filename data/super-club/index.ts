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
          video: "/video/home/video_home-cover-2.mp4", // editable
          label: "Welcome To",
          variant: "basic",
          imgHeight: "h-vh-100",
          imgOverlay: 30,
          contentMaxWidth: "w-100",
          // revealEffect: true,
          titleLine1: "THE BIGGEST", // editable
          titleLine2: "Super Club", // editable
          titleLine3: "IN BALI",
          text: "", // editable
          buttons: [
            {
              text: "Reserve",
              link: {
                url: "/reservation",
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
      link: "/super-club/events",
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
        img: "/img/home/img_home-event-7.jpg",
        title: "TYGA",
        label: "SAT, 16 DEC 2023",
        theme: "light",
        link: "https://reservation.atlasbeachfest.com/events/5101/nina-kraviz-2024-01-04-at-atlas-beach-fest",
      },
      {
        img: "/img/home/img_home-event-8.jpg",
        title: "ZEDD",
        label: "SAT, 20 DEC 2023",
        theme: "light",
        link: "https://reservation.atlasbeachfest.com/events/5101/nina-kraviz-2024-01-04-at-atlas-beach-fest",
      },
    ],
  }
}

export const homeRsvpData = () => {
  return {
    rsvp: [
      {
        title: "BOOK YOUR TABLE AND MORE",
        text: "Help us help you save a spot for the best night of your life.",
        button: {
          url: "/super-club/experience",
          text: "View All",
        },
        // category: "Atlas Super Club",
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

export const homeMapData = () => {
  const data = {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-about-360-map",
      variant: "middle-center",
      showArrow: false,
      data: [
        {
          img: "/img/about/super-club/img_about-360-super.jpg",
          imgHeight: "h-350px h-md-400px",
          contentMaxWidth: "mw-md-550px",
          variant: "basic",
          imgOverlay: 10,
          label: "",
          title: "EXPERIENCE ATLAS NIGHT CLUB",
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
  return data
}

export const homeMenuData = () => {
  return {
    // button: {
    //   title: "View All",
    //   link: "hhttps://menu.atlasbeachfest.com/wsuperclub",
    // },
    list: [
      {
        img: "/img/home/menu/menu-super-1.jpg",
        title: "Food",
        text: "CURATED DELICACIES, EXPERTLY PREPARED",
        url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8009/FOOD.pdf",
      },
      {
        img: "https://menu.atlasbeachfest.com/images/thumbnail/night-club/thumbnail-beverage.webp",
        title: "Beverages",
        text: "CURATED DELICACIES, EXPERTLY PREPARED",
        url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8009/BEVERAGE.pdf",
      },
      {
        img: "/img/home/menu/menu-super-2.jpg",
        title: "Shisha",
        text: "SILKY SMOOTH PUFFS",
        url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8009/SHISHA.pdf",
      },
    ],
  }
}

export const homeAccessData = () => {
  return {
    background: "/img/home/access/img_home-access-banner-super.jpg",
    label: "JOIN THE EXCITEMENT",
    title1: "BEAT ALONG WITH",
    title2: "THE HEART OF THE NIGHT",
    accessPrice: [
      {
        label: "SUNDAY TO THURSDAY",
        text: "IDR200.000",
      },
      {
        label: "FRIDAY TO SATURDAY",
        text: "IDR250.000",
      },
    ],
    notes: [
      "General admission fee applies for men, which includes a redeemable voucher",
      "for a selected drink at Atlas Super Club. Free entry for women.",
    ],
  }
}

export const homeGalleryData = () => {
  return {
    title1: "NEVER STOP",
    title2: "CELEBRATING",
    url: "https://www.instagram.com/atlassuperclub/",
    gallery: [
      "/img/home/gallery/gallery-super-1.jpg",
      "/img/home/gallery/gallery-super-2.jpg",
      "/img/home/gallery/gallery-super-3.jpg",
      "/img/home/gallery/gallery-super-4.jpg",
      "/img/home/gallery/gallery-super-1.jpg",
      "/img/home/gallery/gallery-super-2.jpg",
      "/img/home/gallery/gallery-super-3.jpg",
      "/img/home/gallery/gallery-super-4.jpg",
    ],
  }
}
