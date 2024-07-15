export const useMembership = defineStore("membership", {
  state: () => ({
    tempSelectMembership: <MembershipSelectType>{},
    tempSelectDuration: {},
    membershipTypeList: [
      { code: "AP", name: "Atlantis Package" },
      { code: "PP", name: "Poseidon Package" },
    ],
  }),
  persist: {
    storage: persistedState.sessionStorage,
  },
  getters: {
    unselectedMembership: (state) =>
      state?.membershipTypeList.find(
        (x) => x.code !== state.tempSelectMembership.code
      ),
  },
  actions: {
    async handleSelectMembership(val: any) {
      this.tempSelectMembership = val
    },
    async handleSelectDuration(val: any) {
      this.tempSelectDuration = val
    },
  },
})
