export const newsBannerData = () => {
  return {
    section_component: "SectionCover",
    type: "fullscreen",
    section_name: "banner",
    args: {
      sectionName: "sc-news-banner",
      variant: "bottom-left",
      showArrow: false,
      data: [
        {
          breadcrumb: "/news",
          img: "/img/dummy/bg_news.jpg",
          label: "",
          imgOverlay: "radial",
          variant: "basic",
          title: "UNVEILING SUN, SAND, AND STORIES",
          text: "EXPLORE ATlAS beach fest through our updates",
          textClassName: "mb-4",
        },
      ],
    },
  }
}

export const newsListData = () => {
  return {
    type: "four-column-thumbnail",
    section_component: "SectionGeneral",
    args: {
      sectionName: "sc-news-news-for-you",
      tabsVariant: "capsule",
      imgRatio: "r-1-1",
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
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-1.jpg",
              title: "LADY BEE BACK AGAIN TO ATLAS Super Club",
              text: "Atlas Super Club is proud to announce the presence of a famous DJ and music producer from the...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-2.jpg",
              title: "ESCAPE TO PARADISE: FAVORITE DESTINATION...",
              text: "Atlas Beach Fest together with Avani purifying beach at Berawa. This occassion is one of the biggest...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-3.jpg",
              title: "TYGA PERFORMING FOR ATLAS’ 1ST ANNIVERSARY",
              text: "Atlas Beach Club, the ultimate beach party destination, is thrilled to announce its highly...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-4.jpg",
              title: "SANDIAGA UNO DECLARES ATLAS BEA...",
              text: "SANDIAGA UNO DECLARES ATLAS BEA...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-3.jpg",
              title: "TYGA PERFORMING FOR ATLAS’ 1ST ANNIVERSARY",
              text: "Atlas Beach Club, the ultimate beach party destination, is thrilled to announce its highly...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-1.jpg",
              title: "LADY BEE BACK AGAIN TO ATLAS Super Club",
              text: "Atlas Super Club is proud to announce the presence of a famous DJ and music producer from the...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-4.jpg",
              title: "SANDIAGA UNO DECLARES ATLAS BEA...",
              text: "SANDIAGA UNO DECLARES ATLAS BEA...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_dummy.jpg",
              title: "LADY BEE BACK AGAIN TO ATLAS Super Club",
              text: "Atlas Super Club is proud to announce the presence of a famous DJ and music producer from the...",
              link: "/super-club/news/detail",
            },
          ],
        },
        {
          id: "beach-club",
          list: [
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-3.jpg",
              title: "TYGA PERFORMING FOR ATLAS’ 1ST ANNIVERSARY",
              text: "Atlas Beach Club, the ultimate beach party destination, is thrilled to announce its highly...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-4.jpg",
              title: "SANDIAGA UNO DECLARES ATLAS BEA...",
              text: "SANDIAGA UNO DECLARES ATLAS BEA...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-2.jpg",
              title: "ESCAPE TO PARADISE: FAVORITE DESTINATION...",
              text: "Atlas Beach Fest together with Avani purifying beach at Berawa. This occassion is one of the biggest...",
              link: "/super-club/news/detail",
            },
          ],
        },
        {
          id: "night-club",
          list: [
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-4.jpg",
              title: "SANDIAGA UNO DECLARES ATLAS BEA...",
              text: "SANDIAGA UNO DECLARES ATLAS BEA...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-3.jpg",
              title: "TYGA PERFORMING FOR ATLAS’ 1ST ANNIVERSARY",
              text: "Atlas Beach Club, the ultimate beach party destination, is thrilled to announce its highly...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-1.jpg",
              title: "LADY BEE BACK AGAIN TO ATLAS Super Club",
              text: "Atlas Super Club is proud to announce the presence of a famous DJ and music producer from the...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_news-4.jpg",
              title: "SANDIAGA UNO DECLARES ATLAS BEA...",
              text: "SANDIAGA UNO DECLARES ATLAS BEA...",
              link: "/super-club/news/detail",
            },
            {
              label: "SAT, 6 AUG 2023",
              img: "/img/dummy/img_dummy.jpg",
              title: "LADY BEE BACK AGAIN TO ATLAS Super Club",
              text: "Atlas Super Club is proud to announce the presence of a famous DJ and music producer from the...",
              link: "/super-club/news/detail",
            },
          ],
        },
      ],
    },
    section_name: "news_for_you",
  }
}
