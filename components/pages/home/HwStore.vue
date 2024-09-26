<script setup lang="ts">
import { useScrollAnim } from "@/hooks/useScrollAnim"

const router = useRouter()
const [target, anim] = useScrollAnim()

const isSuperClub = router.currentRoute.value.path.includes("super-club")
</script>

<template>
  <section class="sc-home-hwstore py-5" ref="target">
    <div class="container">
      <div class="row row-0" :class="anim(1)">
        <div class="col-lg-7 col-image">
          <AntiImage
            :src="
              isSuperClub
                ? '/img/home/img_home-hwstore-dark.jpg'
                : '/img/home/img_home-hwstore.jpg'
            "
            className="img-fluid "
            alt="HW Store"
          />
        </div>
        <div class="col-lg-5 col-body">
          <div class="hw-store-body">
            <AntiImage
              src="/img/home/img_home-hwstore-vector.png"
              className="img-fluid vector"
              alt="HW Store vector"
            />
            <!-- <AntiImage
              src="/img/home/img_home-hwstore-text.png"
              className="img-fluid mb-4"
              alt="HW Store"
            /> -->
            <h4 class="label mb-0">Flying Now</h4>
            <h2 class="title mb-2">
              holywings<sup class="font-weight-normal">®</sup>
              store
            </h2>
            <h4 class="label mb-2">Atlas Beach Club, Bali</h4>
            <AntiButton
              variant="primary"
              link="https://www.instagram.com/holywings_store"
              target="_blank"
            >
              DISCOVER OUR STORE TODAY
            </AntiButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
