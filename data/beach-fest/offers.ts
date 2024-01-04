export const offersBannerData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-offers-banner",
      variant: "bottom-left",
      showArrow: true,
      data: [
        {
          breadcrumb: "/offers",
          img: "/img/dummy/bg_offers-landing.jpg",
          label: "",
          variant: "basic",
          title: "TASTEBUDS, TIME TO FEAST",
          text: "HAPPY HOURS EVERYDAY AT 10AM - 5PM",
          buttons: [
            {
              text: "See Detail",
              variant: "link-alt",
              link: {
                url: "https://reservation.atlasbeachfest.com/",
              },
              size: "lg",
            },
          ],
          content: {
            date: "31 December 2023",
            place: "Atlas Super Club",
            price: "IDR1.000.000",
            numberPeople: "2 People",
            description: "Pre-order your floating feast now for IDR500K off!",
            tnc: [
              "Orders must be placed in advance.",
              "Default package will be for 2 pax for IDR 1,000,000 nett.",
              "Additional package is available for IDR 750,000 nett.",
              "Pre-order at least 30 days before your visit to get 500K off.",
              "Floating feast will be delivered to your table at requested time.",
            ],
          },
        },
      ],
    },
    section_name: "banner",
  }
}

export const offersPromoData = () => {
  return {
    type: "four-column-thumbnail",
    section_component: "SectionGeneral",
    args: {
      sectionName: "sc-offers-promos",
      tabsVariant: "capsule",
      imgRatio: "r-316-499",
      cardVariant: "overlay",
      title: "",
      text: "",
      dataTabs: [
        { name: "All", target: "all" },
        { name: "Beach Club", target: "beach-club" },
        { name: "Super Club", target: "night-club" },
      ],
      data: [
        {
          id: "all",
          list: [
            {
              img: "/img/home/img_home-offer.jpg",
              title: "The Lost Blue Pearl",
              content: {
                date: "31 December 2023",
                place: "Atlas Super Club",
                price: "IDR1.000.000",
                numberPeople: "2 People",
                description:
                  "Pre-order your floating feast now for IDR500K off!",
                tnc: [
                  "Orders must be placed in advance.",
                  "Default package will be for 2 pax for IDR 1,000,000 nett.",
                  "Additional package is available for IDR 750,000 nett.",
                  "Pre-order at least 30 days before your visit to get 500K off.",
                  "Floating feast will be delivered to your table at requested time.",
                ],
              },
            },
            {
              img: "/img/home/img_home-offer-2.jpg",
              title: "The Lost Blue Pearl 2",
              content: {
                date: "31 December 2023",
                place: "Atlas Super Club",
                price: "IDR1.000.000",
                numberPeople: "2 People",
                description:
                  "Pre-order your floating feast now for IDR500K off!",
                tnc: [
                  "Orders must be placed in advance.",
                  "Default package will be for 2 pax for IDR 1,000,000 nett.",
                  "Additional package is available for IDR 750,000 nett.",
                  "Pre-order at least 30 days before your visit to get 500K off.",
                  "Floating feast will be delivered to your table at requested time.",
                ],
              },
            },
            {
              img: "/img/home/img_home-offer-3.jpg",
              title: "The Lost Blue Pearl 3",
              content: {
                date: "31 December 2023",
                place: "Atlas Super Club",
                price: "IDR1.000.000",
                numberPeople: "2 People",
                description:
                  "Pre-order your floating feast now for IDR500K off!",
                tnc: [
                  "Orders must be placed in advance.",
                  "Default package will be for 2 pax for IDR 1,000,000 nett.",
                  "Additional package is available for IDR 750,000 nett.",
                  "Pre-order at least 30 days before your visit to get 500K off.",
                  "Floating feast will be delivered to your table at requested time.",
                ],
              },
            },
            {
              img: "/img/home/img_home-offer-4.jpg",
              title: "The Lost Blue Pearl 4",
              link: "/offers/hotel-partners",
              content: {
                date: "31 December 2023",
                place: "Atlas Super Club",
                price: "IDR1.000.000",
                numberPeople: "2 People",
                description:
                  "Pre-order your floating feast now for IDR500K off!",
                tnc: [
                  "Orders must be placed in advance.",
                  "Default package will be for 2 pax for IDR 1,000,000 nett.",
                  "Additional package is available for IDR 750,000 nett.",
                  "Pre-order at least 30 days before your visit to get 500K off.",
                  "Floating feast will be delivered to your table at requested time.",
                ],
              },
            },
          ],
        },
        {
          id: "beach-club",
          list: [
            {
              img: "/img/home/img_home-offer.jpg",
              title: "The Lost Blue Pearl",
              content: {
                date: "31 December 2023",
                place: "Atlas Super Club",
                price: "IDR1.000.000",
                numberPeople: "2 People",
                description:
                  "Pre-order your floating feast now for IDR500K off!",
                tnc: [
                  "Orders must be placed in advance.",
                  "Default package will be for 2 pax for IDR 1,000,000 nett.",
                  "Additional package is available for IDR 750,000 nett.",
                  "Pre-order at least 30 days before your visit to get 500K off.",
                  "Floating feast will be delivered to your table at requested time.",
                ],
              },
            },
          ],
        },
      ],
    },
    section_name: "promos",
  }
}
