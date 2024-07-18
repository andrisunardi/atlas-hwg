<script setup>
// only for redirecting to login page or account page
definePageMeta({
  layout: "login",
  middleware: "auth-protection",
})
</script>
