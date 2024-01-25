import { TableMap } from "./TableMap";

export class MapLayout {
  constructor(
    public id: number,
    public background: string,
    public ratio: string,
    public maps: TableMap[],
    public isDefault: boolean = false
  ) {}

  public static fromJson(json: any) {
    return new MapLayout(
      json.id,
      json.background,
      json.ratio,
      json.maps.map((map: any) => TableMap.fromJson(map)),
      json.isDefault ?? false
    );
  }
}
