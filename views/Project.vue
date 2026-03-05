<template>
  <section id="project" class=" px-6 py-20">
    <div class="max-w-6xl mx-auto text-center">
        <h1 class="text-4xl md:text-5xl font-bold text-blue-100 mb-6" data-aos="fade-up">
            My
            <span class="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Projects
            </span>
        </h1>
        <p class="text-blue-200 mb-12" data-aos="fade-up" data-aos-delay="200">
            Some projects that I have worked on in the world of programming
        </p>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div v-for="(project,index) in projects"
            :key="index" class="relative group rounded-2xl overflow-hidden bg-white/5 backdrop-blur-lg border border-blue-500/20 shadow-xl" data-aos="zoom-in-up"
            :data-aos-delay="index * 100">
            <div class="p-6 transition-all duration-500 group-hover:scale-110">
                <div class="mb-4 flex justify-center">
                    <component 
                    :is="project.logo" class="w-10 h-10 text-cyan-400 group-hover:text-blue-400 transition-all duration-300"/>
                </div>
                <h3 class="text-xl font-semibold text-blue-100 mb-3">
                    {{ project.judul }}
                </h3>
                <p class="text-blue-200 mb-4 leading-relaxed">
                    {{ project.description }}
                </p>
                <div class="text-sm text-cyan-400 font-medium">
                    {{ project.skills }}
                </div>
            </div>
            </div>

        </div>
    </div>
  </section>
</template>

<script setup>
import {Globe,Terminal,Rocket,Server,Cpu,Clock} from 'lucide-vue-next'
const projects = [
    {
        judul:"YukTraveler",
        description: "website statis that contain information about famous destinations for travel in Indonesia.",
        skills:"HTML • CSS",
        logo: Globe
    },
    {
        judul:"Pawme Shop (CLI App)",
        description: "An Unoficcial CLI App that contain information about pets.",
        skills:"Python • CLI",
        logo: Terminal
    },
    {
        judul:"The Rocket Man (C++ Game)",
        description: "A Simple endless running game made with the C++ programming language and creating assets with GeoGebra tools.",
        skills:"C++ • GeoGebra",
        logo: Rocket
    },
    {
        judul:"Smart Village System",
        description: "Create a database system tailored to the village's health sector using PHP and XAMPP, and collaborate with frontend developers to design a comprehensive health system for the village.",
        skills:"PHP • MySQL • XAMPP",
        logo: Server
    },
    {
        judul:"Object Detection Machine Learning",
        description: "Create a system to detect an object using Python, YOLOv8, and Tesseract OCR for character recognition, for this project, using a license plate for detection.",
        skiils:"Python • YOLOv8 • OCR",
        logo: Cpu
    },
    {
        judul:"Upcoming Project",
        description: "Rebuild and redesign the YukTraveler website using a modern layout approach, improved semantic HTML structure, CSS optimization, and user experience (UX) improvements.",
        skills:"???",
        logo: Clock
    }
]

</script>