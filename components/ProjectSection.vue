<script setup lang="ts">
import type { Project } from '~/data/projects'
import { Github } from 'lucide-vue-next'
import LiquidCat from '~/components/LiquidCat.vue'
import { Button } from '~/components/ui/button'

defineProps<{ project: Project }>()
</script>

<template>
  <section :id="project.id" :aria-labelledby="`${project.id}-title`" class="grid gap-x-12 gap-y-8 border-t py-16 md:grid-cols-12 md:grid-rows-[auto_1fr] md:py-24">
    <LiquidCat :vessel="project.vessel" class="w-24 md:col-span-4 md:w-36" />

    <div class="min-w-0 md:col-span-8 md:row-span-2">
      <h2 :id="`${project.id}-title`" class="text-4xl font-semibold md:text-5xl">{{ project.name }}</h2>
      <p class="mt-3 font-display text-xl md:text-2xl">{{ project.summary }}</p>
      <div class="mt-6 max-w-[65ch] space-y-4 leading-relaxed text-muted-foreground">
        <p v-for="paragraph in project.description" :key="paragraph">{{ paragraph }}</p>
      </div>
      <div class="mt-8">
        <slot />
      </div>
      <div class="mt-8 flex flex-wrap gap-3">
        <Button as-child>
          <a :href="project.repository"><Github aria-hidden="true" />{{ project.name }} on GitHub</a>
        </Button>
        <slot name="actions" />
      </div>
    </div>

    <dl class="space-y-3 text-sm md:col-span-4">
      <div v-for="(value, term) in project.facts" :key="term">
        <dt class="text-muted-foreground">{{ term }}</dt>
        <dd>{{ value }}</dd>
      </div>
    </dl>
  </section>
</template>
