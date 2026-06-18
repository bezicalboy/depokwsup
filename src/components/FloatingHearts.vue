<script setup>
// Decorative hearts drifting up the background.
const hearts = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  size: 10 + Math.random() * 22,
  duration: 9 + Math.random() * 12,
  delay: Math.random() * 14,
  opacity: 0.08 + Math.random() * 0.22,
}))
</script>

<template>
  <div class="hearts" aria-hidden="true">
    <span
      v-for="h in hearts"
      :key="h.id"
      class="heart"
      :style="{
        left: h.left + '%',
        fontSize: h.size + 'px',
        animationDuration: h.duration + 's',
        animationDelay: h.delay + 's',
        '--o': h.opacity,
      }"
      >♥</span
    >
  </div>
</template>

<style scoped>
.hearts {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}
.heart {
  position: absolute;
  bottom: -40px;
  color: var(--rose);
  opacity: 0;
  animation-name: rise;
  animation-iteration-count: infinite;
  animation-timing-function: linear;
}
@keyframes rise {
  0% {
    transform: translateY(0) rotate(0deg) scale(0.8);
    opacity: 0;
  }
  10% {
    opacity: var(--o);
  }
  90% {
    opacity: var(--o);
  }
  100% {
    transform: translateY(-105vh) rotate(40deg) scale(1.1);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .heart {
    animation: none;
    display: none;
  }
}
</style>
