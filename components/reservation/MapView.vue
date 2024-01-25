<script lang="ts" setup>
import { computed, onMounted, ref } from "vue"
import Panzoom, { PanzoomObject } from "@panzoom/panzoom"
import { MapLayout } from "~~/models/MapLayout"
import { TableMap } from "~~/models/TableMap"
import { snakeCase } from "~/utils/Utils"

const props = defineProps<{
  layout: MapLayout
  liveMap: {
    type: boolean
    default: false
  }
  chosenDate: string
}>()

const emit = defineEmits(["chooseTable"])

const map = ref<HTMLDivElement | null>(null)
const panzoom = ref<PanzoomObject | null>(null)

const tables = computed(() => {
  return props.layout.maps
})

const areaMap = computed(() => {
  return props.layout.background
})

onMounted(() => {
  setupPanzoom()
})

function setupPanzoom() {
  if (map.value) {
    panzoom.value = Panzoom(map.value, {
      startX: 0,
      maxScale: 4,
      minScale: 0.75 /* 1 -> disable zoomout */,
      //   minScale: isNightClub() ? 0.5 : 0.75 /* 1 -> disable zoomout */,
      panOnlyWhenZoomed: true,
      pinchAndPan: true,
      overflow: "scroll",
      touchAction: "",
      origin: "0 0",
    })
  }
}

function setX(area: TableMap) {
  const tableId = area.tableId
  const coordinateX = parseInt(area.coordinates[0])

  const mappedCoordinates = {
    1: coordinateX,
    2: coordinateX + 80,
    3: coordinateX - 120,
    4: coordinateX - 80,
    5: coordinateX + 240,
    7: coordinateX + 160,
    8: coordinateX + 160,
  }

  return mappedCoordinates?.[tableId] ?? coordinateX
}

function setY(area: TableMap) {
  const tableId = area.tableId
  const coordinateY = parseInt(area.coordinates[1])

  const mappedCoordinates = {
    1: coordinateY + 170,
    2: coordinateY + 275,
    3: coordinateY + 240,
    4: coordinateY + 270,
    5: coordinateY + 190,
    7: coordinateY - 350,
    8: coordinateY + 85,
  }

  return mappedCoordinates?.[tableId] ?? coordinateY
}

function rotateText(area: TableMap) {
  if (area.tableId == 5 || area.tableId == 8) {
    return ""
  }

  if (area.tableId == 7) {
    return "transform: rotate(17deg)"
  }

  return "transform: rotate(-16deg)"
}

function setStrokeWidth(area: TableMap): number {
  if (area.tableId == 24492 || area.tableId == 24495) {
    /* for backstage tables */
    return 5
  }

  return 2
}

function setCypressId(table: TableMap): string {
  return table.area ? `map_${snakeCase(table.area)}` : `map_${table.tableId}`
}

function changeStyle(event) {
  event.target.classList.add("table-hover")
}

function removeStyle(event) {
  event.target.classList.remove("table-hover")
}
</script>

<template>
  <div class="absolute w-full z-[11]">
    <div class="container">
      <div class="map-ctrl">
        <button type="button" class="btn-map-ctrl" @click="panzoom?.reset">
          <Iconify icon="ic:baseline-refresh" class="text-sm lg:text-xl" />
        </button>
        <button type="button" class="btn-map-ctrl" @click="panzoom?.zoomIn">
          <Iconify icon="ic:baseline-plus" class="text-sm lg:text-xl" />
        </button>
        <button type="button" class="btn-map-ctrl" @click="panzoom?.zoomOut">
          <Iconify icon="ic:baseline-minus" class="text-sm lg:text-xl" />
        </button>
      </div>
    </div>
  </div>

  <div ref="map" class="relative h-auto">
    <div class="absolute top-0 left-0 w-full h-full z-10">
      <svg :viewBox="props.layout.ratio" preserveAspectRatio="none">
        <template v-for="(table, index) in tables" :key="index">
          <polygon
            v-if="table.shape == 'polygon'"
            stroke="#000"
            :stroke-width="setStrokeWidth(table)"
            :name="`table-${table.tableId}`"
            :points="table.coordinates"
            class="polygon"
            :data-atlasid="setCypressId(table)"
            :class="table.tableColor"
            @click="emit('chooseTable', table)"
            @mouseenter="changeStyle"
            @mouseout="removeStyle"
          />
          <circle
            v-else-if="table.shape == 'circle'"
            stroke="#000"
            :stroke-width="setStrokeWidth(table)"
            :cx="table.coordinates[0]"
            :cy="table.coordinates[1]"
            :r="table.coordinates[2]"
            class="polygon"
            :data-atlasid="setCypressId(table)"
            :class="table.tableColor"
            @click="emit('chooseTable', table)"
            @mouseenter="changeStyle"
            @mouseout="removeStyle"
          />

          <text
            v-if="table.area"
            :x="setX(table)"
            :y="setY(table)"
            class="cursor-pointer font-courgette-r"
            font-size="22"
            fill="rgba(24, 24, 24, 0.6)"
            text-anchor="middle"
            :style="rotateText(table)"
            style="stroke: #1d1d1d; stroke-width: 0.5px"
            @click="emit('chooseTable', table)"
          >
            {{ table.area }}
          </text>
        </template>
      </svg>
    </div>
    <img id="base" :src="areaMap" class="mx-auto z-0 rounded-lg" />
  </div>
</template>

<style lang="css" scoped>
.polygon {
  transform: scale(1, 1);
  cursor: pointer;
}

.table-topview {
  fill: rgba(255, 255, 255, 0.3);
}

.table-available-solid {
  fill: #00ff00;
}

.table-unavailable-solid {
  fill: #ff0000;
}

.table-walkin-solid {
  fill: #0000ff;
}

.table-available {
  fill: rgba(255, 255, 255, 0.5);
}

.table-unavailable {
  fill: #f43737a5;
}

.table-choosen {
  fill: #ffd27eb4;
}

.table-waiting {
  fill: #d206e1b5;
}

.table-walkin {
  fill: #5151f3c1;
}

.table-unkown {
  fill: black;
}

.table-hover {
  fill: rgba(75, 242, 56, 0.5);
}

@media only screen and (max-width: 639px) {
  .navigator {
    zoom: 85%;
  }
}
</style>
