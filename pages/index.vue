<script setup>
import { Swiper, SwiperSlide } from "swiper/vue"
import { Mousewheel } from "swiper/modules"

import { dataLayer } from "@/utils/Utils"

definePageMeta({
  layout: "landing",
})

const _page = usePage()
const pagedata = await _page.getPage(undefined, "welcome")

// ======================== SEO ===========================
useSeoMeta({
  title: pagedata?.meta_title,
  description: pagedata?.meta_description,
})
// ======================== SEO ===========================

const swiperRef = ref()
const currentSlide = ref(1)

const data = [
  {
    heading: "ATLAS BEACH CLUB BALI",
    background: "/img/landing/img_landing-banner-beach-club-new.jpg",
    video: "/video/landing-page/video-landing-beach-club-new.mp4",
    iframeSrc:
      "https://streamable.com/e/jpte7s?autoplay=1&muted=1&nocontrols=1",
    iframeStopSrc:
      "https://streamable.com/e/jpte7s?autoplay=0&muted=1&nocontrols=1",
    logo: "/img/navbar/img_navbar-white-2.png",
    title: ["THE BIGGEST", "BEACH CLUB", "IN THE WORLD"],
    description: "CHILL BY DAY, PARTY BY NIGHT",
    buttons: [
      {
        text: "ENTER WEBSITE",
        link: "/beach-club",
        class: "text-nowrap",
        variant: "primary",
        datalayer: {
          event: "click_enter_website",
          content_title: "Atlas Beach Club",
        },
      },
      {
        text: "BOOK & SAVE",
        link: "/beach-club/reservation",
        variant: "light",
        class: "text-secondary text-nowrap",
        datalayer: {
          event: "click_reserve_landing_page",
          content_title: "Atlas Beach Club",
        },
        setItem: true,
      },
    ],
    social: [
      {
        name: "facebook",
        img: "/img/social/img_social-facebook-white.svg",
        link: "https://www.facebook.com/atlasbeachclub/",
        datalayer: {
          event: "click_social_landing_page",
          platform_name: "Facebook - Atlas Beach Club",
        },
      },
      {
        name: "instagram",
        img: "/img/social/img_social-instagram-white.svg",
        link: "https://www.instagram.com/atlasbeachclub/",
        datalayer: {
          event: "click_social_landing_page",
          platform_name: "Instagram - Atlas Beach Club",
        },
      },
      {
        name: "whatsapp",
        img: "/img/social/img_social-whatsapp-white.svg",
        link: "https://api.whatsapp.com/send?fbclid=PAAaaSUYuChoj1zFQ38F5ZVeYebmoBh8Zf5PxCvvfGY9wGzOa0s4Ykyp22kmo_aem_Abzfd1qPBBF33tFX-jU1EZ2pvVaYTZUkIRCdp3ujEOgf68AYLOF-jTr-pYwQMnfH5cI&phone=6281119082168",
        datalayer: {
          event: "click_social_landing_page",
          platform_name: "Whatsapp - Atlas Beach Club",
        },
      },
    ],
  },
  {
    heading: "ATLAS SUPER CLUB BALI",
    background: "/img/landing/img_landing-banner-super-club-new.jpg",
    video: "/video/landing-page/video-landing-super-club-new.mp4",
    iframeSrc:
      "https://www.youtube.com/embed/yabDCV4ccQs?autoplay=1&loop=1&playlist=yabDCV4ccQs&vq=hd1080&mute=1",
    iframeStopSrc:
      "https://www.youtube.com/embed/yabDCV4ccQs?autoplay=0&loop=1&playlist=yabDCV4ccQs&vq=hd1080&mute1",
    logo: "/img/navbar/img_navbar-super.png",
    title: ["THE BIGGEST", "NIGHT CLUB", "IN BALI"],
    description: "EXPERIENCE CLUBBING LIKE NEVER BEFORE!",
    buttons: [
      {
        text: "ENTER WEBSITE",
        link: "/super-club",
        variant: "primary-night",
        class: "text-nowrap",
        // class: "btn-primary-night",
        datalayer: {
          event: "click_enter_website",
          content_title: "Atlas Super Club",
        },
      },
      {
        text: "BOOK & SAVE",
        link: "/super-club/reservation",
        variant: "light",
        class: "text-secondary text-nowrap",
        datalayer: {
          event: "click_reserve_landing_page",
          content_title: "Atlas Super Club",
        },
        setItem: true,
      },
    ],
    social: [
      {
        name: "facebook",
        img: "/img/social/img_social-facebook-white.svg",
        link: "https://www.facebook.com/profile.php?id=100088709696030",
        datalayer: {
          event: "click_social_landing_page",
          platform_name: "Facebook - Atlas Super Club",
        },
      },
      {
        name: "instagram",
        img: "/img/social/img_social-instagram-white.svg",
        link: "https://www.instagram.com/atlassuperclub/",
        datalayer: {
          event: "click_social_landing_page",
          platform_name: "Instagram - Atlas Super Club",
        },
      },
      {
        name: "whatsapp",
        img: "/img/social/img_social-whatsapp-white.svg",
        link: "https://wa.me/6281119171168",
        datalayer: {
          event: "click_social_landing_page",
          platform_name: "Whatsapp - Atlas Super Club",
        },
      },
    ],
  },
]

function onSwiper(swiper) {
  swiperRef.value = swiper
}

const handleVideoHover = (id, src) => {
  const vid = document.getElementById(id)
  // vid?.play()
  vid.src = src
}

const handleVideoUnhover = (id, src) => {
  const vid = document.getElementById(id)
  vid.src = src
  // vid?.pause()
}

const onSlideChange = (slide) => {
  handleVideoUnhover(`landing-video-${currentSlide.value}`)

  currentSlide.value = slide.realIndex
  handleVideoHover(`landing-video-${slide.realIndex}`)
}

// const arrowClick = (id) => {
//   if (id <= 0) swiperRef.value.slideTo(1)
//   else swiperRef.value.slideTo(0)
// }

let touchstartY = 0
let touchendY = 0
let videoChangeLoop

function checkDirection() {
  if (touchendY < touchstartY) swiperRef.value.slideTo(1)
  if (touchendY > touchstartY) swiperRef.value.slideTo(0)
}

const setItemId = () => {
  localStorage.setItem("item_reserve", "click_reserve_landing_page")
  localStorage.setItem("item_name", "Click Reserve Landing Page")
}

onMounted(() => {
  document.addEventListener("touchstart", (e) => {
    touchstartY = e.changedTouches[0].screenY
  })

  document.addEventListener("touchend", (e) => {
    touchendY = e.changedTouches[0].screenY
    checkDirection()
  })

  setTimeout(() => {
    const getWrapper = document.querySelectorAll(".landing-page")
    getWrapper.forEach((wrapper) => {
      wrapper?.classList.remove("in-transition")
    })
  }, 5000)

  videoChangeLoop = setInterval(() => {
    if (currentSlide.value === 0) {
      currentSlide.value = 1
      handleVideoHover(`landing-video-${1}`)
    } else {
      currentSlide.value = 0
      handleVideoHover(`landing-video-${0}`)
    }
  }, 5000)
})

onBeforeUnmount(() => clearInterval(videoChangeLoop))
</script>

<template>
  <div>
    <h1 class="d-none">Atlas Beach Fest</h1>
    <div class="landing-page in-transition row row-0 d-none d-lg-flex">
      <div
        v-for="(item, i) in data"
        class="col-lg-6 landing-col"
        @mouseenter="
          handleVideoHover(`landing-video-desktop-${i}`, item.iframeSrc)
        "
        @mouseleave="
          handleVideoUnhover(`landing-video-desktop-${i}`, item.iframeStopSrc)
        "
        :key="i"
      >
        <!-- <video
          :id="`landing-video-desktop-${i}`"
          class="landing-video"
          muted
          loop
          preload="auto"
          playsinline
        >
          <source :src="item.video" type="video/mp4" />
        </video> -->
        <!-- <iframe
          :id="`landing-video-desktop-${i}`"
          class="landing-video"
          allow="fullscreen;autoplay"
          allowfullscreen
          src="https://streamable.com/e/ly8z5b?autoplay=1&muted=1&nocontrols=1"
        ></iframe> -->
        <iframe
          :id="`landing-video-desktop-${i}`"
          class="landing-video"
          allow="fullscreen;autoplay"
          allowfullscreen
          :src="item.iframeSrc"
        ></iframe>
        <div class="cover-landing">
          <NuxtImg
            preload
            loading="eager"
            :src="item.background"
            alt="background"
            class="img-fluid"
          />
        </div>
        <div class="row-top">
          <NuxtImg
            preload
            loading="eager"
            :src="item.logo"
            class="img-fluid navbar-img fadeInUp d5"
            alt="Navbar"
          />
        </div>
        <div class="row-center">
          <div class="title-wrapper">
            <div
              v-for="(item2, j) in item.title"
              class="overflow-hidden mb-2"
              :key="j"
            >
              <span class="h1 title slideInUp mb-0" :class="[`d${7 + j}`]">
                {{ item2 }}
              </span>
            </div>
          </div>
          <div class="overflow-hidden mb-3">
            <p class="text-wrapper slideInUp mb-0" :class="[`d10`]">
              {{ item.description }}
            </p>
          </div>
          <div class="button-wrapper fadeInUp d12">
            <AntiButton
              v-for="(item2, j) in item.buttons"
              :variant="item2.variant"
              :class="item2.class"
              :link="item2.link"
              @click="
                () => {
                  if (item2.setItem) {
                    setItemId()
                  }
                  dataLayer(item2.datalayer)
                }
              "
              :key="j"
            >
              {{ item2.text }}
            </AntiButton>
          </div>
        </div>
        <div class="row-bottom">
          <div class="social-list fadeInUp d15">
            <div
              v-for="(item2, j) in item.social"
              :key="j"
              @click="() => dataLayer(item2.datalayer)"
            >
              <a :href="item2.link" target="_blank">
                <NuxtImg
                  loading="lazy"
                  :src="item2.img"
                  :alt="item2.name"
                  class="img-fluid"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <swiper
      @swiper="onSwiper"
      @slideChange="onSlideChange"
      :direction="'vertical'"
      :speed="1000"
      :slidesPerView="2"
      :spaceBetween="0"
      :mousewheel="true"
      :modules="[Mousewheel]"
      :allowTouchMove="false"
      class="landing-page in-transition d-lg-none"
    >
      <swiper-slide v-for="(item, i) in data" :key="i">
        <div class="landing-col mobile">
          <video
            :id="`landing-video-${i}`"
            class="landing-video"
            muted
            loop
            preload="auto"
            playsinline
            :poster="item.background"
          >
            <source :src="item.video" type="video/mp4" />
          </video>

          <div
            :style="{ backgroundImage: `url(${item.background})` }"
            :class="['cover-landing', currentSlide === i ? 'hide' : '']"
          />
          <!-- <AntiButton
            variant=""
            :class="[
              'btn-hint fadeInUp d18',
              `hint-${i}`,
              currentSlide === i ? '' : 'hide',
            ]"
            @click="arrowClick(i)"
          >
            <div class="hint-chevron">
              <span class="chevron-1" />
              <span class="chevron-2" />
            </div>
          </AntiButton> -->
          <div class="row-top">
            <NuxtImg
              loading="lazy"
              :src="item.logo"
              class="img-fluid navbar-img fadeInUp d5 mb-3"
              alt="Navbar"
            />
          </div>
          <div class="row-center w-100">
            <div class="title-wrapper">
              <div
                v-for="(item2, j) in item.title"
                class="overflow-hidden mb-2"
                :key="j"
              >
                <span class="title slideInUp mb-0" :class="[`d${7 + j}`]">
                  {{ item2 }}
                </span>
              </div>
            </div>
            <div class="overflow-hidden mb-3">
              <p class="text-wrapper slideInUp mb-0" :class="[`d10`]">
                {{ item.description }}
              </p>
            </div>
            <div class="row fadeInUp d12">
              <div v-for="(item2, j) in item.buttons" class="col-6" :key="j">
                <AntiButton
                  :variant="item2.variant"
                  :link="item2.link"
                  :class="item2.class"
                  @click="
                    () => {
                      if (item2.setItem) {
                        setItemId()
                      }
                      dataLayer(item2.datalayer)
                    }
                  "
                  className="btn-block mb-2"
                >
                  {{ item2.text }}
                </AntiButton>
              </div>
            </div>
          </div>
          <div class="row-bottom">
            <div class="social-list fadeInUp d15">
              <div
                v-for="(item2, j) in item.social"
                @click="() => dataLayer(item2.datalayer)"
                :key="j"
              >
                <a :href="item2.link" target="_blank">
                  <NuxtImg
                    loading="lazy"
                    :src="item2.img"
                    :alt="item2.name"
                    class="img-fluid"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>
