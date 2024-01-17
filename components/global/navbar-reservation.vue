<script setup>
const navList = [
  {
    title: "Main",
    link: "/",
  },
  {
    title: "FAQ",
    link: "/faq",
  },
  {
    title: "Contact Us",
    link: "/contact-us",
  },
]
</script>

<template>
  <nav class="navbar-reservation">
    <div class="container">
      <div class="col-left">
        <img
          src="/img/navbar/img_navbar-primary.png"
          class="img-fluid navbar-img"
          alt="Navbar"
        />
      </div>
      <div class="col-right">
        <ul class="list-nav">
          <li v-for="(item, i) in navList" class="nav-item" :key="i">
            <AntiButton variant="link" class="nav-button" :link="item.link">
              {{ item.title }}
            </AntiButton>
          </li>
          <li class="nav-item d-flex align-items-center">
            <span class="font-weight-bold nav-button mr-2"> Currency </span>
            <div class="currency-wrapper">IDR</div>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
