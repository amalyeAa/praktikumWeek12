import { createWebHashHistory, createRouter } from "vue-router";
import HomePage from "@/pages/HomePage.vue";
import ContactPage from "@/pages/ContactPage.vue"; 

const routes = [
    {
        path: "/",
        name: HomePage,
        component: HomePage,
    },
    {
        path: "/contact",
        name: ContactPage,
        component: ContactPage,
    },
]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
})

export default router;