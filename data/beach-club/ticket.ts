import type {
  TicketContent,
  TicketContentDetail,
  TicketMenu,
} from "~/models/Ticket"

export const ticketMenus: TicketMenu[] = [
  {
    id: 1,
    name: "ALL YOU CAN EAT BBQ & DRINK (non alcohol)",
    title: "ALL YOU CAN EAT BBQ & DRINK (non alcohol)",
    image: "/img/ticket/easter-banner.png",
    menuImages: ["/img/menu/beach-club-beverages.jpg"],
    slug: "ALL-YOU-CAN-EAT-BBQ-&-DRINK-NON-ALCOHOL",
    price: 4000000,
    qty: 1,
    subTotal: 4000000,
    currency: "IDR",
  },
  {
    id: 2,
    name: "ALL YOU CAN EAT BBQ  & DRINK (KIDS)",
    title: "ALL YOU CAN EAT BBQ  & DRINK (KIDS)",
    image: "/img/ticket/easter-banner.png",
    menuImages: ["/img/menu/beach-club-beverages.jpg"],
    slug: "ALL-YOU-CAN-EAT-BBQ-&-DRINK-KIDS",
    price: 4000000,
    qty: 1,
    subTotal: 4000000,
    currency: "IDR",
  },
  {
    id: 3,
    name: "ALL YOU CAN EAT BBQ  & DRINK (beers & cocktails)",
    title: "ALL YOU CAN EAT BBQ  & DRINK (beers & cocktails)",
    slug: "ALL-YOU-CAN-EAT-BBQ-&-DRINK-BEERS-&-COCTAILS",
    menuImages: ["/img/menu/beach-club-beverages.jpg"],
    image: "/img/ticket/easter-banner.png",
    price: 4000000,
    qty: 1,
    subTotal: 4000000,
    currency: "IDR",
  },
  {
    id: 4,
    name: "ALL YOU CAN EAT BBQ  & DRINK (PREMIUM)",
    title: "ALL YOU CAN EAT BBQ  & DRINK (PREMIUM)",
    slug: "ALL-YOU-CAN-EAT-BBQ-&-DRINK-PREMIUM",
    menuImages: ["/img/menu/beach-club-beverages.jpg"],
    image: "/img/ticket/easter-banner.png",
    price: 4000000,
    qty: 1,
    subTotal: 4000000,
    currency: "IDR",
  },
]

export const ticketContentDetail: TicketContentDetail = {
  id: 1,
  content: {
    img: "/img/ticket/easter-banner.png",
    title: "Atlas Mega Early Bird Tickets for NYE 2025 – ON SALE NOW!",
    description: "",
  },
  menu: {
    id: 1,
    name: "ALL YOU CAN EAT BBQ  & DRINK (PREMIUM)",
    title: "ALL YOU CAN EAT BBQ  & DRINK (PREMIUM)",
    slug: "ALL-YOU-CAN-EAT-BBQ-&-DRINK-PREMIUM",
    menuImages: ["/img/menu/beach-club-beverages.jpg"],
    image: "/img/ticket/easter-banner.png",
    price: 4000000,
    qty: 1,
    subTotal: 4000000,
    currency: "IDR",
  },
  menus: ticketMenus,
  meta: {
    title: "data.meta_title",
    description: "data.meta_description",
  },
}

export const ticketContent: TicketContent = {
  id: 3,
  content: {
    img: "/img/ticket/easter-banner.png",
    title: "EASTER SUNDAY AT ATLAS BEACH CLUB!",
    description: `Hop into Easter fun at Atlas Beach Club! Enjoy an
                  all-you-can-eat BBQ with drinks, exciting kids' activities,
                  Easter egg painting, a thrilling egg hunt, piñata games, and a
                  special visit from the Bunny Mascot. A perfect day of joy,
                  flavors, and family bonding by the beach. Book now for an
                  unforgettable Easter celebration!Hop into Easter fun at Atlas
                  Beach Club! Enjoy an all-you-can-eat BBQ with drinks, exciting
                  kids' activities, Easter egg painting, a thrilling egg hunt,
                  piñata games, and a special visit from the Bunny Mascot. A
                  perfect day of joy, flavors, and family bonding by the beach.
                  Book now for an unforgettable Easter celebration!`,
  },
  menus: ticketMenus,
  meta: {
    title: "data.meta_title",
    description: "data.meta_description",
  },
}
