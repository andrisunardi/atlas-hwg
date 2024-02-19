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
          img: "/img/about/super-club/img_about-cover.jpg",
          imgHeight: "h-vh-100",
          contentMaxWidth: "w-100",
          imgOverlay: 20,
          variant: "basic",
          titleLine1: "NEXT LEVEL NIGHTCLUB",
          titleLine2: "EXPERIENCE",
          label: "EXPERIENCE ATLAS SUPER CLUB",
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
    text: "A true nightclub is more than just lights and sounds. Atlas Super Club’s massive laser show, detailed aesthetic theming, immersive lighting, and gigantic visual wall are all supported by the only kinetics technology rigging display in bali.",
  }
}

export const aboutEntertainmentData = () => {
  return {
    titleLine1: "BIGGEST NIGHT CLUB",
    titleLine2: "IN BALI",
  }
}

export const aboutGalleryData = () => {
  return {
    titleLine1: "PERFECT BEATS.",
    titleLine2: "LIVELY CROWDS.",
    titleLine3: "STORIES THAT LAST.",
    text: "Double the fun. Atlas delivers a night to remember.",
    gallery: [
      "/img/home/gallery/gallery-super-4.jpg",
      "/img/home/gallery/gallery-super-1.jpg",
      "/img/home/gallery/gallery-super-3.jpg",
      "/img/about/super-club/img_about-usp.jpg",
      "/img/private-events/super-club/img_private-events-contact.jpg",
      "/img/about/super-club/img_about-collaborate-2.jpg",
      "/img/home/gallery/gallery-super-2.jpg",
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
          img: "/img/about/super-club/img_about-experience-super.jpg",
          label: "",
          imgHeight: "h-750px",
          contentMaxWidth: "w-md-650px",
          variant: "basic",
          imgOverlay: 30,
          titleLine1: "PERFECT BEATS.",
          titleLine2: "LIVELY CROWDS.",
          titleLine3: "STORIES THAT LAST.",
          text: "Double the fun. Atlas delivers a night to remember.",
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

export const aboutCollaborateData = () => {
  const data = {
    section_component: "SectionGeneral",
    type: "three-column-grid-image",
    args: {
      sectionName: "sc-about-collaborate",
      label: "",
      title: "FUN-O-METER THROUGH THE ROOF",
      text: "Bigger. Better. Shinier.",
      cardPerView: "3",
      fullWidth: false,
      imgRatio: "r-1-1",
      cardVariant: "overlay",
      data: [
        {
          img: "/img/about/super-club/img_about-collaborate-1.jpg",
          title: "MASSIVE PARTY HALL",
          text: "",
        },
        {
          img: "/img/about/super-club/img_about-collaborate-2.jpg",
          title: "DAZZLING DISCO LIGHTS",
          text: "",
        },
        {
          img: "/img/about/super-club/img_about-collaborate-3.jpg",
          title: "OUTSTANDING LINEUPS",
          text: "",
        },
      ],
    },
    section_name: "collaborate",
  }
  return data
}
