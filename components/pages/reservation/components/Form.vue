<script setup lang="ts">
import vSelect from "vue-select"
import { VueTelInput } from "vue-tel-input"

import { useScrollAnim } from "@/hooks/useScrollAnim"

const { validate, formData, submitForm } = defineProps<{
  validate?: any
  formData?: any
  submitForm?: any
  nationalityList?: any
}>()

const [target, anim] = useScrollAnim("fadeInUp")
</script>

<template>
  <div v-if="formData" class="form-body mb-4" ref="target">
    <div class="mb-4">
      <h2 :class="['title-secondary mb-0', anim(7)]">FILL IN YOUR DETAILS</h2>
      <p :class="['title-secondary', anim(8)]">
        Review your booking before you proceed to payment
      </p>
    </div>

    <h5 :class="['text-uppercase', anim(9)]">Contact Details</h5>

    <form :class="['form', anim(11)]" @submit.prevent="submitForm">
      <div class="form-row">
        <div class="col-12">
          <div class="input-wrapper">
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
          <div class="input-wrapper">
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
          <div class="input-wrapper">
            <vSelect
              v-model="formData.nationality"
              :options="nationalityList"
              id="nationality"
              name="nationality"
              placeholder="Nationality"
              :searchable="true"
              :clearable="false"
              onselect="(val) => console.log('val', val)"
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
            <textarea
              v-model="formData.message"
              type="textarea"
              id="message"
              name="message"
              placeholder="Notes, e.g: I want my table as near as possible to the stage (optional)"
              rows="5"
              class="mb-1"
            />
            <p class="text-muted font-size-12px">
              Special request is subject to the host’ discretion
            </p>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>
