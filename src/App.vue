<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <nav aria-label="Navegación principal">
      <RouterLink to="/">Inicio</RouterLink>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>
