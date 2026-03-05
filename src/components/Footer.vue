<template>
  <footer class="relative mt-10 border-t border-blue-500/20 bg-white/5 backdrop-blur-lg">
    <div class="absolute top-0 left-0 w-full h-1px bg-linear-t-r from-transparent via-cyan-400 to-transparent">
    </div>
    <div class="max-w-6xl mx-auto px-6 py-12">
        <div class="grid md:grid-cols-3 gap-10 text-center md:text-left">
            <div data-aos="fade-up" data-aos-delay="100">
                <h2 class="text-2xl font-bold text-blue-100 mb-4">
                    Irza
                    <span class="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                        Putra
                    </span>
                </h2>
                <p class="text-blue-200 leading-relaxed">
                    A developer who is building a career in FrontEnd and Cybersecurity
                </p>
            </div>
            <div data-aos="fade-up" data-aos-delay="300">
                <h3 class="text-blue-100 font-semibold mb-4">Navigation</h3>
                <ul class="space-y-2 text-blue-300">
                    <li><a href="home" class="hover:text-cyan-400 transition">Home</a></li>
                    <li><a href="project" class="hover:text-cyan-400 transition">Projects</a></li>
                    <li><a href="about" class="hover:text-cyan-400 transition">About</a></li>
                    <li><a href="contact" class="hover:text-cyan-400 transition">Contact</a></li>
                </ul>
            </div>
            <div data-aos="fade-up" data-aos-delay="500">
                <h3 class="text-blue-100 font-semibold mb-4">Connect</h3>
                <div class="flex justify-center md:justify-start gap-4">
                    <a href="https://github.com/irzaputra" target="_blank" 
                    class="p-3 rounded-full bg-white/5 border border-blue-500/20 hover:bg-blue-500/20 hover:scale-110 transition-all duration-300 text-blue-300 hover:text-cyan-400">
                    <Github class="w-5 h-5"/>
                    </a>

                    <a href="https://linkedin.com/irzaputra" target="_blank" 
                    class="p-3 rounded-full bg-white/5 border border-blue-500/20 hover:bg-blue-500/20 hover:scale-110 transition-all duration-300 text-blue-300 hover:text-cyan-400">
                    <Linkedin class="w-5 h-5"/>
                    </a>

                    <a href="mailto:irzaputra45@gmail.com"
                    class="p-3 rounded-full bg-white/5 border border-blue-500/20 hover:bg-blue-500/20 hover:scale-110 transition-all duration-300 text-blue-300 hover:text-cyan-400">
                    <Mail class="w-5 h-5"/>
                    </a>
                </div>
            </div>
        </div>
        <div class="mt-10 pt-6 border-t border-blue-500/20 text-center text-blue-300 text-sm">
            @{{ new Date().getFullYear() }} Irza Putra. All rights reserved.
        </div>
    </div>
  </footer>
</template>

<script setup>
import {Github, Linkedin, Mail} from 'lucide-vue-next'
 const scrollTo=(id) => {
    const element = document.getElementById(id)
    if(element){
        element.scrollIntoView({behavior: 'smooth'})
    }
 }
</script>
