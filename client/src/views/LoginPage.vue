<template>
    <div class="full-page">

        <div>
            <div class="form-box">
                <form id="login" class="input-group-login" @submit.prevent="login">
                    <div class="login-text">LOGIN</div>
                    <input v-model="username" type="text" class="input-field" placeholder="username">
                    <p style="color: red; font-size: 10px;" v-if="isError">Invalid Username</p>
                    <input v-model="password" type="password" class="input-field" placeholder="Enter Password">
                    <p style="color: red; font-size: 10px;" v-if="isError">Invalid password</p>
                    <button type="submit" class="submit-btn">Login</button>
                    <div class="flex w-full mt-4 mx-auto items-center justify-center">
                        <div id="google-login">button</div>
                    </div>
                    <div class="member-text">
                        <router-link class="link-text" to="/register">not a member?</router-link>
                    </div>
                </form>
            </div>


        </div>
    </div>

</template>


<script>
import axios from 'axios'
import { mapActions } from 'pinia'
import { useMainStore } from "../stores/main"
export default {
    data() {
        return {
            username: "",
            password: "",
            isError: false
        }
    },
    methods: {
        ...mapActions(useMainStore, ["toLogin", "IsLogin"]),
        login: function () {
            this.toLogin(this.username, this.password)
                .then(() => {
                    Swal.fire({
                        title: 'Success Login',
                        icon: 'success'
                    })
                    this.$router.push('/')
                })
                .catch((err) => {
                    let message = err.response.data.message
                    if (message === "Invalid username/password") {
                        this.isError = true
                    }
                               Swal.fire({
                        title: `Error: ${err.response.data.statusCode}`,
                        text: "Invalid username/password",
                        icon: 'error'
                    })
                })
        },

        handleCredentialResponse: async function (response) {
            try {

                const result = await axios({
                    method: "POST",
                    url: "https://localhost:3000/pub/login-google",
                    data: {
                        google_token: response.credential
                    }
                })
                const { token, role } = result.data
                localStorage.setItem("access_token", token)
                localStorage.setItem("role", role)
                Swal.fire({
                    title: 'Success Login',
                    icon: 'success'
                })
                this.IsLogin(true)
                this.$router.push('/')

            }
            catch (err) {
                console.log(err)
            }
        }
    },
    mounted() {
        const cb = this.handleCredentialResponse

            google.accounts.id.initialize({
                client_id: "567675970054-r7nlb0ecv1bhqmhuneh5el5i3201c1s6.apps.googleusercontent.com",
                callback: cb
            });
            google.accounts.id.renderButton(
                document.getElementById("google-login"),
                { theme: "outline", size: "large" }
            );
            google.accounts.id.prompt();
        
    }
}
</script>

<style scoped>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.full-page {
    height: 100%;
    width: 100%;
    background-image: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url("../assets/bg01.jpg");
    background-position: center;
    background-size: cover;
    position: absolute;
}

.form-box {
    width: 380px;
    height: 500px;
    position: relative;
    margin: 2% auto;
    margin-top: 100px;
    background: rgba(0, 0, 0, 0.5);
    padding: 10px;
    overflow: hidden;
    border-radius: 10px;

}

.input-group-login {
    top: 50px;
    position: absolute;
    width: 280px;
    transition: .5s;
}

.input-field {
    width: 100%;
    padding: 10px 0;
    margin: 5px 0;
    border-left: 0;
    border-top: 0;
    border-right: 0;
    border-bottom: 1px solid #999;
    outline: none;
    background: transparent;
}

.submit-btn {
    width: 85%;
    padding: 10px 30px;
    cursor: pointer;
    display: block;
    margin: auto;
    background: #f3c693;
    border: 0;
    outline: none;
    border-radius: 30px;
    margin-top: 50px;
}

.submit-btn:hover {
    width: 85%;
    padding: 10px 30px;
    cursor: pointer;
    display: block;
    margin: auto;
    background: #926027;
    border: 0;
    outline: none;
    border-radius: 30px;
    margin-top: 50px;
}

.check-box {
    margin: 30px 10px 34px 0;
}

span {
    color: #777;
    font-size: 12px;
    bottom: 68px;
    position: absolute;
}

#login {
    left: 50px;
}

#login input {
    color: white;
    font-size: 15;
}


.login-text {
    color: white;
    font-family: sans-serif;
    text-align: center;
    font-size: 25px;
    margin-bottom: 100px;
}


.member-text {
    color: white;
    font-family: sans-serif;
    text-align: center;
    margin-top: 15px;
    font-size: 15px;

}

.link-text {
    color: white;
}

.link-text:hover {
    color: #777;
}
</style>