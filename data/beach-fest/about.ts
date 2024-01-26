export const aboutBannerData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-home-cover",
      variant: "middle-center",
      showArrow: true,
      data: [
        {
          breadcrumb: "/about",
          img: "/img/home/about/Atlas-Beach-Fest.jpg",
          imgMd: "/img/home/about/Atlas-Beach-Fest.jpg",
          imgHeight: "h-vh-100",
          contentMaxWidth: "w-100",
          imgOverlay: 20,
          variant: "basic",
          titleLine1: "TAKE A BREAK",
          titleLine2: "FROM THE ORDINARY",
          label: "",
          text: "FIND MULTIPLE WONDERS IN A SINGLE JOURNEY",
          textClassName: "text-white",
        },
      ],
    },
    section_name: "banner",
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
  return [
    "/img/home/gallery/img_home-gallery-1.jpg",
    "/img/home/gallery/img_home-gallery-4.jpg",
    "/img/home/gallery/gallery-super-3.jpg",
    "/img/about/bg_about-experiences-view.jpg",
    "/img/home/gallery/gallery-super-3.jpg",
    "/img/home/gallery/img_home-gallery-4.jpg",
    "/img/home/gallery/img_home-gallery-1.jpg",
  ]
}

export const aboutExperienceData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-about-experience-view",
      variant: "bottom-left",
      showArrow: false,
      // revealEffect: true,
      data: [
        {
          img: "/img/about/bg_about-experiences-view.jpg",
          label: "",
          imgHeight: "h-750px",
          // revealEffect: true,
          contentMaxWidth: "w-md-650px",
          variant: "basic",
          imgOverlay: 10,
          titleLine1: "Stunning views.",
          titleLine2: "Unbeatable deals.",
          titleLine3: "World-class services.",
          text: "A nook of paradise of foods, beverages, and 24/7 experiences in the Island of Gods.",
        },
      ],
    },
    section_name: "experience_view",
  }
}

export const about360MapData = () => {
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
          contentMaxWidth: "mw-md-550px",
          variant: "basic",
          imgOverlay: 10,
          label: "",
          titleLine1: "EXPERIENCE",
          titleLine2: "ATLAS BEACH FEST",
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

export const aboutBeachClubNightClubData = () => {
  return {
    section_component: "SectionGeneral",
    type: "two-column-grid",
    args: {
      sectionName: "sc-home-two-column",
      title: "Two Column Grid",
      text: "This is an example of a two-column grid component",
      data: [
        {
          img: "/img/about/img_about-card-col-1.jpg",
          imgRatio: "r-3-2",
          variant: "overlay",
          label: "EXPERIENCE ATLAS BEACH CLUB",
          title: "CALMING POOLSIDE BY DAY",
          text: "Silence heals. Escape the hustle and bustle of your daily life in our sanctuary of a beach club.",
          link: "/beach-club/experience",
        },
        {
          img: "/img/about/img_about-card-col-2.jpg",
          imgRatio: "r-3-2",
          label: "EXPERIENCE ATLAS SUPER CLUB",
          title: "ELECTRIC DANCEFLOOR BY NIGHT",
          text: "You are the party. Immerse yourself in our atmospheric night club.",
          link: "/super-club/experience",
        },
      ],
    },
    section_name: "experience_of_beach_club_&_night_club",
  }
}

export const aboutCollaborateData = () => {
  return {
    section_component: "SectionGeneral",
    type: "three-column-grid-image",
    args: {
      sectionName: "sc-about-collaborate",
      label: "COLLABORATIVE",
      title: "BE A PART OF THE PARTY",
      text: "",
      cardPerView: "3",
      fullWidth: false,
      imgRatio: "r-1-1",
      cardVariant: "overlay",
      data: [
        {
          img: "/img/about/img_about-collaborate-1.jpg",
          title: "BECOME A PARTNER",
          text: "Catch the wave of success together, shall we?",
          button: {
            text: "PARNERSHIP",
            link: "/partnership",
          },
        },
        {
          img: "/img/about/img_about-collaborate-2.jpg",
          title: "WORK WITH ATLAS",
          text: "Join a team that shares mutual passion for hospitality",
          button: {
            text: "HWG CAREER",
            link: "/",
          },
        },
        {
          img: "/img/about/img_about-collaborate-3.jpg",
          title: "CONTACT US",
          text: "We’re always open for new opportunities!",
          button: {
            text: "REACH US OUT",
            link: "/contact-us",
            dataLayer: {
              event: "contact_us",
            },
          },
        },
      ],
    },
    section_name: "collaborate",
  }
}
