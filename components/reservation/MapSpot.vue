<script lang="ts" setup>
import { computed, onMounted, ref } from "vue"
import Panzoom, { PanzoomObject } from "@panzoom/panzoom"
import { MapLayout } from "~~/models/MapLayout"
import { TableMap } from "~~/models/TableMap"
import { snakeCase } from "~/utils/Utils"

const props = defineProps<{
  layout: TableMap[]
  background: string
  ratio: string
  liveMap: {
    type: boolean
    default: false
  }
}>()

const page = usePage()
const emit = defineEmits(["chooseTable"])

const route = useRoute()
const isSuperClub = computed(() => route.path.includes("super-club"))

const map = ref<HTMLDivElement | null>(null)
const panzoom = ref<PanzoomObject | null>(null)

const renderMap = ref(false)

const tables = computed(() => {
  return props.layout
})

const areaMap = computed(() => {
  return props.background
})

onMounted(() => {
  setupPanzoom()
})

function setupPanzoom() {
  if (map.value) {
    panzoom.value = Panzoom(map.value, {
      startX: 0,
      maxScale: 4,
      // minScale: 0.75 /* 1 -> disable zoomout */,
      minScale: isSuperClub.value ? 0.5 : 0.75 /* 1 -> disable zoomout */,
      panOnlyWhenZoomed: true,
      pinchAndPan: true,
      overflow: "scroll",
      touchAction: "",
      origin: "0 0",
    })
  }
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

function changeStyle(event: any) {
  event.target.classList.add("table-hover")
}

function removeStyle(event: any) {
  event.target.classList.remove("table-hover")
}

onMounted(async () => {
  if (props.layout) renderMap.value = true
})
</script>

<template>
  <div class="map-controller">
    <div class="map-ctrl">
      <button type="button" class="btn-map-ctrl" @click="panzoom?.reset">
        <i class="air ai-redo" />
      </button>
      <button type="button" class="btn-map-ctrl" @click="panzoom?.zoomIn">
        <i class="air ai-plus" />
      </button>
      <button type="button" class="btn-map-ctrl" @click="panzoom?.zoomOut">
        <i class="air ai-minus" />
      </button>
    </div>
  </div>
  <div class="map-body position-relative">
    <div ref="map" class="map-view">
      <div v-if="renderMap" class="position-relative">
        <div class="map-layout">
          <svg :viewBox="props.ratio" preserveAspectRatio="none">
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
            </template>
          </svg>
        </div>
        <NuxtImg loading="lazy" id="base" :src="areaMap" class="img-fluid" />
      </div>
    </div>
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
