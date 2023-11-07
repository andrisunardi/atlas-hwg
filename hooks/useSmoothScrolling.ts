import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"

import Lenis from "@studio-freight/lenis"

const initSmoothScrolling = () => {
  gsap.registerPlugin(ScrollTrigger)
  // Instantiate the Lenis object with specified properties
  let lenis = new Lenis({
    lerp: 0.1, // Lower values create a smoother scroll effect
    smoothWheel: true, // Enables smooth scrolling for mouse wheel events
  })

  // Update ScrollTrigger each time the user scrolls
  lenis.on("scroll", () => ScrollTrigger.update())

  // Define a function to run at each animation frame
  const scrollFn = (time: any) => {
    lenis.raf(time) // Run Lenis' requestAnimationFrame method
    requestAnimationFrame(scrollFn) // Recursively call scrollFn on each frame
  }
  // Start the animation frame loop
  requestAnimationFrame(scrollFn)
}

export default initSmoothScrolling
