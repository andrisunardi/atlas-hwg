<script lang="ts" setup>
// import Social from "@/components/global/social.vue";

const footerLink = reactive([
  // {
  //   title: "Manage Booking",
  //   link: "#",
  // },
  {
    title: "360° View",
    link: "https://360.atlasbeachfest.com/?_gl=1*eqrv1y*_ga*MTIwNjk2MzEwOC4xNjg3NTEwNjUw*_ga_1HE4F95LJY*MTY4OTIzMzI4NS44LjEuMTY4OTIzNDk0MS42MC4wLjA",
  },
  // {
  //   title: "Tenants",
  //   link: "https://atlasbeachfest.com/communal-area/",
  // },
  {
    title: "Press Release",
    link: "https://atlasbeachfest.com/press-release/",
  },
  {
    title: "News",
    link: "https://atlasbeachfest.com/rilisan-pers/",
  },
  {
    title: "Articles",
    link: "https://atlasbeachfest.com/articles/",
  },
]);

const socialData = reactive([
  {
    type: "facebook",
    title: "",
    url: "https://www.facebook.com",
  },
  {
    type: "instagram",
    title: "",
    url: "https://www.instagram.com",
  },
  { type: "twitter", title: "", url: "https://www.twitter.com" },
  {
    type: "whatsapp",
    title: "",
    url: "https://www.whatsapp.com",
  },
]);
</script>

<template>
  <footer class="footer">
    <div class="container pt-5 pb-3">
      <div class="row">
        <div class="col-lg-3 col-left">
          <AntiImage
            src="/img/navbar/img_navbar-primary.png"
            className="img-fluid footer-logo"
            alt="Atlas Logo"
          />
          <p class="footer-text">
            Jalan Pantai Berawa No. 88, Desa Tibubeneng, Kec. Kuta Utara, Kab. Badung,
            Bali 80361, Indonesia
          </p>
          <div class="footer-contact">
            <p>
              <b>HOTLINE </b>
              <a href="tel:+623613007222" class="btn-link contact-link">
                +62 361 3007 222
              </a>
            </p>
            <p>
              <b>EMAIL </b>
              <a href="mailto:cs@atlasbeachfest.com" class="btn-link contact-link">
                cs@atlasbeachfest.com
              </a>
            </p>
          </div>
          <div class="mb-4 d-lg-none">
            <Social />
          </div>
        </div>
        <div class="offset-lg-1 col-lg-5 col-middle pt-md-down-3">
          <label class="footer-label">Other Links</label>
          <ul class="footer-link">
            <li v-for="(item, i) in footerLink" :key="i" class="link-item">
              <NuxtLink class="btn-link font-weight-normal" :to="item.link">
                {{ item.title }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="bottom-text">
          <p class="mb-0">
            © 2023 Atlas Beach Fest. Site by
            <a target="_blank" class="btn btn-link" href="https://www.antikode.com"
              >Antikode</a
            >.
          </p>
        </div>
        <div class="d-lg-block d-none">
          <Social />
        </div>
      </div>
    </div>
    <div class="footer-line">
      <div class="first-line" />
      <div class="second-line" />
    </div>
  </footer>
</template>

<style></style>
