<script setup lang="ts">
import { ChevronLeft } from 'lucide-vue-next'

useHead({
  title: 'Rater API - Liquid Cats',
  meta: [{ name: 'description', content: 'gRPC API for current and past cryptocurrency exchange rates.' }],
})

const pairs = ['BTC_USD', 'BTC_EUR', 'ETH_USD', 'ETH_EUR']
const providers = ['CEX.IO', 'CoinAPI', 'CoinGate', 'CoinGecko', 'CoinMarketCap']
</script>

<template>
  <article class="max-w-3xl py-10 md:py-16">
    <NuxtLink to="/#paw" class="link inline-flex items-center gap-1 text-sm"><ChevronLeft class="size-4" aria-hidden="true" />All projects</NuxtLink>

    <h1 class="mt-10 text-5xl font-bold md:text-6xl">Rater API</h1>
    <p class="mt-5 text-lg leading-relaxed text-muted-foreground">
      Rater returns cryptocurrency exchange rates over gRPC. It is part of
      <a href="https://github.com/LiquidCats/paw" class="link text-foreground">paw</a>
      and listens on port 50051.
    </p>

    <section class="mt-12">
      <h2 class="text-2xl font-semibold">Get a rate</h2>
      <h3 class="mt-6 mb-2 font-medium">Request</h3>
      <pre class="specimen" tabindex="0" aria-label="Request">paw.v1.RaterService/GetRate

{
  "symbol": "BTC_USD",
  "date": "2026-12-01"
}</pre>
      <dl class="mt-4 border-t">
        <div class="grid gap-x-6 border-b py-3 sm:grid-cols-[8rem_1fr]">
          <dt class="font-mono text-sm leading-6">symbol</dt>
          <dd class="text-muted-foreground">Currency pair, in upper or lower case.</dd>
        </div>
        <div class="grid gap-x-6 border-b py-3 sm:grid-cols-[8rem_1fr]">
          <dt class="font-mono text-sm leading-6">date</dt>
          <dd class="text-muted-foreground">Optional, as YYYY-MM-DD. Returns the rate stored for the start of that day. Leave it out for the current rate.</dd>
        </div>
      </dl>

      <h3 class="mt-8 mb-2 font-medium">Response</h3>
      <pre class="specimen" tabindex="0" aria-label="Response">{
  "pair": {
    "from": "BTC",
    "to": "USD",
    "symbol": "BTC_USD"
  },
  "price": "29295.92969"
}</pre>
      <p class="mt-4 leading-relaxed text-muted-foreground">
        The price is a string, so no precision is lost. A date in the wrong format returns
        <code class="text-sm text-foreground">INVALID_ARGUMENT</code>. A rate that cannot be found returns
        <code class="text-sm text-foreground">INTERNAL</code>.
      </p>
    </section>

    <section class="mt-12">
      <h2 class="text-2xl font-semibold">Supported pairs</h2>
      <ul class="mt-4 flex flex-wrap gap-2">
        <li v-for="pair in pairs" :key="pair" class="rounded-md border bg-card px-3 py-1.5 font-mono text-sm">{{ pair }}</li>
      </ul>
    </section>

    <section class="mt-12">
      <h2 class="text-2xl font-semibold">Price providers</h2>
      <p class="mt-4 leading-relaxed text-muted-foreground">
        {{ providers.join(', ') }}. Turn each one on or off in the service config.
      </p>
    </section>
  </article>
</template>
