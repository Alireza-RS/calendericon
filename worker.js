// Calendar icon SVG worker
// Timezone: change if needed (e.g. "Europe/Madrid")
const TIMEZONE = "Europe/London";

export default {
  async fetch(request, env, ctx) {
    const now = new Date();

    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: TIMEZONE,
      weekday: "long",
      month: "short",
      day: "numeric",
    }).formatToParts(now);

    const get = (type) => parts.find((p) => p.type === type)?.value || "";

    let month = get("month").toUpperCase(); // "NOV"
    const day = get("day");                 // "18"
    const weekday = get("weekday");         // "Tuesday"

    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      @font-face {
        font-family: "Literata";
        src: url("https://raw.githubusercontent.com/MiserMagus/calendericon/main/Literata/Literata-Regular.ttf");
        font-weight: 400;
      }
      
      @font-face {
        font-family: "Literata";
        src: url("https://raw.githubusercontent.com/MiserMagus/calendericon/main/Literata/Literata-Medium.ttf");
        font-weight: 500;
      }
      
      @font-face {
        font-family: "Literata";
        src: url("https://raw.githubusercontent.com/MiserMagus/calendericon/main/Literata/Literata-SemiBold.ttf");
        font-weight: 600;
      }
      
      @font-face {
        font-family: "Literata";
        src: url("https://raw.githubusercontent.com/MiserMagus/calendericon/main/Literata/Literata-Bold.ttf");
        font-weight: 700;
      }

      /* Header strip background (warm espresso) */
      .header-bg { fill: #5A4B41; }
    
      /* Main body background (cream) */
      .body-bg   { fill: #EDE3D2; }
    
      /* Month text (cream against the dark header) */
      .month-text {
        fill: #EDE3D2;
        font-family: "Literata";
        font-weight: 700;
        font-size: 41px;
      }
    
      /* Day number (deep roasted-black brown) — extremely high contrast */
      .day-text {
        fill: #0E0A07;
        font-family: "Literata";
        font-weight: 700;
        font-size: 122px;
      }

    
      /* Weekday text (dark warm espresso) */
      .weekday-text {
        fill: #3A2F28;
        font-family: "Literata";
        font-weight: 600;
        font-size: 36px;
      }

    
      /* Accent dots (warm bronze) */
      .dot {
        fill: #B38A5F;
      }
    </style>

  </defs>

  <!-- Card background -->
  <rect x="8" y="8" width="240" height="240" rx="34" ry="34" fill="#d0c6b5" opacity="0.35"/>
  <rect x="16" y="16" width="224" height="224" rx="30" ry="30" class="body-bg"/>

  <!-- Header strip -->
  <rect x="16" y="16" width="224" height="80" rx="30" ry="30" class="header-bg"/>

  <!-- Month -->
  <text x="33" y="68" class="month-text">${month}</text>

  <!-- Dots on right -->
  <circle cx="192" cy="44" r="6" class="dot"/>
  <circle cx="212" cy="44" r="6" class="dot"/>
  <circle cx="192" cy="64" r="6" class="dot"/>
  <circle cx="212" cy="64" r="6" class="dot"/>
  <circle cx="172" cy="44" r="6" class="dot"/>
  <circle cx="172" cy="64" r="6" class="dot"/>

  <!-- Day number -->
  <text x="50%" y="175" class="day-text" text-anchor="middle">${day}</text>


  <!-- Weekday -->
  <text x="38" y="217" class="weekday-text">${weekday}</text>
  
</svg>`;

    return new Response(svg, {
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        // So it updates correctly as the day changes
        "Cache-Control": "no-store, max-age=0",
      },
    });
  },
};
