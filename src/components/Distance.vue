<script setup>
import { useReveal } from '../useReveal.js'
defineProps({ content: { type: Object, required: true } })
const { reveal, shown } = useReveal(0.2)
</script>

<template>
  <section ref="reveal" class="distance" :class="{ shown }">
    <div class="cities">
      <div class="city">
        <span class="pin">📍</span>
        <span class="name">{{ content.fromCity }}</span>
        <span class="role">me</span>
      </div>

      <div class="link">
        <span class="dist">{{ content.distanceKm }} km</span>
        <svg viewBox="0 0 200 40" class="road" preserveAspectRatio="none">
          <path d="M2 20 Q 100 -6 198 20" />
          <path class="dash" d="M2 20 Q 100 -6 198 20" />
        </svg>
        <span class="heart">♥</span>
      </div>

      <div class="city">
        <span class="pin">📍</span>
        <span class="name">{{ content.toCity }}</span>
        <span class="role">you</span>
      </div>
    </div>
    <p class="line">{{ content.distanceLine }}</p>
  </section>
</template>

<style scoped>
.distance {
  text-align: center;
  padding: 5rem 1.5rem;
  max-width: 720px;
  margin: 0 auto;
}
.cities {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(0.5rem, 3vw, 1.5rem);
}
.city {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.shown .city {
  opacity: 1;
  transform: translateY(0);
}
.shown .city:last-child {
  transition-delay: 0.5s;
}
.pin {
  font-size: clamp(1.6rem, 5vw, 2.4rem);
}
.name {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(1.3rem, 4vw, 2rem);
  font-style: italic;
  color: var(--cream);
}
.role {
  text-transform: uppercase;
  letter-spacing: 0.3em;
  font-size: 0.65rem;
  color: var(--rose-soft);
  padding-left: 0.3em;
}
.link {
  position: relative;
  flex: 1;
  min-width: 90px;
  max-width: 220px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.dist {
  font-size: 0.8rem;
  letter-spacing: 0.15em;
  color: var(--muted);
  margin-bottom: 0.3rem;
}
.road {
  width: 100%;
  height: 36px;
}
.road path {
  fill: none;
  stroke: rgba(255, 166, 193, 0.25);
  stroke-width: 2;
}
.road .dash {
  stroke: var(--rose);
  stroke-width: 2.5;
  stroke-dasharray: 6 8;
  stroke-dashoffset: 300;
}
.shown .road .dash {
  animation: draw 2.5s 0.4s linear infinite;
}
.heart {
  position: absolute;
  bottom: -4px;
  color: var(--rose);
  font-size: 1.1rem;
  opacity: 0;
}
.shown .heart {
  animation: travel 3s 0.6s ease-in-out infinite;
}
.line {
  max-width: 34ch;
  margin: 2.5rem auto 0;
  font-weight: 300;
  font-style: italic;
  line-height: 1.7;
  color: var(--muted);
  opacity: 0;
  transition: opacity 1s 0.7s;
}
.shown .line {
  opacity: 1;
}
@keyframes draw {
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes travel {
  0% {
    left: 4%;
    opacity: 0;
    transform: translateY(0);
  }
  20% {
    opacity: 1;
  }
  50% {
    transform: translateY(-10px);
  }
  80% {
    opacity: 1;
  }
  100% {
    left: 92%;
    opacity: 0;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .road .dash,
  .heart {
    animation: none;
  }
  .heart {
    opacity: 1;
    left: 46%;
  }
}
</style>
