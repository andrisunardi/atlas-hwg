export const contactUsHeaderData = (data: any) => {
  return {
    title: "SAY HELLO",
    text: "We're delighted to connect with you! Whether you have questions, inquiries, or just want to share a sunny thought, our team is here to make your experience extraordinary.",
    subjectList: data,
    contactList: [
      {
        label: "Hotline",
        text: "+62 361 3007 222",
        url: "tel:+623613007222",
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

export const contactUsInstagramData = () => {
  return {
    username: "@atlasbeachclub",
    link: "https://www.instagram.com/atlasbeachclub/",
    gallery: [
      "/img/contact-us/img_contactus-instagram-1.jpg",
      "/img/contact-us/img_contactus-instagram-2.jpg",
      "/img/contact-us/img_contactus-instagram-3.jpg",
      "/img/contact-us/img_contactus-instagram-4.jpg",
    ],
  }
}

export const contactUsListData = () => {
  return {
    list: [
      {
        title: "Facebook",
        username: "/atlasbeachclub",
        link: "https://www.facebook.com/atlasbeachclub/",
        icon: "facebook",
      },
      {
        title: "Whatsapp",
        username: "+6281119082168",
        link: "https://api.whatsapp.com/send?fbclid=PAAaaSUYuChoj1zFQ38F5ZVeYebmoBh8Zf5PxCvvfGY9wGzOa0s4Ykyp22kmo_aem_Abzfd1qPBBF33tFX-jU1EZ2pvVaYTZUkIRCdp3ujEOgf68AYLOF-jTr-pYwQMnfH5cI&phone=6281119082168",
        icon: "whatsapp",
      },
    ],
  }
}
