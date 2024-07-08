type RegisterFormType = {
  fullname?: string
  email: string
  nationality?: {
    label?: string
    value?: string
    id?: number
  }
  mobileNumber: string
  date?: Date
  gender?: number
}
