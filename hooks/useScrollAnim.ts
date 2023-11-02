import { ref, reactive, watch } from "vue"
import { useIntersectionObserver } from "@vueuse/core"

export function useScrollAnim(animation = "fadeInUp", threshold = 0.35) {
  const target = ref(null)
  const targetIsVisible = ref(false)

  const { stop } = useIntersectionObserver(
    target,
    ([{ isIntersecting }], observerElement) => {
      if (isIntersecting && !targetIsVisible.value) {
        targetIsVisible.value = true
      }
    },
    { threshold: threshold }
  )

  const animate = reactive({
    text: `scroll-${animation}`,
    hasSet: false,
  })

  const anim = (delay: number, replaceAnim: string | null = null) => {
    if (replaceAnim) {
      return animate.hasSet
        ? `scroll-${replaceAnim} ${replaceAnim} d${delay}`
        : `scroll-${replaceAnim}`
    }
    return animate.hasSet
      ? `${animate.text} ${animation} d${delay}`
      : animate.text
  }

  watch(
    () => targetIsVisible.value,
    (targetIsVisible) => {
      if (targetIsVisible) {
        animate.hasSet = true
      }
    }
  )

  return [target, anim, targetIsVisible] as const
}
