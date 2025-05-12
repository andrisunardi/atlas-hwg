<script setup lang="ts">
import vSelect from "vue-select"
import { VueTelInput } from "vue-tel-input"
import Datepicker from "@vuepic/vue-datepicker"

import { useScrollAnim } from "@/hooks/useScrollAnim"

// ** Utils
import {
  dataLayer,
  handleVueTelInput,
  handleCountryChange,
} from "@/utils/Utils"

const config = useRuntimeConfig()

const { validate, formData, submitForm } = defineProps<{
  validate?: any
  formData?: any
  submitForm?: any
}>()

const store = useReservation()
const page = usePage()
const [target, anim] = useScrollAnim("fadeInUp")

const showTooltip = ref(false)

const outlet_id = page.getOutletId

// make this reactive so it updates if outlet_id ever changes
const isBeachClub = computed(() => outlet_id === BEACH_CLUB_OUTLET_ID)

// now define your min/max as COMPUTEDs
const minTime = computed(() =>
  isBeachClub.value ? { hours: 10, minutes: 0 } : { hours: 21, minutes: 0 }
)

const maxTime = computed(() =>
  isBeachClub.value
    ? { hours: 23, minutes: 0 }
    : // note: times “past midnight” get tricky; see below
      { hours: 2, minutes: 0 }
)

const handleFieldDataLayer = (name: string, type: string) => {
  dataLayer({
    event: "field_personal_data_click",
    field_location: "Reservation",
    field_name: name, // Phone Number, E-mail, Nationality
    field_type: type, // Text Box, Text Box, Drop Down List
    field_section: "Reservation",
  })
  // meta
  dataLayer({
    event: "field_personal_data_click_477594907087579",
    meta_event: "Field_Pesonal_Data",
  })
  // tiktok
  dataLayer({
    event: "field_personal_data_click_7246300868616716289",
    tiktok_trigger_event: "field_personal_data_click",
  })
}

watchEffect(() => {
  if (store.timer.active) showTooltip.value = true
})
</script>

<template>
  <div v-if="formData" class="form-body" ref="target">
    <div class="mb-4">
      <div class="form-body-header">
        <div>
          <h2 :class="['title-secondary mb-0', anim(7)]">
            FILL IN YOUR <br class="d-md-none" />
            DETAILS
          </h2>
        </div>
        <VMenu
          v-if="store.timer.active"
          :triggers="['hover', 'click']"
          placement="bottom-end"
          :shown="showTooltip"
        >
          <div>
            <div class="form-timer">
              <span class="timer-label">Book in</span>
              <span class="timer-value">{{ store.formattedTime }}</span>
            </div>
          </div>

          <template #popper>
            <div class="timer-tooltip p-2">
              <p class="mb-0">
                {{ store.counterMessage }}
              </p>
            </div>
          </template>
        </VMenu>
      </div>
      <p :class="['title-secondary', anim(8)]">
        Review your booking before you proceed to payment
      </p>
    </div>

    <h3 :class="['h5 text-uppercase', anim(9)]">Contact Details</h3>

    <form
      :class="['form', anim(11)]"
      @submit.prevent="submitForm"
      id="form-reservation"
    >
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
            />
            <div
              class="input-errors"
              v-for="error of validate.name.$errors"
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
              mode="international"
              :autoFormat="false"
              v-on:country-changed="
                (e) => handleCountryChange(e, formData, 'mobileNumber')
              "
              @input="() => handleVueTelInput(formData, 'mobileNumber')"
            />
            <div
              class="input-errors"
              v-for="error of validate.mobileNumber.$errors"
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
            @click="handleFieldDataLayer('dateOfBirth', 'Date Picker')"
          >
            <Datepicker
              v-model="formData.date"
              placeholder="Date of Birth (dd-mm-yyyy)"
              format="dd-MM-yyyy"
              auto-apply
              :enable-time-picker="false"
              :max-date="
                new Date(
                  new Date().setFullYear(
                    new Date().getFullYear() -
                      parseInt(config.public.dateAgeRestrictions)
                  )
                )
              "
            />
            <div
              class="input-errors"
              v-for="error of validate.date.$errors"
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
            />
            <p class="text-muted font-size-12px">
              Reservation confirmation will be sent to this email after payment
              is complete.
            </p>
            <div
              class="input-errors"
              v-for="error of validate.email.$errors"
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
              v-for="error of validate.nationality.$errors"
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
              v-model="formData.eta"
              :teleport="true"
              placeholder="Estimated Time Arrival"
              :is24="false"
              time-picker
            />
            <div
              class="input-errors"
              v-for="error of validate.eta.$errors"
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
            @click="handleFieldDataLayer('message', 'Text Box')"
          >
            <textarea
              v-model="formData.message"
              type="textarea"
              id="message"
              name="message"
              placeholder="Notes, e.g: I want my table as near as possible to the stage (optional)"
              rows="5"
              class="mb-1"
            />
            <div
              class="input-errors"
              v-for="error of validate.message.$errors"
              :key="error.$uid"
            >
              <span class="font-size-12px text-danger">
                {{ error.$message }}
              </span>
            </div>
            <p class="text-muted font-size-12px">
              Special request is subject to the host’ discretion
            </p>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>
