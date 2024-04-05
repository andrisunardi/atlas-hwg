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
          img: "/img/offers/img_offers-cover-super-club.png",
          label: "",
          variant: "basic",
          title: "TASTEBUDS, TIME TO FEAST",
          titleLine1: "INDULGE IN AFFORDABLE DRINKS",
          titleLine2: "AND SET THE NIGHT AGLOW!",
          contentMaxWidth: "w-100",
          text: "Happy Hours Everyday at 8-11 PM",
          imgOverlay: 20,
          buttons: [
            {
              text: "See Detail",
              variant: "link-alt",
              link: {
                url: "/beach-club/reservation",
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

export const offersPromoData = (data: any) => {
  return {
    type: "four-column-default",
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
      data: data.offers,
      // data: [
      //   {
      //     img: "/img/offers/img-offers-1.jpg",
      //     title: "50% OFF FOR 3 MONTHS IN ADVANCE RSVP",
      //     content: {
      //       date: "",
      //       place: "",
      //       price: "",
      //       numberPeople: "",
      //       description:
      //         "Book earlier, save later! Plan your trip ahead to get a crazy deal of our facilities, including VIP Sofa and Daybed experience.",
      //       tnc: [
      //         "Valid for regular days only. Not valid for event days.",
      //         "Get Discount 10% MC Sofa/Daybed/Lagoon 1 month before",
      //         "Get Discount 30% MC Sofa/Daybed/Lagoon 2 month before",
      //         "Get Discount 50% MC Sofa/Daybed/Lagoon 3 month before",
      //         "Booking via Email or Whatsapp Customer Service",
      //         "Full payment in advance and cannot be refundable and non cancellation",
      //         "Pax depends on booking area",
      //         "Theres no time limit to arrive/check-in, and no late check-in policy",
      //         "No time limit to stay at the beach club",
      //         "Rescheduling is only allowed for certain situations by providing evidence, and only allowed to reschedule to a date after the original reservation date",
      //       ],
      //       button: {
      //         label: "Book Now",
      //         link: "/beach-club/contact-us",
      //       },
      //     },
      //   },

      //   {
      //     img: "/img/offers/img-offers-2.jpg",
      //     title: "SIP & DIP",
      //     content: {
      //       date: "",
      //       place: "",
      //       price: "",
      //       numberPeople: "",
      //       description:
      //         "Everyday is a celebration at our beach club! Join us for Happy Hour from 10 AM to 5 PM and let the good times roll with refreshing drinks and beachfront vibes. Sip, relax, and soak up the joy – your daily dose of happiness awaits!",
      //       tnc: [
      //         "Valid for regular days only. Not valid for event days.",
      //         "Promo Available from 10am - 5pm everyday",
      //         "Promo unavailable for selected Special events date",
      //         "Spirit Bottle and house pour liquor Promotion already included with mixers",
      //         "Price is excluded with goverment tax and service tax",
      //         "FlyHWG apps member discount is not applicable for this promotion",
      //       ],
      //     },
      //   },
      //   {
      //     img: "/img/offers/img-offers-3.jpg",
      //     title: "The Lost Blue Pearl",
      //     link: "/beach-club/offers/hotel-partners",
      //   },
      //   {
      //     img: "/img/offers/img-offers-4.jpg",
      //     title: "The Lost Blue Pearl",
      //     content: {
      //       date: "",
      //       place: "",
      //       price: "",
      //       numberPeople: "",
      //       description:
      //         "Dive into indulgence with our Instagrammable Floating Feast experience. Savor a symphony of flavors while you float on our expansive pool, surrounded by tropical paradise.",
      //       tnc: [
      //         "Orders must be placed in advance.",
      //         "Default package will be for 2 pax for IDR 1,000,000 nett.",
      //         "Additional package is available for IDR 750,000 nett.",
      //         "Pre-order at least 30 days before your visit to get 500K off.",
      //         "Floating feast will be delivered to your table at requested time.",
      //       ],
      //     },
      //   },
      //   {
      //     img: "/img/home/offers/home-offer-1-new.jpg",
      //     title: "ATLAS NYE 2024 MEGA EARLY BIRD",
      //     content: {
      //       date: "",
      //       place: "",
      //       price: "",
      //       numberPeople: "",
      //       description:
      //         "Here is a chance for you get a Mega Early Bird Price with only IDR 1 million. Dedicated to our beloved festival crowd with General Admission ticket (standing, with no seat).\n\n We will announce the headliner in August 2024. Come spend your NYE not only with the best, but the biggest beach club in the world.",
      //       tnc: [
      //         "This price is valid only until 31 August 2024.",
      //         "⁠This price is applied for General Admission ticket only (standing, with no seat).",
      //         "⁠This price cannot be applied for daybed and/or sofa.",
      //         "⁠100% refund is available until 31 August 2024.",
      //         "⁠There will be limited quota of the tickets. So make sure to grab it fast!",
      //         "Transaction will only be valid through Atlas official account on Megatix.",
      //       ],
      //     },
      //   },
      // ],
    },
    section_name: "promos",
  }
}
