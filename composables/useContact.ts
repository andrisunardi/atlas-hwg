interface DisplaySubject {
  id: number
  name: string
}

interface SubmitData {
  outlet_id: number
  name: string
  phone: string
  email: string
  contact_subject_id: number
  message: string
}

interface SubscribeData {
  outlet_id: number
  email: string
}

export const useContact = defineStore("contact", {
  state: () => ({
    subjectList: <DisplaySubject[]>[],
  }),
  actions: {
    async getSubject(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/contact/subject",
          params: { outlet_id },
        })

        if (data) {
          this.subjectList = data.map((item: any) => {
            return {
              id: item.id,
              name: item.name,
            }
          })
        }

        // return data
      } catch (error) {
        api.handleError(error)
      }
    },
    async handleSubmit(postData: SubmitData) {
      const nuxtApp = useNuxtApp()
      const api = useApi()
      try {
        const { data } = await api.post({
          url: "/api/v1/contact/create",
          params: postData,
        })

        return data
      } catch (error: any) {
        const { name, phone, email, contact_subject_id } = error.response.data

        const listError = [
          ...(name || []),
          ...(phone || []),
          ...(email || []),
          ...(contact_subject_id || []),
        ]

        if (listError.length > 0) {
          nuxtApp?.$toast["error"](
            `<b>OOPS! SOMETHING WENT WRONG.</b>\n${listError[0]}`
          )
          return
        }
        api.handleError(error)
      }
    },
    async handleNewsLetter(params: SubscribeData) {
      const api = useApi()
      const nuxtApp = useNuxtApp()

      try {
        const { data } = await api.post({
          url: "/api/v1/newsletter/create",
          params,
        })

        return data
      } catch (error: any) {
        const { outlet_id, email, data } = error.response.data

        const listError = [...(email || []), ...(outlet_id || [])]
        const getError = listError[0] || data?.message

        if (listError.length > 0) {
          nuxtApp?.$toast["error"](
            `<b>OOPS! SOMETHING WENT WRONG.</b>\n${listError[0]}`
          )
          return
        }
        api.handleError(error)
      }
    },
  },
})
