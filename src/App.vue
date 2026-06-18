<script setup>
import { content } from './content.js'
import Rain from './components/Rain.vue'
import FloatingHearts from './components/FloatingHearts.vue'
import Hero from './components/Hero.vue'
import Distance from './components/Distance.vue'
import Counter from './components/Counter.vue'
import Poem from './components/Poem.vue'
import Letter from './components/Letter.vue'
import Reasons from './components/Reasons.vue'
import Timeline from './components/Timeline.vue'
import Closing from './components/Closing.vue'
</script>

<template>
  <Rain />
  <FloatingHearts />
  <main>
    <Hero :content="content" />
    <Distance :content="content" />
    <Counter :content="content" />
    <Poem :content="content" />
    <Letter :content="content" />
    <Reasons :content="content" />
    <Timeline :content="content" />
    <Closing :content="content" />
  </main>
</template>

<style scoped>
main {
  position: relative;
  z-index: 1;
}
</style>
