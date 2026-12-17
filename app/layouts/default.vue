<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'
import SiteLogo from '~/components/SiteLogo.vue'

const route = useRoute()

const menuItems = computed<NavigationMenuItem[]>(() => [
  {
    label: 'Home',
    to: '/',
    active: route.path === '/'
  },
  {
    label: 'About',
    to: '/about',
    active: route.path.startsWith('/about')
  },
  {
    label: 'Projects',
    to: '/projects',
    active: route.path.startsWith('/projects')
  },
  {
    label: 'Livecoding',
    to: '/livecoding',
    active: route.path.startsWith('/livecoding')
  },
  {
    label: 'Contact',
    to: '/contact',
    active: route.path.startsWith('/contact')
  }
])
</script>

<template>
  <div>
    <UHeader
      :ui="{
        root: 'bg-default/90 backdrop-blur border-b border-default',
        title: 'font-extrabold text-xl tracking-tight'
      }"
    >
      <template #title>
        <SiteLogo class="h-6 w-auto" />
      </template>

      <template #body>
        <UNavigationMenu orientation="vertical" :items="menuItems" />
      </template>

      <template #right>
        <div class="flex items-center gap-1.5">
          <UNavigationMenu :items="menuItems" variant="link" highlight class="hidden font-medium lg:flex" />
          <span class="mr-1.5 ml-2 hidden h-4 w-px bg-accented lg:block" aria-hidden="true" />
          <UColorModeButton
            color="neutral"
            variant="link"
            size="sm"
            class="text-muted hover:cursor-pointer hover:text-highlighted"
          />
        </div>
      </template>
    </UHeader>
    <UContainer class="min-h-[610px] py-12 sm:py-20">
      <slot />
    </UContainer>
    <USeparator />
    <UFooter>
      <template #left>
        <p class="text-muted text-sm">
          Built with
          <a
            href="https://laravel.com/php"
            class="font-semibold text-highlighted hover:underline underline-offset-4"
            target="_blank"
            >Laravel PHP</a
          >
          &amp;
          <a
            href="https://nuxt.com"
            class="font-semibold text-highlighted hover:underline underline-offset-4"
            target="_blank"
            >Nuxt</a
          >
        </p>
      </template>
      <template #right>
        <p class="text-muted text-sm">Copyright &copy; {{ new Date().getFullYear() }} Mesh Pro. All rights reserved</p>
      </template>
    </UFooter>
  </div>
</template>
