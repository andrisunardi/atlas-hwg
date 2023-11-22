<script setup>
import vSelect from "vue-select"

definePageMeta({
  layout: "reservation",
})

const menuList = [
  {
    title: "Choose Date",
    desc: "You can only book for 7 days from today",
  },
  {
    title: "Choose Section",
    desc: "Pick where you’ll enjoy the view and party",
  },
  {
    title: "Choose Package",
    desc: "Pick the most suitable package for you",
  },
]

const formData = ref({
  name: "",
  mobileNumber: "",
  email: "",
  nationality: "",
  message: "",
})

const nationalityOptions = [
  { value: "Indonesia", label: "Indonesia" },
  { value: "Singapore", label: "Singapore" },
]

const submitForm = () => {
  console.log("submit", formData.value)
}
</script>

<template>
  <div>
    <section class="sc-reservation-landing py-main">
      <div class="container">
        <div class="row">
          <div class="col-lg-6">
            <h1 class="reservation-title">PLAN YOUR VISIT</h1>
            <p>You are one step away from partying at Atlas Beach Club</p>
          </div>
        </div>
        <div class="row plan-menu">
          <div v-for="(item, i) in menuList" class="col-md-4" :key="i">
            <div class="menu-item">
              <div class="menu-body">
                <h2 class="menu-title">{{ item.title }}</h2>
                <p class="menu-desc">{{ item.desc }}</p>
              </div>
            </div>
          </div>
        </div>
        <div class="form-wrapper">
          <h2 class="h1 form-title">FILL IN YOUR DETAILS</h2>
          <p>Review your booking before you proceed to payment</p>
          <div class="row">
            <div class="col-lg-6">
              <div class="form-body">
                <h5 class="text-uppercase">Contact Details</h5>
                <p class="d-flex align-items-center">
                  <nuxt-link class="btn btn-link login-link pr-1">
                    Login
                  </nuxt-link>
                  to gain points from your booking or continue as guest
                </p>
                <form class="form" @submit.prevent="submitForm">
                  <div class="form-row">
                    <div class="col-12">
                      <input
                        v-model="formData.name"
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Name"
                        required
                      />
                    </div>
                    <div class="col-md-12">
                      <input
                        v-model="formData.mobileNumber"
                        type="text"
                        id="mobileNumber"
                        name="mobileNumber"
                        placeholder="Mobile Number"
                        required
                      />
                    </div>
                    <div class="col-md-12">
                      <input
                        v-model="formData.email"
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Email"
                        class="mb-1"
                        required
                      />
                      <p class="text-muted font-size-12px">
                        Reservation confirmation will be sent to this email
                        after payment is complete.
                      </p>
                    </div>
                    <div class="col-md-12">
                      <vSelect
                        v-model="formData.nationality"
                        :options="nationalityOptions"
                        id="nationality"
                        name="nationality"
                        placeholder="Nationality"
                        :searchable="false"
                        :clearable="false"
                        required
                      />
                    </div>
                    <div class="col-md-12">
                      <textarea
                        v-model="formData.message"
                        type="textarea"
                        id="message"
                        name="message"
                        placeholder="Message (e.g. I want to know the rate for private event)"
                        rows="5"
                        class="mb-1"
                        required
                      />
                      <p class="text-muted font-size-12px">
                        Special request is subject to the host’ discretion
                      </p>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div class="offset-lg-1 col-lg-5">
              <div class="booking-info">
                <h5>Your Booking</h5>
                <p class="font-size-14px text-muted mb-0">
                  Your booking summary will show up here after you fill up your
                  visit plan
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
