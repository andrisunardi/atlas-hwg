import { defineStore } from "pinia"

type Request = {
  url: string
  params?: Record<string, any>
  headers?: Record<string, any>
  customError?: boolean
}

type Response = {
  data: any
  response: any
}

export const useApi = defineStore("api", () => {
  const config = useRuntimeConfig()
  const userToken = useCookie("authToken")

  // Memoize headers to avoid regenerating for each request
  const headers = computed(() => {
    const baseHeaders: any = {
      "Content-Type": "application/json",
      Accept: "application/json",
      // "Atlas-App-Version": config.version,
    }

    if (userToken.value) {
      baseHeaders["Authorization"] = `Bearer ${decodeURIComponent(
        userToken.value
      )}`
    }
    return baseHeaders
  })

  function getHeaders(
    extraHeaders: Record<string, any> = {}
  ): Record<string, any> {
    const sendHeaders = { ...headers.value, ...extraHeaders }
    return sendHeaders
  }

  async function fetchWithMethod(
    method: "GET" | "POST",
    { url, params = {}, headers = {}, customError }: Request
  ): Promise<Response> {
    try {
      const { data, error }: { data: any; error: any } = await useFetch(url, {
        method,
        baseURL: config.public.baseUrl,
        [method === "POST" ? "body" : "params"]: params,
        headers: getHeaders(headers),
      })

      if (error.value?.data) throw error.value?.data
      return { data: data?.value?.data, response: data }
    } catch (error: any) {
      if (!customError) handleError(error?.data || error)

      throw error?.data || error
    }
  }

  async function get(request: Request): Promise<Response> {
    return fetchWithMethod("GET", request)
  }

  async function post(request: Request): Promise<Response> {
    return fetchWithMethod("POST", request)
  }

  async function handleError(error: any): Promise<boolean> {
    const toast = useNuxtApp()?.$toast

    if (error) {
      const message =
        error?.data?.message ?? error?.message ?? "Failed to fetch data."

      if (error.status !== 404) toast.error(`<b>${message}</b>`)

      if (error.status === 503) {
        throw showError({
          statusCode: error.response.status,
          statusMessage: message,
        })
      }
    }

    return true
  }

  return {
    get,
    post,
    handleError,
  }
})
