<script>
import { mapActions } from 'pinia'
import { useMainStore } from '../stores/main'
export default {
    props: ["favoriteFoods"],
    methods: {
        ...mapActions(useMainStore, ["getFavorite"]),

    },
 created: function(){
        this.getFavorite()
    }
}
</script>

<template>
    <a class="group" v-for="favoriteFood in favoriteFoods" key="favoriteFood.id">
        <div class="w-full aspect-w-1 aspect-h-1 bg-gray-200 rounded-lg overflow-hidden xl:aspect-w-7 xl:aspect-h-8">
            <img :src='favoriteFood.Food.imgUrl' class="w-96 h-48 object-center object-cover group-hover:opacity-75" />
        </div>
        <div class="grid  bg-gray-50 rounded mt-1 border">
            <p class="mt-0 ml-2 text-lg font-medium text-gray-900  ">
                {{favoriteFood.Food.name}}
            </p>
            <h3 class="mt-0 ml-2 text-sm text-gray-700">
                {{favoriteFood.Food.Category.name}}
            </h3>
            <p class="mt-0 ml-2 text-lg font-medium text-gray-900">
                Rp. {{ favoriteFood.Food.price.toLocaleString() }},00
            </p>

        </div>

    </a>
</template>