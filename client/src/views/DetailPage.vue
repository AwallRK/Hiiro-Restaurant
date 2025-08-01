<script>
import { mapState, mapActions } from 'pinia'
import { useMainStore } from '../stores/main'
import Navbar from '../components/Navbar.vue'
export default {
  components: {
    Navbar,
  },
  computed: {
    ...mapState(useMainStore, ["detailsFood", "QrCode"])
  },
  methods: {
    ...mapActions(useMainStore, ["addFavorite", "detailFood", "getQrcode"]),
    addtoFavorite: function () {
      this.addFavorite();
    
    }
  },
  created: function () {
    const foodId = this.$route.params.id
    this.detailFood(foodId)
    this.getQrcode(foodId)
  }
}
</script>
<template>
  <Navbar />
  <section>
    <div class="relative max-w-screen-xl px-4 py-8 mx-auto">
      <div class="grid items-start grid-cols-1 gap-8 md:grid-cols-2">
        <div class="grid grid-cols-2 gap-4 md:grid-cols-1">
          <div>
            <img class="rounded-xl object-center object-cover w-full h-80 mt-5" :src="detailsFood.imgUrl" />
          </div>


        </div>

        <div class="sticky top-0">
          <div class="flex justify-between mt-8">
            <div class="max-w-[35ch]">
              <h1 class="text-2xl font-bold">
                {{ detailsFood.name }}
              </h1>

              <p class="mt-1 text-sm">
                {{ detailsFood.Category.name }}
              </p>


            </div>

            <p class="text-lg font-bold">
              Rp. {{ detailsFood.price.toLocaleString() }},00
            </p>
          </div>

          <details class="relative mt-4 group">
            <summary class="block">
              <div>
                <div class="prose max-w-none group-open:hidden">
                  <p>
                    {{ detailsFood.description }}
                  </p>
                </div>

              </div>
            </summary>

          </details>


          <form class="mt-8">


            <div class="flex mt-8">

              <button @click.prevent="addtoFavorite"
                class="block px-5 py-3 text-xs font-medium text-white bg-amber-600 rounded hover:bg-amber-500">
                Favorite
              </button>
            </div>


          </form>


            <p class="ml-[360px] mb-5 font-bold mt-16">QR Code</p>
          <div class="ml-[250px]">
            <img :src="QrCode" alt="">
          </div>
        </div>
      </div>
    </div>
  </section>
</template>



<style>
.no-spinners {
  -moz-appearance: textfield;
}

.no-spinners::-webkit-outer-spin-button,
.no-spinners::-webkit-inner-spin-button {
  margin: 0;
  -webkit-appearance: none;
}
</style>