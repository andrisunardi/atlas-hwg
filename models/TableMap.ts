import { MapAction } from "@/utils/types/Map"
import { TABLE_MAP_STATUS } from "~~/utils/types/Reservation"
import { Table } from "./Table"

export class TableMap {
  public STATUS
  constructor(
    public tableId: number,
    public coordinates: number[],
    public shape: string,
    public status: number = 1,
    public table: Table | null = null,
    public action: number = MapAction.POPUP,
    public area?: string | null,
    public tableList?: TableMap[],
    public textCoordinates?: Array<number>,
    public style?: string
  ) {
    this.STATUS = TABLE_MAP_STATUS
  }

  public get tableColor() {
    if (
      this.action == MapAction.CHANGE_MAP ||
      this.action == MapAction.CHANGE_OUTLET ||
      this.action == MapAction.CUSTOM
    ) {
      return "table-topview"
    }

    if (this.status == this.STATUS.Available) {
      return "table-available"
    }

    // if (this.status == this.STATUS.WalkInWa) {
    //   return "table-walkin"
    // }

    if (this.status == this.STATUS.Unknown) {
      return "table-unkown"
    }

    if (this.status == this.STATUS.Choosen) {
      return "table-choosen"
    }

    if (this.status == this.STATUS.OnHold) {
      return "table-waiting"
    }

    return "table-unavailable"
  }

  public static fromJson(json: any) {
    return new TableMap(
      json.tableId,
      json.coordinates,
      json.shape,
      json.status,
      json.table ?? null,
      json.action ?? MapAction.POPUP,
      json.area,
      json.tableList,
      json.textCoordinates,
      json.style
    )
  }
}
