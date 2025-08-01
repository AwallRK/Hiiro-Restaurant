import { defineStore } from "pinia";
import axios from "axios";
export const useMainStore = defineStore({
  id: "main",
  state() {
    return {
      baseUrl: "https://https://kuro-rent.web.app/pub",
      clientUrl: "https://shiro-restaurant-customer.web.app/",
      foods: [],
      isLogin: false,
      totalPage: 0,
      currentPage: 1,
      Category: 0,
      search: "",
      detailsFood: "",
      FoodId: 0,
      favoriteFoods: [],
      QrCode: "",
    };
  },
  getters: {},
  actions: {
    resetFav() {
      this.favoriteFoods = [];
    },
    goHome() {
      (this.Category = 0), (this.search = "");
      this.fetchFood();
    },

    IsLogin(status = false) {
      this.isLogin = status;
    },
    Next() {
      if (this.currentPage !== this.totalPage) {
        this.currentPage++;
        this.fetchFood();
      }
    },
    Previous() {
      if (this.currentPage !== 1) {
        this.currentPage--;
        this.fetchFood();
      }
    },
    filter(Category, search) {
      this.Category = Category;
      this.search = search;
      this.fetchFood();
    },
    toLogin(username, password) {
      return new Promise(async (resolve, reject) => {
        try {
          const response = await axios({
            url: `${this.baseUrl}/pub/login`,
            method: "post",
            data: {
              username,
              password,
            },
          });
          localStorage.setItem("role", response.data.role);
          localStorage.setItem("access_token", response.data.token);
          this.isLogin = true;
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    },
    toRegister(username, email, password, phoneNumber, address) {
      return new Promise(async (resolve, reject) => {
        try {
          const response = await axios({
            url: `${this.baseUrl}/pub/register`,
            method: "post",
            data: {
              username,
              email,
              password,
              phoneNumber,
              address,
            },
          });
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    },

    async fetchFood() {
      try {
        const response = await axios({
          url: `${this.baseUrl}/pub/food`,
          params: {
            page: this.currentPage,
            Category: +this.Category,
            name: this.search,
          },
          method: "get",
        });

        this.totalPage = response.data.totalPage;
        const foods = response.data.Food.rows;
        this.foods = foods;
      } catch (err) {
        console.log(err);
      }
    },

    async detailFood(id) {
      try {
        const response = await axios({
          url: `${this.baseUrl}/pub/food/${id}`,
          method: "get",
        });

        this.detailsFood = response.data.Food;
      } catch (err) {
        console(err);
      }
    },
    async addFavorite() {
      try {
        const foodId = this.detailsFood.id;
        await axios({
          method: "post",
          url: `${this.baseUrl}/pub/favorite/${foodId}`,
          headers: {
            access_token: localStorage.getItem("access_token"),
          },
          data: {
            FoodId: foodId,
          },
        });

        Swal.fire("Success!", "Add Food to your Favorite List", "success");
        this.router.push("/favorites");
      } catch (err) {
        console.log(err);
      }
    },
    async getFavorite() {
      try {
        const response = await axios({
          method: "get",
          url: `${this.baseUrl}/pub/favorite`,
          headers: {
            access_token: localStorage.getItem("access_token"),
          },
        });
        const favFood = response.data.Favorite;
        this.favoriteFoods = favFood;
      } catch (err) {
        console.log(err);
      }
    },
    async getQrcode(foodId) {
      try {
        const response = await axios({
          url: `https://api.happi.dev/v1/qrcode?data=${this.clientUrl}/details/${foodId}&width=300&dots=452c15&bg=FFFFFF&apikey=a923feLSsW4I0jzUAJlqdwLjMgdISyVJm155aK41sBP2PvRkxfDBk6Uu`,
        });
        this.QrCode = response.data.qrcode;
      } catch (err) {
        console.log(err);
      }
    },
  },
});
