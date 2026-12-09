import { ref } from 'vue'
import { defineStore } from 'pinia'
import api from '@/services/api'
import type { CarouselSlide, CatalogoMedia, DistribucionMedia, SimpleMedia } from '@/types/siteSettings'
import { TITULOS_DEFAULT, type TituloKey } from '@/utils/titulos'

export const useConfigStore = defineStore('config', () => {
  // Hero desktop
  const heroUrl = ref('')
  const heroBlur = ref('')
  // Hero mobile
  const heroMobileUrl = ref('')
  const heroMobileBlur = ref('')

  const carousel = ref<CarouselSlide[]>([])
  const catalogos = ref<Record<string, CatalogoMedia>>({})
  const distribucion = ref<DistribucionMedia[]>([])
  const porQueBarroca = ref<SimpleMedia | null>(null)
  // Títulos de sección editables desde el ERP (claves `titulo_*`)
  const titulos = ref<Record<string, string | null>>({})
  const loading = ref(false)
  const error = ref<string | null>(null)
  const fetched = ref(false)

  async function fetchSettings(force = false) {
    if ((fetched.value || loading.value) && !force) return
    loading.value = true
    error.value = null
    try {
      const { data } = await api.get('/api/public/site-media')

      // Hero: nuevo formato { hero: { desktop_url, mobile_url, ... } } o legacy { hero_url }
      if (data.hero) {
        heroUrl.value = data.hero.desktop_url ?? ''
        heroBlur.value = data.hero.desktop_blur ?? ''
        heroMobileUrl.value = data.hero.mobile_url ?? data.hero.desktop_url ?? ''
        heroMobileBlur.value = data.hero.mobile_blur ?? data.hero.desktop_blur ?? ''
      } else {
        heroUrl.value = data.hero_url ?? ''
        heroBlur.value = data.hero_blur ?? ''
        heroMobileUrl.value = data.hero_url ?? ''
        heroMobileBlur.value = data.hero_blur ?? ''
      }

      carousel.value = data.carousel ?? []
      catalogos.value = data.catalogos ?? {}
      distribucion.value = (data.distribucion ?? []).filter((d: DistribucionMedia) => d.is_active)
      porQueBarroca.value = data.por_que_elegir_barroca ?? null
      titulos.value = data.titulos ?? {}
      fetched.value = true
    } catch (e) {
      error.value = 'No se pudieron cargar las configuraciones del sitio.'
      console.error('Failed to fetch site media:', e)
    } finally {
      loading.value = false
    }
  }

  /** Título de una sección: el valor del ERP, o el texto por defecto si no hay. */
  function titulo(key: TituloKey): string {
    return titulos.value[key]?.trim() || TITULOS_DEFAULT[key]
  }

  return {
    heroUrl,
    heroBlur,
    heroMobileUrl,
    heroMobileBlur,
    carousel,
    catalogos,
    distribucion,
    porQueBarroca,
    titulos,
    titulo,
    loading,
    error,
    fetched,
    fetchSettings,
  }
})
