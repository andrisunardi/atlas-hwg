import { defineStore } from "pinia"
import type {
  FormDisplay,
  NationalityDisplay,
} from "~~/utils/types/Reservation"

import type {
  PaymentInfoDetailApi,
  TicketContent,
  TicketContentApi,
  TicketContentDetail,
  TicketContentDetailApi,
  TicketContentItemApi,
  TicketMenu,
} from "~/models/Ticket"

export const useTicket = defineStore("ticket", {
  persist: {
    storage: persistedState.sessionStorage,
    // omit means the whole state persisted except inside of omit
    omit: [""],
  },
  state: () => ({
    ticket_id: <number | null>null,
    formData: <FormDisplay>{},
    nationality: <NationalityDisplay[]>[],
    ticketItems: <TicketMenu[]>[],
    isLoading: <boolean>false,
    currency: <string>"IDR",
    paymentInfo: <PaymentInfoDetailApi>{},
  }),
  getters: {
    totalPrice: (state) => {
      return {
        currency: "IDR",
        price: state.ticketItems.reduce((acc, item) => acc + item.subTotal, 0),
      }
    },
    isProductAdded: (state) => {
      return (productId: number) =>
        state.ticketItems.some((item) => item.id === productId)
    },
  },
  actions: {
    async getEasterContent({ slug }: { slug: string }) {
      const api = useApi()
      try {
        const { response } = await api.get({
          url: `/api/v1/ticket-template/view/${slug}`,
        })

        const responseData: TicketContentApi = response?.value?.data
        this.$state.ticket_id = responseData?.id

        const ticketMenus: TicketMenu[] = responseData?.items?.map(
          (item: TicketContentItemApi) => {
            return {
              id: item?.id,
              name: item?.name,
              title: item?.name,
              image: responseData?.image_url,
              menuImages: [item?.image_url],
              slug: item?.slug,
              price: item?.price,
              qty: 1,
              subTotal: item?.price,
              currency: "IDR",
            }
          }
        )

        const ticketContent: TicketContent = {
          id: responseData?.id,
          content: {
            img: responseData?.image_url,
            slug: responseData?.slug,
            title: responseData?.name,
            description: responseData?.description,
            inclusions: null,
          },
          menus: ticketMenus,
          meta: {
            title: responseData?.name,
            description: responseData?.description,
          },
        }

        return ticketContent
      } catch (error) {
        api.handleError(error)
      }
    },
    async getEasterContentDetail({ slug }: { slug: string }) {
      const api = useApi()
      try {
        const { response: detailResponse } = await api.get({
          url: `/api/v1/ticket-template-item/view/${slug}`,
        })
        const responseDetailData: TicketContentDetailApi =
          detailResponse?.value?.data

        const { response: contentResponse } = await api.get({
          url: `/api/v1/ticket-template/view/${responseDetailData?.ticket_template?.slug}`,
        })

        const responseContentData: TicketContentApi =
          contentResponse?.value?.data

        const ticketMenus: TicketMenu[] = responseContentData?.items?.map(
          (item: TicketContentItemApi) => {
            return {
              id: item?.id,
              name: item?.name,
              title: item?.name,
              image: responseContentData?.image_url,
              menuImages: [item?.image_url],
              slug: item?.slug,
              price: item?.price,
              qty: 1,
              subTotal: item?.price,
              currency: "IDR",
            }
          }
        )

        const ticketContentDetail: TicketContentDetail = {
          id: responseDetailData?.id,
          content: {
            img: responseContentData?.image_url,
            title: responseDetailData?.name,
            description: responseDetailData?.description,
            slug: responseContentData?.slug,
            inclusions: null,
            buttonName: responseDetailData?.button_name,
            buttonLink: responseDetailData?.button_link,
          },
          menu: {
            id: responseDetailData?.id,
            name: responseDetailData?.name,
            title: responseDetailData?.name,
            slug: responseDetailData?.slug,
            menuImages: [responseDetailData?.image_url],
            image: responseContentData?.image_url,
            price: responseDetailData?.price,
            qty: 1,
            subTotal: responseDetailData?.price,
            currency: "IDR",
          },
          menus: ticketMenus,
          meta: {
            title: responseDetailData?.name,
            description: responseDetailData?.description,
          },
        }

        return ticketContentDetail
      } catch (error) {
        api.handleError(error)
      }
    },
    async getNationality() {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: "/api/v1/nationality",
        })

        this.nationality = data.map((item: any) => ({
          label: item.name,
          value: item.name,
          id: item.id,
        }))
      } catch (error) {
        api.handleError(error)
      }
    },
    async getPurchaseSuccess(code: any) {
      const api = useApi()
      try {
        const { data } = await api.get({
          url: `/api/v1/ticket/detail/${code}`,
        })

        return data
      } catch (error: any) {
        return error
      }
    },
    async handleVerifyPayment(code: number) {
      const api = useApi()

      try {
        const { data } = await api.get({
          url: `/api/v1/ticket/payment-status/${code}`,
        })

        return data
      } catch (error: any) {
        api.handleError(error)
      }
    },
    submitForm(postData: FormDisplay) {
      this.formData = postData
    },
    addProduct(product: any) {
      if (!this.isProductAdded(product.id)) {
        // You might want to calculate subtotal, etc. here.
        this.ticketItems.push({
          ...product,
        })
      }
    },
    // Action to increase the ticket quantity and update the subTotal
    increaseTicketQuantity(ticketId: number) {
      const ticket = this.ticketItems.find((item) => item.id === ticketId)
      if (ticket) {
        ticket.qty++
        ticket.subTotal = ticket.qty * ticket.price
      }
    },
    decreaseTicketQuantity(ticketId: number) {
      const index = this.ticketItems.findIndex((item) => item.id === ticketId)
      if (index !== -1) {
        const ticket = this.ticketItems[index]
        ticket.qty--
        if (ticket.qty <= 0) {
          // Remove the ticket from the array if qty is 0
          this.ticketItems.splice(index, 1)
        } else {
          ticket.subTotal = ticket.qty * ticket.price
        }
      }
    },
    async handleProceed(postData: any) {
      this.isLoading = true
      const api = useApi()
      try {
        const { data } = await api.post({
          url: "/api/v1/ticket/purchase",
          params: { ...postData },
          customError: true,
        })

        this.paymentInfo = data
        return data
      } catch (error: any) {
        const toast = useNuxtApp()?.$toast

        if (error.status === 422) {
          const listVar = [
            "name",
            "email",
            "phone",
            "date",
            "date_of_birth",
            "package_id",
            "nationality_id",
            "eta",
            "notes",
          ]

          const listErr: string[] = [] // Explicitly typing for better clarity

          listVar.forEach((item) => {
            if (error[item]) {
              error[item].forEach((msg: string) => {
                listErr.push(msg)
              })
            }
          })

          const message =
            error?.data?.message ?? error?.message ?? "Failed to fetch data."

          if (error.status !== 404)
            toast.error(
              `<b>${message}</b> ${listErr.map(
                (item) => `<br/><span>${item}</span>`
              )}`
            )
        } else {
          api.handleError(error)
        }
      } finally {
        this.isLoading = false
      }
    },
  },
})
