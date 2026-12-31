<script setup>
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import HomePage from '@/pages/HomePage.vue'
</script>

<template>
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-white"
  >
    Skip to content
  </a>
  <AppNavbar />
  <main id="main">
    <HomePage />
  </main>
  <AppFooter />
</template>
