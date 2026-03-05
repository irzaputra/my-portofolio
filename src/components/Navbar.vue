<template>
    <header class="flex justify-center items-center p-6 bg-opacity-50 relative z-20">
        <div class="text-3xl font-bold bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
        </div>
        <div class="md:hidden z-30">
            <button type="button" class="block focus:outline-none p-2 rounded-lg bg-blue-800/50 hover:bg-blue-700/50 transition-all duration-300"
            @click="Bukanav = !Bukanav"
            >
              <div class="relative w-6 h-6">
                <span :class="[
                    'absolute left-0 w-6 h-0.5 bg-blue-200 transition-all duration-300',
                    Bukanav ? 'rotate-45 top-3' : 'top-1'
                ]"></span>
                <span>
                    <span :class="[
                    'absolute left-0 w-6 h-0.5 bg-blue-200 transition-all duration-300',
                    Bukanav ? 'opacity-0' : 'top-3 opacity-100'
                ]"></span>
                </span>
                <span :class="[
                    'absolute left-0 w-6 h-0.5 bg-blue-200 transition-all duration-300',
                    Bukanav ? '-rotate-45 top-3' : 'top-5'
                ]"></span>
            </div>
            </button>
        </div>
        <nav
        :class="[
            'fixed inset-0 overflow-hidden z-20 flex flex-col items-center justify-center bg-[#111827] md:relative md:bg-transparent md:flex md:justify-center md:flex-row',
            Bukanav ? 'flex' : 'hidden'
        ]">
        <ul class="flex flex-col items-center space-y-5 md:flex-row md:space-x-5 md:space-y-0">
        <li v-for="item in Navigasi" :key="item.name" class="group relative">
            <router-link :to="item.href"
            class="relative block text-blue-100 hover:text-blue-400 transition-all duration-300 text-xl md:text-base font-medium group">
            {{ item.name }}
            <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </router-link>
        </li>
        </ul>
        </nav>
    </header>
</template>

<script setup>
import {watch ,ref, onUnmounted} from 'vue';

const Navigasi = ref([
    {name: 'Home' , href: '/'},
    {name: 'Projects' , href: '/project'},
    {name: 'About' , href: '/about'},
    {name: 'Contact' , href: '/contact'},
])
const Bukanav = ref(false);
watch(Bukanav, (val) =>{
    const html = document.documentElement
    if (val) {
        document.body.style.overflow='hidden'
        html.classList.overflow='hidden'
    } else {
        document.body.style.overflow=''
        html.style.overflow=''
    }
})

onUnmounted(()=>{
    document.body.style.overflow=''
    document.documentElement.style.overflow=''
})

const scrolltoSection = (href) => {
    Bukanav.value = false;
    const section = document.querySelector(href);
    if(section) {
        section.scrollIntoView({behavior: 'smooth'});
    }
}
</script>
