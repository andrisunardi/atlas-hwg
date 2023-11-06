<script setup>
import gsap from "gsap"
import Flip from "gsap/Flip"
import ScrollTrigger from "gsap/ScrollTrigger"

import { useGlobalStore } from "@/store/global"
import { useScrollAnim } from "@/hooks/useScrollAnim"

const store = useGlobalStore()
gsap.registerPlugin(Flip, ScrollTrigger)
const [trigger, anim] = useScrollAnim("revealBlockInUp", 0.25)

// Function to trigger Flip animations when scrolling
const triggerFlipOnScroll = (galleryEl, options) => {
  // Default settings for Flip and ScrollTrigger
  let settings = {
    flip: {
      absoluteOnLeave: false,
      absolute: false,
      scale: true,
      simple: true,
      //...
    },
    scrollTrigger: {
      start: "center center",
      end: "+=300%",
    },
    stagger: 0,
  }

  // Merge default settings with options provided when calling the function
  settings = Object.assign({}, settings, options)

  // Select elements within the gallery that will be animated
  const galleryCaption = galleryEl.querySelector(".caption")
  const galleryItems = galleryEl.querySelectorAll(".gallery__item")
  const galleryItemsInner = [...galleryItems]
    .map((item) => (item.children.length > 0 ? [...item.children] : []))
    .flat()

  // Temporarily add the final class to capture the final state
  galleryEl.classList.add("gallery--switch")
  const flipstate = Flip.getState([galleryItems, galleryCaption], {
    props: "filter, opacity",
  })

  // Remove the final class to revert to the initial state
  galleryEl.classList.remove("gallery--switch")

  // Create the Flip animation timeline
  const tl = Flip.to(flipstate, {
    ease: "none",
    absoluteOnLeave: settings.flip.absoluteOnLeave,
    absolute: settings.flip.absolute,
    scale: settings.flip.scale,
    simple: settings.flip.simple,
    scrollTrigger: {
      trigger: galleryEl,
      start: settings.scrollTrigger.start,
      end: settings.scrollTrigger.end,
      pin: galleryEl.parentNode,
      scrub: true,
    },
    stagger: settings.stagger,
  })

  // If there are inner elements in the gallery items, animate them too
  if (galleryItemsInner.length) {
    tl.fromTo(
      galleryItemsInner,
      {
        scale: 2,
      },
      {
        scale: 1,
        scrollTrigger: {
          trigger: galleryEl,
          start: settings.scrollTrigger.start,
          end: settings.scrollTrigger.end,
          scrub: true,
        },
      },
      0
    )
  }
}

// Function to apply scroll-triggered animations to various galleries
// Apply scroll-triggered animations to each gallery with specific settings
const scroll = () => {
  // Define the gallery IDs and their options
  const galleries = [
    {
      id: "#gallery-1",
      options: { flip: { absoluteOnLeave: true, scale: false } },
    },
  ]

  // Loop through the galleries and apply the scroll-triggered animations
  galleries.forEach((gallery) => {
    const galleryElement = document.querySelector(gallery.id)
    triggerFlipOnScroll(galleryElement, gallery.options)
  })
}

watch(
  () => store.loader,
  (newValue) => {
    if (!newValue) {
      scroll()
    }
  }
)
</script>

<template>
  <section class="sc-about-gallery">
    <div class="gallery-wrap">
      <div class="gallery gallery--row" id="gallery-1">
        <div :class="['gallery-reveal', anim(7)]">
          <div
            class="gallery__item gallery__item--s gallery__item-ratio-1-1"
            style="
              background-image: url(/img/home/gallery/img_home-gallery-1.jpg);
            "
          ></div>
        </div>
        <div :class="['gallery-reveal', anim(3)]">
          <div
            class="gallery__item gallery__item--l"
            style="
              background-image: url(/img/home/gallery/img_home-gallery-4.jpg);
            "
          ></div>
        </div>
        <div :class="['gallery-reveal', anim(5)]">
          <div
            class="gallery__item gallery__item--m gallery__item-ratio-1-1"
            style="background-image: url(/img/home/gallery/gallery-super-3.jpg)"
          ></div>
        </div>
        <div :class="['gallery-reveal', anim(1)]">
          <div
            :class="['gallery__item gallery__item--xl gallery__item--center']"
            style="
              background-image: url(/img/about/bg_about-experiences-view.jpg);
            "
          >
            <div class="gallery-trigger" ref="trigger" />
          </div>
        </div>
        <div :class="['gallery-reveal', anim(5)]">
          <div
            class="gallery__item gallery__item--m gallery__item-ratio-1-1"
            style="background-image: url(/img/home/gallery/gallery-super-1.jpg)"
          ></div>
        </div>
        <div :class="['gallery-reveal', anim(3)]">
          <div
            class="gallery__item gallery__item--l"
            style="
              background-image: url(/img/home/gallery/img_home-gallery-2.jpg);
            "
          ></div>
        </div>
        <div :class="['gallery-reveal', anim(7)]">
          <div
            class="gallery__item gallery__item--s gallery__item-ratio-1-1"
            style="
              background-image: url(/img/home/gallery/img_home-gallery-3.jpg);
            "
          ></div>
        </div>
        <div class="caption">
          <div class="container">
            <h2>STUNNING VIEWS.</h2>
            <h2>UNBEATABLE DEALS.</h2>
            <h2>WORLD-CLASS SERVICES.</h2>
            <p>
              A nook of paradise of foods, beverages, and 24/7 experiences in
              the island of gods
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
