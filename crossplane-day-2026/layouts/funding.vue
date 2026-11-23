<!--
  Mandatory funding / project-lineage slide (NeoNephos, ApeiroRA, EU funding,
  QR codes). It is an external slide and deliberately carries none of the deck
  styling: no gradient bar, no cube, no page number.

  The slide takes no content:

  ---
  layout: funding
  ---

  Everything is positioned in the original slide's coordinates (720 x 405 pt),
  so the numbers below can be compared directly with the source PDF.
  
  TODO @SimonTheLeg: Move away from pixel-based positioning and align relatively
-->
<script setup lang="ts">
import apeiro from '../assets/funding/apeiro.png'
import bmwk from '../assets/funding/bmwk.png'
import eu from '../assets/funding/eu-nextgeneration.png'
import linuxFoundation from '../assets/funding/linux-foundation-europe.png'
import neonephos from '../assets/funding/neonephos.png'
import qrKcp from '../assets/funding/qr-kcp.png'
import qrPlatformMesh from '../assets/funding/qr-platform-mesh.png'
import sap from '../assets/funding/sap.png'

const arrow = 'M146.29 14.1 161.79 0l15.5 14.1h-7.75v14.11h-15.5V14.1z'
</script>

<template>
  <div class="slidev-layout funding">
    <svg viewBox="0 0 720 405" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Funding and project information">
      <defs>
        <linearGradient id="funding-arrow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#005db5" />
          <stop offset="1" stop-color="#06b9c8" />
        </linearGradient>
      </defs>

      <!-- NeoNephos | Linux Foundation Europe -->
      <image :href="neonephos" x="31.71" y="54.76" width="175.96" height="32.07" />
      <line x1="217.05" y1="56.09" x2="217.05" y2="86.13" stroke="#0d56b4" stroke-width="1.78" />
      <image :href="linuxFoundation" x="237.97" y="55.07" width="163.03" height="32.07" />

      <path :d="arrow" transform="translate(0 98.33)" fill="url(#funding-arrow)" />

      <!-- ApeiroRA | SAP -->
      <image :href="apeiro" x="35.18" y="141.07" width="215.98" height="46.81" />
      <line x1="266.91" y1="145.82" x2="266.91" y2="184" stroke="#0d56b4" stroke-width="2.27" />
      <image :href="sap" x="293.51" y="145.82" width="66.49" height="32.92" />

      <path :d="arrow" transform="translate(0 212.97)" fill="url(#funding-arrow)" />

      <!-- Funding bodies -->
      <image :href="eu" x="52.25" y="272.07" width="114.52" height="38.17" />
      <image :href="bmwk" x="184.14" y="272.07" width="98.39" height="107.38" />

      <!-- QR codes. Font sizes are inline styles on purpose: as a plain
           `font-size` attribute, UnoCSS's attributify mode hijacks them. -->
      <a href="https://www.kcp.io/" target="_blank">
        <text x="458.98" y="72.4" style="font-size: 12.8px">kcp.io</text>
      </a>
      <image :href="qrKcp" x="447.49" y="78.85" width="109.39" height="109.39" />

      <a href="https://platform-mesh.io/" target="_blank">
        <text x="570.65" y="73.8" style="font-size: 11.8px">platform-mesh.io</text>
      </a>
      <image :href="qrPlatformMesh" x="562.37" y="81.32" width="104.44" height="104.44" />
    </svg>
  </div>
</template>

<style scoped>
.slidev-layout.funding {
  padding: 0;
  background: #fff;
}

svg {
  display: block;
  width: 100%;
  height: 100%;
}

text {
  font-family: 'Roboto', ui-sans-serif, system-ui, sans-serif;
  font-weight: 400;
  fill: #58a8cc;
  text-decoration: underline;
}
</style>
