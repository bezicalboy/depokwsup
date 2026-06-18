<script setup>
import { useReveal } from '../useReveal.js'
defineProps({ content: { type: Object, required: true } })
const { reveal, shown } = useReveal(0.1)
</script>

<template>
  <section ref="reveal" class="timeline" :class="{ shown }">
    <h2>{{ content.timelineTitle }}</h2>
    <ol>
      <li
        v-for="(item, i) in content.timeline"
        :key="i"
        :style="{ '--d': i * 0.15 + 's' }"
      >
        <span class="dot" />
        <div class="entry">
          <p class="date">{{ item.date }}</p>
          <p class="text">{{ item.text }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.timeline {
  max-width: 640px;
  margin: 0 auto;
  padding: 4rem 1.5rem;
}
h2 {
  font-size: clamp(2rem, 5vw, 2.8rem);
  font-style: italic;
  text-align: center;
  margin-bottom: 3rem;
  color: var(--cream);
}
ol {
  list-style: none;
  position: relative;
  padding-left: 2rem;
}
ol::before {
  content: '';
  position: absolute;
  left: 5px;
  top: 6px;
  bottom: 6px;
  width: 2px;
  background: linear-gradient(var(--rose), transparent);
}
li {
  position: relative;
  padding-bottom: 2.5rem;
  opacity: 0;
  transform: translateX(-16px);
}
.shown li {
  animation: slide 0.7s var(--d) forwards cubic-bezier(0.2, 0.7, 0.2, 1);
}
li:last-child {
  padding-bottom: 0;
}
.dot {
  position: absolute;
  left: -2rem;
  top: 4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--rose);
  box-shadow: 0 0 0 5px rgba(255, 93, 143, 0.18);
}
.date {
  font-family: 'Cormorant Garamond', serif;
  font-style: italic;
  font-size: 1.4rem;
  color: var(--rose-soft);
  margin-bottom: 0.3rem;
}
.text {
  color: var(--ink);
  font-weight: 300;
  line-height: 1.6;
}
@keyframes slide {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
