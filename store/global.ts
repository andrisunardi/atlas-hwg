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
      {
        title: "Home",
        link: "/",
      },
      {
        title: "Menu 1",
        link: "/",
      },
      {
        title: "Menu 2",
        link: "/",
      },
      {
        title: "Menu 3",
        link: "/",
      },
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
