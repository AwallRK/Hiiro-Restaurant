<template>
<Navbar />
<div class="flex items-center justify-center w-screen h-screen">
  <div class="px-4 lg:py-12">
    <div class="lg:gap-4 lg:flex">
      <div
        class="flex flex-col items-center justify-center md:py-24 lg:py-32"
      >
        <h1 class="font-bold text-amber-600 text-9xl">404</h1>
        <p
          class="mb-2 text-2xl font-bold text-center text-gray-800 md:text-3xl"
        >
          <span class="text-red-500">Oops!</span> Page not found
        </p>
        <p class="mb-8 text-center text-gray-500 md:text-lg">
          The page you’re looking for doesn’t exist.
        </p>
        <a
          @click.prevent="goToHome"
          href="#"
          class="px-6 py-2 text-sm font-semibold text-amber-800 bg-amber-100 rounded"
          >Go home</a
        >
      </div>
      <div class="mt-4">
        <img
          src="../assets/gambarkoki.jpg"
          alt="img"
          class="object-cover w-96 h-96 mt-10"
        />
      </div>
    </div>
  </div>
</div>
</template>

<script>
import Navbar from "../components/Navbar.vue";
import { mapActions } from "pinia";
import { useMainStore } from "../stores/main";

export default {
    components: {
        Navbar
    },
    methods: {
               ...mapActions(useMainStore, ["goHome"]),
        goToHome() {
            this.goHome()
            this.$router.push('/')
        }
    }
}
</script>