<script setup lang="ts">
definePageMeta({
  layout: "login",
})

const _page = usePage()
const authApi = useAuth()
const router = useRouter()

const submitForm = async (type: string) => {
  document.querySelector(`#${type}`)?.classList.add("loading")
  const cookieRegisterForm: any = useCookie("tempRegisterForm")
  if (cookieRegisterForm?.value?.fullname) {
    const handleType = type === "WhatsApp" ? "phone" : type
    const registerRes = await authApi.handleRegister(
      handleType,
      cookieRegisterForm?.value
    )

    if (registerRes.status === 200)
      router.push(`/account/register/verification?via=${type}`)
    else if (registerRes.status === 400) {
      // console.log("hah")
      // router.push("/account/login")
      // _page.handleSendToast("error", `<b>${registerRes.message}</b>`)
    } else {
      const listError = [
        ...(registerRes.email || []),
        ...(registerRes.phone || []),
      ]

      _page.handleToast(
        "error",
        `<b>${registerRes.message}</b> <br/> <span>${listError[0]}</span>`
      )
    }

    document.querySelector(`#${type}`)?.classList.remove("loading")
  }
}
</script>

<template>
  <div>
    <section class="sc-login py-main">
      <div class="container mw-sm">
        <div class="back-wrapper mb-2">
          <AntiButton variant="link" link="/account/register">
            <i class="ail ai-angle-left mr-2" />
            <span>Back</span>
          </AntiButton>
        </div>
        <div class="login-wrapper mb-4">
          <div class="header mb-3">
            <h1 class="text-secondary">CHOOSE YOUR WAY TO VERIFY</h1>
            <p>Please choose your preferred verification method below</p>
          </div>
          <div class="row">
            <div class="col-12 mb-2">
              <AntiButton
                id="email"
                variant="outline-primary"
                class-name="btn-block"
                @click="submitForm('email')"
              >
                E-Mail
              </AntiButton>
            </div>
            <div class="col-12">
              <AntiButton
                id="WhatsApp"
                variant="outline-primary"
                class-name="btn-block"
                @click="submitForm('WhatsApp')"
              >
                WhatsApp
              </AntiButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
