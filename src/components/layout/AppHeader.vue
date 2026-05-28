<script setup>
import { ref } from 'vue'
import { useSmoothScroll } from '../../composables/useSmoothScroll.js'
import { useActiveSection } from '../../composables/useActiveSection.js'

const { scrollTo } = useSmoothScroll()
const { activeSection } = useActiveSection()
const isMenuOpen = ref(false)

function navigate(selector) {
  scrollTo(selector)
  isMenuOpen.value = false
}

const links = [
  { label: '作品展示', target: '#portfolio' },
  { label: '文字作品', target: '#writings' },
  { label: '关于我', target: '#about' },
]
</script>

<template>
  <header class="app-header" :class="{ 'menu-open': isMenuOpen }">
    <div class="header-inner container">
      <a href="#hero" class="logo" @click.prevent="scrollTo('#hero')">
        <span class="logo-icon">&#9654;</span>
        <span class="logo-text">VIDEO</span>
      </a>

      <nav class="nav-links">
        <a
          v-for="link in links"
          :key="link.target"
          :href="link.target"
          class="nav-link"
          :class="{ active: activeSection === link.target.slice(1) }"
          @click.prevent="navigate(link.target)"
        >
          {{ link.label }}
        </a>
      </nav>

      <button
        class="hamburger"
        :class="{ open: isMenuOpen }"
        @click="isMenuOpen = !isMenuOpen"
        aria-label="菜单"
        :aria-expanded="isMenuOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

    <Transition name="mobile-menu">
      <nav v-if="isMenuOpen" class="mobile-nav">
        <a
          v-for="link in links"
          :key="link.target"
          :href="link.target"
          class="mobile-nav-link"
          @click.prevent="navigate(link.target)"
        >
          {{ link.label }}
        </a>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 200;
  background: rgba(5, 5, 16, 0.75);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  transition: background 0.3s;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

/* Logo */
.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  color: var(--text-primary);
}

.logo-icon {
  color: var(--accent-cyan);
  font-size: 0.8rem;
}

/* Desktop nav */
.nav-links {
  display: flex;
  gap: var(--space-md);
}

.nav-link {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  padding: 0.4rem 0;
  position: relative;
  transition: color 0.3s;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent-cyan);
  transition: width 0.3s var(--ease-out-expo);
}

.nav-link:hover,
.nav-link.active {
  color: var(--text-primary);
}

.nav-link.active::after {
  width: 100%;
  box-shadow: 0 0 10px var(--accent-cyan);
}

/* Hamburger */
.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 4px;
}

.hamburger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--text-primary);
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.hamburger.open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.hamburger.open span:nth-child(2) {
  opacity: 0;
}
.hamburger.open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

/* Mobile nav overlay */
.mobile-nav {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-lg) var(--space-md);
  background: rgba(5, 5, 16, 0.95);
  backdrop-filter: blur(16px);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.mobile-nav-link {
  font-family: var(--font-mono);
  font-size: 1.2rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  transition: color 0.2s;
}

.mobile-nav-link:hover {
  color: var(--accent-cyan);
}

/* Mobile menu transition */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.3s ease, transform 0.3s var(--ease-out-expo);
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
