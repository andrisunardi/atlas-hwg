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
          img: "/img/home/about/Atlas-Beach-Fest.jpg",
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

  return data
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
          contentMaxWidth: "mw-md-550px",
          variant: "basic",
          imgOverlay: 10,
          label: "",
          title: "EXPERIENCE ATLAS BEACH FEST ",
          text: "",
          buttons: [
            {
              text: "SEE 360° VIEW",
              link: {
                url: "https://reservation.atlasbeachfest.com/",
              },
              size: "lg",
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
        },
        {
          img: "/img/about/img_about-collaborate-2.jpg",
          title: "WORK WITH ATLAS",
          text: "Join a team that shares mutual passion for hospitality",
        },
        {
          img: "/img/about/img_about-collaborate-1.jpg",
          title: "CONTACT US",
          text: "We’re always open for new opportunities!",
        },
      ],
    },
    section_name: "collaborate",
  }
  return data
}
