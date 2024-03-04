<script lang="ts" setup>
const emit = defineEmits(["select"])

const { data } = defineProps<{
  data: any
}>()

const outlet_id = useCookie<number>("outlet_id").value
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
        :src="`/img/common/img_icon-people${
          outlet_id === NIGHT_CLUB_OUTLET_ID ? '-super' : ''
        }.svg`"
        class="img-fluid"
        alt="people"
      />
      <p class="mb-0">Up to {{ data.maximum_capacity }} People</p>
    </div>
    <ul v-if="data?.atlas_table?.inclusions" class="inclusion-list">
      <li
        v-for="(item, i) in data?.atlas_table?.inclusions.slice(0, 3)"
        class="inclusion-item"
        :key="i"
      >
        <img
          :src="`/img/common/img_icon-check${
            outlet_id === NIGHT_CLUB_OUTLET_ID ? '-2' : ''
          }.svg`"
          class="img-fluid"
          alt="check"
        />
        <span>
          {{ item }}
        </span>
      </li>
    </ul>
    <AntiButton
      variant="primary"
      class="btn-block"
      @click="() => emit('select', data)"
    >
      Choose Section
    </AntiButton>

    <!-- <ul class="type-list">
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
            {{ convertTo12HourFormat(item2.group.end_time) }})
          </span>
        </div>
        <div class="type-col-right">
          <span class="price">
            {{ currencyConverter(item2.price, store.currency) }}
          </span>
        </div>
      </li>
    </ul> -->
  </AntiCard>
</template>
