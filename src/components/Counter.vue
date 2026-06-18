<script setup>
import { computed } from 'vue'
const props = defineProps({ content: { type: Object, required: true } })

const days = computed(() => {
  const start = new Date(props.content.sinceDate)
  if (isNaN(start)) return null
  const diff = Date.now() - start.getTime()
  return Math.max(0, Math.floor(diff / 86400000))
})
</script>

<template>
  <section v-if="days !== null" class="counter">
    <div class="num">{{ days.toLocaleString() }}</div>
    <div class="label">{{ content.sinceLabel }}</div>
    <div class="sub">…and every one of them my favorite.</div>
  </section>
</template>

<style scoped>
.counter {
  text-align: center;
  padding: 4rem 2rem;
}
.num {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(4rem, 16vw, 9rem);
  font-weight: 600;
  line-height: 1;
  background: linear-gradient(120deg, var(--rose-soft), var(--gold));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.label {
  text-transform: uppercase;
  letter-spacing: 0.4em;
  font-size: 0.8rem;
  color: var(--rose-soft);
  margin-top: 0.5rem;
  padding-left: 0.4em;
}
.sub {
  color: var(--muted);
  font-weight: 300;
  margin-top: 1rem;
  font-style: italic;
}
</style>
