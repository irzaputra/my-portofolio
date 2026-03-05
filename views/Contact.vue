<template>
  <!--  otifikasi-->
  <div 
    v-if="jikamunculnotif"
    class="fixed top-6 right-6 z-50 px-5 py-3 rounded-xl backdrop-blur-lg border
           shadow-lg animate-slide-in text-white flex items-center gap-3"
    :class="status === 'success'
        ? 'bg-blue-500/20 border-blue-400/30'
        : 'bg-red-500/20 border-red-400/30'">
    <span class="font-medium">{{ toastMessage }}</span>
    <button 
      @click="jikamunculnotif = false"
      class="text-white/70 hover:text-white transition">
      ✕
    </button>
  </div>

  <!--Bagian Contact-->
   <section 
    id="contact"
    class=" flex items-center justify-center px-6 py-20">
    <div class="max-w-6xl w-full text-center">
      <div data-aos="fade-up">
        <h1 class="text-4xl md:text-5xl font-bold text-blue-100 mb-6">
          Let's 
          <span class="bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Connect
          </span>
        </h1>

        <p class="text-blue-200 mb-8 leading-relaxed">
          Ada ide? Project bareng? atau cuman ngobrol santai aja? boleh kok kirim pesan dibawah ini
        </p>


        <!--Link-->
        <div class="flex justify-center gap-6 mb-10">
          <a href="https://github.com/irzaputra"
            target="_blank"
            class="p-4 rounded-full bg-white/5 hover:bg-blue-500/20 
                   border border-blue-500/20 hover:scale-110 transition-all duration-300 
                   text-blue-300 hover:text-blue-400">
            <Github class="w-6 h-6" />
          </a>

          <a href="https://linkedin.com/in/irzaputra"
            target="_blank"
            class="p-4 rounded-full bg-white/5 hover:bg-blue-500/20 
                   border border-blue-500/20 hover:scale-110 transition-all duration-300 
                   text-blue-300 hover:text-blue-400">
            <Linkedin class="w-6 h-6" />
          </a>

          <a href="mailto:irzaputra45@gmail.com"
            class="p-4 rounded-full bg-white/5 hover:bg-blue-500/20 
                   border border-blue-500/20 hover:scale-110 transition-all duration-300 
                   text-blue-300 hover:text-blue-400">
            <Mail class="w-6 h-6" />
          </a>
        </div>
      </div>

      <!--Fomulir-->
      <div class="bg-white/5 backdrop-blur-lg border border-blue-500/20 p-8 rounded-2xl shadow-xl"
           data-aos="fade-up" data-aos-delay="200">
        <form @submit.prevent="Formsubmit" class="space-y-6">

          <!--Nama-->
          <div>
            <label class="block text-blue-200 mb-2">Name</label>
            <input
              id="name"
              name="name" 
              v-model="Dataform.name"
              type="text"
              placeholder="Your Name"
              class="w-full px-4 py-3 rounded-lg bg-gray-900/70 border border-blue-500/30 
                    focus:border-blue-400 focus:outline-none text-blue-100 transition-all"/>
            <p v-if="Formerrors.name" class="text-red-400 text-sm mt-1">{{ Formerrors.name }}</p>
          </div>

          <!--Email-->
          <div>
            <label class="block text-blue-200 mb-2">Email</label>
            <input
              id="email"
              name="email" 
              v-model="Dataform.email"
              type="email"
              placeholder="email@example.com"
              class="w-full px-4 py-3 rounded-lg bg-gray-900/70 border border-blue-500/30 
                    focus:border-blue-400 focus:outline-none text-blue-100 transition-all"/>
            <p v-if="Formerrors.email" class="text-red-400 text-sm mt-1">{{ Formerrors.email }}</p>
          </div>

          <!--Pesan-->
          <div>
            <label class="block text-blue-200 mb-2">Message</label>
            <textarea
              id="message"
              name="message"
              v-model="Dataform.message"
              rows="4"
              placeholder="Your message here..."
              class="w-full px-4 py-3 rounded-lg bg-gray-900/70 border border-blue-500/30 
                     focus:border-blue-400 focus:outline-none text-blue-100 transition-all">
            </textarea>
            <p v-if="Formerrors.message" class="text-red-400 text-sm mt-1">{{ Formerrors.message }}</p>
          </div>
          <button type="submit"
            class="w-full py-3 rounded-lg bg-linear-to-r from-blue-500 to-cyan-500 
                   hover:scale-105 transition-all duration-300 text-white font-semibold shadow-lg">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </section>

</template>

<script setup>
import { reactive, ref } from "vue"
import { Github, Linkedin, Mail } from "lucide-vue-next"

// nama variabel
const Dataform = reactive({
  name: "",
  email: "",
  message: "",
})

const Formerrors = ref({})
const jikamunculnotif = ref(false)
const toastMessage = ref("")
const status = ref("success")

const cekValidasi = () => {
  Formerrors.value = {}

  if (!Dataform.name.trim()) {
    Formerrors.value.name = "Namanya jangan dikosongin ya"
  }

  if (!Dataform.email.trim()) {
    Formerrors.value.email = "Email wajib diisi loh"
  } else if (!/^\S+@\S+\.\S+$/.test(Dataform.email)) {
    Formerrors.value.email = "Format emailnya salah tuh"
  }

  if (!Dataform.message.trim()) {
    Formerrors.value.message = "Belum isi pesan nih"
  } else if (Dataform.message.length < 10) {
    Formerrors.value.message = "Pesannya dikit amat, minimal 10 huruf ya"
  }

  return Object.keys(Formerrors.value).length === 0
}

const panggilNotif = (pesan, tipe = "success") => {
  toastMessage.value = pesan
  status.value = tipe
  jikamunculnotif.value = true
  setTimeout(() => (jikamunculnotif.value = false), 3000)
}

const Formsubmit = () => {
  //fungsi validasi
  if (!cekValidasi()) {
    panggilNotif("Coba cek lagi, ada yang masih merah tuh", "error")
    return
  }

  // Kalau aman
  panggilNotif("Mantap! Pesan kamu sudah meluncur", "success")

  // Reset form
  Dataform.name = ""
  Dataform.email = ""
  Dataform.message = ""
}
</script>