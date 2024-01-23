<script setup lang="ts">
type Props = {
  title: string
  description: string
  image: string
}

const router = useRoute()

const props = withDefaults(defineProps<Props>(), {
  title: "World's Biggest Beach Club & Super Club in Bali | Atlas Beach Fest",
  description:
    "Escape to paradise at Atlas Beach Club, the ultimate coastal experience with pristine sands, exclusive loungers, & tropical cocktails. Unwind & embrace pure bliss at the world's biggest beach club. Plan your visit now!",
  image: "/favicon/richlink.png",
})
</script>

<template>
  <div>
    <Head>
      <Meta charSet="utf-8" />
      <Meta name="language" content="english" />
      <Meta httpEquiv="content-type" content="text/html" />

      <Title>{{ title }}</Title>
      <Meta name="description" :content="props.description" />
      <!-- <Meta name="robots" content="index,follow" /> -->

      <Meta property="og:type" content="website" />

      <!-- temporary hardcode. need to integrate -->
      <Meta property="og:url" :content="router.fullPath" />

      <Meta property="og:title" :content="props.title" />
      <Meta property="og:description" :content="props.description" />
      <Meta name="og:image" :content="props.image" />

      <Meta property="twitter:card" content="summary_large_image" />

      <!-- temporary hardcode. need to integrate -->
      <Meta property="twitter:url" :content="router.fullPath" />

      <Meta property="twitter:title" :content="props.title" />
      <Meta property="twitter:description" :content="props.description" />
      <Meta property="twitter:image" :content="props.image" />

      <Link
        rel="apple-touch-icon"
        sizes="57x57"
        href="/favicon/apple-icon-57x57.png"
      />
      <Link
        rel="apple-touch-icon"
        sizes="60x60"
        href="/favicon/apple-icon-60x60.png"
      />
      <Link
        rel="apple-touch-icon"
        sizes="72x72"
        href="/favicon/apple-icon-72x72.png"
      />
      <Link
        rel="apple-touch-icon"
        sizes="76x76"
        href="/favicon/apple-icon-76x76.png"
      />
      <Link
        rel="apple-touch-icon"
        sizes="114x114"
        href="/favicon/apple-icon-114x114.png"
      />
      <Link
        rel="apple-touch-icon"
        sizes="120x120"
        href="/favicon/apple-icon-120x120.png"
      />
      <Link
        rel="apple-touch-icon"
        sizes="144x144"
        href="/favicon/apple-icon-144x144.png"
      />
      <Link
        rel="apple-touch-icon"
        sizes="152x152"
        href="/favicon/apple-icon-152x152.png"
      />
      <Link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/favicon/apple-icon-180x180.png"
      />
      <Link
        rel="icon"
        type="image/png"
        sizes="192x192"
        href="/favicon/android-icon-192x192.png"
      />
      <Link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon/favicon-32x32.png"
      />
      <Link
        rel="icon"
        type="image/png"
        sizes="96x96"
        href="/favicon/favicon-96x96.png"
      />
      <Link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon/favicon-16x16.png"
      />
      <Link rel="manifest" href="/favicon/manifest.json" />
      <Meta name="msapplication-TileColor" content="#ffffff" />
      <Meta
        name="msapplication-TileImage"
        content="/favicon/ms-icon-144x144.png"
      />
      <Meta name="theme-color" content="#ffffff" />
    </Head>
  </div>
</template>
