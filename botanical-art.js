/**
 * Museum Herbarium Botanical Plate SVG Renderer
 * Produces crisp, palette-accurate botanical illustrations for every shapeType & specimen.
 */

window.BotanicalArt = (function () {
  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderShape(shapeType, colors) {
    const c1 = colors[0] || '#2D6A4F';
    const c2 = colors[1] || '#52B788';
    const c3 = colors[2] || '#D47706';

    switch (shapeType) {
      case 'tree':
        return `
          <ellipse cx="120" cy="176" rx="46" ry="7" fill="rgba(20,40,29,0.08)"/>
          <path d="M113 175 L116 112 L124 112 L127 175 Z" fill="#5C4033"/>
          <path d="M118 132 L96 108 M122 126 L142 106" stroke="#5C4033" stroke-width="4" stroke-linecap="round"/>
          <circle cx="92" cy="92" r="28" fill="${c1}" opacity="0.92"/>
          <circle cx="146" cy="94" r="26" fill="${c2}" opacity="0.9"/>
          <circle cx="120" cy="70" r="34" fill="${c1}"/>
          <circle cx="116" cy="64" r="22" fill="${c2}" opacity="0.55"/>
          <circle cx="104" cy="88" r="5" fill="${c3}" opacity="0.85"/>
          <circle cx="136" cy="78" r="4.5" fill="${c3}" opacity="0.85"/>
        `;

      case 'palm':
        return `
          <ellipse cx="120" cy="176" rx="40" ry="7" fill="rgba(20,40,29,0.08)"/>
          <path d="M116 176 Q124 128 118 82 L125 82 Q132 128 125 176 Z" fill="#7A5C3E"/>
          <path d="M120 82 Q78 58 58 84 Q88 74 120 82 Z" fill="${c1}"/>
          <path d="M120 82 Q162 58 182 84 Q152 74 120 82 Z" fill="${c1}"/>
          <path d="M120 82 Q82 38 72 52 Q98 62 120 82 Z" fill="${c2}"/>
          <path d="M120 82 Q158 38 168 52 Q142 62 120 82 Z" fill="${c2}"/>
          <path d="M120 82 Q120 34 116 42 Q122 58 120 82 Z" fill="${c1}"/>
          <circle cx="114" cy="92" r="5" fill="${c3}"/>
          <circle cx="125" cy="94" r="5" fill="${c3}"/>
          <circle cx="119" cy="100" r="4.5" fill="${c3}"/>
        `;

      case 'shrub':
      case 'herb':
        return `
          <ellipse cx="120" cy="175" rx="48" ry="7" fill="rgba(20,40,29,0.08)"/>
          <path d="M120 173 L120 112 M120 148 L92 124 M120 142 L148 120" stroke="#4F5D2F" stroke-width="3.5" stroke-linecap="round"/>
          <ellipse cx="88" cy="118" rx="22" ry="15" transform="rotate(-25 88 118)" fill="${c1}"/>
          <ellipse cx="152" cy="116" rx="22" ry="15" transform="rotate(25 152 116)" fill="${c2}"/>
          <ellipse cx="104" cy="92" rx="20" ry="26" transform="rotate(-15 104 92)" fill="${c2}"/>
          <ellipse cx="136" cy="92" rx="20" ry="26" transform="rotate(15 136 92)" fill="${c1}"/>
          <ellipse cx="120" cy="78" rx="18" ry="24" fill="${c1}"/>
          <circle cx="105" cy="82" r="5" fill="${c3}"/>
          <circle cx="135" cy="86" r="5" fill="${c3}"/>
          <circle cx="120" cy="64" r="5.5" fill="${c3}"/>
        `;

      case 'climber':
        return `
          <path d="M78 175 Q100 135 122 115 Q148 92 118 66 Q94 45 130 34" fill="none" stroke="#3A5A40" stroke-width="4" stroke-linecap="round"/>
          <path d="M100 138 C72 132, 62 104, 90 100 C106 98, 108 124, 100 138 Z" fill="${c1}"/>
          <path d="M126 112 C156 106, 166 78, 138 74 C122 72, 118 98, 126 112 Z" fill="${c2}"/>
          <path d="M114 70 C84 64, 78 38, 106 36 C122 36, 122 56, 114 70 Z" fill="${c1}"/>
          <circle cx="144" cy="56" r="10" fill="${c3}" opacity="0.9"/>
          <circle cx="82" cy="84" r="8" fill="${c3}" opacity="0.85"/>
        `;

      case 'grass':
        return `
          <ellipse cx="120" cy="175" rx="44" ry="7" fill="rgba(20,40,29,0.08)"/>
          <path d="M115 174 Q92 112 68 58 Q96 102 120 174 Z" fill="${c1}"/>
          <path d="M122 174 Q146 112 172 60 Q144 104 125 174 Z" fill="${c2}"/>
          <path d="M118 174 Q106 96 96 38 Q116 98 122 174 Z" fill="${c2}"/>
          <path d="M122 174 Q134 96 146 42 Q126 98 124 174 Z" fill="${c1}"/>
          <path d="M120 174 L120 34" stroke="${c1}" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="120" cy="135" rx="8" ry="2.2" fill="${c3}" opacity="0.7"/>
          <ellipse cx="120" cy="95" rx="7" ry="2.2" fill="${c3}" opacity="0.7"/>
        `;

      case 'fern':
        return `
          <ellipse cx="120" cy="175" rx="42" ry="7" fill="rgba(20,40,29,0.08)"/>
          <path d="M120 174 Q112 110 82 54" fill="none" stroke="${c1}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M120 174 Q128 106 158 56" fill="none" stroke="${c2}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M120 174 Q120 104 120 40" fill="none" stroke="${c1}" stroke-width="4" stroke-linecap="round"/>
          ${[62, 78, 94, 110, 126, 142].map((y, i) => {
            const w = 12 + i * 3;
            return `<ellipse cx="${120 - w}" cy="${y}" rx="${w * 0.7}" ry="4.5" transform="rotate(-15 ${120 - w} ${y})" fill="${c2}" opacity="0.9"/>
                    <ellipse cx="${120 + w}" cy="${y}" rx="${w * 0.7}" ry="4.5" transform="rotate(15 ${120 + w} ${y})" fill="${c1}" opacity="0.9"/>`;
          }).join('')}
        `;

      case 'succulent':
        return `
          <ellipse cx="120" cy="174" rx="46" ry="7" fill="rgba(20,40,29,0.08)"/>
          <path d="M120 168 C94 140 72 96 74 68 C96 86 112 126 120 168 Z" fill="${c2}"/>
          <path d="M120 168 C146 140 168 96 166 68 C144 86 128 126 120 168 Z" fill="${c2}"/>
          <path d="M120 168 C102 126 94 74 102 44 C116 74 120 120 120 168 Z" fill="${c1}"/>
          <path d="M120 168 C138 126 146 74 138 44 C124 74 120 120 120 168 Z" fill="${c1}"/>
          <path d="M120 168 C110 118 112 62 120 32 C128 62 130 118 120 168 Z" fill="${c2}"/>
          <path d="M120 168 C110 118 112 62 120 32" fill="none" stroke="${c3}" stroke-width="2" opacity="0.65"/>
        `;

      case 'cactus':
        return `
          <ellipse cx="120" cy="175" rx="40" ry="7" fill="rgba(20,40,29,0.08)"/>
          <ellipse cx="120" cy="142" rx="22" ry="30" fill="${c1}"/>
          <ellipse cx="94" cy="100" rx="18" ry="25" transform="rotate(-20 94 100)" fill="${c2}"/>
          <ellipse cx="144" cy="96" rx="18" ry="25" transform="rotate(20 144 96)" fill="${c1}"/>
          <circle cx="90" cy="72" r="8" fill="${c3}"/>
          <circle cx="146" cy="68" r="9" fill="${c3}"/>
          <circle cx="114" cy="136" r="1.6" fill="#FAF8F5"/><circle cx="126" cy="146" r="1.6" fill="#FAF8F5"/>
          <circle cx="92" cy="98" r="1.5" fill="#FAF8F5"/><circle cx="146" cy="94" r="1.5" fill="#FAF8F5"/>
        `;

      case 'aquatic':
        return `
          <ellipse cx="120" cy="146" rx="74" ry="18" fill="#BCE0D4" opacity="0.55"/>
          <ellipse cx="92" cy="140" rx="34" ry="13" fill="${c1}"/>
          <ellipse cx="146" cy="144" rx="28" ry="11" fill="#2D6A4F"/>
          <path d="M116 138 Q120 100 124 78" stroke="#3A5A40" stroke-width="4" fill="none"/>
          <ellipse cx="122" cy="72" rx="12" ry="22" fill="${c2}"/>
          <ellipse cx="110" cy="78" rx="9" ry="18" transform="rotate(-22 110 78)" fill="${c3}"/>
          <ellipse cx="134" cy="78" rx="9" ry="18" transform="rotate(22 134 78)" fill="${c3}"/>
        `;

      case 'flower-rose':
        return `
          <path d="M120 176 L120 104" stroke="#2D6A4F" stroke-width="4.5" stroke-linecap="round"/>
          <ellipse cx="98" cy="142" rx="18" ry="9" transform="rotate(-25 98 142)" fill="#2D6A4F"/>
          <ellipse cx="142" cy="134" rx="18" ry="9" transform="rotate(25 142 134)" fill="#3A7D44"/>
          <circle cx="120" cy="78" r="36" fill="${c2}" opacity="0.88"/>
          <circle cx="104" cy="76" r="24" fill="${c1}" opacity="0.9"/>
          <circle cx="136" cy="76" r="24" fill="${c1}" opacity="0.9"/>
          <circle cx="120" cy="64" r="22" fill="${c2}"/>
          <circle cx="120" cy="80" r="16" fill="${c1}"/>
          <path d="M110 78 Q120 66 130 78 Q120 90 110 78 Z" fill="${c2}" opacity="0.85"/>
          <circle cx="120" cy="78" r="5" fill="#FACC15"/>
        `;

      case 'flower-lotus':
        return `
          <ellipse cx="120" cy="156" rx="70" ry="14" fill="#99F6E4" opacity="0.45"/>
          <ellipse cx="120" cy="152" rx="54" ry="11" fill="#2D6A4F"/>
          <path d="M120 148 L120 105" stroke="#2D6A4F" stroke-width="4"/>
          <path d="M120 108 C88 104 68 74 78 58 C96 70 112 88 120 108 Z" fill="${c2}"/>
          <path d="M120 108 C152 104 172 74 162 58 C144 70 128 88 120 108 Z" fill="${c2}"/>
          <path d="M120 108 C96 92 90 58 102 42 C114 62 118 84 120 108 Z" fill="${c1}"/>
          <path d="M120 108 C144 92 150 58 138 42 C126 62 122 84 120 108 Z" fill="${c1}"/>
          <path d="M120 108 C108 78 110 48 120 34 C130 48 132 78 120 108 Z" fill="${c2}"/>
          <ellipse cx="120" cy="82" rx="9" ry="6" fill="${c3}"/>
        `;

      case 'flower-sun':
      case 'flower-pom':
        return `
          <path d="M120 176 L120 102" stroke="#3F6212" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="96" cy="144" rx="20" ry="10" transform="rotate(-25 96 144)" fill="#3F6212"/>
          ${Array.from({ length: 14 }, (_, i) => {
            const ang = (i * 360) / 14;
            return `<ellipse cx="120" cy="52" rx="8" ry="24" transform="rotate(${ang} 120 82)" fill="${i % 2 === 0 ? c1 : c2}"/>`;
          }).join('')}
          <circle cx="120" cy="82" r="20" fill="${shapeType === 'flower-pom' ? c2 : c3}"/>
          <circle cx="120" cy="82" r="11" fill="${shapeType === 'flower-pom' ? c1 : '#422006'}" opacity="0.75"/>
        `;

      case 'flower-cup':
        return `
          <path d="M120 176 L120 112" stroke="#2D6A4F" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M120 165 Q92 135 88 94 Q106 122 120 165 Z" fill="#3A7D44"/>
          <path d="M120 165 Q148 135 152 94 Q134 122 120 165 Z" fill="#2D6A4F"/>
          <path d="M92 60 C88 98 102 114 120 114 C138 114 152 98 148 60 C138 72 130 62 120 52 C110 62 102 72 92 60 Z" fill="${c1}"/>
          <path d="M104 54 C104 88 110 108 120 108 C130 108 136 88 136 54 C128 66 124 62 120 46 C116 62 112 66 104 54 Z" fill="${c2}"/>
        `;

      case 'flower-star':
      case 'flower-orchid':
        return `
          <path d="M120 176 L120 106" stroke="#2D6A4F" stroke-width="4" stroke-linecap="round"/>
          <ellipse cx="96" cy="146" rx="18" ry="8" transform="rotate(-20 96 146)" fill="#2D6A4F"/>
          ${[0, 72, 144, 216, 288].map((ang, i) => `
            <ellipse cx="120" cy="54" rx="13" ry="26" transform="rotate(${ang} 120 82)" fill="${i % 2 === 0 ? c1 : c2}" opacity="0.92"/>
          `).join('')}
          <circle cx="120" cy="82" r="11" fill="${c3}"/>
          <circle cx="120" cy="82" r="5" fill="#FFFBEB"/>
        `;

      case 'veg-leafy':
        return `
          <ellipse cx="120" cy="175" rx="42" ry="6" fill="rgba(20,40,29,0.08)"/>
          <path d="M120 166 C88 148 68 92 84 56 C100 66 112 96 120 166 Z" fill="${c2}"/>
          <path d="M120 166 C152 148 172 92 156 56 C140 66 128 96 120 166 Z" fill="${c2}"/>
          <path d="M120 168 C94 128 94 64 120 36 C146 64 146 128 120 168 Z" fill="${c1}"/>
          <path d="M120 166 L120 48 M120 120 L104 96 M120 105 L136 82" stroke="#D8F3DC" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
        `;

      case 'veg-tomato':
        return `
          <ellipse cx="120" cy="166" rx="44" ry="8" fill="rgba(20,40,29,0.1)"/>
          <circle cx="120" cy="112" r="46" fill="${c1}"/>
          <ellipse cx="102" cy="96" rx="14" ry="9" transform="rotate(-25 102 96)" fill="${c2}" opacity="0.5"/>
          <path d="M120 68 L104 54 L116 64 L120 46 L124 64 L138 54 L122 68 L138 74 L120 70 L102 74 Z" fill="${c3}"/>
        `;

      case 'veg-eggplant':
        return `
          <ellipse cx="120" cy="170" rx="38" ry="7" fill="rgba(20,40,29,0.1)"/>
          <path d="M114 62 C98 76 86 126 96 150 C106 168 134 168 144 150 C154 126 142 76 126 62 Z" fill="${c1}"/>
          <path d="M108 86 C100 114 102 138 110 148" stroke="${c2}" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.45"/>
          <path d="M102 68 C108 54 114 48 120 40 C126 48 132 54 138 68 C128 64 112 64 102 68 Z" fill="${c3}"/>
        `;

      case 'veg-pod':
        return `
          <path d="M98 46 Q78 106 118 164 Q132 132 114 54 Z" fill="${c1}" stroke="${c2}" stroke-width="2"/>
          <path d="M134 56 Q156 112 130 166 Q118 136 126 60 Z" fill="${c2}" stroke="${c1}" stroke-width="2"/>
          <circle cx="110" cy="94" r="5" fill="#D9F99D" opacity="0.8"/>
          <circle cx="112" cy="112" r="5" fill="#D9F99D" opacity="0.8"/>
          <circle cx="115" cy="130" r="5" fill="#D9F99D" opacity="0.8"/>
        `;

      case 'veg-stem':
        return `
          <ellipse cx="120" cy="174" rx="40" ry="6" fill="rgba(20,40,29,0.08)"/>
          <rect x="94" y="68" width="12" height="100" rx="6" fill="${c1}"/>
          <rect x="114" y="50" width="12" height="118" rx="6" fill="${c2}"/>
          <rect x="134" y="76" width="12" height="92" rx="6" fill="${c1}"/>
          <path d="M94 68 L100 56 L106 68 M114 50 L120 38 L126 50 M134 76 L140 64 L146 76" fill="${c3}"/>
        `;

      case 'veg-broccoli':
        return `
          <ellipse cx="120" cy="174" rx="38" ry="6" fill="rgba(20,40,29,0.08)"/>
          <path d="M108 170 L102 112 L138 112 L132 170 Z" fill="#A3B18A"/>
          <circle cx="92" cy="92" r="24" fill="${c1}"/>
          <circle cx="148" cy="92" r="24" fill="${c2}"/>
          <circle cx="120" cy="76" r="28" fill="${c1}"/>
          <circle cx="106" cy="102" r="18" fill="${c2}"/>
          <circle cx="134" cy="102" r="18" fill="${c1}"/>
        `;

      case 'veg-root':
        return `
          <path d="M120 66 Q96 42 84 48 M120 66 Q120 36 120 32 M120 66 Q144 42 156 48" stroke="${c3}" stroke-width="4" stroke-linecap="round" fill="none"/>
          <path d="M96 66 C94 106 108 148 120 174 C132 148 146 106 144 66 Z" fill="${c1}"/>
          <path d="M106 86 L124 86 M110 112 L130 112" stroke="${c2}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
        `;

      case 'veg-tuber':
        return `
          <ellipse cx="120" cy="166" rx="52" ry="8" fill="rgba(20,40,29,0.08)"/>
          <path d="M68 116 C64 84 96 68 134 74 C168 80 180 106 168 134 C156 156 96 158 76 138 C70 132 70 124 68 116 Z" fill="${c1}"/>
          <ellipse cx="110" cy="98" rx="18" ry="9" fill="${c2}" opacity="0.45"/>
          <circle cx="96" cy="120" r="2.5" fill="#5C4033"/>
          <circle cx="142" cy="104" r="2.5" fill="#5C4033"/>
          <circle cx="126" cy="134" r="2.5" fill="#5C4033"/>
        `;

      case 'veg-bulb':
        return `
          <path d="M120 62 L114 34 M120 62 L120 28 M120 62 L126 34" stroke="${c3}" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M120 58 C94 82 74 106 76 134 C78 158 100 168 120 168 C140 168 162 158 164 134 C166 106 146 82 120 58 Z" fill="${c1}"/>
          <path d="M120 62 C104 90 96 118 102 158" stroke="${c2}" stroke-width="2.5" fill="none" opacity="0.65"/>
          <path d="M120 62 C136 90 144 118 138 158" stroke="${c2}" stroke-width="2.5" fill="none" opacity="0.65"/>
        `;

      case 'veg-corn':
        return `
          <path d="M98 166 Q76 118 96 62 L106 166 Z" fill="${c3}"/>
          <path d="M142 166 Q164 118 144 62 L134 166 Z" fill="${c3}"/>
          <ellipse cx="120" cy="106" rx="22" ry="52" fill="${c1}"/>
          ${[74, 90, 106, 122, 138].map((y) => `
            <circle cx="110" cy="${y}" r="4.5" fill="${c2}"/>
            <circle cx="120" cy="${y}" r="4.5" fill="${c2}"/>
            <circle cx="130" cy="${y}" r="4.5" fill="${c2}"/>
          `).join('')}
        `;

      case 'fruit-mango':
        return `
          <path d="M122 52 L128 34" stroke="#5C4033" stroke-width="4" stroke-linecap="round"/>
          <ellipse cx="144" cy="46" rx="18" ry="7" transform="rotate(-18 144 46)" fill="#2D6A4F"/>
          <path d="M122 52 C88 52 74 90 84 128 C94 158 124 168 144 154 C160 142 156 112 146 86 C140 68 134 52 122 52 Z" fill="${c1}"/>
          <ellipse cx="106" cy="96" rx="16" ry="28" transform="rotate(-12 106 96)" fill="${c2}" opacity="0.6"/>
          <ellipse cx="132" cy="126" rx="12" ry="18" fill="${c3}" opacity="0.45"/>
        `;

      case 'fruit-papaya':
        return `
          <ellipse cx="120" cy="110" rx="34" ry="54" fill="${c1}"/>
          <ellipse cx="120" cy="110" rx="20" ry="38" fill="${c2}" opacity="0.65"/>
          <circle cx="114" cy="100" r="3" fill="${c3}"/><circle cx="124" cy="106" r="3" fill="${c3}"/>
          <circle cx="116" cy="116" r="3" fill="${c3}"/><circle cx="125" cy="122" r="3" fill="${c3}"/>
          <circle cx="118" cy="130" r="3" fill="${c3}"/>
        `;

      case 'fruit-banana':
        return `
          <path d="M74 62 Q94 148 164 142 Q126 122 92 54 Z" fill="${c1}"/>
          <path d="M90 52 Q114 134 174 126 Q138 106 106 46 Z" fill="${c2}"/>
          <rect x="82" y="42" width="16" height="14" rx="4" transform="rotate(-25 90 49)" fill="${c3}"/>
        `;

      case 'fruit-melon':
        return `
          <ellipse cx="120" cy="168" rx="50" ry="8" fill="rgba(20,40,29,0.08)"/>
          <ellipse cx="120" cy="112" rx="54" ry="44" fill="${c1}"/>
          <path d="M120 68 Q94 112 120 156 M120 68 Q146 112 120 156 M88 76 Q74 112 88 148 M152 76 Q166 112 152 148" stroke="${c3}" stroke-width="5" fill="none" opacity="0.65"/>
          <path d="M84 128 A42 36 0 0 0 156 128 Z" fill="${c2}"/>
        `;

      case 'fruit-dragon':
        return `
          <ellipse cx="120" cy="114" rx="38" ry="46" fill="${c1}"/>
          <path d="M86 96 L68 78 L92 86 M154 96 L172 78 L148 86 M84 128 L66 118 L88 118 M156 128 L174 118 L152 118 M120 68 L112 42 L128 66" fill="${c2}"/>
          <ellipse cx="120" cy="116" rx="22" ry="30" fill="${c3}"/>
          <circle cx="114" cy="104" r="2" fill="#1F2937"/><circle cx="126" cy="112" r="2" fill="#1F2937"/>
          <circle cx="116" cy="124" r="2" fill="#1F2937"/><circle cx="125" cy="132" r="2" fill="#1F2937"/>
        `;

      case 'fruit-berry':
        return `
          <path d="M120 42 L120 68 M120 56 L98 68 M120 56 L142 68" stroke="#2D6A4F" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="96" cy="96" r="18" fill="${c1}"/>
          <circle cx="144" cy="96" r="18" fill="${c2}"/>
          <circle cx="120" cy="114" r="22" fill="${c1}"/>
          <circle cx="102" cy="134" r="16" fill="${c2}"/>
          <circle cx="138" cy="134" r="16" fill="${c1}"/>
          <circle cx="112" cy="108" r="4" fill="#FFFBEB" opacity="0.45"/>
        `;

      case 'fruit-citrus':
        return `
          <ellipse cx="120" cy="166" rx="42" ry="7" fill="rgba(20,40,29,0.08)"/>
          <circle cx="112" cy="112" r="44" fill="${c1}"/>
          <circle cx="144" cy="126" r="28" fill="${c2}" stroke="#FAF8F5" stroke-width="3"/>
          <path d="M144 102 L144 150 M120 126 L168 126 M127 109 L161 143 M161 109 L127 143" stroke="#FAF8F5" stroke-width="1.8" opacity="0.7"/>
          <ellipse cx="128" cy="64" rx="18" ry="8" transform="rotate(-22 128 64)" fill="${c3}"/>
        `;

      case 'fruit-round':
      default:
        return `
          <ellipse cx="120" cy="168" rx="42" ry="7" fill="rgba(20,40,29,0.08)"/>
          <path d="M120 64 L126 42" stroke="#5C4033" stroke-width="4" stroke-linecap="round"/>
          <ellipse cx="140" cy="52" rx="16" ry="7" transform="rotate(-18 140 52)" fill="#2D6A4F"/>
          <circle cx="120" cy="112" r="46" fill="${c1}"/>
          <ellipse cx="102" cy="96" rx="14" ry="18" transform="rotate(-25 102 96)" fill="${c2}" opacity="0.5"/>
          <circle cx="120" cy="66" r="6" fill="${c3}" opacity="0.8"/>
        `;
    }
  }

  function createPlateSVG(specimen, compact) {
    const colors = specimen.dominantColors || ['#2D6A4F', '#52B788', '#D47706'];
    const bgTint = colors[0] || '#2D6A4F';
    const domainTag = (specimen.domain || 'plant').slice(0, 2).toUpperCase();
    return `
      <svg viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg" class="botanical-plate-svg" role="img" aria-label="${esc(specimen.commonName)} botanical illustration">
        <defs>
          <radialGradient id="grad-${esc(specimen.id)}" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stop-color="${bgTint}" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#FAF8F5" stop-opacity="0.02"/>
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="240" height="200" fill="#FAF7F2"/>
        <rect x="8" y="8" width="224" height="184" rx="8" fill="url(#grad-${esc(specimen.id)})" stroke="rgba(20,40,29,0.12)" stroke-width="1"/>
        <circle cx="120" cy="102" r="66" fill="none" stroke="rgba(20,40,29,0.06)" stroke-dasharray="3 4"/>
        ${renderShape(specimen.shapeType, colors)}
        ${compact ? '' : `
          <text x="18" y="26" font-family="JetBrains Mono, monospace" font-size="9" fill="rgba(20,40,29,0.5)" letter-spacing="1.2">${domainTag} • ${esc(specimen.id.toUpperCase())}</text>
          <text x="222" y="182" text-anchor="end" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="9.5" fill="rgba(20,40,29,0.55)">${esc(specimen.scientificName)}</text>
        `}
      </svg>
    `;
  }

  return {
    createPlateSVG: createPlateSVG
  };
})();
