export const useEvents = defineStore("events", {
  state: () => ({
    allEvents: [],
  }),
  actions: {
    async getAllEvents() {
      const api = useApi()
      try {
      } catch (error) {}
    },
  },
})
