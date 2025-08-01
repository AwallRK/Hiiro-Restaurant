<script>
import Navbar from '../components/Navbar.vue'
import CardFavFood from '../components/CardFavFood.vue'
import { mapState, mapActions } from 'pinia'
import { useMainStore } from '../stores/main'
export default {
    data () {
        return {
            isFavfood : false
        }
    },

    components: {
        Navbar,
        CardFavFood
    },
    computed: {
        ...mapState(useMainStore, ["favoriteFoods"])
    },
    methods: {
        ...mapActions(useMainStore, ["getFavorite"])
    },
    created: function(){
        this.getFavorite()
    },
    
}
</script>

<template>
    <Navbar />
    <div>
        <h2 class="text-4xl text-center mt-5 mb-5 font-bold">Favorite List</h2>
        <div class="bg-gray-50">
            <div class="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
                <h2 class="sr-only">Products</h2>
                    <p v-if="favoriteFoods.length === 0" class="font-bold text-7xl ml-60" >Favorite List Not Found</p>
                <div class="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                    <CardFavFood  :favoriteFoods="favoriteFoods"/>
                </div>
            </div>
        </div>

    </div>
</template>