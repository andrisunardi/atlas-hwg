export const experienceBannerData = (data: any) => {
  return {
    breadcrumb: "/experience",
    label: data.sub_title,
    title: data.title,
    // titleLine1: "A new Way To",
    // titleLine2: "Experience Paradise",
    text: data.description,
    // args: {
    //   sectionName: "sc-hotelpartners-banner",
    //   variant: "bottom-left",
    //   data: [
    //     {
    //       breadcrumb: "/beach-club/experience",
    //       img: "/img/home/access/img_home-access-banner.jpg",
    //       imgOverlay: 30,
    //       label: "",
    //       imgHeight: "h-500px",
    //       variant: "basic",
    //       // title: "PARTY, SLEEP, REPEAT.",
    //       contentMaxWidth: "w-100",
    //       titleLine1: "A new Way To",
    //       titleLine2: "Experience Paradise",
    //       titleClassName: "text-uppercase h1",
    //       text: "WIND DOWN AND RELAX WITH US, YOUR WAY.",
    //     },
    //   ],
    // },
    section_name: "banner",
  }
}

export const experienceListData = (data: any) => {
  return {
    type: "experience",
    list: data.section,
    // list: [
    //   {
    //     title: "VVIP & VIP Sofa",
    //     img: "/img/home/rsvp/beach-club/vvip_vip-sofa.jpg",
    //     numberPeople: "8 - 12 Persons",
    //     price: "IDR6.000.000",
    //     description:
    //       "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
    //     inclusions: [
    //       "Public pool access",
    //       "Wi-Fi connection",
    //       "Free towel 4pcs",
    //     ],
    //     buttonText: "Reserve",
    //   },
    //   {
    //     title: "Ground Daybed",
    //     img: "/img/home/rsvp/beach-club/ground-daybed.jpg",
    //     numberPeople: "4 Persons",
    //     price: "IDR2.500.000",
    //     description:
    //       "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
    //     inclusions: [
    //       "Public pool access",
    //       "Wi-Fi connection",
    //       "Free towel 4pcs",
    //     ],
    //     buttonText: "Reserve",
    //   },
    //   {
    //     title: "Island daybed",
    //     img: "/img/home/rsvp/beach-club/island-daybed.jpg",
    //     numberPeople: "4 Persons",
    //     price: "IDR1.750.000",
    //     description:
    //       "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
    //     inclusions: [
    //       "Public pool access",
    //       "Wi-Fi connection",
    //       "Free towel 4pcs",
    //     ],
    //     buttonText: "Reserve",
    //   },
    //   {
    //     title: "Backstage Area",
    //     img: "/img/home/rsvp/beach-club/backstage-area.jpg",
    //     numberPeople: "20 Persons",
    //     price: "IDR9.000.000",
    //     description:
    //       "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
    //     inclusions: [
    //       "Public pool access",
    //       "Wi-Fi connection",
    //       "Free towel 4pcs",
    //     ],
    //     buttonText: "Reserve",
    //   },
    //   {
    //     title: "Lagoon Daybed",
    //     img: "/img/home/rsvp/beach-club/lagoon-daybed.jpg",
    //     numberPeople: "4 Persons",
    //     price: "IDR2.000.000",
    //     description:
    //       "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
    //     inclusions: [
    //       "Public pool access",
    //       "Wi-Fi connection",
    //       "Free towel 4pcs",
    //     ],
    //     buttonText: "Reserve",
    //   },
    //   {
    //     title: "Sliding Pool Daybed",
    //     img: "/img/home/rsvp/Sliding-Pool-Daybed.webp",
    //     numberPeople: "4 Persons",
    //     price: "IDR2.000.000",
    //     description:
    //       "A stylish seating option situated gracefully above a pool, offering a serene and refreshing escape. You may find this daybed on middle section and right section.",
    //     inclusions: [
    //       "Public pool access",
    //       "Wi-Fi connection",
    //       "Free towel 4pcs",
    //     ],
    //     buttonText: "Reserve",
    //   },
    // ],
  }
}

export const experienceSocialHubsData = () => {
  return {
    section_component: "SectionGeneral",
    type: "three-column-grid-image",
    args: {
      sectionName: "sc-about-collaborate",
      label: "PUBLIC SPACE",
      title: "CONNECT AT OUR SOCIAL HUBS",
      text: "Gather with old friends and make new ones at our lively social hub. Our public spaces are open for everyone, also perfect for private events and group gatherings.",
      cardPerView: "3",
      fullWidth: false,
      imgRatio: "r-1-1",
      cardVariant: "overlay",
      data: [
        {
          img: "/img/experience/pavilion.jpg",
          title: "PAVILION",
          label: "LAGOON DAYBED AREA A",
          text: "The perfect spot to turn strangers to good friends where you can also listen to music and eat good food for the rest of the day.",
        },
        {
          img: "/img/experience/poolbar.jpg",
          title: "POOLBAR",
          label: "ROOFTOP AREA B",
          text: "Immerse yourself in ultimate poolside experience as you dip in the pool and sip to our signature drinks",
        },
        {
          img: "/img/experience/kids-playground.jpg",
          title: "KIDS PLAY-GROUND",
          label: "BEACH FEST LOWER GROUND",
          text: "Where laughter meets playtime! Our safe and lively kids' playground sparks endless fun for little adventurers.",
        },
        {
          img: "/img/experience/picnic-area.jpg",
          title: "PICNIC AREA",
          label: "LAGOON DAYBED AREA A",
          text: "Nature's perfect setting for shared moments! Relax in our picturesque picnic area, savoring nature's beauty while enjoying quality time with loved ones.",
        },
        {
          img: "/img/experience/rooftop.jpg",
          title: "ROOFTOP",
          label: "ROOFTOP AREA B",
          text: "Our rooftop oasis offers stunning views and versatile spaces for unforgettable gatherings, from sunset cocktails to starlit lounging",
        },
        {
          img: "/img/experience/solitaire.jpg",
          title: "SOLITAIRE",
          label: "BEACH FEST LOWER GROUND",
          text: "Your personal escape! Discover tranquility in our exclusive solitaire area — a serene sanctuary for peaceful moments and quiet reflection.",
        },
      ],
    },
    section_name: "collaborate",
  }
}
