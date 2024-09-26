import { ref } from "vue"
import { useIntersectionObserver, useWindowSize } from "@vueuse/core"

export default function useIntersection(
  desktopThreshold = 0.35,
  mobileThreshold = 0.15
) {
  const target = ref(null)
  const targetIsVisible = ref(false)

  const { width } = useWindowSize()

  const { stop } = useIntersectionObserver(
    target,
    ([{ isIntersecting }], observerElement) => {
      targetIsVisible.value = isIntersecting
    },
    { threshold: width.value >= 768 ? desktopThreshold : mobileThreshold }
  )

  return [target, targetIsVisible]
}
