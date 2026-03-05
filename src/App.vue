<template>
  <div class="min-h-screen flex flex-col bg-linear-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
    
    <Navbar />

    <main class="grow">
      <router-view />
    </main>

    <Footer />

  </div>
</template>

<script>
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';

import { ref,nextTick,onMounted } from 'vue';
export default {
  components : {
    Navbar,
    Footer,

  },
  setup(){
    const loading = ref(true);

    onMounted(async() => {
      await nextTick();
      AOS.init ({
        duration: 800,
        once: false,
        offset: 100,
        easing: 'ease-in-out',
      });

      setTimeout(()=>{
        loading.value = false;
      }, 800); 
    });
    return {loading}; 
  }

}
</script>
