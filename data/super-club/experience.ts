export const experienceBannerData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-hotelpartners-banner",
      variant: "bottom-left",
      data: [
        {
          breadcrumb: "/super-club/offers/experience",
          img: "/img/experience/img_experience-banner.jpg",
          imgOverlay: 30,
          label: "",
          imgHeight: "h-500px",
          contentMaxWidth: "w-md-100",
          variant: "basic",
          titleLine1: "A PLAYGROUND WHERE",
          titleLine2: "THE SUN NEVER SETS",
          text: "A LONG DAY CALLS FOR A LONGER, BETTER NIGHT",
        },
      ],
    },
    section_name: "banner",
  }
}

export const experienceListData = () => {
  return {
    type: "experience",
    list: [
      {
        img: "/img/hotelspartners/img_hotelspartners-dummy-1.jpg",
        title: "ALOFT BALI SEMINYAK",
        price: "IDR9.500.000",
        numberPeople: 4,
        inclusions: [
          "1 (one) night stay",
          "Welcome drink for 4 pax",
          "Free breakfast for 4 pax",
          "Early check-in and late check-out",
          "Free pick up from Ngurah Rai International Airport to hotel",
        ],
        benefits: [
          "Shuttle service to Atlas Beach Fest",
          "1 (one) bottle selected of wine",
          "Free fruit platter",
          "Food and beverage credit IDR 5,000,000 to spend in Atlas Beach Club and Atlas Night Club",
          "Priority food & beverage delivery and dedicated service staff",
        ],
      },
    ],
  }
}
