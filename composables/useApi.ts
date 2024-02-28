// import { useUserData } from './userData';
// import { useAuth } from './useAuth';
import Axios, { AxiosResponse } from "axios"

type Request = {
  url: string
  params?: Record<string, any>
}

type Response = {
  data: any
  response: AxiosResponse<any, any>
}

export const useApi = defineStore("api", () => {
  const config = useRuntimeConfig()
  const axios = Axios
  // const snackbar = useSnackbar();
  // const auth = useAuth();
  // const userData = useUserData();

  axios.defaults.baseURL = config.public.baseUrl
  setHeader()

  function setHeader() {
    axios.defaults.headers.common["Accept"] = "application/json"
    axios.defaults.headers.common["Content-Type"] = "application/json"
    axios.defaults.headers.common["Atlas-App-Version"] = config.version

    // if (userData.value.token) {
    //   axios.defaults.headers.common["Authorization"] = `Bearer ${userData.value.token}`;
    // }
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

  function post({ url, params = {} }: Request): Promise<Response> {
    setHeader()
    return new Promise((resolve, reject) => {
      axios
        .post(url, params)
        .then((response) => resolve({ data: response.data.data, response }))
        .catch((error) => reject(error))
    })
  }

  async function handleError(error: any): Promise<boolean> {
    let handled = false
    console.error(error)
    if (!error.response) {
      // snackbar.error({ title: "Failed to fetch data." });
      // alert("Failed to fetch data.")
      useNuxtApp().$toast["error"](`<b>Failed to fetch data.</b>`)
      return true
    }

    if (error.response?.status == 422) {
      const errors = error.response.data.data
      const message: string[] = []

      Object.keys(errors).forEach((key) => {
        if (errors[key] instanceof Array) {
          message.push(errors[key][0])
        }
      })

      // snackbar.error({
      //   title: `${message.join("<br>")}`,
      // });
      alert(`${message.join("<br>")}`)
      handled = true
    } else if (error.response?.status == 503) {
      // snackbar.error({
      //   title: "Server under maintenance. Please try again later.",
      // });

      // alert("Server under maintenance. Please try again later.")
      useNuxtApp().$toast["error"](
        `<b>Server under maintenance. Please try again later.</b>`
      )
      handled = true
    } else if (error.response?.status >= 500) {
      // const message = "Server error. Please try again later."
      // snackbar.error({
      //   title: message,
      // });
      // alert(message)
      useNuxtApp().$toast["error"](
        `<b>Server error. Please try again later.</b>`
      )
      handled = true
    } else if (error.response?.status == 401) {
      // snackbar.error({
      //   title: "Session Expired",
      //   cancellable: false,
      //   callback: () => {
      //     auth.logout({
      //       callback() {
      //         navigateTo("/");
      //       },
      //     });
      //   },
      // });
      handled = true
    } else if (error.response?.status == 400) {
      const code = error.response.data.data.code
      if (code == "refresh_required") {
        window.location.reload()
        return true
      } else {
        // snackbar.error({
        //   title: error.response.data.data.message,
        // });
        useNuxtApp().$toast["error"](
          `<b>SOMETHING WENT WRONG.</b> \n${error.response.data.data.message}`
        )
        // alert(error.response.data.data.message)

        handled = true
      }
    } else if (error.response?.status == 403) {
      const code = error.response.data.data.message
      useNuxtApp().$toast["error"](`<b>SOMETHING WENT WRONG.</b> \n${code}`)
      // Handle other error
    } else {
      // Handle other error
    }

    return handled
  }

  return {
    get,
    post,
    handleError,
  }
})
