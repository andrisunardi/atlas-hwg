<template>
  <div>
    <NuxtLoadingIndicator />
    <NavbarReservation path="/" />
    <div :class="isWarning ? 'd-none' : ''">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { useModal } from "vue-final-modal"
import { isEmpty } from "lodash"

import NavbarReservation from "@/components/global/navbar-reservation.vue"
import ModalWarning from "@/components/global/modal-reservation-warning.vue"
import ModalReservationTimesUp from "@/components/global/modal-reservation-times-up.vue"
import ModalReservationContinueBooking from "@/components/global/modal-reservation-continue-booking.vue"

const route = useRoute()
const page = usePage()
const store = useReservation()
const router = useRouter()
const isWarning = ref(false)
const isSuperClub = page.isSuperClub

useHead({
  link: [
    {
      rel: "preconnect",
      href: "https://dev.visualwebsiteoptimizer.com",
    },
  ],
  script: [
    {
      id: "vwoCode",
      type: "text/javascript",
      children: `
        window._vwo_code || (function() {
          var account_id = 979533,
            version = 2.1,
            settings_tolerance = 2000,
            hide_element = 'body',
            hide_element_style = 'opacity:0 !important;filter:alpha(opacity=0) !important;background:none !important;transition:none !important;';

          var f = false, w = window, d = document, v = d.querySelector('#vwoCode'),
            cK = '_vwo_' + account_id + '_settings', cc = {};

          try {
            var c = JSON.parse(localStorage.getItem('_vwo_' + account_id + '_config'));
            cc = c && typeof c === 'object' ? c : {};
          } catch (e) {}

          var stT = cc.stT === 'session' ? w.sessionStorage : w.localStorage;

          var code = {
            nonce: v && v.nonce,
            settings_tolerance: function() { return cc.sT || settings_tolerance; },
            hide_element_style: function() { return '{' + (cc.hES || hide_element_style) + '}'; },
            hide_element: function() {
              if (performance.getEntriesByName('first-contentful-paint')[0]) return '';
              return typeof cc.hE === 'string' ? cc.hE : hide_element;
            },
            finish: function(e) {
              if (!f) {
                f = true;
                var t = d.getElementById('_vis_opt_path_hides');
                if (t) t.parentNode.removeChild(t);
                if (e) (new Image).src = 'https://dev.visualwebsiteoptimizer.com/ee.gif?a=' + account_id + e;
              }
            },
            init: function() {
              if (d.URL.indexOf('__vwo_disable__') > -1) return;
              w._vwo_settings_timer = setTimeout(function() { _vwo_code.finish(); stT.removeItem(cK); }, this.settings_tolerance());
              var t;
              if (this.hide_element() !== 'body') {
                t = d.createElement('style');
                t.id = '_vis_opt_path_hides';
                t.type = 'text/css';
                t.textContent = this.hide_element() + this.hide_element_style();
                d.head.appendChild(t);
              } else {
                t = d.createElement('div');
                t.style.cssText = 'z-index: 2147483647; position: fixed; left: 0; top: 0; width: 100%; height: 100%; background: white;';
                t.id = '_vis_opt_path_hides';
                d.body.appendChild(t);
              }
              var s = 'https://dev.visualwebsiteoptimizer.com/j.php?a=' + account_id + '&u=' + encodeURIComponent(d.URL) + '&vn=' + version;
              this.load(s + '&x=true');
            },
            load: function(src) {
              var script = d.createElement('script');
              script.src = src;
              script.async = true;
              d.head.appendChild(script);
            }
          };

          w._vwo_code = code;
          code.init();
        })();
      `,
    },
  ],
})

const { open: openWarning, close: closeWarning } = useModal({
  component: ModalWarning,
  attrs: computed(() => {
    return {
      onFinish() {
        closeWarning()
        window.location.href = isSuperClub
          ? "/beach-club/reservation"
          : "/super-club/reservation"
      },
      onContinue() {
        isWarning.value = false
        store.$reset()
        closeWarning()
      },
    }
  }),
})

// const { open: openModalTimeUp, close: closeModalTimeUp } = useModal({
//   component: ModalReservationTimesUp,
//   attrs: computed(() => {
//     return {
//       onClose() {
//         closeModalTimeUp()
//         if (route.path.includes("/confirm"))
//           router.push(route.path.replace("/confirm", ""))
//       },
//     }
//   }),
// })

// const { open: openModal, close: closeModal } = useModal({
//   component: ModalReservationContinueBooking,
//   attrs: computed(() => {
//     return {
//       onClose() {
//         closeModal()
//         startCountdown()
//         store.setTimer({ value: 6 * 60, active: true })
//       },
//       onReset() {
//         store.clickDate({})
//         store.clickSection({})
//         store.clickSpot({})
//         store.clickTime({})
//         store.setTimer({ value: 6 * 60, active: false })
//         closeModal()
//         openModalTimeUp()
//       },
//     }
//   }),
// })

// let intervalId = null // Track the interval ID

// const startCountdown = () => {
//   if (intervalId) return // Prevent multiple intervals

//   intervalId = setInterval(() => {
//     if (store.timer.value > 0) {
//       store.setTimer({ ...store.timer, value: store.timer.value - 1 })
//     } else {
//       clearInterval(intervalId)
//       intervalId = null
//       openModal()
//     }
//   }, 1000)
// }

// watchEffect(() => {
//   if (!store.timer.active) {
//     clearInterval(intervalId)
//     intervalId = null
//   }

//   if (!isEmpty(store.selectedDate) && !isEmpty(store.selectedTime)) {
//     if (!store.timer.active) startCountdown()

//     store.setTimer({ ...store.timer, active: true })
//   } else store.setTimer({ ...store.timer, active: false })
// })

onMounted(() => {
  // if (!store.timer.active) store.setTimer({ ...store.timer, value: 6 * 60 })
  // else startCountdown()

  const page = usePage()
  const outlet_id = page.getOutletId
  if (outlet_id === BEACH_CLUB_OUTLET_ID) {
    document.querySelector("body").classList.add("bd-reservation")
  }

  const isNotEmpty = store.isNotEmpty

  if (isNotEmpty && store.reservation_id !== page.getOutletId) {
    isWarning.value = true
    setTimeout(() => {
      openWarning()
    }, 500)
  }
})

onBeforeUnmount(() => {
  document.querySelector("body").classList.remove("bd-reservation")
})
</script>
