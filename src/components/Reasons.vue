<script setup>
import { useReveal } from '../useReveal.js'
defineProps({ content: { type: Object, required: true } })
const { reveal, shown } = useReveal(0.1)
</script>

<template>
  <section ref="reveal" class="reasons" :class="{ shown }">
    <h2>{{ content.reasonsTitle }}</h2>
    <ul>
      <li
        v-for="(reason, i) in content.reasons"
        :key="i"
        :style="{ '--d': i * 0.09 + 's' }"
      >
        <span class="bullet">♥</span>
        <span>{{ reason }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.reasons {
  max-width: 760px;
  margin: 0 auto;
  padding: 4rem 1.5rem;
  text-align: center;
}
h2 {
  font-size: clamp(2rem, 5vw, 2.8rem);
  font-style: italic;
  margin-bottom: 2.5rem;
  color: var(--cream);
}
ul {
  list-style: none;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  text-align: left;
}
li {
  display: flex;
  gap: 0.8rem;
  align-items: flex-start;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 166, 193, 0.14);
  border-radius: 14px;
  padding: 1.1rem 1.3rem;
  font-weight: 300;
  line-height: 1.5;
  opacity: 0;
  transform: translateY(20px);
  transition: border-color 0.3s, transform 0.3s;
}
.shown li {
  animation: pop 0.7s var(--d) forwards cubic-bezier(0.2, 0.7, 0.2, 1);
}
li:hover {
  border-color: var(--rose);
  transform: translateY(-3px);
}
.bullet {
  color: var(--rose);
  flex-shrink: 0;
}
@keyframes pop {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
