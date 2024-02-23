<script lang="ts" setup>
const emit = defineEmits(["select"])

const { data } = defineProps<{
  data: any
}>()

const store = useReservation()

const priceClass = (id: number) => {
  if (id === 1) return "all-day"
  else if (id === 2) return "first-half"
  else if (id === 3) return "second-half"
  else return ""
}
</script>

<template>
  <AntiCard
    variant="basic"
    class-name="card-section"
    :img="data.image_url"
    :title="data.name"
    title-class-name="h5"
  >
    <div class="people-info">
      <img
        src="/img/common/img_icon-people.svg"
        class="img-fluid"
        alt="people"
      />
      <p class="mb-0">Up to {{ data.maximum_capacity }} People</p>
    </div>
    <ul class="type-list">
      <li
        v-for="(item2, j) in data.prices"
        class="type-item"
        :class="priceClass(item2.group.id)"
        @click="() => emit('select', data, item2)"
        :key="j"
      >
        <div class="type-col-left">
          <span class="label">{{ item2.group.name }}</span>
          <span class="time">
            ({{ convertTo12HourFormat(item2.group.start_time) }} -
            {{ convertTo12HourFormat(item2.group.start_time) }})
          </span>
        </div>
        <div class="type-col-right">
          <span class="price">
            {{ currencyConverter(item2.price, store.currency) }}
          </span>
        </div>
      </li>
    </ul>
  </AntiCard>
</template>
