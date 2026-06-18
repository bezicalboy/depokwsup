<script setup>
import { useReveal } from '../useReveal.js'
defineProps({ content: { type: Object, required: true } })
const { reveal, shown } = useReveal(0.12)
</script>

<template>
  <section ref="reveal" class="poem" :class="{ shown }">
    <div class="frame">
      <h2>{{ content.poemTitle }}</h2>
      <div class="verse">
        <p
          v-for="(line, i) in content.poem"
          :key="i"
          :class="{ gap: line === '' }"
          :style="{ '--d': i * 0.12 + 's' }"
        >
          {{ line }}
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.poem {
  padding: 6rem 1.5rem;
  display: flex;
  justify-content: center;
}
.frame {
  position: relative;
  max-width: 640px;
  text-align: center;
  padding: clamp(2rem, 6vw, 4rem) clamp(1.5rem, 5vw, 3.5rem);
}
.frame::before,
.frame::after {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--rose-soft), transparent);
}
.frame::before {
  top: 0;
}
.frame::after {
  bottom: 0;
}
h2 {
  font-size: clamp(1.8rem, 5vw, 2.6rem);
  font-style: italic;
  color: var(--cream);
  margin-bottom: 2.2rem;
}
.verse p {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(1.25rem, 3.2vw, 1.7rem);
  font-weight: 400;
  line-height: 1.9;
  color: var(--ink);
  opacity: 0;
  transform: translateY(14px);
}
.shown .verse p {
  animation: line-in 0.8s var(--d) forwards cubic-bezier(0.2, 0.7, 0.2, 1);
}
.verse p.gap {
  height: 1.2rem;
}
@keyframes line-in {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
