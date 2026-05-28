<script setup>
import SectionTitle from '../ui/SectionTitle.vue'
import { personalInfo } from '../../data/personal.js'
</script>

<template>
  <section id="about" data-section="about" class="about">
    <div class="container">
      <SectionTitle number="02" title="关于我" />

      <div class="about-grid">
        <div class="about-visual reveal">
          <div class="avatar-wrapper">
            <div class="avatar-glow"></div>
            <img
              :src="personalInfo.avatar"
              :alt="personalInfo.name"
              class="avatar-img"
            />
          </div>
          <h3 class="about-name">{{ personalInfo.name }}</h3>
          <p class="about-role">{{ personalInfo.role }}</p>
          <div class="about-decoration">
            <svg width="120" height="20" viewBox="0 0 120 20" fill="none">
              <rect x="0" y="8" width="16" height="4" rx="2" fill="var(--accent-cyan)" opacity="0.6" />
              <rect x="22" y="8" width="16" height="4" rx="2" fill="var(--accent-magenta)" opacity="0.6" />
              <rect x="44" y="8" width="16" height="4" rx="2" fill="var(--accent-yellow)" opacity="0.6" />
              <rect x="66" y="8" width="16" height="4" rx="2" fill="var(--accent-purple)" opacity="0.6" />
              <rect x="88" y="8" width="16" height="4" rx="2" fill="var(--accent-cyan)" opacity="0.6" />
              <rect x="104" y="9" width="16" height="2" rx="1" fill="var(--text-muted)" opacity="0.4" />
            </svg>
          </div>
        </div>

        <div class="about-text">
          <div
            v-for="(paragraph, idx) in personalInfo.bio"
            :key="idx"
            class="bio-paragraph reveal"
          >
            <p>{{ paragraph }}</p>
          </div>

          <div class="skills-section reveal">
            <h4 class="skills-heading">技能工具</h4>
            <div class="skills-cloud">
              <span
                v-for="skill in personalInfo.skills"
                :key="skill.name"
                class="skill-tag"
              >
                <span class="skill-icon">{{ skill.icon }}</span>
                {{ skill.name }}
              </span>
            </div>
          </div>

          <div class="contact-section reveal">
            <h4 class="skills-heading">联系方式</h4>
            <div class="contact-links">
              <a :href="`mailto:${personalInfo.contact.email}`" class="contact-link">
                <span class="contact-dot"></span>
                {{ personalInfo.contact.email }}
              </a>
              <span class="contact-link">
                <span class="contact-dot contact-dot--green"></span>
                微信：{{ personalInfo.contact.wechat }}
              </span>
              <span class="contact-link">
                <span class="contact-dot contact-dot--pink"></span>
                B站：{{ personalInfo.contact.bilibili }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  padding: var(--space-xl) 0;
  position: relative;
}

.about-grid {
  display: grid;
  gap: var(--space-lg);
  align-items: start;
}

/* Left column */
.about-visual {
  text-align: center;
  position: sticky;
  top: 100px;
}

.avatar-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: var(--space-md);
}

.avatar-glow {
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  background: conic-gradient(
    var(--accent-cyan),
    var(--accent-purple),
    var(--accent-magenta),
    var(--accent-yellow),
    var(--accent-cyan)
  );
  filter: blur(20px);
  opacity: 0.4;
  animation: spin-slow 8s linear infinite;
}

@keyframes spin-slow {
  to {
    transform: rotate(360deg);
  }
}

.avatar-img {
  position: relative;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid rgba(255, 255, 255, 0.1);
  z-index: 1;
}

.about-name {
  font-size: 1.6rem;
  font-weight: 900;
  color: var(--text-primary);
}

.about-role {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--accent-cyan);
  margin-top: 0.3rem;
}

.about-decoration {
  margin-top: var(--space-md);
  display: flex;
  justify-content: center;
}

/* Right column */
.bio-paragraph {
  margin-bottom: var(--space-md);
}

.bio-paragraph p {
  color: var(--text-secondary);
  font-size: 1.05rem;
  line-height: 1.9;
}

.skills-heading {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--accent-cyan);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-bottom: var(--space-sm);
}

.skills-section {
  margin-top: var(--space-lg);
}

.skills-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.skill-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-secondary);
  background: var(--bg-card);
  border: 1px solid rgba(255, 255, 255, 0.06);
  padding: 0.45rem 0.9rem;
  border-radius: 100px;
  transition: all 0.3s ease;
}

.skill-tag:hover {
  color: var(--text-primary);
  border-color: var(--accent-purple);
  box-shadow: 0 0 15px rgba(123, 47, 247, 0.2);
}

.skill-icon {
  font-size: 0.9rem;
}

.contact-section {
  margin-top: var(--space-lg);
}

.contact-links {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.contact-link {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text-secondary);
  transition: color 0.2s;
}

a.contact-link:hover {
  color: var(--accent-cyan);
}

.contact-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent-cyan);
  flex-shrink: 0;
}

.contact-dot--green {
  background: #30d158;
}

.contact-dot--pink {
  background: var(--accent-magenta);
}
</style>
