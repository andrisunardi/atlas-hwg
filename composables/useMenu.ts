import type { Category } from "~/models/FoodMenu"

type MenuDisplay = {
  id: number
  name: string
  description: string
  image_url: string
  link: string
  video_url: string
}

export const useMenu = defineStore("menu", {
  state: () => ({
    menu: <MenuDisplay[]>[],
    menuFeatured: <MenuDisplay[]>[],
  }),
  actions: {
    // async getMenuFeatured(outlet_id: number) {
    //   const api = useApi()
    //   try {
    //     const { data } = await api.get({
    //       url: "/api/v1/menu/promoted",
    //       params: {
    //         outlet_id,
    //       },
    //     })

    //     const sendData = await data.map((item: MenuDisplay) => {
    //       return {
    //         id: item.id,
    //         name: item.name,
    //         description: item.description,
    //         image_url: item.image_url,
    //         video_url: item.video_url,
    //         link: item.link,
    //       }
    //     })

    //     // this.menuFeatured = sendData
    //     return sendData
    //   } catch (error) {
    //     api.handleError(error)
    //   }
    // },
    async getMenuFeatured({
      outlet_id,
      is_bar,
      is_visible_web,
    }: {
      outlet_id: number
      is_bar: number
      is_visible_web: number
    }) {
      const api = useApi()
      try {
        const { data: menus } = await api.get({
          url: "/api/v1/menu/menus",
          params: { outlet_id, is_bar, is_visible_web },
        })

        const sendData: MenuDisplay[] = await menus.map((item: Category) => {
          return {
            id: item.id,
            name: item.name,
            description: item.description,
            image_url: item.image_url,
            video_url: item.video_url,
            link: item.slug,
          }
        })

        // this.menuFeatured = sendData
        return sendData
      } catch (error) {
        api.handleError(error)
      }
    },
    async getMenu(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/menu",
          params: {
            outlet_id,
          },
        })

        const sendData = await data.map((item: MenuDisplay) => {
          return {
            id: item.id,
            name: item.name,
            description: item.description,
            image_url: item.image_url,
            video_url: item.video_url,
            link: item.link,
          }
        })

        return sendData
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
