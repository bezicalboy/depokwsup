<script setup>
defineProps({ content: { type: Object, required: true } })
</script>

<template>
  <section class="hero">
    <p class="eyebrow">for {{ content.partnerName }}</p>
    <h1>
      <span class="line">You are my</span>
      <span class="line accent">favorite hello</span>
      <span class="line">and my hardest goodbye.</span>
    </h1>
    <p class="hero-line">{{ content.heroLine }}</p>
    <a class="scroll-cue" href="#letter" aria-label="Scroll down">
      <span>scroll</span>
      <span class="arrow">↓</span>
    </a>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
  position: relative;
}
.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.5em;
  font-size: 0.75rem;
  color: var(--rose-soft);
  margin-bottom: 1.5rem;
  padding-left: 0.5em;
}
h1 {
  font-size: clamp(2.6rem, 8vw, 6rem);
  color: var(--cream);
}
.line {
  display: block;
  opacity: 0;
  transform: translateY(24px);
  animation: rise-in 0.9s forwards cubic-bezier(0.2, 0.7, 0.2, 1);
}
.line:nth-child(2) {
  animation-delay: 0.18s;
}
.line:nth-child(3) {
  animation-delay: 0.36s;
}
.accent {
  font-style: italic;
  background: linear-gradient(120deg, var(--rose), var(--gold));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hero-line {
  max-width: 32ch;
  margin: 2rem auto 0;
  color: var(--muted);
  font-size: clamp(1rem, 2.5vw, 1.2rem);
  font-weight: 300;
  opacity: 0;
  animation: rise-in 0.9s 0.6s forwards;
}
.scroll-cue {
  position: absolute;
  bottom: 2.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  color: var(--muted);
  text-decoration: none;
  font-size: 0.7rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  opacity: 0;
  animation: rise-in 0.9s 1s forwards;
}
.arrow {
  animation: bob 1.8s ease-in-out infinite;
  font-size: 1.1rem;
}
@keyframes rise-in {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(6px);
  }
}
</style>
