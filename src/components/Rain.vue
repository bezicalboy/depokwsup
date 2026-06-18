<script setup>
// Soft rain — a quiet nod to Bogor, the city of rain.
const drops = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 5,
  duration: 0.8 + Math.random() * 0.9,
  height: 40 + Math.random() * 50,
  opacity: 0.04 + Math.random() * 0.1,
}))
</script>

<template>
  <div class="rain" aria-hidden="true">
    <span
      v-for="d in drops"
      :key="d.id"
      class="drop"
      :style="{
        left: d.left + '%',
        animationDelay: d.delay + 's',
        animationDuration: d.duration + 's',
        height: d.height + 'px',
        opacity: d.opacity,
      }"
    />
  </div>
</template>

<style scoped>
.rain {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}
.drop {
  position: absolute;
  top: -80px;
  width: 1px;
  background: linear-gradient(transparent, var(--rose-soft));
  animation-name: fall;
  animation-iteration-count: infinite;
  animation-timing-function: linear;
}
@keyframes fall {
  to {
    transform: translateY(115vh);
  }
}
@media (prefers-reduced-motion: reduce) {
  .rain {
    display: none;
  }
}
</style>
