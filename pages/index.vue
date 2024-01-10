<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue"
import { Mousewheel } from "swiper/modules"

definePageMeta({
  layout: "landing",
})

const currentSlide = ref(0)

const data = [
  {
    background: "/img/home/about/Atlas-Beach-Fest.jpg",
    video: "/video/home/video_home-cover-2.mp4",
    logo: "/img/navbar/img_navbar-white-2.png",
    title: ["The Biggest", "Beach Club", "In the World"],
    buttons: [
      {
        text: "Enter Website",
        link: "/beach-club",
      },
      {
        text: "Reserve",
        link: "",
      },
    ],
    social: [
      {
        name: "facebook",
        img: "/img/social/img_social-facebook-white.svg",
        link: "https://www.facebook.com/atlasbeachclub/",
      },
      {
        name: "instagram",
        img: "/img/social/img_social-instagram-white.svg",
        link: "https://www.instagram.com/atlasbeachclub/",
      },
      {
        name: "whatsapp",
        img: "/img/social/img_social-whatsapp-white.svg",
        link: "https://www.facebook.com/atlasbeachclub/",
      },
      {
        name: "line",
        img: "/img/social/img_social-line-white.svg",
        link: "https://www.facebook.com/atlasbeachclub/",
      },
    ],
  },
  {
    background: "/img/about/super-club/img_about-banner-super.jpg",
    video: "/video/home/video_home-cover-2.mp4",
    logo: "/img/navbar/img_navbar-super.png",
    title: ["The Biggest", "Night Club", "In Bali"],
    buttons: [
      {
        text: "Enter Website",
        link: "/super-club",
      },
      {
        text: "Reserve",
        link: "",
      },
    ],
    social: [
      {
        name: "facebook",
        img: "/img/social/img_social-facebook-white.svg",
        link: "https://www.facebook.com/atlasbeachclub/",
      },
      {
        name: "instagram",
        img: "/img/social/img_social-instagram-white.svg",
        link: "https://www.instagram.com/atlasbeachclub/",
      },
      {
        name: "whatsapp",
        img: "/img/social/img_social-whatsapp-white.svg",
        link: "https://www.facebook.com/atlasbeachclub/",
      },
      {
        name: "line",
        img: "/img/social/img_social-line-white.svg",
        link: "https://www.facebook.com/atlasbeachclub/",
      },
    ],
  },
]

const handleVideoHover = (id: string) => {
  const vid = document.getElementById(id)
  vid.play()
  // if (vid && width.value >= 768) vid.play()
}

const handleVideoUnhover = (id: string) => {
  console.log("id", id)
  const vid = document.getElementById(id)
  vid.pause()
  // if (vid && width.value >= 768) vid.pause()
}

const onSlideChange = (slide: any) => {
  handleVideoUnhover(`landing-video-${currentSlide.value}`)

  currentSlide.value = slide.realIndex
  handleVideoHover(`landing-video-${slide.realIndex}`)
}

onMounted(() => {
  setTimeout(() => {
    const getWrapper = document.querySelector(".landing-page")
    getWrapper?.classList.remove("in-transition")
    handleVideoHover(`landing-video-0`)
  }, 3500)
})
</script>

<template>
  <div>
    <AntiSeo />
    <swiper
      :direction="'vertical'"
      :speed="1000"
      :slidesPerView="1.25"
      :spaceBetween="0"
      :mousewheel="true"
      :modules="[Mousewheel]"
      :onSlideChangeTransitionEnd="onSlideChange"
      class="landing-page in-transition"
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
          <AntiButton
            variant=""
            :class="[
              'btn-hint fadeInUp d18',
              `hint-${i}`,
              currentSlide === i ? '' : 'hide',
            ]"
          >
            <div class="hint-chevron">
              <span class="chevron-1" />
              <span class="chevron-2" />
            </div>
          </AntiButton>
          <div class="row-top">
            <img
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
                <h1 class="title slideInUp mb-0" :class="[`d${7 + j}`]">
                  {{ item2 }}
                </h1>
              </div>
            </div>
            <div class="button-wrapper fadeInUp d12">
              <AntiButton
                v-for="(item2, j) in item.buttons"
                :variant="j % 2 === 0 ? 'primary' : 'outline-light'"
                :link="item2.link"
                :key="j"
              >
                {{ item2.text }}
              </AntiButton>
            </div>
          </div>
          <div class="row-bottom">
            <div class="social-list fadeInUp d15">
              <a
                v-for="(item2, j) in item.social"
                :href="item2.link"
                target="_blank"
                :key="j"
              >
                <img :src="item2.img" :alt="item2.name" class="img-fluid" />
              </a>
            </div>
          </div>
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>
