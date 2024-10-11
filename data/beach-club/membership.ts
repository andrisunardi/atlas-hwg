export const membershipBannerData = (data: any) => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-whatson-banner",
      variant: "bottom-left",
      showArrow: false,
      data: [
        {
          breadcrumb: "/membership",
          img: "/img/dummy/bg_membership.jpg",
          label: "",
          imgHeight: "h-500px",
          variant: "basic",
          imgOverlay: "0",
          title: "ATLAS MEMBERSHIPS",
          text: "Embrace Exclusive Access with Our Beach Club Membership!",
          button: {
            variant: "link",
            text: "Membership Benefit",
          },
        },
      ],
    },
    section_name: "banner",
  }
}

export const membershipContactData = () => {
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
          contentMaxWidth: "w-md-800px",
          variant: "basic",
          title: "HAVE QUESTIONS? REACH OUT & JOIN THE CLUB!",
          text: "Got questions? Contact us and discover how membership unlocks exclusive offers and perks just for you!",
          buttons: [
            {
              text: "Contact Us",
              link: {
                target: "_blank",
                url: "https://api.whatsapp.com/send/?phone=6281119082168&text=I%20want%20to%20subscribe%20Atlas%20Membership",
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
