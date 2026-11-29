<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
import BrandMark from './BrandMark.vue'
import { scrollToSection } from '../composables/useScrollAnimation'
</script>

<template>
  <section id="about" class="about-section section-space" aria-labelledby="about-title">
    <div class="section-shell">
      <div class="section-kicker" data-reveal>
        <span class="section-index">01 /</span><span>The collective</span
        ><span class="kicker-line"></span><span class="kicker-aside">Better, together.</span>
      </div>
      <div class="about-heading" data-reveal>
        <h2 id="about-title">WE ARE MORE<br />THAN <span class="text-lilac">A TEAM.</span></h2>
        <p>
          Not just a group of students.<br />A collision of ideas, ambition,<br />and a little
          creative chaos.
        </p>
      </div>
      <div class="about-grid">
        <div class="collective-visual" data-reveal>
          <div class="collective-glow"></div>
          <div class="collective-coordinate mono">[ A SHARED ORBIT ]</div>
          <svg
            class="collective-orbits"
            data-parallax
            viewBox="0 0 500 460"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="about-gradient">
                <stop stop-color="#a58bfa" stop-opacity=".24" />
                <stop offset="1" stop-color="#252045" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="orbit-gradient" x1="40" x2="450" y1="0" y2="430">
                <stop stop-color="#b5a1ff" stop-opacity=".8" />
                <stop offset=".45" stop-color="#6057ab" stop-opacity=".1" />
                <stop offset="1" stop-color="#7ac9f8" stop-opacity=".7" />
              </linearGradient>
            </defs>
            <circle cx="250" cy="230" r="185" fill="url(#about-gradient)" />
            <circle
              cx="250"
              cy="230"
              r="177"
              stroke="#8a7cbf"
              stroke-opacity=".15"
              stroke-dasharray="2 9"
            />
            <circle cx="250" cy="230" r="143" stroke="#b7a0ff" stroke-opacity=".13" />
            <g class="about-orbit-spin">
              <ellipse
                cx="250"
                cy="230"
                rx="194"
                ry="76"
                transform="rotate(-35 250 230)"
                stroke="url(#orbit-gradient)"
              />
              <ellipse
                cx="250"
                cy="230"
                rx="194"
                ry="76"
                transform="rotate(35 250 230)"
                stroke="url(#orbit-gradient)"
              />
              <ellipse
                cx="250"
                cy="230"
                rx="194"
                ry="76"
                transform="rotate(90 250 230)"
                stroke="url(#orbit-gradient)"
              />
            </g>
            <circle cx="250" cy="230" r="74" fill="#111125" stroke="#8270bf" stroke-opacity=".5" />
            <circle cx="250" cy="230" r="61" stroke="#a18acc" stroke-opacity=".15" />
            <circle cx="132" cy="80" r="4" fill="#c1a6ff" />
            <circle cx="438" cy="234" r="4" fill="#70c6ea" />
            <circle cx="151" cy="388" r="3" fill="#b49aff" />
          </svg>
          <div class="collective-center">
            <BrandMark :size="58" /><span class="mono">SITAHT</span>
          </div>
          <span class="orbit-word orbit-word-1">Teamwork<span>01</span></span
          ><span class="orbit-word orbit-word-2">Creativity<span>02</span></span
          ><span class="orbit-word orbit-word-3">Innovation<span>03</span></span
          ><span class="orbit-word orbit-word-4">Learning<span>04</span></span
          ><span class="orbit-word orbit-word-5">Development<span>05</span></span>
          <span class="collective-caption mono">Different paths. One direction.</span>
        </div>
        <div class="about-copy" data-reveal>
          <span class="mini-label mono"
            ><span class="status-dot"></span> Connected by curiosity</span
          >
          <h3>Different by design.<br />Stronger <span class="text-lilac">together.</span></h3>
          <p>
            We are a group of passionate students with different talents, ideas, and technical
            skills. We combine creativity, technology, problem-solving, and teamwork to transform
            ideas into meaningful digital experiences.
          </p>
          <p>
            We learn by making. We grow by sharing. And we believe the best work happens when
            everyone brings something different to the table.
          </p>
          <div class="about-stats" data-stagger>
            <div>
              <strong>05<span>↗</span></strong
              ><span class="mono">Creative minds</span>
            </div>
            <div>
              <strong>16<span>+</span></strong
              ><span class="mono">Connected skills</span>
            </div>
            <div>
              <strong>01<span>✳</span></strong
              ><span class="mono">Shared vision</span>
            </div>
          </div>
          <a href="#members" class="text-link" @click.prevent="scrollToSection('members')"
            >Meet the people behind the pixels <ArrowUpRight :size="17"
          /></a>
        </div>
      </div>
    </div>
  </section>
</template>
