<script setup>
import { useReveal } from '../useReveal.js'
defineProps({ content: { type: Object, required: true } })
const { reveal, shown } = useReveal()
</script>

<template>
  <section ref="reveal" class="closing" :class="{ shown }">
    <div class="big-heart">♥</div>
    <p class="line">{{ content.closing }}</p>
    <p class="sign">— {{ content.yourName }}</p>
  </section>
</template>

<style scoped>
.closing {
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 4rem 2rem 6rem;
}
.big-heart {
  font-size: 4rem;
  color: var(--rose);
  animation: beat 1.6s ease-in-out infinite;
  opacity: 0;
  transform: scale(0.5);
  transition: all 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.shown .big-heart {
  opacity: 1;
  transform: scale(1);
}
.line {
  max-width: 26ch;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(1.6rem, 5vw, 2.6rem);
  font-style: italic;
  line-height: 1.4;
  color: var(--cream);
  margin: 2rem 0 1rem;
  opacity: 0;
  transition: opacity 1s 0.3s;
}
.shown .line {
  opacity: 1;
}
.sign {
  color: var(--rose-soft);
  letter-spacing: 0.1em;
  opacity: 0;
  transition: opacity 1s 0.6s;
}
.shown .sign {
  opacity: 1;
}
@keyframes beat {
  0%,
  100% {
    transform: scale(1);
  }
  15% {
    transform: scale(1.18);
  }
  30% {
    transform: scale(1);
  }
  45% {
    transform: scale(1.12);
  }
}
</style>
