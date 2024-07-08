export const hotelPartnersBannerData = (data: any) => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-hotelpartners-banner",
      variant: "bottom-left",
      data: [
        {
          breadcrumb: "/offers/hotel-partners",
          img: data.image_url,
          imgOverlay: 30,
          label: "",
          imgHeight: "h-500px",
          variant: "basic",
          title: data.title,
          text: data.description,
        },
      ],
    },
    section_name: "banner",
  }
}

export const hotelListData = (data: any) => {
  return {
    type: "hotel",
    list: data,
    // list: [
    //   {
    //     img: "/img/hotelspartners/img_hotelspartners-dummy-1.jpg",
    //     title: "ALOFT BALI SEMINYAK",
    //     price: "IDR9.500.000",
    //     numberPeople: 4,
    //     inclusions: [
    //       "1 (one) night stay",
    //       "Welcome drink for 4 pax",
    //       "Free breakfast for 4 pax",
    //       "Early check-in and late check-out",
    //       "Free pick up from Ngurah Rai International Airport to hotel",
    //     ],
    //     benefits: [
    //       "Shuttle service to Atlas Beach Fest",
    //       "1 (one) bottle selected of wine",
    //       "Free fruit platter",
    //       "Food and beverage credit IDR 5,000,000 to spend in Atlas Beach Club and Atlas Super Club",
    //       "Priority food & beverage delivery and dedicated service staff",
    //     ],
    //   },
    // ],
  }
}

export const hotelcontactUsData = (data: any) => {
  return {
    title: data.title,
    text: data.description,
    contactList: [
      {
        label: "Hotline",
        text: "+62 361 3007 222 (Free of Charge)",
        url: "https://atlasbeachfest-id.scan-jkt.miitel.app/scancall/13603905e9773bfe",
      },
      {
        label: "Email",
        text: "cs@atlasbeachfest.com",
        url: "mailto:cs@atlasbeachfest.com",
      },
    ],
  }
}
