<script setup>
import Social from "@/components/global/social.vue"

const { error } = defineProps(["error"])

const router = useRouter()
const route = useRoute()
const isSuperClub = computed(() => route.path.includes("super-club"))
const statusCode = error.statusCode

const data404 = {
  title1: "OOPS, LOOKS LIKE",
  title2: "WE HIT A LITTLE BUMP!",
  description:
    "We can’t seem to find the page you’re looking for. Let’s get you back on track!",
  button: {
    text: "Back to Home",
    onClick: () => router.push("/"),
  },
}

const data500 = {
  title1: "OOPS, OUR SERVER HITS",
  title2: "A TEMPORARY RIPTIDE!",
  description:
    "Our apologies, we need some time to secure our track. Please wait for a while to make sure you catch the next wave of excitement.",
  button: {
    text: "Refresh",
    onClick: () => window.location.reload(),
  },
}

const data503 = {
  title1: "WE’RE MAKING WAVES!",
  title2: "BEHIND THE SCENES",
  description:
    "Don’t worry, it’s just a short intermission. We’ll be back with a fresher look and get ready to ride the next wave of excitement with us very soon!",
  button: {
    text: "Refresh",
    onClick: () => window.location.reload(),
  },
}

const errData = ref(data404)

onMounted(async () => {
  if (statusCode === 500) errData.value = data500
  else if (statusCode === 503) errData.value = data503

  console.error("error=>", error)
})
</script>

<template>
  <div>
    <NuxtLayout :name="statusCode === 503 ? 'maintenance' : '404'">
      <AntiCover
        :img="
          isSuperClub
            ? '/img/common/banner-404.jpg'
            : '/img/home/about/Atlas-Beach-Fest.jpg'
        "
        :img-height="`h-vh-100 ${statusCode !== 503 ? 'h-md-600px' : ''}`"
        :title-line1="errData.title1"
        :title-line2="errData.title2"
        content-max-width="w-md-750px"
        label=""
        :img-overlay="20"
        :text="errData.description"
      >
        <AntiButton
          v-if="statusCode !== 503"
          variant="primary"
          class-name="mt-4"
          @click="errData.button.onClick"
        >
          {{ errData.button.text }}
        </AntiButton>
        <div v-if="statusCode === 503" class="mt-4">
          <h5>SEE YOU ON SOCIALS</h5>
          <Social icon-class-name="text-white" />
        </div>
      </AntiCover>
    </NuxtLayout>
  </div>
</template>
