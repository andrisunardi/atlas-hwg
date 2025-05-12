// ** pinias
import { defineStore } from "pinia"

// ** Enums
import { outlet_id_enum } from "../types/enums"
import type { AtlasMenuData, AtlasMenusData, Category } from "~/models/FoodMenu"

export const useMenuList = defineStore("menuList", {
  state: () => ({
    outletMenu: {},
    isLoadingStore: false,
    sectionActive: "",
  }),
  actions: {
    setIsLoadingStore(val: boolean) {
      this.isLoadingStore = val
    },
    setSectionActive(val: string) {
      this.sectionActive = val
    },
    async getOutletMenu({
      outlet_id,
      is_bar = 0,
    }: {
      outlet_id: number
      is_bar?: 0 | 1
    }) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/menu/menus",
          params: { outlet_id, is_bar },
        })
        const menusResponse: Category[] = data

        const menusData = menusResponse?.map((category: Category) => {
          const defaultBgColorInline =
            outlet_id === outlet_id_enum.beachClub ? "#4abcbd" : "#ef9622"
          return {
            name: category.name.toLowerCase().split(" ")[0],
            label: {
              text: category.name.toUpperCase(),
              bgColor: "bg-[#4abcbd]",
              bgColorInline: defaultBgColorInline,
              colorInline: "#faffff",
            },
            menuImages:
              category.menus?.map((menu: any) => menu.image_url) || [],
          }
        })

        const menusButtons = menusResponse?.map((category: Category) => {
          const defaultBgColorInline =
            outlet_id === outlet_id_enum.beachClub ? "#4abcbd" : "#ef9622"
          return {
            text: category.name.toUpperCase(),
            href: category.name.toLowerCase().split(" ")[0],
            color: "text-[#faffff]",
            bgColor: "bg-[#4abcbd]",
            bgColorInline: defaultBgColorInline,
            activeBgColorInline: defaultBgColorInline,
            colorInline: "#faffff",
            activeBgColor: category?.active_color ?? "active:bg-[#4abcbd]",
          }
        })

        const atlasMenusData: AtlasMenusData = {
          menuButtons: menusButtons,
          menus: menusData,
        }

        this.outletMenu = atlasMenusData
        return atlasMenusData
      } catch (error) {
        api.handleError(error)
      }
    },
    async getOutletMenuDetail({
      outlet_id,
      is_bar = 0,
      foodCategory,
      is_visible_web,
    }: {
      outlet_id: number
      is_bar?: 0 | 1
      foodCategory: string
      is_visible_web: number
    }) {
      const api = useApi()
      try {
        const { data: menuResponseData } = await api.get({
          url: `/api/v1/menu/${foodCategory}`,
          params: { outlet_id, is_bar, is_visible_web },
        })
        const { data: menusResponseData } = await api.get({
          url: `/api/v1/menu/menus`,
          params: { outlet_id, is_bar, is_visible_web },
        })

        const menuResponse: Category = menuResponseData
        const menusResponse: Category[] = menusResponseData

        const menusData = () => {
          const defaultBgColorInline =
            outlet_id === outlet_id_enum.beachClub ? "#4abcbd" : "#ef9622"
          return {
            name: menuResponse.name.toLowerCase().split(" ")[0],
            label: {
              text: menuResponse.name.toUpperCase(),
              bgColor: "bg-[#4abcbd]",
              bgColorInline: defaultBgColorInline,
              colorInline: "#faffff",
            },
            menuImages:
              menuResponse.menus?.map((menu: any) => menu.image_url) || [],
          }
        }

        const menusButtons = menusResponse?.map((category: Category) => {
          const defaultBgColorInline =
            outlet_id === outlet_id_enum.beachClub ? "#4abcbd" : "#ef9622"
          return {
            text: category.name.toUpperCase(),
            href: category.name.toLowerCase().split(" ")[0],
            color: "text-[#faffff]",
            bgColor: "bg-[#4abcbd]",
            bgColorInline: defaultBgColorInline,
            activeBgColorInline: defaultBgColorInline,
            slug: category?.slug,
            colorInline: "#faffff",
            activeBgColor: category?.active_color ?? "active:bg-[#4abcbd]",
          }
        })

        const atlasMenusData: AtlasMenuData = {
          menuButtons: menusButtons,
          menus: menusData(),
        }

        this.outletMenu = atlasMenusData
        return atlasMenusData
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
