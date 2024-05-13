export const weddingAtAtlasBannerData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-privateevents-wedding-banner",
      variant: "bottom-left",
      showArrow: true,
      data: [
        {
          breadcrumb: "/vip-private-bookings/wedding-at-atlas",
          img: "/img/private-events/bg_wedding.jpg",
          imgOverlay: 30,
          label: "",
          variant: "basic",
          title: "WEDDING AT ATLAS",
          text: "CELEBRATE YOUR LOVE IN THE LAP OF NATURE'S BEAUTY",
          buttons: [
            {
              text: "BOOK NOW",
              variant: "primary",
              link: {
                url: "/beach-club/offers/hotel-partners/contact-us?no_hotel=1",
              },
              dataLayer: {
                event: "book_now_wedding",
              },
            },
            {
              text: "DOWNLOAD BROCHURE",
              variant: "link",
              link: {
                target: "_blank",
                url: "https://atlasbeachfest.s3.ap-southeast-3.amazonaws.com/web-assets/AtlasWeddingPackage.pdf",
              },
              dataLayer: {
                event: "download_brochure_wedding",
              },
            },
          ],
        },
      ],
    },
    section_name: "banner",
  }
}

export const weddingAtAtlasIntimateData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-privateevents-wedding-intimate",
      variant: "bottom-left",
      showArrow: true,
      data: [
        {
          img: "/img/private-events/bg_wedding-2.jpg",
          imgOverlay: 0,
          label: "",
          variant: "basic",
          contentMaxWidth: "mw-md-100",
          titleLine1: "EXCLUSIVELY FOR",
          titleLine2: "INTIMATE WEDDINGS",
          text: "Our exquisite venues provide the perfect setting for your dream sunset nuptials. Our dedicated event team stands ready to bring your vision to life, ensuring that your special day is nothing short of perfection.",
        },
      ],
    },
    section_name: "banner",
  }
}

export const weddingAtAtlasSunsetData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-privateevents-wedding-intimate",
      variant: "bottom-left",
      showArrow: true,
      data: [
        {
          img: "/img/private-events/bg_wedding-3.jpg",
          imgOverlay: 0,
          imgHeight: "h-500px h-md-100",
          contentMaxWidth: "mw-md-650px",
          label: "",
          variant: "basic",
          title: "SEAMLESS SUNSET SERENADE",
          text: "Escape to a coastal paradise, where love and nature intertwine in perfect harmony. With our all-in wedding package for 100 guests, which every detail is perfected for you.",
        },
      ],
      bottomText:
        "ALL-INCLUSIVE PACKAGE INCLUDES: BUFFET DINNER, DECORATION, ACCOMMODATION, AFTER PARTY",
    },
    section_name: "banner",
  }
}

export const weddingAtAtlasContactData = () => {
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
          contentMaxWidth: "w-md-650px",
          label: "",
          variant: "basic",
          title: "STEP CLOSER TO YOUR DREAM WEDDING",
          text: "Let's plan your event together and make it a moment to remember.",
          buttons: [
            {
              text: "Contact Us",
              link: {
                url: "/beach-club/contact-us",
              },
              size: "lg",
              dataLayer: {
                event: "contact_us_wedding",
              },
            },
          ],
        },
      ],
    },
    section_name: "contact",
  }
}
