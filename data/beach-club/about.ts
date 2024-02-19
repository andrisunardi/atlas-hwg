export const aboutBannerData = () => {
  const data = {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-home-cover",
      variant: "middle-center",
      showArrow: true,
      data: [
        {
          breadcrumb: "/about",
          img: "/img/about/beach-club/img_about-cover.jpg",
          imgHeight: "h-vh-100",
          contentMaxWidth: "w-100",
          imgOverlay: 20,
          variant: "basic",
          titleLine1: "ONE DESTINATION",
          titleLine2: "FOR EVERYONE",
          label: "EXPERIENCE ATLAS BEACH CLUB",
          text: "",
          textClassName: "text-white",
        },
      ],
    },
    section_name: "banner",
  }

  return data
}

export const aboutDescriptionData = () => {
  return {
    text: "Spread across 2.9 hectares of coastal paradise, Atlas is the biggest beach club in the world. Providing an immersive island experience and delicate service - all while offering world-class entertainment and events, as well as daily authentic cultural performances. Diversity thrives in every corner by consistently celebrating the local and global traditions.",
  }
}

export const aboutEntertainmentData = () => {
  return {
    titleLine1: "MOST HYPED",
    titleLine2: "ENTERTAINMENT",
    titleLine3: "DESTINATION",
  }
}

export const aboutGalleryData = () => {
  return {
    titleLine1: "Stunning views.",
    titleLine2: "Unbeatable deals.",
    titleLine3: "World-class services.",
    text: "A nook of paradise of foods, beverages, and 24/7 experiences in the Island of Gods.",
    gallery: [
      "/img/home/gallery/img_home-gallery-4.jpg",
      "/img/about/beach-club/img_about-carousel-1.jpg",
      "/img/about/beach-club/img_about-carousel-2.jpg",
      "/img/about/beach-club/img_about-usp.jpg",
      "/img/about/beach-club/img_about-carousel-3.jpg",
      "/img/about/beach-club/img_about-carousel-4.jpg",
      "/img/home/gallery/img_home-gallery-3.jpg",
    ],
  }
}

export const aboutExperienceData = () => {
  const data = {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-about-experience-view",
      variant: "bottom-left",
      showArrow: false,
      data: [
        {
          img: "/img/about/bg_about-experiences-view.jpg",
          label: "",
          imgHeight: "h-750px",
          contentMaxWidth: "w-md-650px",
          variant: "basic",
          imgOverlay: 30,
          title: "Stunning views. Unbeatable deals. World-class services.",
          text: "A nook of paradise of foods, beverages, and 24/7 experiences in the Island of Gods.",
        },
      ],
    },
    section_name: "experience_view",
  }

  return data
}

export const about360MapData = () => {
  const data = {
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
  return data
}

export const aboutCollaborateData = () => {
  return {
    section_component: "SectionGeneral",
    type: "three-column-grid-image",
    args: {
      sectionName: "sc-about-collaborate",
      label: "",
      title: "NEVER SETTLE FOR LESS",
      text: "Bigger. Better. Longer.",
      cardPerView: "3",
      fullWidth: false,
      imgRatio: "r-1-1",
      cardVariant: "overlay",
      data: [
        {
          img: "/img/about/beach-club/img_about-collaborate.jpg",
          title: "LONGEST BEACH BAR",
          text: "IN ASIA",
        },
        {
          img: "/img/about/beach-club/img_about-collaborate-2.jpg",
          title: "LONGEST POOL SIDE",
          text: "IN SOUTHEAST ASIA",
        },
        {
          img: "/img/about/beach-club/img_about-collaborate-3.jpg",
          title: "BIGGEST BEACH CLUB",
          text: "IN THE WORLD",
        },
      ],
    },
    section_name: "collaborate",
  }
}
