<script setup lang="ts">
import { FileText } from 'lucide-vue-next'
import LiquidCat from '~/components/LiquidCat.vue'
import ProjectSection from '~/components/ProjectSection.vue'
import { Button } from '~/components/ui/button'
import { hive, libraries, paw, projects, scrumPoker, sidecar } from '~/data/projects'

const roles = [
  { name: 'User', can: 'See nodes and repositories' },
  { name: 'Admin', can: 'Also add, promote, drain and remove nodes, and edit repositories' },
  { name: 'Owner', can: 'Also manage users and their roles' },
]

const modules = [
  { name: 'graceful', does: 'Runs servers, cron jobs and workers together, and stops them all cleanly on a signal' },
  { name: 'workers', does: 'Worker pool that grows and shrinks with the queue' },
  { name: 'observer', does: 'Sends each event to every observer registered for it' },
  { name: 'jsonrpc', does: 'Typed JSON-RPC 2.0 client' },
  { name: 'db', does: 'Transactions and migrations for PostgreSQL and SQLite' },
  { name: 'cfg', does: 'Loads a config struct from environment variables and YAML' },
  { name: 'evm-lib', does: 'Decodes EVM calldata into transfers, with no ABI or node' },
  { name: 'utxo-lib', does: 'Bitcoin network parameters and address prefixes' },
]

const deck = ['0', '½', '1', '2', '3', '5', '8', '13', '21', '?', '☕']
</script>

<template>
  <div>
    <header class="grid items-center gap-x-12 gap-y-12 pt-14 pb-16 md:grid-cols-12 md:pt-24 md:pb-24">
      <div class="md:col-span-7">
        <h1 class="text-6xl leading-none font-bold tracking-tight md:text-8xl">Liquid Cats</h1>
        <p class="mt-6 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
          Cats take the shape of whatever holds them. These are my projects, each in a container of its own.
        </p>
        <nav aria-label="Projects" class="mt-10">
          <ul class="border-t">
            <li v-for="project in projects" :key="project.id" class="border-b">
              <a :href="`#${project.id}`" class="group flex flex-col gap-x-6 py-3 sm:flex-row sm:items-baseline">
                <span class="w-36 shrink-0 font-display text-xl font-semibold group-hover:underline group-hover:underline-offset-4">{{ project.name }}</span>
                <span class="text-muted-foreground">{{ project.summary }}</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <LiquidCat vessel="jar" class="mx-auto w-44 max-md:order-first max-md:mx-0 max-md:mt-4 max-md:w-28 md:col-span-5 md:w-72" />
    </header>

    <ProjectSection :project="hive">
      <dl class="border-t">
        <div v-for="role in roles" :key="role.name" class="grid gap-x-6 border-b py-3 sm:grid-cols-[8rem_1fr]">
          <dt class="font-medium">{{ role.name }}</dt>
          <dd class="text-muted-foreground">{{ role.can }}</dd>
        </div>
      </dl>
    </ProjectSection>

    <ProjectSection :project="paw">
      <pre class="specimen" tabindex="0" aria-label="Example Rater request and response"><span class="text-muted-foreground">paw.v1.RaterService/GetRate</span>
{ "symbol": "BTC_USD" }

<span class="text-muted-foreground">Response</span>
{
  "pair": {
    "from": "BTC",
    "to": "USD",
    "symbol": "BTC_USD"
  },
  "price": "29295.92969"
}</pre>
      <template #actions>
        <Button variant="outline" as-child>
          <NuxtLink to="/rater"><FileText aria-hidden="true" />Rater API</NuxtLink>
        </Button>
      </template>
    </ProjectSection>

    <ProjectSection :project="libraries">
      <ul class="border-t">
        <li v-for="mod in modules" :key="mod.name" class="grid gap-x-6 border-b py-3 sm:grid-cols-[8rem_1fr]">
          <a :href="`${libraries.repository}/tree/main/${mod.name}`" class="link justify-self-start font-mono text-sm leading-6">{{ mod.name }}</a>
          <span class="text-muted-foreground">{{ mod.does }}</span>
        </li>
      </ul>
    </ProjectSection>

    <ProjectSection :project="sidecar">
      <pre class="specimen" tabindex="0" aria-label="Sidecar commands">bin/sidecar up        <span class="text-muted-foreground"># the container</span>
bin/sidecar up all    <span class="text-muted-foreground"># with databases and Kafka</span>
bin/sidecar shell     <span class="text-muted-foreground"># a shell inside it</span></pre>
    </ProjectSection>

    <ProjectSection :project="scrumPoker">
      <ul aria-label="Cards in the deck" class="flex flex-wrap gap-2">
        <li v-for="card in deck" :key="card" class="flex h-16 w-11 items-center justify-center rounded-md border bg-card font-display text-lg font-semibold">{{ card }}</li>
      </ul>
    </ProjectSection>
  </div>
</template>
