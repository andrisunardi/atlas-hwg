// import { Table } from "@/models/Table";

export type Map = {
  tableId: number
  coordinates: Array<number | string>
  shape: string
  status: number
  table: any
  action: number
  area: string | null
  tableList: Map[]
  textCoordinates?: Array<number>
  style?: string
}

export type Layout = {
  id: number
  ratio: string
  maps: Map[]
  background: any
  isDefault?: boolean
}

export enum MapAction {
  POPUP = 1,
  CHANGE_MAP = 2,
  CHANGE_OUTLET = 3,
  CUSTOM = 4,
}
