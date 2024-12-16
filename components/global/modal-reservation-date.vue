<script setup lang="ts">
import dayjs from "dayjs"
import weekday from "dayjs/plugin/weekday"
import weekOfYear from "dayjs/plugin/weekOfYear"
import { useModal, VueFinalModal } from "vue-final-modal"

import ModalEvents from "@/components/global/modal-events.vue"
import { dataLayer } from "@/utils/Utils"
import { CALENDAR_STATUS } from "@/utils/types/Reservation"

dayjs.extend(weekday)
dayjs.extend(weekOfYear)

const store = useReservation()
const _event = useEvents()
const router = useRouter()

const page = usePage()
const outlet_id = page.getOutletId

const emit = defineEmits<{
  (e: "confirm"): void
  (e: "select"): void
}>()

const { open, close } = useModal({
  component: ModalEvents,
  attrs: computed(() => {
    return {
      type: "reservation",
      onConfirm() {
        router.push({ query: { ck: "popup-choose-date" } })
        close()
      },
      onSubmit() {
        emit("select", dataTemp.value)
        router.push({ query: {} })
        close()
      },
    }
  }),
})

const dataTemp = ref({})
const daysListSchedule = ref<any>([])

const colorList = [
  { color: "primary", text: "Event Available" },
  { color: "orange", text: "Running Low" },
  // { color: "secondary", text: "Walk-In Only" },
  { color: "gray", text: "Unavailable" },
]

const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]

const selectedDate = ref(dayjs(store.selectedDate.date || undefined))

const month = computed(() => Number(selectedDate.value.format("M")))
const year = computed(() => Number(selectedDate.value.format("YYYY")))

const numberOfDaysInMonth = computed(() =>
  dayjs(selectedDate.value).daysInMonth()
)
const currentMonthDays = computed(() => {
  return [...Array(numberOfDaysInMonth.value)].map((day, index) => {
    return {
      date: dayjs(`${year.value}-${month.value}-${index + 1}`).format(
        "YYYY-MM-DD"
      ),
      isCurrentMonth: true,
    }
  })
})

const previousMonthDays = computed(() => {
  const firstDayOfTheMonthWeekday = getWeekday(currentMonthDays.value[0].date)
  const previousMonth = dayjs(`${year.value}-${month.value}-01`).subtract(
    1,
    "month"
  )

  // Cover first day of the month being sunday (firstDayOfTheMonthWeekday === 0)
  const visibleNumberOfDaysFromPreviousMonth = firstDayOfTheMonthWeekday
    ? firstDayOfTheMonthWeekday - 1
    : 6

  const previousMonthLastMondayDayOfMonth = dayjs(
    currentMonthDays.value[0].date
  )
    .subtract(visibleNumberOfDaysFromPreviousMonth, "day")
    .date()

  return [...Array(visibleNumberOfDaysFromPreviousMonth)].map((day, index) => {
    return {
      date: dayjs(
        `${previousMonth.year()}-${previousMonth.month() + 1}-${
          previousMonthLastMondayDayOfMonth + index
        }`
      ).format("YYYY-MM-DD"),
      isCurrentMonth: false,
    }
  })
})

const nextMonthDays = computed(() => {
  const lastDayOfTheMonthWeekday = getWeekday(
    `${year.value}-${month.value}-${currentMonthDays.value.length}`
  )
  const nextMonth = dayjs(`${year.value}-${month.value}-01`).add(1, "month")
  const visibleNumberOfDaysFromNextMonth = lastDayOfTheMonthWeekday
    ? 7 - lastDayOfTheMonthWeekday
    : lastDayOfTheMonthWeekday

  return [...Array(visibleNumberOfDaysFromNextMonth)].map((day, index) => {
    return {
      date: dayjs(
        `${nextMonth.year()}-${nextMonth.month() + 1}-${index + 1}`
      ).format("YYYY-MM-DD"),
      isCurrentMonth: false,
    }
  })
})

const currentDaysList = computed(() => [
  ...previousMonthDays.value,
  ...currentMonthDays.value,
  ...nextMonthDays.value,
])

const currentWeekList = computed(() => groupArray(daysListSchedule.value, 7))

const groupArray = (arr: any, groupSize: number) => {
  let result = []
  for (let i = 0; i < arr.length; i += groupSize) {
    result.push(arr.slice(i, i + groupSize))
  }

  return result
}

const getWeekday = (date: any) => {
  return dayjs(date).weekday()
}

const selectPrevious = () => {
  let newSelectedDate = dayjs(selectedDate.value).subtract(1, "month")
  selectedDate.value = newSelectedDate
}

const selectNext = () => {
  let newSelectedDate = dayjs(selectedDate.value).add(1, "month")
  selectedDate.value = newSelectedDate
}

const handleSchedule = () => {
  daysListSchedule.value = currentDaysList.value.map((item: any) => {
    const getScheduleDay = store.calendar.find((x: any) => x.date === item.date)
    return {
      ...item,
      ...getScheduleDay,
    }
  })
}

const calendarStatus = (data: any) => {
  if (data.status === CALENDAR_STATUS.Reguler) return ""
  else if (data.status === CALENDAR_STATUS.Event) return "available"
  else if (data.status === CALENDAR_STATUS.WalkIn) return "walk-in"
  else if (data.status === CALENDAR_STATUS.Off) return "unavailable"
  else if (data.date === store?.selectedDate?.date) return "selected"
  else return "unavailable"
}

const handleSelect = (data: any) => {
  console.log("data", data)
  if (calendarStatus(data) !== "unavailable") {
    const dateTracker = useCookie<boolean>("dateTracker")
    if (!dateTracker.value) {
      dateTracker.value = true
      dataLayer({
        event: "choose_date",
        button_click: data.date,
        // content_title: data?.bands[0]?.name || "",
      })
      // meta
      dataLayer({
        event: "choose_date_477594907087579",
        meta_event: "Choose_Date",
      })
      // tiktok
      dataLayer({
        event: "choose_date_7246300868616716289",
        tiktok_trigger_event: "choose_date",
      })
    }
    if (data.event) {
      dataTemp.value = data
      _event.clickEvent(data.event)
      open()
      router.push({
        query: { ck: "popup-choose-date", ck2: "popup-choose-event" },
      })
    } else {
      emit("select", data)
    }
  }
}

onMounted(async () => {
  // await store.getSchedule(outlet_id)
  await store.getCalendar(outlet_id)
  handleSchedule()
})

watch(
  () => selectedDate.value,
  (val) => {
    handleSchedule()
  }
)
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
          <!-- <p>You can only book for 7 days from today</p> -->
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
            <AntiButton variant="" class-name="p-0" @click="selectPrevious">
              <div class="left-angle" />
            </AntiButton>
            <h5>{{ selectedDate.format("MMMM YYYY") }}</h5>
            <AntiButton variant="" class-name="p-0" @click="selectNext">
              <div class="right-angle" />
            </AntiButton>
          </div>
          <div class="calendar-body">
            <div
              v-if="currentWeekList.length <= 0"
              class="atlas-loading-wrapper"
            >
              <div class="atlas-loading">
                <NuxtImg
                  src="/img/navbar/img_navbar-primary.svg"
                  class="img-fluid img-loading"
                  alt="logo"
                />
              </div>
            </div>
            <table>
              <thead>
                <tr>
                  <th v-for="(item, i) in days" :key="i">{{ item }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, i) in currentWeekList" :key="i">
                  <td v-for="(item2, j) in item" :key="j">
                    <div
                      class="date-wrapper"
                      :class="[
                        item2.isCurrentMonth ? '' : 'd-none',
                        calendarStatus(item2),
                      ]"
                      @click="handleSelect(item2)"
                    >
                      <span class="date-number">
                        {{ dayjs(item2.date).format("D") }}
                      </span>
                      <!-- <span
                        v-if="item2.bands"
                        class="date-text text-truncate-twoline"
                      >
                        {{ item2.bands[0]?.name }}
                      </span> -->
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
