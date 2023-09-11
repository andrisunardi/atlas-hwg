<script lang="ts" setup>
import { useScrollAnim } from "@/hooks/useScrollAnim"
import Parallaxy from "@lucien144/vue3-parallaxy"

const slide = ref(0)

onMounted(() => {
  setInterval(() => {
    if (slide.value === 0) slide.value = 1
    else slide.value = 0
  }, 5000)
})

// const checkSlideChange = () => {
//   const sectionHeight = this.$refs.target.offsetHeight
//   const halfSectionHeight = sectionHeight / 4
//   const sectionTopOffset = this.$refs.target.offsetTop
//   const scrollPosition = window.pageYOffset
//   const middleOfSection = sectionTopOffset + halfSectionHeight
//   const middleReached = scrollPosition >= middleOfSection

//   if (middleReached) this.slide = 1
//   else this.slide = 0
// }
// window.addEventListener("scroll", checkSlideChange)

const [target, anim] = useScrollAnim()
</script>

<template>
  <section id="home-about" class="sc-home-about" ref="target">
    <Parallaxy :speed="75" class="img-parallax">
      <AntiImage
        src="/img/home/about/Atlas-Beach-Fest.jpg"
        :class="['img-fluid img-about', slide === 0 ? '' : 'hide']"
        alt="Beach Club"
        :quality="100"
        width="1977"
        height="1319"
      />
      <AntiImage
        src="/img/home/about/Atlas-Night-Club.jpg"
        :class="['img-fluid img-about', slide === 1 ? '' : 'hide']"
        alt="Beach Club"
        :quality="100"
        width="1977"
        height="1319"
      />
    </Parallaxy>
    <div class="about-wrapper">
      <div class="container">
        <h6 :class="['d-none d-md-block', anim(2)]">
          EXPERIENCE ATLAS BEACH FEST
        </h6>
        <div class="about-title">
          <h2 :class="['title', anim(3)]">The Biggest</h2>
          <div :class="['double-title', anim(4)]">
            <h2
              :class="[
                'title',
                slide === 0
                  ? 'scroll-slideInUp slideInUp d2'
                  : ' scroll-slideOutUp slideOutUp',
              ]"
            >
              Beach Club
            </h2>
            <h2
              :class="[
                'title',
                slide === 1
                  ? 'scroll-slideInDown slideInDown d2'
                  : ' scroll-slideOutDown slideOutDown',
              ]"
            >
              Night Club
            </h2>
          </div>
          <div :class="['double-title mb-4', anim(5)]">
            <h2 :class="['title', slide === 0 ? 'fadeIn d3' : 'fadeOut']">
              In the World
            </h2>
            <h2 :class="['title', slide === 1 ? 'fadeIn d3' : 'fadeOut']">
              In Bali
            </h2>
          </div>
        </div>
        <p :class="['description', anim(6)]">
          By day, enjoy the sun by the poolside in the biggest beach club in the
          world; by night, immerse yourself in the electric atmosphere of the
          biggest night club in Bali.
        </p>
        <div class="about-button">
          <AntiButton
            variant="primary"
            :id="`btn-about-beach-club`"
            size=""
            :class-name="anim(7)"
            link="https://atlasbeachfest.com/beach-club/"
            target="_blank"
          >
            Atlas Beach Club
          </AntiButton>
          <AntiButton
            variant="primary"
            :id="`btn-about-night-club`"
            size=""
            :className="anim(8)"
            link="https://atlasbeachfest.com/night-club/"
            target="_blank"
          >
            Atlas Super Club
          </AntiButton>
        </div>
      </div>
    </div>
  </section>
</template>

<style></style>
