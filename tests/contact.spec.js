/**
 * @vitest-environment jsdom
 */

import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Contact from '../views/Contact.vue'

describe('Testing Validasi Form Contact', () => {
    
    it('Muncul error kalau email lupa diisi', async () => {
        const wrapper = mount(Contact)
        
        // Isi nama dulu
        const inputNama = wrapper.find('input[type="text"]') 
        await inputNama.setValue('Irza Putra')

        // submit
        await wrapper.find('form').trigger('submit.prevent')

        // isi email
        expect(wrapper.text()).toContain('Email wajib diisi loh')
    })

    it('Deteksi kalau format emailnya ngawur', async () => {
        const wrapper = mount(Contact)
        
        // Isi data yang lain biar hasilnya valid
        await wrapper.find('input[type="text"]').setValue('Irza Putra')
        await wrapper.find('textarea').setValue('Halo bro, ini pesan minimal 10 karakter ya.')

        // Ini kalo ngisi emailnya asal-asalan
        const inputEmail = wrapper.find('input[type="email"]')
        await inputEmail.setValue('irza-bukan-email')
        
        await wrapper.find('form').trigger('submit.prevent')

        // kalau ngawur
        expect(wrapper.text()).toContain('Format emailnya salah tuh')
    })

    it('Deteksi kalau pesan terlalu singkat', async () => {
        const wrapper = mount(Contact)
        
        await wrapper.find('input[type="text"]').setValue('Irza')
        await wrapper.find('input[type="email"]').setValue('irza@gmail.com')
        await wrapper.find('textarea').setValue('Pendek') // Cuma 6 karakter
        
        await wrapper.find('form').trigger('submit.prevent')

        expect(wrapper.text()).toContain('Pesannya dikit amat')
    })
})