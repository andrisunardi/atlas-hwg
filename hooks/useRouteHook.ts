// ** Routes
import { useRoute } from "vue-router"
import { outlet_id_enum } from "~/types/enums"

// ** Enums

export const useRouteHook = () => {
  const route = useRoute()

  const isRouteStart = (path: string) => {
    return route.path.startsWith(path)
  }

  const isSuperClub =
    isRouteStart("/super-club") || isRouteStart("/super-lounge")
  const isBeachClub = isRouteStart("/beach-club")
  const outlet_id = isBeachClub
    ? outlet_id_enum.beachClub
    : outlet_id_enum.superClub
  return { isRouteStart, isSuperClub, isBeachClub, outlet_id }
}
