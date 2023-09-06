<template>
  <div class="container">
    <div class="row">
      <div class="col-4">
        <AntiImage className="image-test" :src="imgSrc" :onClick="getAlert" />
      </div>
      <div class="col-4">
        <AntiCard
          :img="imgSrc"
          title="ini title"
          text="ini text"
          label="ini label"
          variant="boxless"
        />
      </div>
      <div class="col-4">
        <AntiButton variant="secondary">asfafasfasoaj sfo</AntiButton>
      </div>
    </div>
  </div>
  <div class="sandbox">
    <marquee-text>
      <p>
        <span class="span-sandbox" v-for="n in 10" :key="n">
          SPAN {{ n }}
        </span>
      </p>
    </marquee-text>
  </div>
</template>

<script>
export default {
  methods: {
    getAlert() {
      alert("OKE")
    },
  },
  data() {
    return {
      imgSrc:
        "https://i.pcmag.com/imagery/articles/00Cx7vFIetxCuKxQeqPf8mi-23..v1643131202.jpg",
    }
  },
}
</script>

<style></style>
