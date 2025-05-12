// Api useMenuType
interface Menu {
  id: number
  name: string
  description: string
  image_url: string
  video_url: string | null
  day: string | null
  start_date: string | null
  end_date: string | null
  link: string
  is_promoted: boolean
  is_active: boolean
  position: number
  created_at: string
  updated_at: string
  deleted_at: string | null
}

export interface Category {
  id: number
  name: string
  bg_color: string
  color: string
  description: string
  slug: string
  active_color: string
  image_url: string
  is_active: boolean
  created_at: string | null
  updated_at: string | null
  deleted_at: string | null
  menus: Menu[]
}

export interface MenusData {
  data: Category[]
}
// Api useMenuType

// Features => data
export interface MenuButtonData {
  color: string
  bgColor: string
  bgColorInline: string
  activeBgColorInline: string
  slug: string
  colorInline: string
  activeBgColor: string
  text: string
  href: string
}

interface Label {
  text: string
  bgColor: string
  bgColorInline: string
  colorInline: string
}

export interface MenuData {
  menuImages: string[]
  label: Label
  name: string
}

export interface AtlasMenusData {
  menuButtons: MenuButtonData[]
  menus: MenuData[]
}
export interface AtlasMenuData {
  menuButtons: MenuButtonData[]
  menus: MenuData
}
// Features => data
