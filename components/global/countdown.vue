<script setup lang="ts">
import moment from "moment"
import { useTimer } from "vue-timer-hook"

const { expiredDate } = defineProps(["expiredDate"])

const time: any = new Date()
time.setSeconds(
  time.getSeconds() + moment(expiredDate).diff(moment(), "seconds")
)
const timer = useTimer(time)
</script>

<template>
  {{ timer.minutes.value < 10 ? "0" : "" }}{{ timer.minutes }}:{{
    timer.seconds.value < 10 ? "0" : ""
  }}{{ timer.seconds }}
</template>
