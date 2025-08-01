<script>
import { mapActions } from 'pinia'
import { useMainStore } from './stores/main'
export default {
    methods:{
        ...mapActions(useMainStore, ["IsLogin", "getFavorite"])
    },
    created: function (){
        if(localStorage.getItem("access_token")){
            this.IsLogin(true)
        }

    }
    
}
</script>

<template>
<router-view />
</template>

<style></style>
