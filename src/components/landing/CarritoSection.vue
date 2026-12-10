<script setup lang="ts">
import { useConfigStore } from '@/stores/config'

const configStore = useConfigStore()
</script>

<template>
  <section class="py-20 md:py-28 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-2">
        {{ configStore.titulo('titulo_carrito') }}
      </h2>
      <div class="w-16 h-1 bg-gold mx-auto mb-8"></div>
      <p class="text-gray-500 text-lg">Próximamente...</p>
    </div>
  </section>
</template>
