export const listSuperClubMenu = [
  { title: "Home", link: "/" },
  {
    title: "What's On",
    link: "https://atlasbeachfest.com/news-article/",
  },
  {
    title: "Private Events & VIP",
    link: "https://atlasbeachfest.com/private-event/",
  },
  { title: "Offers", link: "https://atlasbeachfest.com/party-and-stay/" },
  {
    title: "Menu",
    link: "/",
  },
]

export const bannerSuperClub = {
  section_component: "SectionCover",
  type: "fullscreen",
  args: {
    sectionName: "sc-home-cover",
    variant: "middle-center",
    showArrow: false,
    data: [
      {
        video: "/video/home/video_home-cover.mp4",
        label: "Welcome To",
        variant: "basic",
        imgHeight: "h-vh-100",
        imgOverlay: 30,
        contentMaxWidth: "w-100",
        revealEffect: true,
        titleLine1: "THE BIGGEST",
        titleLine2: "NIGHT CLUB",
        titleLine3: "IN BALI",
        text: "<p></p> ",
      },
    ],
  },
  section_name: "banner",
}
