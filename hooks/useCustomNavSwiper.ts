// import { ref, Ref } from "vue"

// interface CustomNavSwiperProps {
//   swiperRef: any
//   handlePrev: () => void
//   handleNext: () => void
//   index: number
// }

// export function useCustomNavSwiper(): CustomNavSwiperProps {
//   const swiperRef = ref(null)

//   const index = ref<number>(swiperRef.value?.swiper?.realIndex || 0)

//   const handlePrev = () => {
//     if (swiperRef.value?.swiper) {
//       swiperRef.value.swiper.slidePrev()
//       index.value = swiperRef.value.swiper.realIndex
//     } else if (swiperRef.value) {
//       swiperRef.value.slidePrev()
//       index.value = swiperRef.value.realIndex
//     }
//   }

//   const handleNext = () => {
//     if (swiperRef.value?.swiper) {
//       swiperRef.value.swiper.slideNext()
//       index.value = swiperRef.value.swiper.realIndex
//     } else if (swiperRef.value) {
//       swiperRef.value.slideNext()
//       index.value = swiperRef.value.realIndex
//     }
//   }

//   return [swiperRef, handlePrev, handleNext, index]
// }
