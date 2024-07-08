<script setup>
import { useModal } from "vue-final-modal"
import vSelect from "vue-select"
import Datepicker from "@vuepic/vue-datepicker"
import { VueTelInput } from "vue-tel-input"
import { useVuelidate } from "@vuelidate/core"
import { required, email, maxLength, minLength } from "@vuelidate/validators"

import ModalProfileQrcode from "@/components/global/modal-profile-qrcode.vue"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const authApi = useAuth()
const store = useReservation()

const { open, close } = useModal({
  component: ModalProfileQrcode,
  attrs: computed(() => {
    return {
      onClose() {
        close()
      },
    }
  }),
})

const formData = ref({
  name: "",
  email: "",
  mobileNumber: "",
  nationality: "",
  date: "",
  gender: "",
})

const rules = {
  name: { required, minLength: minLength(6) },
  email: { required, email },
  mobileNumber: { required, minLength: minLength(10) },
  nationality: { required },
  date: { required },
  gender: { required },
}

const v$ = useVuelidate(rules, formData)

const submitForm = async () => {
  v$.value.$touch() // Trigger validation

  // If there are pending validations or errors, don't submit the form
  if (v$.value.$pending || v$.value.$error) return

  await authApi.handleEditProfile(formData.value)
}

onMounted(() => {
  store.getNationality()
})
</script>

<template>
  <div class="account-manage-profile">
    <h1 class="mb-4 text-secondary text-uppercase">Manage Profile</h1>
    <div class="mb-3 d-md-flex justify-content-between align-items-center">
      <div class="header-left d-flex mb-3 mb-md-0">
        <img
          src="/img/common/img_profile.png"
          alt="profile"
          class="img-fluid"
        />
        <AntiButton variant="outline-primary">Upload New Picture</AntiButton>
      </div>
      <AntiButton variant="" class="px-0" @click="open">
        <div class="d-flex align-items-center">
          <i class="air ai-qrcode text-primary mr-2" />
          <h6 class="mb-0 text-primary">SHOW ACCOUNT QRCODE</h6>
        </div>
      </AntiButton>
    </div>
    <form class="form" @submit.prevent="submitForm">
      <div class="form-row">
        <div class="col-12">
          <div class="input-wrapper">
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
          <div class="input-wrapper">
            <input
              v-model="formData.email"
              type="email"
              id="email"
              name="email"
              placeholder="E-mail"
              class="mb-1"
            />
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
        <div class="col-12">
          <div class="input-wrapper">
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
            <VueTelInput
              v-model="formData.mobileNumber"
              :inputOptions="{
                placeholder: 'Mobile Number',
                showDialCode: true,
              }"
              mode="international"
            />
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
        <div class="col-md-12">
          <div class="input-wrapper">
            <Datepicker
              v-model="formData.date"
              placeholder="Date of Birth (dd-mm-yyyy)"
              format="dd-MM-yyyy"
              :max-date="new Date()"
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
        <div class="col-12 mb-3">
          <p class="mb-1">Gender</p>
          <div class="d-flex" :style="{ gap: '1rem' }">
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
        </div>
        <div class="col-12">
          <AntiButton variant="primary" class="btn-block" type="submit">
            Save Changes
          </AntiButton>
        </div>
      </div>
    </form>
  </div>
</template>
