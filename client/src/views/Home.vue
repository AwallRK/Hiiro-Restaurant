<script>
import Navbar from '../components/Navbar.vue'
import CardFood from '../components/CardFood.vue'
import { mapActions, mapState } from 'pinia'
import { useMainStore } from '../stores/main'
export default {
  data() {
    return {
      isLogin: false,
      search: this.$route.query.search,
      Category: this.$route.query.Category
    }
  },
  components: {
    Navbar,
    CardFood
  },
  methods: {
    ...mapActions(useMainStore, ["fetchFood", "Next", "Previous", "filter", "getFavorite"]),
    filterSearch: function (){
      this.filter(this.Category, this.search)
      this.$router.push({ query: { name: this.search , Category: this.Category} }) 
    },
    nextPage: function (){
      this.Next()
      this.$router.push({ query: { page: `${this.currentPage}`} }) 
    },
    prevPage: function (){
      this.Previous()
      this.$router.push({ query: { page: `${this.currentPage}`} }) 
    }
  },
  computed: {
    ...mapState(useMainStore, ["foods", "currentPage"])
  },

  created: function () {
    this.filterSearch()
    this.fetchFood();
    this.getFavorite()
  }
}
</script>

<template>

  <Navbar />
  <div class="flex">
    <div class="flex w-64 h-96 bg-amber-200 rounded mt-24 ml-2">
      <div>
        <form @submit.prevent="filterSearch">
          
          <h1 class="mt-4 ml-3 mb-2 text-l font-bold text-amber-900">Search Name</h1>
          <input v-model="search" type="search" name="search" id="search" placeholder="food name" class="ml-3 rounded">
  
          <h1 class="mt-4 ml-3 mb-2 text-l font-bold text-amber-900">Category</h1>
          <select v-model="Category" class="rounded ml-3 text-amber-900">
            <option value=""></option>
            <option value=1>Main Course</option>
            <option value=2>Appetizer</option>
            <option value=3>Drink</option>
            <option value=4>Side Menu</option>
            <option value=5>Salad</option>
            <option value=6>Fruit</option>
          </select>
          <br>
          <button type="submit" class="ml-3 mt-4 rounded bg-amber-800 hover:bg-amber-600 px-1.5 py-1 text-white">Search</button>
        </form>

      </div>
    </div>
    <div>
      <div class="bg-white">
        <div class="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
          <h2 class="sr-only">Products</h2>
              <p v-if="foods.length === 0" class="font-bold text-7xl ml-60" >Food Not Found</p>
          <div class="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">

            <CardFood :foods="foods" />
          </div>
        </div>
        <div class="flex justify-center items-center p-5 ml-5">
          <a @click.prevent="prevPage" href="#"
            class="inline-flex items-center py-2 px-4 mr-3 mb-5 text-sm font-medium text-gray-700 bg-amber-500 rounded-lg border border-gray-300 hover:bg-amber-800 hover:text-yellow-500">
            Previous
          </a>
             <a 
            class="inline-flex items-center py-2 px-4 text-sm mr-3 mb-5 font-medium text-gray-700 bg-amber-500 rounded-lg border border-gray-300">
           {{currentPage}}
          </a>
          <a @click.prevent="nextPage" href="#"
            class="inline-flex items-center mb-5 py-2 px-4 text-sm font-medium text-gray-700 bg-amber-500 rounded-lg border border-gray-300 hover:bg-amber-800 hover:text-yellow-500">
            Next
          </a>
        </div>
      </div>

    </div>

  </div>

</template>

<style>
</style>
