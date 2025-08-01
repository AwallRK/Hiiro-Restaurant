<template>

    <a class="group " v-for="food in foods" key="food.id">
        <div class="w-full aspect-w-1 aspect-h-1 bg-gray-200 rounded-lg overflow-hidden xl:aspect-w-7 xl:aspect-h-8">
            <img :src="food.imgUrl" class="w-96 h-48 object-center object-cover group-hover:opacity-75" />
        </div>
        <div class="grid  bg-gray-50 rounded mt-1 border">
            <p class="mt-0 ml-2 text-lg font-medium text-gray-900 ">
                {{ food.name }}
            </p>
            <h3 class="mt-0 ml-2 text-sm text-gray-700">
                {{ food.Category.name }}
            </h3>
            <p class="mt-0 ml-2 text-lg font-medium text-gray-900">
                Rp. {{ food.price.toLocaleString() }},00
            </p>
            <div class="flex justify-end">
                <button @click.prevent="getDetails(food.id)" class="text-end bg-amber-500 hover:bg-amber-700 px-2 py-1 m-2 rounded">Details</button>
            </div>
        </div>

    </a>
</template>

<script>
import { mapActions } from 'pinia'
import { useMainStore } from '../stores/main'
export default {
    props: ["foods"],
    methods:{
        ...mapActions(useMainStore, ["detailFood", "getQrcode"]),
        getDetails: function(FoodId) {
            this.detailFood(FoodId)
            this.$router.push('/details')
            this.$router.push({name: "details", params: {id: FoodId}})
            this.getQrcode(FoodId)
           
        }
    } 
}
</script>