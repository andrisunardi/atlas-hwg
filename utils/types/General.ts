type ButtonProps = {
  variant?:
    | "primary"
    | "secondary"
    | "outline-primary"
    | "outline-secondary"
    | "info"
    | "outline-info"
    | "danger"
    | "outline-danger"
    | "success"
    | "outline-success"
    | "link"
    | "link-alt"
  link: string | { url: string }
  className?: string
  text: string
  size?: "sm" | "lg" | ""
  dataLayer: string[]
  click: any
  iconRight?: string
  iconLeft?: string
}
