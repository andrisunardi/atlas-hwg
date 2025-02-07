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
          videoType: "video/webm",
          img:
            data.image_url || "/img/landing/img_landing-banner-super-club.jpg",
          label: data.title,
          variant: "basic",
          imgHeight: "h-vh-100",
          imgOverlay: 30,
          contentMaxWidth: "w-100",
          // revealEffect: true,
          logo: data.logo,
          titleLine1: data.headlines ? data.headlines[0] : "",
          titleLine2: data.headlines ? data.headlines[1] : "",
          titleLine3: data.headlines ? data.headlines[2] : "",
          text: "", // editable
          buttons: [
            {
              text: "Reserve",
              link: {
                url: "/super-club/reservation",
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
      link: "/super-club/events",
    },
    events: data,
  }
}

export const homeOffersData = (data: any) => {
  return {
    title: "Special Offers",
    button: {
      text: "View All",
      link: "/super-club/offers",
    },
    list: data,
  }
}

export const homeRsvpData = (data: any) => {
  return {
    title: "BOOK YOUR TABLE AND MORE",
    text: "Help us help you save a spot for the best night of your life.",
    button: {
      url: "/super-club/sofa",
      text: "View All",
    },
    list: data,
    // list: [
    //   {
    //     title: "VIP Sofa",
    //     img: "/img/home/rsvp/VIP-Sofa-min.jpeg",
    //     capacity: "5 - 12 Persons",
    //     price: "IDR7.500.000",
    //   },
    //   {
    //     title: "1st Floor Sofa",
    //     img: "/img/home/rsvp/1st-floor-sofa.jpeg",
    //     capacity: "4 - 8 Persons",
    //     price: "IDR6.000.000",
    //   },
    //   {
    //     title: "2nd Floor Sofa",
    //     img: "/img/home/rsvp/2nd-floor-sofa.jpeg",
    //     capacity: "8 Persons",
    //     price: "IDR5.000.000",
    //   },
    // ],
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
          contentMaxWidth: "mw-md-600px",
          variant: "basic",
          imgOverlay: 10,
          label: "",
          titleLine1: "EXPERIENCE",
          titleLine2: "ATLAS SUPER CLUB",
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

export const homeMenuData = (data: any) => {
  return {
    list: data,
    // list: [
    //   {
    //     img: "/img/home/menu/menu-super-1.jpg",
    //     title: "Food",
    //     text: "CURATED DELICACIES, EXPERTLY PREPARED",
    //     url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8009/FOOD.pdf",
    //   },
    //   {
    //     img: "https://menu.atlasbeachfest.com/images/thumbnail/night-club/thumbnail-beverage.webp",
    //     title: "Beverages",
    //     text: "CURATED DELICACIES, EXPERTLY PREPARED",
    //     url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8009/BEVERAGE.pdf",
    //   },
    //   {
    //     img: "/img/home/menu/menu-super-2.jpg",
    //     title: "Shisha",
    //     text: "SILKY SMOOTH PUFFS",
    //     url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/menu/8009/SHISHA.pdf",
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
