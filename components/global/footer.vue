<script lang="ts" setup>
import moment from "moment-timezone"

import { Form } from "vee-validate"
import { toTypedSchema } from "@vee-validate/yup"
import * as yup from "yup"

import Social from "@/components/global/social.vue"
import {
  superClubFooter,
  beachClubFooter,
  defaultFooter,
} from "@/data/navbar-list"
import { dataLayer } from "@/utils/Utils"

const page = usePage()
const _contact = useContact()
const router = useRouter()
const route = useRoute()
const submitting = ref(false)

const isSuperClub = computed(() => route.path.includes("super-club"))

const outlet_id = page.getOutletId

const validationSchema = toTypedSchema(
  yup.object({
    email: yup.string().email().required(),
  })
)

// Submit handler
async function onSubmit(values: any, { resetForm }: any) {
  const nuxtApp = useNuxtApp()

  // Submit to API
  submitting.value = true

  try {
    const postData = {
      outlet_id: outlet_id,
      email: values.email,
    }

    const submitForm = await _contact.handleNewsLetter(postData)

    if (submitForm.status === 200) {
      resetForm()
      nuxtApp?.$toast["success"](
        `<b>SUBSCRIBE SUCCESS!</b>\n${submitForm.message}`
      )

      window.dataLayer?.push({
        event: "subscribe_newsletter",
      })
    }
  } finally {
    submitting.value = false
  }

  // after integration done, need to move this datalayer into success state
}

function filteredFooterMenu() {
  if (router.currentRoute.value.path.includes("super-club")) {
    return superClubFooter
  } else if (router.currentRoute.value.path.includes("beach-club")) {
    return beachClubFooter
  }
  return beachClubFooter
}

const clickLink = (data: any) => {
  dataLayer({
    event: "click_footer_link",
    button_click: data.title,
  })
}
</script>

<template>
  <footer class="footer">
    <div class="container py-4">
      <div class="row row-5">
        <div class="col-xl-4 col-left">
          <!-- src="/img/navbar/img_navbar-primary.png" -->
          <AntiImage
            :src="
              isSuperClub
                ? `/img/navbar/img_navbar-super.png`
                : '/img/navbar/img_navbar-primary.png'
            "
            className="img-fluid footer-logo"
            alt="Atlas Logo"
          />
          <AntiImage
            :src="`/img/common/img_wonderful-indonesia${
              isSuperClub ? '-white' : ''
            }.png`"
            className="img-fluid footer-wonderful"
            alt="Wonderful Indonesia"
          />
          <p class="text-muted font-size-12px">
            Official Co-Branding Partner of Wonderful Indonesia by The Ministry
            of Tourism and Creative Economy
          </p>
          <p class="footer-text">
            Jalan Pantai Berawa No. 88, Desa Tibubeneng, Kec. Kuta Utara, Kab.
            Badung, Bali 80361, Indonesia
          </p>
          <div class="footer-contact">
            <p>
              <b>HOTLINE </b>
              <a
                href="https://atlasbeachfest-id.scan-jkt.miitel.app/scancall/13603905e9773bfe"
                class="btn-link contact-link"
                @click="
                  () =>
                    dataLayer({
                      event: 'click_hotline',
                      content_placement: 'Footer',
                    })
                "
              >
                +62 361 3007 222 (Free of Charge)
              </a>
            </p>
            <p>
              <b>EMAIL </b>
              <a
                href="mailto:cs@atlasbeachfest.com"
                class="btn-link contact-link"
                @click="
                  () =>
                    dataLayer({
                      event: 'click_email',
                      content_placement: 'Footer',
                    })
                "
              >
                cs@atlasbeachfest.com
              </a>
            </p>
          </div>
          <div class="mb-4 d-lg-none">
            <Social />
          </div>
        </div>
        <div class="col-xl-4 order-xl-3">
          <label class="footer-label">Stay Updated with Us</label>
          <Form
            :validation-schema="validationSchema"
            class="form-newsletter"
            @submit="onSubmit"
          >
            <AntiVeeFormInput
              id="email"
              name="email"
              type="text"
              placeholder="Input your email here"
            />
            <div class="btn-submit">
              <AntiButton variant="" type="submit" :disabled="submitting">
                Submit
              </AntiButton>
            </div>
          </Form>
          <div class="d-lg-block d-none">
            <Social />
          </div>
        </div>
        <div class="col-xl-4 col-middle pt-md-down-3">
          <label class="footer-label">Other Links</label>
          <ul class="footer-link">
            <li
              v-for="(item, i) in filteredFooterMenu()"
              :key="i"
              class="link-item"
              @click="() => clickLink(item)"
            >
              <NuxtLink class="btn-link" :to="item.link" :target="item?.target">
                {{ item.title }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="bottom-text">
          <p class="mb-0">
            © {{ moment().format("YYYY") }} Atlas Beach Fest — All rights
            reserved. Site by
            <a
              target="_blank"
              class="btn btn-link"
              href="https://www.antikode.com/?utm_source=atlas-website-footer&utm_medium=referral&utm_campaign=atlas-website"
            >
              Antikode </a
            >.
          </p>
        </div>
        <!-- <div class="d-lg-block d-none">
          <Social />
        </div> -->
      </div>
    </div>
    <div class="footer-line">
      <div class="first-line" />
      <div class="second-line" />
    </div>
  </footer>
</template>

<style></style>
