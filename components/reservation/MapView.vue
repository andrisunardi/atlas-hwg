<script lang="ts" setup>
import { computed, onMounted, ref } from "vue"
import Panzoom, { PanzoomObject } from "@panzoom/panzoom"
import { MapLayout } from "~~/models/MapLayout"
import { TableMap } from "~~/models/TableMap"
import { snakeCase } from "~/utils/Utils"

const props = defineProps<{
  layout: MapLayout
  isLoading: boolean
  liveMap?: boolean
}>()

const store = useReservation()
const emit = defineEmits(["chooseTable", "resetMap"])

const route = useRoute()
const isSuperClub = computed(() => route.path.includes("super-club"))

const map = ref<HTMLDivElement | null>(null)
const panzoom = ref<PanzoomObject | null>(null)

const tables = computed(() => props.layout.maps)
const areaMap = computed(() => props.layout.background)

const mapRefContainer = ref<any>(null)
const fullscreenStatus = ref(false)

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
  if (area.tableId == 24492 || area.tableId == 24495)
    return 5 /* for backstage */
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

function handleFullscreen() {
  if (fullscreenStatus.value) {
    if (document.exitFullscreen) {
      document.exitFullscreen()
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen() /* Safari */
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen() /* IE11 */
    }

    // fullscreenStatus.value = false
  } else {
    if (mapRefContainer.value.requestFullscreen) {
      mapRefContainer.value.requestFullscreen()
    } else if (mapRefContainer.value.webkitRequestFullscreen) {
      mapRefContainer.value.webkitRequestFullscreen() /* Safari */
    } else if (mapRefContainer.value.msRequestFullscreen) {
      mapRefContainer.value.msRequestFullscreen() /* IE11 */
    }
    // fullscreenStatus.value = true
  }
}

function handleFullscreenChange() {
  if (
    !document.fullscreenElement &&
    !document.webkitFullscreenElement &&
    !document.msFullscreenElement
  ) {
    fullscreenStatus.value = false
  } else {
    fullscreenStatus.value = true
  }
}

function handleChooseSpot(data: any) {
  if (fullscreenStatus.value) handleFullscreen()

  emit("chooseTable", data)
}

onMounted(() => {
  // Add event listener for keydown event
  document.addEventListener("fullscreenchange", handleFullscreenChange)
  setupPanzoom()
})

onUnmounted(() => {
  // Remove event listener for fullscreenchange event
  document.removeEventListener("fullscreenchange", handleFullscreenChange)
})
</script>

<template>
  <div id="map-view-container" ref="mapRefContainer">
    <div
      class="position-relative"
      :class="fullscreenStatus ? 'fullscreen-mode' : ''"
    >
      <div class="map-controller">
        <div class="map-ctrl"></div>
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

      <div class="map-body">
        <div ref="map" class="map-view">
          <div class="position-relative">
            <div v-if="!isLoading" class="map-layout">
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
                    @click="handleChooseSpot(table)"
                    @mouseenter="changeStyle"
                    @mouseout="removeStyle"
                  />
                  <path
                    v-else-if="table.shape == 'path'"
                    stroke="#000"
                    :stroke-width="setStrokeWidth(table)"
                    :name="`table-${table.tableId}`"
                    :d="table.coordinates"
                    class="polygon"
                    :data-atlasid="setCypressId(table)"
                    :class="table.tableColor"
                    @click="handleChooseSpot(table)"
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
                    @click="handleChooseSpot(table)"
                    @mouseenter="changeStyle"
                    @mouseout="removeStyle"
                  />

                  <text
                    v-if="table.area"
                    :x="table?.textCoordinates[0]"
                    :y="table?.textCoordinates[1]"
                    class="cursor-pointer font-courgette-r"
                    font-size="22"
                    fill="rgba(24, 24, 24, 0.6)"
                    text-anchor="middle"
                    :style="table.style"
                    style="stroke: #1d1d1d; stroke-width: 0.5px"
                    @click="handleChooseSpot(table)"
                  >
                    {{ table.area }}
                  </text>
                </template>
              </svg>
            </div>
            <div v-if="isLoading" class="atlas-loading-wrapper">
              <div class="atlas-loading">
                <img
                  src="/img/navbar/img_navbar-primary.svg"
                  class="img-fluid img-loading"
                  alt="logo"
                />
              </div>
            </div>
            <img id="base" :src="areaMap" class="img-fluid" />
          </div>
        </div>
      </div>

      <div class="map-controller alt d-sm-none">
        <div class="map-ctrl">
          <button type="button" class="btn-map-ctrl" @click="handleFullscreen">
            <i class="air ai-expand" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="css" scoped>
.fullscreen-mode {
  transform: rotate(90deg);
  transform-origin: left top;
  left: 100%;
  width: 100vh;
  height: 100vw;
  /* aspect-ratio: 16 / 9; */
  overflow: auto;
}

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
