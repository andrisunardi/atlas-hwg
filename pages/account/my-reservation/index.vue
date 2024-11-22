<script setup>
import moment from "moment"
import { onClickOutside } from "@vueuse/core"

import { RESERVATION_STATUS } from "@/utils/types/Reservation"

import GlobalCountdown from "@/components/global/countdown.vue"

definePageMeta({
  layout: "account",
  middleware: "auth-protection",
})

const route = useRoute()
const router = useRouter()

const filterRef = ref(null)
const filterDropdown = ref(false)
const filterList = [
  { name: "Default", value: undefined },
  { name: "Waiting for Payment", value: RESERVATION_STATUS.WaitingForPayment },
  { name: "Completed", value: RESERVATION_STATUS.Confirmed },
]

const sortRef = ref(null)
const sortDropdown = ref(false)
const sortList = [
  { name: "Latest", value: "desc" },
  { name: "Oldest", value: "asc" },
]

const authApi = useAuth()
const isLoading = ref(true)

const reservationData = ref([])

const currentPage = ref(Number(route.query.page || 1))
const currentFilter = ref(
  route.query.filter ? Number(route.query.filter) : undefined
)
const currentSort = ref(route.query.filter ? route.query.sortby : "desc")

const pageState = ref({
  perPage: 10,
  totalPage: 10,
})

const handleFilter = (data) => {
  dataLayer({
    event: "filter_drop_down",
    button_click: "Filter",
    content_title: data.name, // Waiting for Payment
  })

  filterDropdown.value = false
  router.push({
    query: { page: 1, filter: data.value, sortby: currentSort.value },
  })
}

const handleSort = (data) => {
  dataLayer({
    event: "sortby_drop_down",
    button_click: "Sort By",
    content_title: data.name, // Oldest
  })
  sortDropdown.value = false
  router.push({
    query: { page: 1, filter: currentFilter.value, sortby: data.value },
  })
}

const handlePagination = (data) => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
  router.push({
    query: {
      page: data,
      filter: currentFilter.value,
      sortby: currentSort.value,
    },
  })
}

const openFilter = () => {
  filterDropdown.value = !filterDropdown.value
}

const openSort = () => {
  sortDropdown.value = !sortDropdown.value
}

const getMyReservation = async (page, filter, sort) => {
  const { data, meta } = await authApi.handleMyReservation(filter, sort, page)
  return { data, meta }
}

const getList = getMyReservation(
  currentPage.value,
  currentFilter.value,
  currentSort.value
)

onMounted(async () => {
  dataLayer({
    event: "view_my_reservation",
  })

  const preData = await getList

  if (preData) {
    reservationData.value = preData.data
    pageState.value = {
      perPage: preData.meta.per_page,
      totalPage: preData.meta.total,
    }
  }
  isLoading.value = false
})

watch(
  () => route.query,
  async (val) => {
    if (val) {
      isLoading.value = true
      currentPage.value = Number(val.page)
      currentFilter.value = val.filter ? Number(val.filter) : undefined
      currentSort.value = val.sortby ? val.sortby : undefined

      const getList = await getMyReservation(val.page, val.filter, val.sortby)

      reservationData.value = getList.data
      isLoading.value = false
    }
  }
)

onClickOutside(filterRef, () => (filterDropdown.value = false))
onClickOutside(sortRef, () => (sortDropdown.value = false))

console.log("reservationData", reservationData)
</script>

<template>
  <div class="account-reservation">
    <div class="d-flex justify-content-between d-md-block">
      <h1 class="mb-3 text-uppercase text-secondary">My Reservation</h1>
      <div class="account-filter">
        <div ref="filterRef" class="filter-item">
          <span class="font-size-14px text-gray-400 mr-1 d-none d-md-block"
            >Filter:
          </span>
          <button
            class="btn py-0 pl-0 font-weight-bold atlas-angle-down text-capitalize"
            @click="openFilter"
          >
            <span class="d-none d-md-block">
              {{
                filterList.find((x) => x.value === Number(route.query.filter))
                  ?.name || "Default"
              }}
            </span>
            <NuxtImg
              loading="lazy"
              src="/img/common/icon/filter.svg"
              class="d-md-none"
              alt="filter"
            />
          </button>
          <div class="filter-dropdown" :class="filterDropdown ? '' : 'hide'">
            <ul>
              <li v-for="(item, i) in filterList" :key="i">
                <button
                  class="btn p-0 font-weight-normal text-capitalize w-100 text-left"
                  @click="handleFilter(item)"
                >
                  {{ item.name }}
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div ref="sortRef" class="filter-item">
          <span class="font-size-14px text-gray-400 mr-1 d-none d-md-block">
            Sort by:
          </span>
          <button
            class="btn py-0 pl-0 font-weight-bold atlas-angle-down text-capitalize"
            @click="openSort"
          >
            <span class="d-none d-md-block">
              {{
                sortList.find((x) => x.value === route.query.sortby)?.name ||
                "Latest"
              }}
            </span>
            <NuxtImg
              loading="lazy"
              src="/img/common/icon/sort.svg"
              class="d-md-none"
              alt="sort"
            />
          </button>
          <div class="filter-dropdown" :class="sortDropdown ? '' : 'hide'">
            <ul>
              <li v-for="(item, i) in sortList" :key="i">
                <button
                  class="btn p-0 font-weight-normal text-capitalize w-100 text-left"
                  @click="handleSort(item)"
                >
                  {{ item.name }}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div v-if="isLoading" class="reservation-list-loading pb-main">
      <div class="atlas-loading">
        <NuxtImg
          loading="lazy"
          src="/img/navbar/img_navbar-primary.svg"
          class="img-fluid img-loading"
          alt="logo"
        />
      </div>
    </div>

    <div v-if="!isLoading && reservationData?.length > 0">
      <ul class="reservation-list">
        <li v-for="(item, i) in reservationData" :key="item.id">
          <div
            class="reservation-status"
            v-if="item?.status === RESERVATION_STATUS.WaitingForPayment"
          >
            <div class="mr-3">
              <div class="d-flex">
                <span class="pr-1"><i class="ail ai-info-circle" /></span>
                <div>
                  <p class="mb-0">Proceed to payment to safe your spot</p>
                  <span class="text-danger d-md-none font-weight-bold">
                    <GlobalCountdown
                      :expired-date="item?.payment?.expired_at"
                    />
                  </span>
                </div>
              </div>
            </div>
            <div class="status-pay">
              <span class="text-danger d-md-block d-none font-weight-bold">
                <GlobalCountdown :expired-date="item?.payment?.expired_at" />
              </span>
              <span class="text-gray-200">|</span>
              <nuxt-link
                :href="item?.payment?.invoice_url"
                class="btn p-0 text-secondary whitespace-nowrap"
              >
                PAY NOW <i class="air ai-angle-right pl-2" />
              </nuxt-link>
            </div>
          </div>
          <nuxt-link :href="`/account/my-reservation/${item?.id}`">
            <div class="reservation-item">
              <div class="item-body">
                <div class="d-md-flex">
                  <NuxtImg
                    loading="lazy"
                    :width="20"
                    :src="item?.details[0]?.table?.category?.image_url"
                    class="item-thumbnail img-fluid mb-3 mb-md-0 mr-3"
                    alt="thumbnail"
                  />
                  <div>
                    <p class="mb-0 text-muted">
                      {{ item?.details[0]?.table?.category?.outlet?.name }}
                    </p>
                    <p class="mb-0 text-uppercase">
                      {{
                        item?.details[0]?.table?.category?.table_section?.name
                      }}
                      (Up to
                      {{ item?.details[0]?.table?.category?.maximum_capacity }}
                      People)
                    </p>
                    <h5 class="mb-0">
                      {{ item?.details[0]?.table?.category?.name }}
                      ({{ item?.details[0]?.table?.name }})
                    </h5>
                  </div>
                </div>
                <div v-if="item?.status_text">
                  <div
                    class="item-status"
                    :class="RESERVATION_STATUS[item?.status]"
                  >
                    <span>{{ item?.status_text }}</span>
                  </div>
                </div>
              </div>
              <div class="item-footer">
                <div class="footer-left">
                  <div class="reservation-info">
                    <div class="pr-2">
                      <NuxtImg
                        loading="lazy"
                        :width="20"
                        :src="`/img/reservation/img_reservation-calendar.svg`"
                        alt="calendar"
                        class="img-fluid mb-2 mb-md-0"
                      />
                    </div>
                    <div>
                      <p v-if="item?.datetime" class="mb-0">
                        {{ moment(item?.datetime).format("ddd, DD MMM yyyy") }}
                      </p>
                      <p
                        v-if="item?.event?.name"
                        class="mb-0 text-gray-500 font-size-14px"
                      >
                        Special Performance: {{ item?.event?.name }}
                      </p>
                    </div>
                  </div>
                  <div
                    class="reservation-info"
                    v-if="item?.details[0]?.table_price?.group?.name"
                  >
                    <div class="pr-2">
                      <NuxtImg
                        loading="lazy"
                        :src="`/img/reservation/img_reservation-time.svg`"
                        alt="calendar"
                        class="img-fluid mb-2 mb-md-0"
                      />
                    </div>
                    <div>
                      <p class="mb-0">
                        {{ item?.details[0]?.table_price?.group?.name }}
                        ({{ item?.details[0]?.table_price?.group?.start_time }}
                        -
                        {{ item?.details[0]?.table_price?.group?.end_time }})
                      </p>
                      <!-- <p class="mb-0 text-gray-500 font-size-14px">
                        Special Performance: R3HAB (dummy)
                      </p> -->
                    </div>
                  </div>
                </div>
                <div class="footer-right mt-md-0 mt-4">
                  <h5
                    v-if="item?.payments && item?.payments[0]?.amount"
                    class="mb-0"
                  >
                    IDR{{ formatPrice(item?.payments[0]?.amount) }}
                  </h5>
                  <p
                    v-if="item?.payments && item?.payments[0].type_text"
                    class="mb-0 text-secondary text-uppercase font-size-12px"
                  >
                    Paid with {{ item?.payments[0].type_text }}
                  </p>
                </div>
              </div>
            </div>
          </nuxt-link>
        </li>
      </ul>
    </div>

    <section class="pt-main" v-if="!isLoading && reservationData?.length > 0">
      <div class="container">
        <Pagination
          v-model="currentPage"
          :records="pageState.totalPage"
          :per-page="pageState.perPage"
          @paginate="handlePagination"
          :options="{ chunk: 5 }"
        />
      </div>
    </section>

    <div
      v-if="!isLoading && reservationData?.length <= 0"
      class="d-flex justify-content-center align-items-center flex-column py-main"
    >
      <h6 class="text-gray-200 text-uppercase text-center">
        WELL, YOU HAVE no RESERVATION YET, but...
      </h6>
      <h2 class="h1 text-gray-400 text-uppercase text-center">
        Grab the limited <br />
        spots now
      </h2>
      <AntiButton
        variant="primary"
        class-name="px-5"
        link="/beach-club/reservation"
        @click="
          () => {
            dataLayer({
              event: 'click_reserve_my_reservation',
            })
          }
        "
      >
        Reserve
      </AntiButton>
    </div>
  </div>
</template>
