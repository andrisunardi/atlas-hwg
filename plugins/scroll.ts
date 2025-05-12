export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("scroll", {
    beforeMount(el, binding) {
      el.addEventListener("click", () => {
        // Destructure target and offset from binding.value with a default offset of 0
        const { target: targetSelector, offset = 0 } = binding.value
        const target = document.querySelector(targetSelector)
        if (target) {
          const elementPosition = target.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.scrollY - offset
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          })
        }
      })
    },
  })
})
