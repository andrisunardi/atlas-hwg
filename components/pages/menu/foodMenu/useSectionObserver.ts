// composables/useSectionObserver.ts
import { ref } from "vue"
import {
  useIntersectionObserver,
  type UseIntersectionObserverOptions,
} from "@vueuse/core"

// IntersectionObserver options type is built into TypeScript as IntersectionObserverInit
export function useSectionObserver({
  options,
  attribute,
}: {
  options?: UseIntersectionObserverOptions
  attribute?: string
}): readonly [Ref<HTMLElement | null>] {
  const menuListStore = useMenuList()

  const target = ref<HTMLElement | null>(null)

  const { stop } = useIntersectionObserver(
    target,
    ([entry]) => {
      const dataSection = entry?.target?.getAttribute(attribute ?? "")

      if (entry.isIntersecting) {
        const currentSection = !attribute
          ? entry?.target?.id || ""
          : dataSection || ""

        menuListStore.setSectionActive(currentSection)
        return
      }
    },
    options
  )

  return [target] as const
}
