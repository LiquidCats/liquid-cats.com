<template>
  <div class="mx-auto flex min-h-dvh max-w-6xl flex-col px-5 md:px-10">
    <main class="flex-1">
      <slot />
    </main>
    <footer class="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t py-8 text-sm text-muted-foreground">
      <a href="https://ishabanov.com" class="link">&copy; Ilya Shabanov</a>
      <a href="https://github.com/LiquidCats" class="link">All repositories on GitHub</a>
    </footer>
  </div>
</template>
