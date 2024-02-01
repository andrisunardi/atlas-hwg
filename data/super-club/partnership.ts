export const partnershipBannerData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-privateevents-banner",
      variant: "bottom-left",
      showArrow: true,
      data: [
        {
          breadcrumb: "/partnership",
          img: "/img/partnership/img_partnership-banner-super.jpg",
          imgOverlay: "10",
          label: "",
          imgHeight: "h-500px",
          variant: "basic",
          titleLine1: "BECOME",
          titleLine2: "OUR PARTNER",
          contentMaxWidth: "mw-md-100",
          text: "live up your special moments THROUGH EXCEPTIONAL EXPERIENCE",
        },
      ],
    },
    section_name: "banner",
  }
}

export const partnershipCollaborateData = () => {
  return {
    section_component: "SectionGeneral",
    type: "three-column-grid-image",
    args: {
      sectionName: "sc-about-collaborate",
      label: "COLLABORATE",
      title: "UNLOCK BOUNDLESS OPPORTUNITIES",
      text: "",
      cardPerView: "3",
      fullWidth: false,
      imgRatio: "r-1-1",
      cardVariant: "overlay",
      data: [
        {
          img: "/img/partnership/img_partnership-super-1.jpg",
          title: "BRAND PLACEMENT",
        },
        {
          img: "/img/partnership/img_partnership-super-2.jpg",
          title: "EVENT",
        },
        {
          img: "/img/partnership/img_partnership-super-3.jpg",
          title: "MEDIA PARTNERSHIPS",
        },
      ],
    },
    section_name: "collaborate",
  }
}

export const partnershipContactData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-privateevents-contact",
      variant: "middle-center",
      showArrow: false,
      data: [
        {
          imgMd: "/img/dummy/bg_private-events-contact.jpg",
          img: "/img/dummy/bg_private-events-contact-mobile.jpg",
          imgHeight: "h-350px h-md-300px",
          label: "",
          variant: "basic",
          title: "READY TO CELEBRATE WITH US?",
          text: "Grab new opportunities today and surf towards success together",
          buttons: [
            {
              text: "Contact Us",
              link: {
                url: "/super-club/contact-us",
              },
              size: "lg",
              dataLayer: {
                event: "contact_us",
              },
            },
          ],
        },
      ],
    },
    section_name: "contact",
  }
}
