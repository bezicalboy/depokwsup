<script setup>
import { useReveal } from '../useReveal.js'
defineProps({ content: { type: Object, required: true } })
const { reveal, shown } = useReveal()
</script>

<template>
  <section id="letter" ref="reveal" class="letter" :class="{ shown }">
    <div class="card">
      <h2>{{ content.letterTitle }}</h2>
      <p v-for="(para, i) in content.letter" :key="i" :style="{ '--d': i * 0.12 + 's' }">
        {{ para }}
      </p>
      <p class="sign">{{ content.yourName }}</p>
    </div>
  </section>
</template>

<style scoped>
.letter {
  padding: 5rem 1.5rem;
  display: flex;
  justify-content: center;
}
.card {
  max-width: 620px;
  background: linear-gradient(165deg, rgba(255, 244, 247, 0.06), rgba(255, 93, 143, 0.04));
  border: 1px solid rgba(255, 166, 193, 0.18);
  border-radius: 22px;
  padding: clamp(2rem, 5vw, 3.5rem);
  backdrop-filter: blur(6px);
  box-shadow: 0 30px 80px -40px rgba(255, 93, 143, 0.5);
  opacity: 0;
  transform: translateY(40px);
  transition: all 1s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.shown .card {
  opacity: 1;
  transform: translateY(0);
}
h2 {
  font-size: clamp(2rem, 5vw, 2.8rem);
  margin-bottom: 1.5rem;
  font-style: italic;
  color: var(--cream);
}
p {
  font-size: 1.12rem;
  font-weight: 300;
  line-height: 1.9;
  color: var(--ink);
  margin-bottom: 1.2rem;
}
.shown p {
  animation: fade-up 0.8s var(--d) backwards;
}
.sign {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 1.5rem;
  color: var(--rose-soft);
  text-align: right;
  margin-top: 1rem;
}
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
}
</style>
