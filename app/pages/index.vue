<script setup lang="ts">
import type { RuntimeConfig } from 'nuxt/schema'
import type { ButtonProps } from '@nuxt/ui'
import type { LastStreamedResponse } from '~/types/Portfolio'

const config: RuntimeConfig = useRuntimeConfig()

const intro = getIntro()

const { data: lastStreamed } = await useFetch<LastStreamedResponse>('/api/latest-livestream')
const lastStreamedAt = lastStreamed.value?.data?.actual_end_at ?? null
const lastStreamedUrl = lastStreamed.value?.data?.url ?? null

const lastLivestreamed = formatRelativeTime(lastStreamedAt)

const links = ref<ButtonProps[]>([
  {
    label: 'Contact me',
    to: '/contact'
  },
  {
    label: 'View CV',
    to: config.public.cvUrl,
    color: 'neutral',
    variant: 'outline'
  }
])

// Every site icon should look the same width and height. The YouTube logo is wide (24 x 16.9), so it is stretched
// vertically to fill the same square as the GitHub and LinkedIn logos.
const iconClass = (icon?: string) => ['size-5', icon?.includes('youtube') ? 'scale-y-[1.419]' : '']
</script>

<template>
  <section v-if="intro" class="py-6 sm:py-16">
    <h1
      class="max-w-4xl text-[clamp(3.25rem,10vw,8rem)] font-extrabold leading-[0.92] tracking-tighter text-highlighted"
    >
      {{ intro.line1 }}
    </h1>
    <p class="mt-8 max-w-2xl text-xl sm:text-2xl font-serif text-toned">{{ intro.line2 }}</p>
    <div class="mt-10 flex flex-wrap gap-3">
      <UButton v-for="(link, index) in links" :key="index" size="xl" v-bind="link" />
      <div v-if="intro.sites?.length" class="flex items-center gap-1 sm:ml-2 sm:border-l sm:border-accented sm:pl-4">
        <UButton
          v-for="site of intro.sites"
          :key="site.name"
          color="neutral"
          variant="ghost"
          size="xl"
          class="rounded-full px-3 text-muted hover:text-highlighted"
          :to="site.url"
          target="_blank"
          :icon="site.icon"
          :aria-label="site.name"
          :ui="{ leadingIcon: iconClass(site.icon) }"
        />
      </div>
    </div>
    <div v-if="lastStreamedAt" class="mt-16 sm:mt-24">
      <p class="text-xl sm:text-2xl">
        <NuxtLink
          :to="lastStreamedUrl"
          target="_blank"
          rel="noopener"
          class="font-bold text-primary underline decoration-2 underline-offset-8 hover:decoration-4"
          >Last coding session</NuxtLink
        >
        <span v-if="lastLivestreamed" class="text-muted"> was {{ lastLivestreamed }}</span>
      </p>
    </div>
  </section>
</template>
