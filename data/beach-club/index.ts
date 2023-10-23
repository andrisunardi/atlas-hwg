export const homeBannerData = () => {
  const data = {
    section_component: "SectionCover",
    type: "fullscreen",
    args: {
      sectionName: "sc-home-cover",
      variant: "middle-center",
      showArrow: false,
      data: [
        {
          video: "/video/home/video_home-cover.mp4", // editable
          label: "",
          variant: "basic",
          imgHeight: "h-vh-100",
          imgOverlay: 30,
          contentMaxWidth: "w-100",
          revealEffect: true,
          titleLine1: "THE BEST DAY", // editable
          titleLine2: "OF YOUR LIFE.", // editable
          text: "<p>Start your journey of multiple wonders in <br class='d-lg-none' /> the biggest beach club in the world.</p> ", // editable
          buttons: [
            {
              text: "Reserve",
              link: {
                url: "https://reservation.atlasbeachfest.com/",
              },
              size: "lg",
            },
          ], // editable
        },
      ],
    },
    section_name: "banner",
  }

  return data
}
