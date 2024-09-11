// import { useUserData } from './userData';
// import { useAuth } from './useAuth';
import Axios, { AxiosResponse } from "axios"

type Request = {
  url: string
  params?: Record<string, any>
  headers?: Record<string, any>
}

type Response = {
  data: any
  response: AxiosResponse<any, any>
}

export const useApi = defineStore("api", () => {
  const config = useRuntimeConfig()
  const axios = Axios
  const userToken = useCookie("authToken")

  // const snackbar = useSnackbar();
  // const auth = useAuth();
  // const userData = useUserData();

  axios.defaults.baseURL = config.public.baseUrl
  setHeader()

  function setHeader() {
    axios.defaults.headers.common["Accept"] = "application/json"
    axios.defaults.headers.common["Content-Type"] = "application/json"
    axios.defaults.headers.common["Atlas-App-Version"] = config.version

    if (userToken.value) {
      axios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${decodeURIComponent(userToken.value)}`
    }
  }

  function get({ url, params = {} }: Request): Promise<Response> {
    setHeader()
    return new Promise((resolve, reject) => {
      axios
        .get(url, { params })
        .then((response) => resolve({ data: response.data.data, response }))
        .catch((error) => reject(error))
    })
  }

  function post({
    url,
    params = {},
    headers = {},
  }: Request): Promise<Response> {
    setHeader()
    return new Promise((resolve, reject) => {
      axios
        .post(url, params, { headers: headers })
        .then((response) => resolve({ data: response.data.data, response }))
        .catch((error) => reject(error))
    })
  }

  async function handleError(error: any): Promise<boolean> {
    let handled = false
    console.error("error => ", error)
    if (!error.response) {
      // snackbar.error({ title: "Failed to fetch data." });
      // alert("Failed to fetch data.")
      useNuxtApp().$toast["error"](`<b>Failed to fetch data.</b>`)
      return true
    }

    if (error?.response?.status === 503) {
      throw showError({
        statusCode: error.response?.status,
        statusMessage: error?.response?.data?.message,
      })
    } else if (error?.response?.data?.data?.message) {
      useNuxtApp().$toast["error"](
        `<b>${error?.response?.data?.data?.message}</b>`
      )
    } else if (error?.response?.data?.message) {
      useNuxtApp().$toast["error"](`<b>${error?.response?.data?.message}</b>`)
    } else {
      useNuxtApp().$toast["error"](`<b>Failed to fetch data.</b>`)
    }

    // if (error.response?.status == 422) {
    //   const errors = error?.response?.data
    //   const message: string[] = []

    //   Object.keys(errors).forEach((key) => {
    //     if (errors[key] instanceof Array) {
    //       message.push(errors[key][0])
    //     }
    //   })

    //   alert(`${message.join("<br>")}`)
    //   handled = true
    // } else if (error?.response?.status === 503) {
    //   throw showError({
    //     statusCode: error.response?.status,
    //     statusMessage: error?.response?.data?.message,
    //   })
    // } else if (error.response?.status >= 500) {
    //   useNuxtApp().$toast["error"](
    //     `<b>Server error. Please try again later.</b>`
    //   )
    //   handled = true
    // } else if (error.response?.status == 401) {
    //   handled = true
    // } else if (error.response?.status == 400) {
    //   const code = error?.response?.data.code
    //   if (code == "refresh_required") {
    //     window.location.reload()
    //     return true
    //   } else {
    //     useNuxtApp().$toast["error"](
    //       `<b>SOMETHING WENT WRONG.</b> \n${error?.response?.data?.message}`
    //     )

    //     handled = true
    //   }
    // } else if (error.response?.status == 403) {
    //   const code = error?.response?.data?.message
    //   useNuxtApp().$toast["error"](`<b>SOMETHING WENT WRONG.</b> \n${code}`)
    //   // Handle other error
    // } else {
    //   throw createError({
    //     statusCode: error?.response?.status,
    //     statusMessage: error?.response?.data?.message,
    //   })
    //   // Handle other error
    // }

    return handled
  }

  return {
    get,
    post,
    handleError,
  }
})
