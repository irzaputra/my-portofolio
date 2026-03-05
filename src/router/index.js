import { createRouter, createWebHistory } from "vue-router";



const routes = [
    {
        path: '/',
        redirect:'/home'
    },
    {
        path: '/home',
        name: 'Home',
        component: () => import("../../views/Home.vue"),
    },
    {
        path: '/about',
        name: 'About',
        component:() => import("../../views/About.vue"),
    },
    {
        path: '/project',
        name: 'Project',
        component:() => import("../../views/Project.vue"),
    },
    {
        path: '/contact',
        name: 'Contact',
        component:() => import("../../views/Contact.vue"),
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition){
        if (savedPosition){
            return savedPosition
        }
        return { top:0 }
    },
})

export default router