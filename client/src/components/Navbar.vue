<template>
    <div
        class="bg-gradient-to-r from-amber-600 to-amber-900 text-slate-50 py-6 px-6 shadow md:flex justify-between items-center">

        <div class="flex items-center">
            <span class="text-slate-50 text-2xl mr-1 ">
                <i class="bi bi-house-fill"></i>
            </span>

            <h1 class="text-2xl font-mono">SHIRO RESTAURANT</h1>
        </div>

        <ul class="md:flex md:items-center font-sans">
            <li class="md:mx-4">
                <a href="#" @click.prevent="goToHome" class="text-xl hover:text-orange-400">HOME</a>
            </li>
            <li class="md:mx-4">
                <router-link to="/favorites" class="text-xl hover:text-orange-400">FAVORITE</router-link>
            </li>
            <li class="md:mx-4">
                <router-link to="/login" class="text-xl hover:text-orange-400" v-if="!isLogin">SIGN IN</router-link>
            </li>
            <li class="md:mx-4">
                <router-link to="/register" class="text-xl hover:text-orange-400" v-if="!isLogin">SIGN UP</router-link>
            </li>
            <li class="md:mx-4">
                <a href="#" @click.prevent="logout" class="text-xl hover:text-orange-400" v-if="isLogin">SIGN OUT</a>
            </li>
        </ul>
    </div>
</template>

<script>
import { mapState, mapActions } from 'pinia'
import { useMainStore } from '../stores/main'

export default {
    computed: {
        ...mapState(useMainStore, ["isLogin"])
    },
    created: function () {
    },
    methods: {
        ...mapActions(useMainStore, ["goHome", "IsLogin", "resetFav"]),
        goToHome() {
            this.goHome()
            this.$router.push('/')
        },
        logout() {
            Swal.fire({
                title: "You want to sign out?",
                text: "click yes if you wanna logout",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes'
            }).then((result) => {
                if (result.isConfirmed) {
                    localStorage.clear()
                    this.IsLogin(false)
                    this.resetFav()
                    this.$router.push('/')
                    Swal.fire(
                        'Success!',
                        'Your already logout',
                        'success'
                    )
                }
            })

        }
    }
}
</script>