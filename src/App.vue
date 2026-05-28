<script setup>
import { useScrollReveal } from './composables/useScrollReveal.js'
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import HeroSection from './components/sections/HeroSection.vue'
import PortfolioSection from './components/sections/PortfolioSection.vue'
import WritingSection from './components/sections/WritingSection.vue'
import AboutSection from './components/sections/AboutSection.vue'
import BackToTop from './components/ui/BackToTop.vue'

useScrollReveal('.reveal')
</script>

<template>
  <AppHeader />
  <main>
    <HeroSection />
    <PortfolioSection />
    <WritingSection />
    <AboutSection />
  </main>
  <BackToTop />
  <AppFooter />
</template>

<style>
@import './assets/styles/base.css';
@import './assets/styles/animations.css';
@import './assets/styles/responsive.css';
</style>
