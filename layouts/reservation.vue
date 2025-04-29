<script setup>
import { useModal } from "vue-final-modal"

import NavbarReservation from "@/components/global/navbar-reservation.vue"
import ModalWarning from "@/components/global/modal-reservation-warning.vue"
import ModalReservationTimesUp from "@/components/global/modal-reservation-times-up.vue"
import ModalReservationContinueBooking from "@/components/global/modal-reservation-continue-booking.vue"

const route = useRoute()
const store = useReservation()
const router = useRouter()
const isWarning = ref(false)
const isSuperClub = computed(() => route.path.includes("super-club"))
const isTicketPage = computed(() => route.path.includes("ticket"))

let intervalId = null // Track the interval ID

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
        var account_id=979533,
        version=2.1,
        settings_tolerance=2000,
        hide_element='body',
        hide_element_style = 'opacity:0 !important;filter:alpha(opacity=0) !important;background:none !important;transition:none !important;',
        /* DO NOT EDIT BELOW THIS LINE */
        f=false,w=window,d=document,v=d.querySelector('#vwoCode'),cK='_vwo_'+account_id+'_settings',cc={};try{var c=JSON.parse(localStorage.getItem('_vwo_'+account_id+'_config'));cc=c&&typeof c==='object'?c:{}}catch(e){}var stT=cc.stT==='session'?w.sessionStorage:w.localStorage;code={nonce:v&&v.nonce,use_existing_jquery:function(){return typeof use_existing_jquery!=='undefined'?use_existing_jquery:undefined},library_tolerance:function(){return typeof library_tolerance!=='undefined'?library_tolerance:undefined},settings_tolerance:function(){return cc.sT||settings_tolerance},hide_element_style:function(){return'{'+(cc.hES||hide_element_style)+'}'},hide_element:function(){if(performance.getEntriesByName('first-contentful-paint')[0]){return''}return typeof cc.hE==='string'?cc.hE:hide_element},getVersion:function(){return version},finish:function(e){if(!f){f=true;var t=d.getElementById('_vis_opt_path_hides');if(t)t.parentNode.removeChild(t);if(e)(new Image).src='https://dev.visualwebsiteoptimizer.com/ee.gif?a='+account_id+e}},finished:function(){return f},addScript:function(e){var t=d.createElement('script');t.type='text/javascript';if(e.src){t.src=e.src}else{t.text=e.text}v&&t.setAttribute('nonce',v.nonce);d.getElementsByTagName('head')[0].appendChild(t)},load:function(e,t){var n=this.getSettings(),i=d.createElement('script'),r=this;t=t||{};if(n){i.textContent=n;d.getElementsByTagName('head')[0].appendChild(i);if(!w.VWO||VWO.caE){stT.removeItem(cK);r.load(e)}}else{var o=new XMLHttpRequest;o.open('GET',e,true);o.withCredentials=!t.dSC;o.responseType=t.responseType||'text';o.onload=function(){if(t.onloadCb){return t.onloadCb(o,e)}if(o.status===200||o.status===304){_vwo_code.addScript({text:o.responseText})}else{_vwo_code.finish('&e=loading_failure:'+e)}};o.onerror=function(){if(t.onerrorCb){return t.onerrorCb(e)}_vwo_code.finish('&e=loading_failure:'+e)};o.send()}},getSettings:function(){try{var e=stT.getItem(cK);if(!e){return}e=JSON.parse(e);if(Date.now()>e.e){stT.removeItem(cK);return}return e.s}catch(e){return}},init:function(){if(d.URL.indexOf('__vwo_disable__')>-1)return;var e=this.settings_tolerance();w._vwo_settings_timer=setTimeout(function(){_vwo_code.finish();stT.removeItem(cK)},e);var t;if(this.hide_element()!=='body'){t=d.createElement('style');var n=this.hide_element(),i=n?n+this.hide_element_style():'',r=d.getElementsByTagName('head')[0];t.setAttribute('id','_vis_opt_path_hides');v&&t.setAttribute('nonce',v.nonce);t.setAttribute('type','text/css');if(t.styleSheet)t.styleSheet.cssText=i;else t.appendChild(d.createTextNode(i));r.appendChild(t)}else{t=d.getElementsByTagName('head')[0];var i=d.createElement('div');i.style.cssText='z-index: 2147483647 !important;position: fixed !important;left: 0 !important;top: 0 !important;width: 100% !important;height: 100% !important;background: white !important;display: block !important;';i.setAttribute('id','_vis_opt_path_hides');i.classList.add('_vis_hide_layer');t.parentNode.insertBefore(i,t.nextSibling)}var o=window._vis_opt_url||d.URL,s='https://dev.visualwebsiteoptimizer.com/j.php?a='+account_id+'&u='+encodeURIComponent(o)+'&vn='+version;if(w.location.search.indexOf('_vwo_xhr')!==-1){this.addScript({src:s})}else{this.load(s+'&x=true')}}};w._vwo_code=code;code.init();})();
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
        window.location.href = isSuperClub.value
          ? "/beach-club/reservation"
          : "/super-club/reservation"
      },
      onContinue() {
        isWarning.value = false
        // store.$reset()
        store.resetReservation()
        router.go(0)
        closeWarning()
      },
    }
  }),
})

const { open: openModalTimeUp, close: closeModalTimeUp } = useModal({
  component: ModalReservationTimesUp,
  attrs: computed(() => {
    return {
      onClose() {
        closeModalTimeUp()
        if (route.path.includes("/confirm"))
          router.push(route.path.replace("/confirm", ""))
      },
    }
  }),
})

const { open: openModal, close: closeModal } = useModal({
  component: ModalReservationContinueBooking,
  attrs: computed(() => {
    return {
      onClose() {
        closeModal()
        startCountdown()
        store.setTimer({ value: 6 * 60, active: true })
      },
      onReset() {
        store.clickDate({})
        store.clickSection({})
        store.clickSpot({})
        store.clickTime({})
        store.setTimer({ value: 6 * 60, active: false })
        closeModal()
        openModalTimeUp()
      },
    }
  }),
})

const startCountdown = () => {
  if (isTicketPage.value) return
  if (intervalId) return // Prevent multiple intervals

  intervalId = setInterval(() => {
    if (store.timer.active && store.timer.value > 0) {
      store.setTimer({ ...store.timer, value: store.timer.value - 1 })
    } else if (store.timer.active && store.timer.value <= 0) {
      clearInterval(intervalId)
      intervalId = null
      openModal()
    } else {
      clearInterval(intervalId)
      intervalId = null
    }
  }, 1000)
}

watchEffect(() => {
  const getVwoStatus =
    typeof window !== "undefined" ? sessionStorage.getItem("ab_testing") : null

  if (getVwoStatus !== "disabled") {
    if (!store.timer.active) {
      clearInterval(intervalId)
      intervalId = null
    }

    if (store?.selectedDate?.date && store?.selectedTime?.id) {
      if (!store.timer.active) startCountdown()

      store.setTimer({ ...store.timer, active: true })
    } else {
      store.setTimer({ ...store.timer, active: false })
    }
  }
})

onMounted(() => {
  const getVwoStatus =
    typeof window !== "undefined" ? sessionStorage.getItem("ab_testing") : null

  if (getVwoStatus !== "disabled") {
    if (!store.timer.active) store.setTimer({ ...store.timer, value: 6 * 60 })
    else startCountdown()
  }

  const isNotEmpty = store.isNotEmpty

  const pageOutletId = computed(() =>
    isSuperClub.value ? NIGHT_CLUB_OUTLET_ID : BEACH_CLUB_OUTLET_ID
  )

  if (isNotEmpty && store.reservation_id !== pageOutletId.value) {
    isWarning.value = true
    setTimeout(() => {
      openWarning()
    }, 500)
  }
})
</script>

<template>
  <div>
    <NuxtLoadingIndicator />
    <NavbarReservation path="/" />
    <div :class="isWarning ? 'd-none' : ''">
      <slot />
    </div>
  </div>
</template>
