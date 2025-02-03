type ContactUsInstagramData = {
  galleryData: Array<string>
  instagramUsername: string
}
type ContactUsListData = {
  facebookUsername: string
  waNumber: string
}

export const contactUsHeaderData = (data: any) => {
  return {
    title: data.title,
    text: data.description,
    contactList: [
      {
        label: "Hotline",
        text: "+62 361 3007 222 (Free of Charge)",
        url: "https://atlasbeachfest-id.scan-jkt.miitel.app/scancall/13603905e9773bfe",
      },
      {
        label: "Email",
        text: "cs@atlasbeachfest.com",
        url: "mailto:cs@atlasbeachfest.com",
      },
    ],
  }
}

export const contactUsLocationData = () => {
  return {
    title: "RIGHT IN THE HEART OF CANGGU",
    place: "Atlas Beach Fest",
    address:
      "Jl. Pantai Berawa No.88, Tibubeneng, Kec. Kuta Utara, Kabupaten Badung, Bali 80361",
    geoLoctaion:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.2773426090753!2d115.1370688753136!3d-8.665152488187081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd247a4d9049d09%3A0x414f42d9423b8d36!2sAtlas%20Beach%20Fest!5e0!3m2!1sen!2sid!4v1696580945458!5m2!1sen!2sid",
  }
}

// export const contactUsInstagramData = () => {
//   return {
//     username: "@atlassuperclub",
//     link: "https://www.instagram.com/atlassuperclub/",
//     gallery: [
//       "/img/contact-us/img_contactus-instagram-1.jpg",
//       "/img/contact-us/img_contactus-instagram-2.jpg",
//       "/img/contact-us/img_contactus-instagram-3.jpg",
//       "/img/contact-us/img_contactus-instagram-4.jpg",
//     ],
//   }
// }
export const contactUsInstagramData = ({
  galleryData,
  instagramUsername,
}: ContactUsInstagramData) => {
  return {
    username: instagramUsername,
    link: "https://www.instagram.com/atlassuperclub/",
    gallery: galleryData,
  }
}

// export const contactUsListData = () => {
//   return {
//     list: [
//       {
//         title: "Facebook",
//         username: "/atlassuperclub",
//         link: "https://www.facebook.com/people/Atlas-Super-Club/100088709696030/?refid=13",
//         icon: "facebook",
//       },
//       {
//         title: "Whatsapp",
//         username: "+6281119171168",
//         link: "https://wa.me/6281119171168",
//         icon: "whatsapp",
//       },
//     ],
//   }
// }
export const contactUsListData = ({
  facebookUsername,
  waNumber,
}: ContactUsListData) => {
  return {
    list: [
      {
        title: "Facebook",
        username: facebookUsername,
        link: "https://www.facebook.com/people/Atlas-Super-Club/100088709696030/?refid=13",
        icon: "facebook",
      },
      {
        title: "Whatsapp",
        username: `+${waNumber}`,
        link: `https://wa.me/${waNumber}`,
        icon: "whatsapp",
      },
    ],
  }
}
