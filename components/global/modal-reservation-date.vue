<script setup lang="ts">
import { VueFinalModal } from "vue-final-modal"

const emit = defineEmits<{
  (e: "confirm"): void
}>()

const colorList = [
  {
    color: "primary",
    text: "Event Available",
  },
  {
    color: "orange",
    text: "Running Low",
  },
  {
    color: "secondary",
    text: "Walk-In Only",
  },
  {
    color: "gray",
    text: "Unavailable",
  },
]

// let months = [
//   "January",
//   "February",
//   "Maret",
//   "April",
//   "May",
//   "June",
//   "July",
//   "August",
//   "September",
//   "October",
//   "November",
//   "December",
// ]

// let today = new Date()
// let currentMonth = today.getMonth()
// let currentYear = today.getFullYear()

// let firstDay = new Date(currentYear, currentMonth).getDay()

// console.log("today", today)
// console.log("currentMonth", currentMonth)
// console.log("currentYear", currentYear)
// console.log("firstDay", firstDay)
</script>

<template>
  <VueFinalModal
    class="modal modal-atlas modal-reservation"
    content-class="modal-atlas-wrapper"
    overlay-transition="vfm-fade"
    content-transition="vfm-fade"
  >
    <div class="modal-body-wrapper">
      <div class="close">
        <AntiButton variant="" class-name="p-1" @click="emit('confirm')">
          <i class="ail ai-times" />
        </AntiButton>
      </div>
      <div class="container border-bottom pb-4 mb-5">
        <div class="pb-4">
          <h2 class="h1 modal-title">Choose Date</h2>
          <p>You can only book for 7 days from today</p>
        </div>
        <div class="color-list">
          <div v-for="(item, i) in colorList" class="color-item" :key="i">
            <div :class="['color-sample', item.color]" />
            <p class="mb-0">{{ item.text }}</p>
          </div>
        </div>
      </div>
      <div class="container mw-lg">
        <div class="reservation-calendar">
          <div class="calendar-header">
            <AntiButton variant="" class-name="p-0">
              <div class="left-angle" />
            </AntiButton>
            <h5>December 2023</h5>
            <AntiButton variant="" class-name="p-0">
              <div class="right-angle" />
            </AntiButton>
          </div>
          <div class="calendar-body">
            <table>
              <thead>
                <tr>
                  <th>MON</th>
                  <th>TUE</th>
                  <th>WED</th>
                  <th>THU</th>
                  <th>FRI</th>
                  <th>SAT</th>
                  <th>SUN</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div class="date-wrapper available">
                      <span class="date-number">1</span>
                      <span class="date-text">Alan Walker</span>
                    </div>
                  </td>
                  <td>
                    <div class="date-wrapper">
                      <span class="date-number">2</span>
                    </div>
                  </td>
                  <td>
                    <div class="date-wrapper">
                      <span class="date-number">3</span>
                    </div>
                  </td>
                  <td>
                    <div class="date-wrapper">
                      <span class="date-number">4</span>
                    </div>
                  </td>
                  <td>
                    <div class="date-wrapper">
                      <span class="date-number">5</span>
                    </div>
                  </td>
                  <td>
                    <div class="date-wrapper walk-in">
                      <span class="date-number">6</span>
                      <span class="date-text">Walk-in Only</span>
                    </div>
                  </td>
                  <td>
                    <div class="date-wrapper running-low">
                      <span class="date-number">7</span>
                      <span class="date-text">RUNNING LOW🔥</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </VueFinalModal>
</template>
