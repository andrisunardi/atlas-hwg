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

        this.subjectList = data.map((item: any) => {
          return {
            id: item.id,
            name: item.name,
          }
        })
      } catch (error) {
        api.handleError(error)
      }
    },
    async handleSubmit(postData: SubmitData) {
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

        useNuxtApp().$toast["error"](
          `<b>OOPS! SOMETHING WENT WRONG.</b>\n${listError[0]}`
        )
        api.handleError(error)
      }
    },
  },
})
