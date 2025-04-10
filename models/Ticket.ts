// Interface for each ticket menu item
export interface TicketMenu {
  id: number
  name: string
  title: string
  image: string
  menuImages: string[]
  slug: string
  price: number
  qty: number
  subTotal: number
  currency: string
}

// Interface for the "content" object common to both ticketContentDetail and ticketContent
export interface TicketContentData {
  slug: string
  inclusions: string | null
  img: string
  title: string
  description: string
  buttonLink: string
  buttonName: string
}

// Interface for the meta object
export interface TicketMeta {
  title: string
  description: string
}

// Interface for ticketContentDetail
export interface TicketContentDetail {
  id: number
  content: TicketContentData
  menu: TicketMenu
  menus: TicketMenu[]
  meta: TicketMeta
}

// Interface for ticketContent
export interface TicketContent {
  id: number
  content: TicketContentData
  menus: TicketMenu[]
  meta: TicketMeta
}

// API Models
export interface TicketContentItemApi {
  id: number
  name: string
  description: string
  inclusions: any[]
  quota: number
  image_url: string
  price: number
  slug: string
  updated_at: string | null
  updated_by: string | null
  created_at: string | null
  created_by: string | null
}

export interface TicketContentApi {
  created_at: string | null
  created_by: string | null
  description: string
  image_url: string
  id: number
  is_active: boolean
  items: TicketContentItemApi[]
  name: string
  slug: string
  updated_at: string | null
  updated_by: string | null
}

export interface TicketContentDetailApi {
  created_at: string | null
  created_by: string | null
  description: string
  ticket_template: TicketTemplate
  id: number
  image_url: string
  button_link: string
  button_name: string
  inclusions: string[]
  is_active: boolean
  name: string
  price: number
  quota: number
  slug: string
  updated_at: string | null
  updated_by: string | null
}

// Represents the ticket_template object nested within an item
export interface TicketTemplate {
  created_at: string | null
  created_by: string | null
  description: string
  id: number
  image_url: string
  is_active: boolean
  name: string
  slug: string
  updated_at: string | null
  updated_by: string | null
}

// Represents the main item within each detail entry
export interface DetailItem {
  created_at: string | null
  created_by: string | null
  description: string
  id: number
  image_url: string
  inclusions: string[]
  is_active: boolean
  name: string
  price: number
  quota: number
  slug: string
  ticket_template: TicketTemplate
  updated_at: string | null
  updated_by: string | null
}

// Represents each entry in the details array
export interface Detail {
  created_at: string
  id: number
  item: DetailItem
  price: number
  quantity: number
  updated_at: string
}

// Represents the payment information object
export interface Payment {
  amount: number
  amount_before_xendit_fee: number
  created_at: string
  date: string
  discount: number
  expired_at: string
  external_id: string
  extra_data: any // adjust if you have a known structure or use `unknown`
  forwarded: boolean
  id: number
  invoice_duration: number
  invoice_url: string
  payment_gateway: number
  payment_gateway_text: string
  percentage: number
  point: number
  price: number
  purpose: number
  purpose_text: string
  retry_count: number
  service: any // adjust if needed
  status: number
  status_text: string
  tax: any // adjust if needed
  transaction_id: string
  type: any // adjust if needed
  type_text: any // adjust if needed
  updated_at: string
  user_ip_address: string
  xendit_fee: number
}

// Represents the overall data structure
export interface PaymentInfoDetailApi {
  created_at: string
  created_by: string | null
  date_of_birth: string
  details: Detail[]
  email: string
  eta: string
  id: number
  name: string
  notes: string
  payment: Payment
  phone: string
  price: number
  quantity: number
  status: number
  status_text: string
  total_price: number
  updated_at: string
  updated_by: string | null
}
