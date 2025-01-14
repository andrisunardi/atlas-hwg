<script setup>
import "vue-tel-input/vue-tel-input.css"
import "vue-select/dist/vue-select.css"

import { useModal } from "vue-final-modal"
import vSelect from "vue-select"
import Datepicker from "@vuepic/vue-datepicker"
import { VueTelInput } from "vue-tel-input"
import { useVuelidate } from "@vuelidate/core"
import { required, email, maxLength, minLength } from "@vuelidate/validators"

import ModalProfileQrcode from "@/components/global/modal-profile-qrcode.vue"

import { handleCountryChange, handleVueTelInput } from "@/utils/Utils"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const render = ref(false)

const authApi = useAuth()
const store = useReservation()

const accountInfo = computed(() => authApi.accountInfo)
const imageUploading = ref(false)
const isSubmitting = ref(false)

await store.getNationality()

const { open, close } = useModal({
  component: ModalProfileQrcode,
  attrs: computed(() => {
    return {
      uniqueId: accountInfo?.value?.unique_identifier,
      title: "ACCOUNT CODE",
      description: "Show the code below to the receptionist",
      type: "account",
      onClose() {
        close()
      },
    }
  }),
})

const formData = ref({
  name: accountInfo.value.name || "",
  email: accountInfo.value.email || "",
  mobileNumber: `+${accountInfo.value.phone}` || "",
  nationality: accountInfo.value.nationality
    ? {
        label: accountInfo?.value?.nationality?.name,
        value: accountInfo?.value?.nationality?.name,
        id: accountInfo?.value?.nationality?.id,
      }
    : "",
  date: new Date(accountInfo.value.date_of_birth) || "",
  gender: accountInfo.value.gender,
})

const rules = {
  name: { required, minLength: minLength(6) },
  email: { required, email },
  mobileNumber: { required, minLength: minLength(10) },
  nationality: { required },
  date: { required },
  gender: { required },
}

const handleFieldDataLayer = (name, type) => {
  dataLayer({
    event: "field_personal_data_click",
    field_location: "Manage Profile",
    field_name: name, // Phone Number, E-mail, Nationality
    field_type: type, // Text Box, Text Box, Drop Down List
    field_section: "Manage Profile",
  })
}

const v$ = useVuelidate(rules, formData)

const submitForm = async () => {
  v$.value.$touch() // Trigger validation

  // If there are pending validations or errors, don't submit the form
  if (v$.value.$pending || v$.value.$error) return

  isSubmitting.value = true
  const { status } = await authApi.handleEditProfile(formData.value)

  if (status === 200) {
    await authApi.handleAccountInfo()

    useNuxtApp()?.$toast["success"](`<b>EDIT PROFILE SUCCESS!</b>`)

    // Update formData with the new accountInfo data
    formData.value = {
      name: accountInfo.value.name || "",
      email: formData.value.email || "",
      mobileNumber: `${formData.value.mobileNumber}` || "",
      nationality: accountInfo.value.nationality
        ? {
            label: accountInfo?.value?.nationality?.name,
            value: accountInfo?.value?.nationality?.name,
            id: accountInfo?.value?.nationality?.id,
          }
        : "",
      date: new Date(accountInfo.value.date_of_birth) || "",
      gender: accountInfo.value.gender || "",
    }
    isSubmitting.value = false
  }
}

const onFileSelect = async (e) => {
  let file = e?.target?.files[0]
  imageUploading.value = true
  if (file) {
    await authApi.handleUploadImage(file)
    imageUploading.value = false
  }
}

onMounted(() => {
  setTimeout(() => {
    render.value = true
  }, 150)
})
</script>

<template>
  <div class="account-manage-profile">
    <h1 class="mb-3 text-secondary text-uppercase">Manage Profile</h1>
    <div class="mb-4 d-md-flex justify-content-between align-items-center">
      <div class="header-left d-flex mb-3 mb-md-0">
        <div class="img-wrapper position-relative">
          <NuxtImg
            loading="lazy"
            :src="accountInfo?.image_url || '/img/common/img_profile.png'"
            alt="profile"
            class="img-fluid aspect-circle w-100 h-100"
          />
          <div v-if="imageUploading" class="uploading">
            <i class="air ai-spinner-third text-white is-loading"></i>
          </div>
        </div>
        <div>
          <AntiButton
            variant="outline-primary"
            class="py-2"
            @click="$refs.FileInput.click()"
          >
            Upload New Picture
          </AntiButton>
        </div>
        <input
          ref="FileInput"
          type="file"
          name="image"
          style="display: none"
          @change="onFileSelect"
        />
      </div>
      <AntiButton
        v-if="accountInfo?.unique_identifier"
        variant=""
        class="px-0 d-none d-md-block"
        @click="
          () => {
            dataLayer({
              event: 'show_qr_profile',
              button_click: 'Show QR',
              content_section: 'Manage Profile Section',
            })
            open()
          }
        "
      >
        <div class="d-flex align-items-center">
          <i class="air ai-qrcode text-primary mr-md-2" />
          <h6 class="mb-0 text-primary">SHOW ACCOUNT QRCODE</h6>
        </div>
      </AntiButton>
    </div>
    <form v-if="render" class="form" @submit.prevent="submitForm">
      <div class="form-row">
        <div class="col-12">
          <div
            class="input-wrapper"
            @click="handleFieldDataLayer('name', 'Text Box')"
          >
            <input
              v-model="formData.name"
              type="text"
              id="name"
              name="name"
              placeholder="Name"
              :class="{ error: v$.name.$errors.length }"
            />
            <div
              class="input-errors"
              v-for="error of v$.name.$errors"
              :key="error.$uid"
            >
              <span class="font-size-12px text-danger">
                {{ error.$message }}
              </span>
            </div>
          </div>
        </div>
        <div class="col-md-12">
          <div
            class="input-wrapper"
            @click="handleFieldDataLayer('email', 'Text Box')"
          >
            <input
              v-model="formData.email"
              type="email"
              id="email"
              name="email"
              placeholder="E-mail"
              class="mb-1"
              disabled
            />
            <!-- :disabled="accountInfo.email_verified_at" -->
            <!-- <div v-if="accountInfo.email_verified_at" class="input-verified">
              <span class="text-uppercase">
                <b class="d-none d-md-inline">Email Verified</b>
                <NuxtImg loading="lazy" src="/img/profile/check-round.svg" alt="check" />
              </span>
            </div>
            <nuxt-link
              v-else
              href="/account/manage-profile/verify?type=email"
              role="button"
              class="input-verified not-verified p-0"
            >
              <span class="text-uppercase">
                <i class="air ai-info-circle mr-md-2" />
                <b class="d-none d-md-inline">Verify Email</b>
              </span>
            </nuxt-link> -->
            <div
              class="input-errors"
              v-for="error of v$.email.$errors"
              :key="error.$uid"
            >
              <span class="font-size-12px text-danger">
                {{ error.$message }}
              </span>
            </div>
          </div>
        </div>
        <div class="col-md-12">
          <div
            class="input-wrapper"
            @click="handleFieldDataLayer('mobileNumber', 'Text Box')"
          >
            <VueTelInput
              v-model="formData.mobileNumber"
              :inputOptions="{
                placeholder: 'Mobile Number',
                showDialCode: true,
              }"
              :disabled="accountInfo?.phone"
              mode="international"
              :autoFormat="false"
              v-on:country-changed="
                (e) => handleCountryChange(e, formData, 'mobileNumber')
              "
              @input="() => handleVueTelInput(formData, 'mobileNumber')"
            />
            <!-- :disabled="accountInfo.phone_verified_at" -->
            <!-- <div v-if="accountInfo.phone_verified_at" class="input-verified">
              <span class="text-uppercase">
                <b class="d-none d-md-inline">Phone Number Verified</b>
                <NuxtImg loading="lazy" src="/img/profile/check-round.svg" alt="check" />
              </span>
            </div>
            <nuxt-link
              v-else
              href="/account/manage-profile/verify?type=WhatsApp"
              role="button"
              class="input-verified not-verified p-0"
            >
              <span class="text-uppercase">
                <i class="air ai-info-circle mr-2" />
                <b class="d-none d-md-inline">Verify Phone Number</b>
              </span>
            </nuxt-link> -->
            <div
              class="input-errors"
              v-for="error of v$.mobileNumber.$errors"
              :key="error.$uid"
            >
              <span class="font-size-12px text-danger">
                {{ error.$message }}
              </span>
            </div>
          </div>
        </div>
        <div class="col-12">
          <div
            class="input-wrapper"
            @click="handleFieldDataLayer('nationality', 'Dropdown List')"
          >
            <vSelect
              v-model="formData.nationality"
              :options="store.nationality"
              id="nationality"
              name="nationality"
              placeholder="Nationality"
              :searchable="true"
              :clearable="false"
            />
            <div
              class="input-errors"
              v-for="error of v$.nationality.$errors"
              :key="error.$uid"
            >
              <span class="font-size-12px text-danger">
                {{ error.$message }}
              </span>
            </div>
          </div>
        </div>
        <div class="col-md-12">
          <div class="input-wrapper">
            <Datepicker
              v-model="formData.date"
              placeholder="Date of Birth (dd-mm-yyyy)"
              format="dd-MM-yyyy"
              auto-apply
              :max-date="new Date()"
              @open="handleFieldDataLayer('dateOfBirth', 'Date Picker')"
            />
            <div
              class="input-errors"
              v-for="error of v$.date.$errors"
              :key="error.$uid"
            >
              <span class="font-size-12px text-danger">
                {{ error.$message }}
              </span>
            </div>
          </div>
        </div>
        <die class="col-12 mb-3">
          <p class="mb-1">Gender</p>
          <div
            class="d-flex"
            :style="{ gap: '1rem' }"
            @click="handleFieldDataLayer('gender', 'Radio Box')"
          >
            <div class="cursor-pointer">
              <input
                type="radio"
                id="male"
                value="1"
                class="mr-2"
                v-model="formData.gender"
              />
              <label class="cursor-pointer mb-0" for="male">Male</label>
            </div>
            <div class="cursor-pointer">
              <input
                type="radio"
                id="female"
                value="2"
                class="mr-2"
                v-model="formData.gender"
              />
              <label class="cursor-pointer mb-0" for="female"> Female </label>
            </div>
          </div>
          <div
            class="input-errors"
            v-for="error of v$.gender.$errors"
            :key="error.$uid"
          >
            <span class="font-size-12px text-danger">
              {{ error.$message }}
            </span>
          </div>
        </die>
        <div class="col-12">
          <AntiButton
            variant="primary"
            class="btn-block mb-5 mb-md-0"
            :class="isSubmitting ? 'loading' : ''"
            type="submit"
            @click="
              () => {
                dataLayer({
                  event: 'click_save_changes_profile',
                })
              }
            "
          >
            Save Changes
          </AntiButton>
        </div>
      </div>
    </form>
  </div>
</template>
