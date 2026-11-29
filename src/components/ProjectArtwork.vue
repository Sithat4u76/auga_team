<script setup>
import { computed } from 'vue'
const props = defineProps({ project: { type: Object, required: true }, expanded: Boolean })
const prefix = computed(
  () => `project-art-${props.project.id}-${props.expanded ? 'dialog' : 'card'}`
)
</script>

<template>
  <div
    class="project-artwork"
    :class="`artwork-${project.variant}`"
    role="img"
    :aria-label="`${project.subtitle} interface concept preview`"
  >
    <svg viewBox="0 0 640 390" xmlns="http://www.w3.org/2000/svg" fill="none" aria-hidden="true">
      <defs>
        <linearGradient
          :id="`${prefix}-chart-fill`"
          x1="0"
          y1="120"
          x2="0"
          y2="260"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#8b88f8" stop-opacity=".3" />
          <stop offset="1" stop-color="#8b88f8" stop-opacity="0" />
        </linearGradient>
        <linearGradient
          :id="`${prefix}-lamp-shade`"
          x1="351"
          y1="110"
          x2="530"
          y2="210"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#d5dfb7" />
          <stop offset=".37" stop-color="#a2b68a" />
          <stop offset=".74" stop-color="#6b855f" />
          <stop offset="1" stop-color="#425d3c" />
        </linearGradient>
        <linearGradient
          :id="`${prefix}-lamp-stem`"
          x1="425"
          x2="449"
          y1="190"
          y2="190"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#5a7651" />
          <stop offset=".3" stop-color="#becba4" />
          <stop offset=".6" stop-color="#8ca579" />
          <stop offset="1" stop-color="#4e6946" />
        </linearGradient>
        <radialGradient :id="`${prefix}-lamp-ground`">
          <stop stop-color="#6d6857" stop-opacity=".3" />
          <stop offset="1" stop-color="#6d6857" stop-opacity="0" />
        </radialGradient>
        <linearGradient
          :id="`${prefix}-preview-chrome`"
          x1="290"
          y1="80"
          x2="475"
          y2="290"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#e4c4ff" />
          <stop offset=".25" stop-color="#9f6ed3" />
          <stop offset=".45" stop-color="#251b49" />
          <stop offset=".6" stop-color="#d3b7ff" />
          <stop offset=".8" stop-color="#67468c" />
          <stop offset="1" stop-color="#b48ceb" />
        </linearGradient>
      </defs>
      <g v-if="project.variant === 'dashboard'">
        <rect width="640" height="390" fill="#15182b" />
        <rect x="32" y="27" width="576" height="352" rx="9" fill="#10121e" stroke="#313447" />
        <path d="M32 54H608" stroke="#272a3d" />
        <circle cx="46" cy="41" r="2.5" fill="#736b8d" />
        <circle cx="56" cy="41" r="2.5" fill="#736b8d" />
        <circle cx="66" cy="41" r="2.5" fill="#736b8d" />
        <rect x="233" y="34" width="183" height="13" rx="4" fill="#1e2032" />
        <text x="279" y="43" fill="#7e8198" font-size="5">campusflow / overview</text>
        <rect x="33" y="55" width="112" height="323" rx="0" fill="#141624" />
        <text x="47" y="81" fill="#d5d6f3" font-size="12" font-weight="700">✳ campusflow</text>
        <text x="48" y="110" fill="#6e7186" font-size="5" letter-spacing="1">WORKSPACE</text>
        <rect x="43" y="122" width="92" height="23" rx="4" fill="#8181e7" fill-opacity=".14" />
        <g font-size="7" fill="#84879f">
          <text x="53" y="137" fill="#b6b4ff">▦ Overview</text>
          <text x="53" y="167">♙ Students</text>
          <text x="53" y="198">▤ Courses</text>
          <text x="53" y="229">▧ Schedule</text>
          <text x="53" y="260">◴ Analytics</text>
          <text x="53" y="350">⚙ Settings</text>
        </g>
        <text x="163" y="85" font-size="15" font-weight="600" fill="#e7e7f3">
          A little more connected.
        </text>
        <text x="163" y="100" font-size="6.5" fill="#74788f">
          Here’s what’s happening on your campus today.
        </text>
        <rect x="528" y="72" width="60" height="20" rx="4" fill="#8181df" />
        <text x="539" y="85" fill="#fff" font-size="6">+ New student</text>
        <g
          v-for="(stat, i) in [
            ['TOTAL STUDENTS', '2,480', '+12.8%'],
            ['ACTIVE COURSES', '48', '+4 new'],
            ['COMPLETION', '94.2%', '+6.2%']
          ]"
          :key="i"
          :transform="`translate(${164 + i * 143} 119)`"
        >
          <rect width="133" height="66" rx="5" fill="#191c2d" stroke="#2c2d40" />
          <text x="11" y="17" fill="#88899f" font-size="5.5" letter-spacing=".4">
            {{ stat[0] }}
          </text>
          <text x="11" y="43" fill="#f3f1ff" font-size="22" font-weight="500">{{ stat[1] }}</text>
          <text x="90" y="51" fill="#8ec7ad" font-size="6">{{ stat[2] }}</text>
        </g>
        <rect x="164" y="199" width="279" height="155" rx="5" fill="#171a2b" stroke="#292c40" />
        <text x="176" y="218" fill="#c4c4dc" font-size="8">Student activity</text>
        <text x="392" y="217" fill="#797d98" font-size="5.5">THIS WEEK⌄</text>
        <path
          d="M179 245H428M179 272H428M179 299H428M179 326H428"
          stroke="#292c40"
          stroke-width=".7"
        />
        <path
          d="M180 301C201 301 201 279 222 285S248 269 270 279S290 238 313 248S342 245 358 253S388 226 404 234L427 222V337H180Z"
          :fill="`url(#${prefix}-chart-fill)`"
        />
        <path
          d="M180 301C201 301 201 279 222 285S248 269 270 279S290 238 313 248S342 245 358 253S388 226 404 234L427 222"
          stroke="#9f97ff"
          stroke-width="2"
        />
        <g fill="#656a82" font-size="5">
          <text x="181" y="345">MON</text>
          <text x="224" y="345">TUE</text>
          <text x="265" y="345">WED</text>
          <text x="308" y="345">THU</text>
          <text x="350" y="345">FRI</text>
          <text x="391" y="345">SAT</text>
        </g>
        <rect x="455" y="199" width="136" height="155" rx="5" fill="#171a2b" stroke="#292c40" />
        <text x="467" y="218" fill="#c4c4dc" font-size="8">Upcoming classes</text>
        <g
          v-for="(course, i) in ['Web Development', 'Creative Design', 'Database Systems']"
          :key="course"
          :transform="`translate(467 ${232 + i * 37})`"
        >
          <rect width="23" height="25" rx="4" :fill="['#4a3b75', '#2e5061', '#39594b'][i]" />
          <text x="6" y="16" fill="#d9d2ed" font-size="8">{{ ['09', '11', '14'][i] }}</text>
          <text x="30" y="9" fill="#babdd4" font-size="6">{{ course }}</text>
          <text x="30" y="20" fill="#696f88" font-size="5">Room {{ 201 + i }} · 90 min</text>
        </g>
      </g>
      <g v-else-if="project.variant === 'commerce'">
        <rect width="640" height="390" fill="#d7d4c8" />
        <rect x="28" y="25" width="584" height="340" rx="3" fill="#eae7dd" />
        <text x="50" y="59" fill="#252922" font-size="17" font-weight="600" letter-spacing="-1">
          objects.
        </text>
        <text x="346" y="56" fill="#666a5e" font-size="7">SHOP</text>
        <text x="396" y="56" fill="#666a5e" font-size="7">OUR STORY</text>
        <text x="476" y="56" fill="#666a5e" font-size="7">COLLECTIONS</text>
        <text x="565" y="56" fill="#33372e" font-size="8">BAG (0)</text>
        <path d="M49 76H589" stroke="#5c6450" stroke-opacity=".18" />
        <text x="53" y="127" fill="#7a7d6a" font-size="6" letter-spacing="2">
          GOOD THINGS. EVERY DAY.
        </text>
        <text
          x="50"
          y="178"
          fill="#353c2b"
          font-size="47"
          letter-spacing="-2"
          font-family="Georgia,serif"
        >
          Less, but
        </text>
        <text
          x="50"
          y="225"
          fill="#353c2b"
          font-size="47"
          letter-spacing="-2"
          font-family="Georgia,serif"
          font-style="italic"
        >
          better.
        </text>
        <text x="54" y="253" fill="#777a6b" font-size="7.5">
          Thoughtful objects for a more intentional life.
        </text>
        <rect x="54" y="278" width="121" height="27" fill="#3d4932" />
        <text x="68" y="295" fill="#eff1e5" font-size="6.5" letter-spacing=".3">
          EXPLORE THE COLLECTION
        </text>
        <text x="185" y="296" fill="#3d4932" font-size="15">↗</text>
        <ellipse cx="441" cy="313" rx="132" ry="27" :fill="`url(#${prefix}-lamp-ground)`" />
        <path
          d="M408 285Q437 273 465 285L478 302Q442 319 394 302Z"
          :fill="`url(#${prefix}-lamp-stem)`"
        />
        <ellipse cx="436" cy="286" rx="29" ry="7" fill="#9bae88" />
        <path d="M424 180H448V285Q436 292 424 285Z" :fill="`url(#${prefix}-lamp-stem)`" />
        <path
          d="M343 198C343 152 379 105 436 105C494 105 530 152 530 198Z"
          :fill="`url(#${prefix}-lamp-shade)`"
        />
        <ellipse cx="436.5" cy="198" rx="93.5" ry="12" fill="#70845c" />
        <ellipse cx="436.5" cy="197" rx="85" ry="7" fill="#b6bf8c" />
        <ellipse cx="436.5" cy="199" rx="30" ry="5" fill="#e7daa6" />
        <path
          d="M448 288C480 290 470 316 497 314S530 325 556 318"
          stroke="#616954"
          stroke-width="1.7"
        />
        <text x="51" y="343" fill="#7c7f70" font-size="5.5" letter-spacing="1">
          THE EVERYDAY COLLECTION — 01
        </text>
        <text x="503" y="343" fill="#777e67" font-size="6">THE MUSHROOM LAMP ↗</text>
      </g>
      <g v-else-if="project.variant === 'marketplace'">
        <rect width="640" height="390" fill="#dce2d4" />
        <rect x="29" y="26" width="582" height="340" rx="8" fill="#f8f8f0" />
        <text x="52" y="59" fill="#34482e" font-size="15" font-weight="700">
          ↗ the student exchange
        </text>
        <rect x="481" y="41" width="105" height="25" rx="12.5" fill="#d6e5b4" />
        <text x="499" y="57" fill="#3f4d31" font-size="7">+ LIST SOMETHING</text>
        <path d="M49 79H590" stroke="#e0e4d7" />
        <text x="52" y="118" fill="#3e4e36" font-size="29" font-weight="600" letter-spacing="-1">
          Good finds.
        </text>
        <text x="52" y="149" fill="#3e4e36" font-size="29" font-weight="600" letter-spacing="-1">
          New chapters.
        </text>
        <text x="52" y="173" fill="#929a86" font-size="8">
          A campus full of things with a little more to give.
        </text>
        <rect x="392" y="106" width="192" height="38" rx="19" fill="#eff1e8" />
        <text x="408" y="129" fill="#929a86" font-size="8">⌕ Find your next good thing…</text>
        <g
          v-for="(tab, i) in ['All finds', 'Books', 'Electronics', 'For your room']"
          :key="tab"
          :transform="`translate(${52 + i * 91} 194)`"
        >
          <rect width="81" height="23" rx="11.5" :fill="i === 0 ? '#3e4e36' : '#eef0e6'" />
          <text x="11" y="15" :fill="i === 0 ? '#f4f7eb' : '#8a937e'" font-size="6.5">
            {{ tab }}
          </text>
        </g>
        <g
          v-for="(item, i) in [
            ['The design collection', '$12', '#e6dfcc'],
            ['A little good listening', '$28', '#d9dfd3'],
            ['Light up your desk', '$18', '#e2dace']
          ]"
          :key="i"
          :transform="`translate(${52 + i * 183} 232)`"
        >
          <rect width="170" height="85" rx="5" :fill="item[2]" />
          <text x="0" y="101" fill="#4c5842" font-size="8">{{ item[0] }}</text>
          <text x="0" y="115" fill="#81906d" font-size="6">{{ item[1] }} · Like new</text>
          <circle cx="154" cy="99" r="7" stroke="#d7deca" />
          <text x="151" y="102" fill="#738365" font-size="8">♡</text>
        </g>
        <g transform="translate(110 237) rotate(-11 28 34)">
          <rect x="0" y="1" width="45" height="64" rx="2" fill="#f6f1dc" />
          <path d="M0 1H41V62H0Z" fill="#657854" />
          <path d="M5 2V60" stroke="#899b78" />
          <text x="12" y="21" fill="#f4ecd3" font-size="6" font-weight="700">THE</text>
          <text x="12" y="30" fill="#f4ecd3" font-size="6" font-weight="700">DESIGN</text>
          <text x="12" y="39" fill="#f4ecd3" font-size="6" font-weight="700">BOOK.</text>
        </g>
        <path d="M297 286V270C297 239 342 239 342 270V286" stroke="#57614f" stroke-width="8" />
        <rect x="290" y="270" width="14" height="30" rx="7" fill="#343d2f" />
        <rect x="336" y="270" width="14" height="30" rx="7" fill="#343d2f" />
        <path d="M506 298H548M528 298V267L548 249" stroke="#8a6f53" stroke-width="4" />
        <path d="M534 244L551 236L563 259L546 266Z" fill="#bc9e72" />
        <ellipse cx="528" cy="300" rx="24" ry="4" fill="#8a6f53" />
      </g>
      <g v-else-if="project.variant === 'portfolio'">
        <rect width="640" height="390" fill="#171322" />
        <rect x="28" y="26" width="584" height="339" rx="5" fill="#100e19" stroke="#3c2d50" />
        <text x="52" y="63" fill="#e1d7f2" font-size="13" font-weight="700">SITAHT®</text>
        <g font-size="6" fill="#b4a7c3">
          <text x="380" y="61">ABOUT</text>
          <text x="434" y="61">TEAM</text>
          <text x="484" y="61">WORK</text>
          <text x="537" y="61">LET’S CREATE ↗</text>
        </g>
        <text x="53" y="127" fill="#9d85b5" font-size="7" letter-spacing="1.5">
          INDEPENDENT MINDS. COLLECTIVE ENERGY.
        </text>
        <text x="49" y="204" fill="#f0e8fc" font-size="78" font-weight="700" letter-spacing="-5">
          Beyond
        </text>
        <text x="49" y="270" fill="#b48be0" font-size="66" font-weight="500" letter-spacing="-3">
          the ordinary.
        </text>
        <text x="53" y="322" fill="#9f8cb5" font-size="7">
          DESIGN × CODE × ENDLESS POSSIBILITIES
        </text>
        <g transform="translate(108 -6)">
          <ellipse
            cx="383"
            cy="178"
            rx="78"
            ry="99"
            transform="rotate(-40 383 178)"
            :stroke="`url(#${prefix}-preview-chrome)`"
            stroke-width="35"
          />
          <ellipse
            cx="383"
            cy="178"
            rx="78"
            ry="99"
            transform="rotate(40 383 178)"
            :stroke="`url(#${prefix}-preview-chrome)`"
            stroke-width="27"
          />
          <ellipse
            cx="383"
            cy="178"
            rx="135"
            ry="38"
            transform="rotate(-25 383 178)"
            stroke="#be96ee"
            stroke-opacity=".35"
            stroke-width=".7"
          />
        </g>
      </g>
      <g v-else>
        <rect width="640" height="390" fill="#e5d7d0" />
        <rect x="28" y="26" width="584" height="340" rx="8" fill="#f8f4f0" />
        <rect x="29" y="27" width="117" height="338" rx="8" fill="#ede7df" />
        <text x="46" y="62" fill="#6b5246" font-size="14" font-weight="700">
          ✳ little by little
        </text>
        <text x="47" y="105" fill="#9f8c80" font-size="6" letter-spacing="1">YOUR WORKSPACE</text>
        <rect x="39" y="118" width="95" height="25" rx="4" fill="#e0d4c7" />
        <g fill="#958172" font-size="7">
          <text x="48" y="134" fill="#695347">▦ My projects</text>
          <text x="48" y="169">◷ Today</text>
          <text x="48" y="202">☑ Completed</text>
          <text x="48" y="234">♙ Shared with me</text>
        </g>
        <text x="166" y="67" fill="#6f584a" font-size="20" font-weight="600">
          Make room for progress.
        </text>
        <text x="167" y="87" fill="#a39184" font-size="8">
          Small steps. A little more focus. A lot more possibility.
        </text>
        <rect x="168" y="107" width="71" height="23" rx="11.5" fill="#e5d4c3" />
        <text x="182" y="122" fill="#83654f" font-size="6">MY PROJECTS</text>
        <text x="262" y="122" fill="#aa9888" font-size="6">THIS WEEK</text>
        <g
          v-for="(col, i) in [
            ['To explore', '#e6ded1'],
            ['In progress', '#e5d2be'],
            ['A little win', '#d4deca']
          ]"
          :key="i"
          :transform="`translate(${168 + i * 143} 153)`"
        >
          <circle cx="4" cy="4" r="3" :fill="col[1]" />
          <text x="14" y="7" fill="#7e6857" font-size="8">{{ col[0] }}</text>
          <text x="117" y="7" fill="#b6a696" font-size="9">+</text>
          <g v-for="j in 2" :key="j" :transform="`translate(0 ${(j - 1) * 88 + 23})`">
            <rect width="132" height="77" rx="6" fill="#fffdf9" stroke="#e7dfd5" />
            <rect x="9" y="11" width="41" height="11" rx="3" :fill="col[1]" />
            <text x="13" y="19" fill="#8c715b" font-size="4.5">
              {{ ['DISCOVERY', 'DESIGN', 'DONE'][i] }}
            </text>
            <text x="9" y="37" fill="#7c6453" font-size="7">
              {{
                [
                  ['A spark of an idea', 'Gather inspiration'],
                  ['Explore the interface', 'Connect the details'],
                  ['Define our direction', 'Build a little momentum']
                ][i][j - 1]
              }}
            </text>
            <path d="M9 47H112" stroke="#eee7dd" />
            <circle cx="15" cy="62" r="6" :fill="col[1]" />
            <text x="12" y="64" fill="#8e725b" font-size="4.5">{{ ['S', 'M', 'P'][i] }}</text>
            <text x="92" y="64" fill="#b09a87" font-size="5">0{{ j + i }}/06</text>
          </g>
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.project-artwork {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.project-artwork svg {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  font-family: 'Inter', sans-serif;
}
</style>
