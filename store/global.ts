import { defineStore } from "pinia"

interface GlobalState {
  loader: boolean
  navbarAlt: boolean
  navbarScrolled: boolean
  listMenu: any[]
}

export const useGlobalStore = defineStore("global", {
  state: (): GlobalState => ({
    loader: true,
    navbarAlt: false,
    navbarScrolled: false,
    listMenu: [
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
    ],
  }),

  actions: {
    changeLoaderState(this: any, state: boolean) {
      this.loader = state
    },
    handleNavScroll(this: any, state: boolean) {
      this.navbarScrolled = state
    },
  },
})
