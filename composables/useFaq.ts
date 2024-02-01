interface FaqDetail {
  title: string
  description: string
}

interface DisplayFaq {
  id: number
  name: string
  faqs: FaqDetail
}

export const useFaq = defineStore("faq", {
  state: () => ({
    faqList: <DisplayFaq[]>[],
  }),
  actions: {
    async getFaq(outlet_id: number) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: "/api/v1/faq",
          params: { outlet_id },
        })

        this.faqList = data.map((item: any) => {
          return {
            name: item.name,
            faqs: item.faqs,
          }
        })
      } catch (error) {
        api.handleError(error)
      }
    },
  },
})
