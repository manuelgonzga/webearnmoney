/**
 * Themed flat-style illustration for each category section, AttaPoll style.
 * The drawing matches the section topic (controller next to gaming, cart next
 * to cashback…) so the background art tells the same story as the content.
 * Rendered in the section margin, alternating sides. Decorative only.
 *
 * Palette shared with ScrollIllustrations:
 *   gold #FFC93D/#E8A820/#FFD966/#B97E10 · green #10B981/#0B8A62/#34D399/#ECFDF5
 *   slate #1F2937 · red #D9463E · blue #4F6BD8 · orange #E8703A
 */

function SurveyBoard() {
  return (
    <svg width="96" viewBox="0 0 100 130" aria-hidden="true">
      {/* clipboard */}
      <rect x="12" y="14" width="76" height="108" rx="10" fill="#E8703A" />
      <rect x="20" y="24" width="60" height="90" rx="6" fill="#FFF7ED" />
      <rect x="36" y="6" width="28" height="16" rx="6" fill="#C55A28" />
      {/* checked rows */}
      <circle cx="30" cy="44" r="6" fill="#10B981" />
      <path d="M27.5 44 L29.5 46 L33 42" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="42" y="41" width="30" height="6" rx="3" fill="#CBD5E1" />
      <circle cx="30" cy="66" r="6" fill="#10B981" />
      <path d="M27.5 66 L29.5 68 L33 64" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="42" y="63" width="30" height="6" rx="3" fill="#CBD5E1" />
      {/* pending row */}
      <circle cx="30" cy="88" r="6" fill="none" stroke="#CBD5E1" strokeWidth="2.5" />
      <rect x="42" y="85" width="22" height="6" rx="3" fill="#E2E8F0" />
      {/* pencil */}
      <g transform="rotate(38 82 96)">
        <rect x="76" y="70" width="12" height="42" rx="3" fill="#FFC93D" />
        <path d="M76 112 L82 124 L88 112 Z" fill="#F2BE9A" />
        <rect x="76" y="66" width="12" height="8" rx="3" fill="#D9463E" />
      </g>
    </svg>
  );
}

function StudyBook() {
  return (
    <svg width="106" viewBox="0 0 115 100" aria-hidden="true">
      {/* open book pages */}
      <path d="M57 26 C46 18 28 16 14 20 L14 82 C28 78 46 80 57 88 Z" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="2.5" />
      <path d="M57 26 C68 18 86 16 100 20 L100 82 C86 78 68 80 57 88 Z" fill="#fff" stroke="#A7F3D0" strokeWidth="2.5" />
      <path d="M57 26 L57 88" stroke="#0B8A62" strokeWidth="3" strokeLinecap="round" />
      {/* text lines on left page */}
      <rect x="22" y="34" width="26" height="4" rx="2" fill="#34D399" />
      <rect x="22" y="44" width="26" height="4" rx="2" fill="#CBD5E1" />
      <rect x="22" y="54" width="20" height="4" rx="2" fill="#CBD5E1" />
      {/* mini bar chart on right page */}
      <rect x="66" y="52" width="6" height="14" rx="1.5" fill="#34D399" />
      <rect x="76" y="44" width="6" height="22" rx="1.5" fill="#10B981" />
      <rect x="86" y="36" width="6" height="30" rx="1.5" fill="#0B8A62" />
      {/* coin above */}
      <circle cx="88" cy="14" r="10" fill="#E8A820" />
      <circle cx="88" cy="14" r="8" fill="#FFC93D" />
      <text x="88" y="18" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
    </svg>
  );
}

function GamePad() {
  return (
    <svg width="110" viewBox="0 0 120 90" aria-hidden="true">
      {/* body */}
      <path d="M30 18 L90 18 C106 18 116 34 114 52 C112 70 104 80 94 78 C86 76 82 66 74 64 L46 64 C38 66 34 76 26 78 C16 80 8 70 6 52 C4 34 14 18 30 18 Z" fill="#4F6BD8" />
      <path d="M30 18 L90 18 C98 18 105 22 109 29 L11 29 C15 22 22 18 30 18 Z" fill="#6D84E0" />
      {/* d-pad */}
      <rect x="26" y="36" width="10" height="26" rx="3" fill="#1F2937" />
      <rect x="18" y="44" width="26" height="10" rx="3" fill="#1F2937" />
      {/* buttons */}
      <circle cx="88" cy="38" r="5.5" fill="#FFC93D" />
      <circle cx="98" cy="48" r="5.5" fill="#10B981" />
      <circle cx="78" cy="48" r="5.5" fill="#D9463E" />
      <circle cx="88" cy="58" r="5.5" fill="#F28CA8" />
      {/* coin popping out */}
      <circle cx="60" cy="10" r="9" fill="#E8A820" />
      <circle cx="60" cy="10" r="7" fill="#FFC93D" />
      <text x="60" y="14" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
    </svg>
  );
}

function WifiRouter() {
  return (
    <svg width="104" viewBox="0 0 110 100" aria-hidden="true">
      {/* signal waves */}
      <path d="M35 34 C40 22 70 22 75 34" stroke="#34D399" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M25 22 C36 4 74 4 85 22" stroke="#A7F3D0" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* router */}
      <rect x="14" y="52" width="82" height="26" rx="9" fill="#1F2937" />
      <circle cx="30" cy="65" r="4" fill="#10B981" />
      <circle cx="44" cy="65" r="4" fill="#34D399" />
      <rect x="58" y="61" width="26" height="8" rx="4" fill="#374151" />
      {/* antenna */}
      <rect x="88" y="30" width="5" height="26" rx="2.5" fill="#1F2937" transform="rotate(14 90 43)" />
      {/* coins under */}
      <circle cx="34" cy="90" r="9" fill="#E8A820" />
      <circle cx="34" cy="90" r="7" fill="#FFC93D" />
      <circle cx="56" cy="92" r="7" fill="#E8A820" />
      <circle cx="56" cy="92" r="5.5" fill="#FFC93D" />
    </svg>
  );
}

function TaskPuzzle() {
  return (
    <svg width="100" viewBox="0 0 110 110" aria-hidden="true">
      {/* task card */}
      <rect x="10" y="16" width="66" height="82" rx="10" fill="#ECFDF5" />
      <rect x="20" y="28" width="36" height="7" rx="3.5" fill="#0B8A62" />
      <rect x="20" y="44" width="46" height="6" rx="3" fill="#A7F3D0" />
      <rect x="20" y="58" width="46" height="6" rx="3" fill="#A7F3D0" />
      <rect x="20" y="72" width="30" height="6" rx="3" fill="#A7F3D0" />
      {/* puzzle piece overlapping */}
      <g transform="rotate(12 82 74)">
        <path d="M62 58 L78 58 C78 52 88 52 88 58 L102 58 L102 72 C108 72 108 82 102 82 L102 96 L62 96 Z" fill="#4F6BD8" />
      </g>
      {/* timer dot */}
      <circle cx="86" cy="26" r="13" fill="#FFC93D" />
      <path d="M86 19 L86 26 L91 29" stroke="#B97E10" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function CashbackBag() {
  return (
    <svg width="100" viewBox="0 0 110 120" aria-hidden="true">
      {/* handles */}
      <path d="M38 34 C38 16 72 16 72 34" stroke="#0B8A62" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* bag */}
      <path d="M20 34 L90 34 L84 112 C83.5 117 79 120 74 120 L36 120 C31 120 26.5 117 26 112 Z" fill="#10B981" />
      <path d="M20 34 L90 34 L88.5 52 L21.5 52 Z" fill="#34D399" />
      {/* percent badge */}
      <circle cx="55" cy="82" r="19" fill="#ECFDF5" />
      <circle cx="48" cy="75" r="4" fill="#0B8A62" />
      <circle cx="62" cy="89" r="4" fill="#0B8A62" />
      <path d="M46 91 L64 73" stroke="#0B8A62" strokeWidth="3.5" strokeLinecap="round" />
      {/* returning coin */}
      <circle cx="92" cy="20" r="10" fill="#E8A820" />
      <circle cx="92" cy="20" r="8" fill="#FFC93D" />
      <path d="M76 10 C80 6 86 4 92 5" stroke="#FFD966" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function FreelanceLaptop() {
  return (
    <svg width="112" viewBox="0 0 120 95" aria-hidden="true">
      {/* screen */}
      <rect x="24" y="8" width="72" height="52" rx="6" fill="#1F2937" />
      <rect x="30" y="14" width="60" height="40" rx="3" fill="#ECFDF5" />
      {/* code bars + coin */}
      <rect x="36" y="22" width="20" height="5" rx="2.5" fill="#10B981" />
      <rect x="36" y="32" width="28" height="5" rx="2.5" fill="#CBD5E1" />
      <rect x="36" y="42" width="16" height="5" rx="2.5" fill="#CBD5E1" />
      <circle cx="77" cy="34" r="10" fill="#E8A820" />
      <circle cx="77" cy="34" r="8" fill="#FFC93D" />
      <text x="77" y="38" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
      {/* base */}
      <path d="M14 62 L106 62 L100 74 C99 77 96 78 93 78 L27 78 C24 78 21 77 20 74 Z" fill="#374151" />
      <rect x="50" y="64" width="20" height="5" rx="2.5" fill="#1F2937" />
      {/* coffee */}
      <rect x="98" y="78" width="14" height="14" rx="3" fill="#E8703A" />
      <path d="M112 81 C117 81 117 89 112 89" stroke="#C55A28" strokeWidth="3" fill="none" />
    </svg>
  );
}

function FintechCard() {
  return (
    <svg width="106" viewBox="0 0 115 95" aria-hidden="true">
      {/* card */}
      <g transform="rotate(-6 57 50)">
        <rect x="12" y="26" width="90" height="56" rx="9" fill="#4F6BD8" />
        <rect x="12" y="38" width="90" height="11" fill="#3B54B8" />
        <rect x="20" y="58" width="26" height="7" rx="3.5" fill="#ECFDF5" />
        <circle cx="86" cy="64" r="7" fill="#FFC93D" opacity="0.9" />
        <circle cx="76" cy="64" r="7" fill="#F28CA8" opacity="0.9" />
      </g>
      {/* floating coins */}
      <circle cx="88" cy="16" r="10" fill="#E8A820" />
      <circle cx="88" cy="16" r="8" fill="#FFC93D" />
      <text x="88" y="20" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
      <circle cx="66" cy="8" r="6.5" fill="#E8A820" />
      <circle cx="66" cy="8" r="5" fill="#FFC93D" />
    </svg>
  );
}

function BrowserTest() {
  return (
    <svg width="108" viewBox="0 0 115 100" aria-hidden="true">
      {/* browser window */}
      <rect x="8" y="10" width="86" height="66" rx="8" fill="#ECFDF5" />
      <rect x="8" y="10" width="86" height="16" rx="8" fill="#1F2937" />
      <rect x="8" y="20" width="86" height="6" fill="#1F2937" />
      <circle cx="18" cy="18" r="2.5" fill="#D9463E" />
      <circle cx="26" cy="18" r="2.5" fill="#FFC93D" />
      <circle cx="34" cy="18" r="2.5" fill="#10B981" />
      {/* search bar + results */}
      <rect x="16" y="32" width="52" height="8" rx="4" fill="#fff" stroke="#CBD5E1" strokeWidth="1.5" />
      <rect x="16" y="48" width="44" height="5" rx="2.5" fill="#34D399" />
      <rect x="16" y="58" width="52" height="4" rx="2" fill="#CBD5E1" />
      <rect x="16" y="66" width="36" height="4" rx="2" fill="#CBD5E1" />
      {/* magnifier */}
      <circle cx="86" cy="66" r="16" fill="none" stroke="#E8703A" strokeWidth="6" />
      <rect x="96" y="78" width="8" height="20" rx="4" fill="#E8703A" transform="rotate(-45 100 88)" />
      {/* cursor */}
      <path d="M62 38 L74 50 L67 51 L70 58 L66 60 L63 52 L58 56 Z" fill="#1F2937" />
    </svg>
  );
}

/* ── Secondary art per category ── */

function RatingBubble() {
  return (
    <svg width="104" viewBox="0 0 115 95" aria-hidden="true">
      {/* main speech bubble with stars */}
      <path d="M12 14 C12 8 17 4 23 4 L92 4 C98 4 103 8 103 14 L103 46 C103 52 98 56 92 56 L44 56 L28 72 L30 56 L23 56 C17 56 12 52 12 46 Z" fill="#fff" stroke="#E2E8F0" strokeWidth="2" />
      {[34, 57, 80].map((cx) => (
        <path
          key={cx}
          d={`M${cx} 18 L${cx + 3.5} 26 L${cx + 12} 27 L${cx + 5.5} 33 L${cx + 7.5} 42 L${cx} 37 L${cx - 7.5} 42 L${cx - 5.5} 33 L${cx - 12} 27 L${cx - 3.5} 26 Z`}
          fill="#FFC93D"
        />
      ))}
      {/* small reply bubble */}
      <circle cx="94" cy="74" r="14" fill="#10B981" />
      <path d="M88 74 L92.5 78.5 L100 70" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InterviewCall() {
  return (
    <svg width="106" viewBox="0 0 115 95" aria-hidden="true">
      {/* video window */}
      <rect x="10" y="10" width="86" height="60" rx="10" fill="#4F6BD8" />
      <rect x="17" y="17" width="72" height="46" rx="6" fill="#ECFDF5" />
      {/* person on call */}
      <circle cx="53" cy="37" r="10" fill="#6D84E0" />
      <path d="M37 58 C37 47 69 47 69 58 Z" fill="#6D84E0" />
      {/* rec dot */}
      <circle cx="81" cy="25" r="3.5" fill="#D9463E" />
      {/* stand */}
      <rect x="47" y="70" width="12" height="10" fill="#374151" />
      <rect x="32" y="80" width="42" height="6" rx="3" fill="#1F2937" />
      {/* coin */}
      <circle cx="93" cy="66" r="9" fill="#E8A820" />
      <circle cx="93" cy="66" r="7" fill="#FFC93D" />
      <text x="93" y="70" textAnchor="middle" fontSize="8" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
    </svg>
  );
}

function Gem() {
  return (
    <svg width="92" viewBox="0 0 100 95" aria-hidden="true">
      {/* faceted gem */}
      <path d="M28 12 L72 12 L92 38 L50 88 L8 38 Z" fill="#8B5CF6" />
      <path d="M28 12 L40 38 L8 38 Z" fill="#A78BFA" />
      <path d="M72 12 L92 38 L60 38 Z" fill="#A78BFA" />
      <path d="M40 38 L50 12 L60 38 Z" fill="#C4B5FD" />
      <path d="M40 38 L50 88 L60 38 Z" fill="#7C3AED" />
      {/* sparkles */}
      <path d="M14 8 C15 12 17 14 21 15 C17 16 15 18 14 22 C13 18 11 16 7 15 C11 14 13 12 14 8" fill="#FFD966" />
      <path d="M88 62 C89 65 90.5 66.5 94 67.5 C90.5 68.5 89 70 88 73 C87 70 85.5 68.5 82 67.5 C85.5 66.5 87 65 88 62" fill="#FFD966" />
    </svg>
  );
}

function CloudSync() {
  return (
    <svg width="106" viewBox="0 0 115 90" aria-hidden="true">
      {/* cloud */}
      <path d="M32 62 C18 62 12 52 14 42 C16 33 24 28 32 29 C34 16 48 8 61 12 C70 15 76 22 77 30 C90 28 100 36 99 47 C98 56 90 62 80 62 Z" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="3" />
      {/* up arrow inside */}
      <path d="M55 50 L55 28" stroke="#10B981" strokeWidth="5" strokeLinecap="round" />
      <path d="M45 38 L55 27 L65 38" stroke="#10B981" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* coin dropping out */}
      <circle cx="90" cy="78" r="10" fill="#E8A820" />
      <circle cx="90" cy="78" r="8" fill="#FFC93D" />
      <text x="90" y="82" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
    </svg>
  );
}

function ClickButton() {
  return (
    <svg width="100" viewBox="0 0 110 95" aria-hidden="true">
      {/* radiating click lines */}
      <path d="M84 30 L92 22" stroke="#FFC93D" strokeWidth="4" strokeLinecap="round" />
      <path d="M88 46 L99 46" stroke="#FFC93D" strokeWidth="4" strokeLinecap="round" />
      <path d="M84 62 L92 70" stroke="#FFC93D" strokeWidth="4" strokeLinecap="round" />
      {/* button */}
      <rect x="8" y="26" width="74" height="40" rx="20" fill="#10B981" />
      <rect x="8" y="26" width="74" height="14" rx="7" fill="#34D399" />
      <text x="45" y="53" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff" fontFamily="system-ui, sans-serif">€</text>
      {/* cursor */}
      <path d="M62 56 L80 74 L70 75.5 L74.5 86 L68.5 88.5 L64 78 L56 84 Z" fill="#1F2937" />
    </svg>
  );
}

function Receipt() {
  return (
    <svg width="90" viewBox="0 0 95 115" aria-hidden="true">
      {/* paper with zigzag bottom */}
      <path d="M16 6 L78 6 L78 96 L70 104 L62 96 L54 104 L46 96 L38 104 L30 96 L22 104 L16 96 Z" fill="#fff" stroke="#E2E8F0" strokeWidth="2" />
      <rect x="26" y="18" width="42" height="6" rx="3" fill="#CBD5E1" />
      <rect x="26" y="32" width="30" height="5" rx="2.5" fill="#E2E8F0" />
      <rect x="26" y="43" width="36" height="5" rx="2.5" fill="#E2E8F0" />
      <rect x="26" y="54" width="26" height="5" rx="2.5" fill="#E2E8F0" />
      {/* % badge */}
      <circle cx="47" cy="76" r="12" fill="#10B981" />
      <circle cx="43" cy="72" r="2.2" fill="#fff" />
      <circle cx="51" cy="80" r="2.2" fill="#fff" />
      <path d="M42 81 L52 71" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      {/* coin beside */}
      <circle cx="82" cy="102" r="10" fill="#E8A820" />
      <circle cx="82" cy="102" r="8" fill="#FFC93D" />
    </svg>
  );
}

function Briefcase() {
  return (
    <svg width="102" viewBox="0 0 110 90" aria-hidden="true">
      {/* handle */}
      <path d="M42 20 C42 10 68 10 68 20" stroke="#0B8A62" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* case */}
      <rect x="10" y="20" width="90" height="62" rx="10" fill="#10B981" />
      <rect x="10" y="20" width="90" height="24" rx="10" fill="#34D399" />
      <rect x="10" y="40" width="90" height="5" fill="#0B8A62" />
      {/* clasp */}
      <rect x="45" y="36" width="20" height="16" rx="5" fill="#FFC93D" />
      <rect x="50" y="42" width="10" height="5" rx="2.5" fill="#E8A820" />
      {/* price tag */}
      <g transform="rotate(14 92 68)">
        <path d="M82 60 L98 60 L104 68 L98 76 L82 76 Z" fill="#F28CA8" />
        <circle cx="97" cy="68" r="2.5" fill="#fff" />
      </g>
    </svg>
  );
}

function PhoneChart() {
  return (
    <svg width="80" viewBox="0 0 85 130" aria-hidden="true">
      <rect x="8" y="4" width="66" height="122" rx="14" fill="#1F2937" />
      <rect x="14" y="12" width="54" height="106" rx="8" fill="#ECFDF5" />
      {/* rising line chart */}
      <path d="M22 78 L34 64 L44 70 L60 44" stroke="#10B981" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M52 42 L61 42.5 L59 51" stroke="#10B981" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22" cy="78" r="3.5" fill="#0B8A62" />
      {/* coin at top */}
      <circle cx="41" cy="26" r="9" fill="#E8A820" />
      <circle cx="41" cy="26" r="7" fill="#FFC93D" />
      <text x="41" y="30" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
      {/* bottom bar */}
      <rect x="26" y="98" width="30" height="8" rx="4" fill="#D1FAE5" />
    </svg>
  );
}

function DartTarget() {
  return (
    <svg width="98" viewBox="0 0 105 100" aria-hidden="true">
      {/* board */}
      <circle cx="50" cy="52" r="42" fill="#D9463E" />
      <circle cx="50" cy="52" r="32" fill="#fff" />
      <circle cx="50" cy="52" r="22" fill="#D9463E" />
      <circle cx="50" cy="52" r="12" fill="#fff" />
      <circle cx="50" cy="52" r="6" fill="#FFC93D" />
      {/* dart */}
      <path d="M50 52 L86 16" stroke="#1F2937" strokeWidth="4" strokeLinecap="round" />
      <path d="M82 8 L94 20 L86 22 L80 16 Z" fill="#4F6BD8" />
    </svg>
  );
}

function AiRobot() {
  return (
    <svg width="98" viewBox="0 0 100 120" aria-hidden="true">
      {/* antenna */}
      <circle cx="50" cy="10" r="7" fill="#FFC93D" />
      <rect x="47" y="15" width="6" height="13" rx="3" fill="#3B54B8" />
      {/* head */}
      <rect x="14" y="26" width="72" height="60" rx="18" fill="#4F6BD8" />
      <rect x="4" y="46" width="10" height="22" rx="5" fill="#3B54B8" />
      <rect x="86" y="46" width="10" height="22" rx="5" fill="#3B54B8" />
      {/* screen face */}
      <rect x="24" y="36" width="52" height="40" rx="12" fill="#ECFDF5" />
      <circle cx="39" cy="52" r="6" fill="#10B981" />
      <circle cx="61" cy="52" r="6" fill="#10B981" />
      <path d="M39 65 Q50 72 61 65" stroke="#0B8A62" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      {/* neck + shoulders */}
      <rect x="42" y="86" width="16" height="9" fill="#3B54B8" />
      <path d="M22 120 C22 103 34 95 50 95 C66 95 78 103 78 120 Z" fill="#10B981" />
      {/* sparkle */}
      <path d="M90 20 C91 24 93 26 97 27 C93 28 91 30 90 34 C89 30 87 28 83 27 C87 26 89 24 90 20" fill="#FFD966" />
    </svg>
  );
}

function AiRanking() {
  return (
    <svg width="100" viewBox="0 0 112 100" aria-hidden="true">
      {/* rejected answer */}
      <g transform="rotate(-5 55 32)">
        <rect x="14" y="8" width="82" height="34" rx="9" fill="#E2E8F0" />
        <rect x="24" y="18" width="42" height="5" rx="2.5" fill="#94A3B8" />
        <rect x="24" y="28" width="30" height="5" rx="2.5" fill="#CBD5E1" />
      </g>
      {/* chosen answer */}
      <g transform="rotate(4 55 72)">
        <rect x="14" y="52" width="82" height="34" rx="9" fill="#10B981" />
        <rect x="24" y="62" width="40" height="5" rx="2.5" fill="#ECFDF5" />
        <rect x="24" y="72" width="28" height="5" rx="2.5" fill="#A7F3D0" />
        <circle cx="80" cy="69" r="9" fill="#ECFDF5" />
        <path d="M76 69 L79 72 L84.5 65.5" stroke="#0B8A62" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* sparkle */}
      <path d="M103 30 C104 34 105.5 36 109 37 C105.5 38 104 40 103 44 C102 40 100.5 38 97 37 C100.5 36 102 34 103 30" fill="#FFD966" />
    </svg>
  );
}

function TutorHeadset() {
  return (
    <svg width="98" viewBox="0 0 100 118" aria-hidden="true">
      {/* headset band */}
      <path d="M20 46 C20 20 80 20 80 46" stroke="#1F2937" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* head */}
      <circle cx="50" cy="58" r="30" fill="#F2BE9A" />
      {/* eyes */}
      <circle cx="41" cy="58" r="3" fill="#1F2937" />
      <circle cx="59" cy="58" r="3" fill="#1F2937" />
      {/* smile */}
      <path d="M40 68 Q50 76 60 68" stroke="#1F2937" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* ear cups */}
      <circle cx="20" cy="58" r="9" fill="#4F6BD8" />
      <circle cx="80" cy="58" r="9" fill="#4F6BD8" />
      {/* mic boom */}
      <path d="M78 62 C86 66 88 76 80 80" stroke="#1F2937" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="80" cy="80" r="5" fill="#10B981" />
      {/* coin */}
      <circle cx="18" cy="18" r="10" fill="#E8A820" />
      <circle cx="18" cy="18" r="8" fill="#FFC93D" />
      <text x="18" y="22" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">€</text>
    </svg>
  );
}

function LanguageBubbles() {
  return (
    <svg width="104" viewBox="0 0 115 95" aria-hidden="true">
      {/* back bubble */}
      <path d="M50 8 L100 8 C106 8 111 13 111 19 L111 42 C111 48 106 53 100 53 L86 53 L86 66 L74 53 L50 53 C44 53 39 48 39 42 L39 19 C39 13 44 8 50 8 Z" fill="#4F6BD8" />
      <text x="75" y="36" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff" fontFamily="system-ui, sans-serif">A</text>
      {/* front bubble */}
      <path d="M15 30 L60 30 C66 30 71 35 71 41 L71 62 C71 68 66 73 60 73 L46 73 L46 86 L34 73 L15 73 C9 73 4 68 4 62 L4 41 C4 35 9 30 15 30 Z" fill="#10B981" />
      <text x="37" y="58" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff" fontFamily="system-ui, sans-serif">文</text>
    </svg>
  );
}

function InvestGrowth() {
  return (
    <svg width="104" viewBox="0 0 115 100" aria-hidden="true">
      {/* chart panel */}
      <rect x="8" y="14" width="88" height="70" rx="10" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="2.5" />
      {/* rising bars */}
      <rect x="20" y="58" width="12" height="18" rx="3" fill="#34D399" />
      <rect x="38" y="48" width="12" height="28" rx="3" fill="#10B981" />
      <rect x="56" y="38" width="12" height="38" rx="3" fill="#0B8A62" />
      <rect x="74" y="28" width="12" height="48" rx="3" fill="#0B8A62" />
      {/* trend arrow */}
      <path d="M18 50 L42 38 L58 44 L88 18" stroke="#4F6BD8" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M76 17 L89 17 L88 30" stroke="#4F6BD8" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* coin stack */}
      <ellipse cx="96" cy="88" rx="13" ry="5" fill="#E8A820" />
      <rect x="83" y="78" width="26" height="10" fill="#FFC93D" />
      <ellipse cx="96" cy="78" rx="13" ry="5" fill="#FFD966" />
      <ellipse cx="96" cy="68" rx="13" ry="5" fill="#E8A820" />
      <rect x="83" y="58" width="26" height="10" fill="#FFC93D" />
      <ellipse cx="96" cy="58" rx="13" ry="5" fill="#FFD966" />
    </svg>
  );
}

function CryptoCoin() {
  return (
    <svg width="96" viewBox="0 0 105 105" aria-hidden="true">
      {/* big coin */}
      <circle cx="50" cy="54" r="40" fill="#E8703A" />
      <circle cx="50" cy="54" r="32" fill="#FFC93D" />
      <circle cx="50" cy="54" r="32" fill="none" stroke="#E8A820" strokeWidth="3" />
      <text x="50" y="68" textAnchor="middle" fontSize="40" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">₿</text>
      {/* shine */}
      <path d="M28 40 C32 30 40 24 50 22" stroke="#FFF7ED" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* sparkles */}
      <path d="M92 12 C93 17 95 19 100 20 C95 21 93 23 92 28 C91 23 89 21 84 20 C89 19 91 17 92 12" fill="#FFD966" />
      <path d="M10 82 C10.8 85 12 86.4 15 87 C12 87.6 10.8 89 10 92 C9.2 89 8 87.6 5 87 C8 86.4 9.2 85 10 82" fill="#FFD966" />
    </svg>
  );
}

function RemoteLaptop() {
  return (
    <svg width="108" viewBox="0 0 120 95" aria-hidden="true">
      {/* screen */}
      <rect x="18" y="8" width="84" height="55" rx="8" fill="#ECFDF5" stroke="#0B8A62" strokeWidth="4" />
      {/* globe */}
      <circle cx="60" cy="36" r="17" fill="#34D399" />
      <ellipse cx="60" cy="36" rx="7" ry="17" fill="none" stroke="#0B8A62" strokeWidth="2.5" />
      <path d="M43 36 H77 M46 27 H74 M46 45 H74" stroke="#0B8A62" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* base */}
      <path d="M6 72 H114 L106 84 H14 Z" fill="#10B981" />
      <rect x="48" y="72" width="24" height="5" rx="2.5" fill="#0B8A62" />
      {/* floating coin */}
      <circle cx="104" cy="16" r="11" fill="#FFC93D" stroke="#E8A820" strokeWidth="2.5" />
      <text x="104" y="21" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">$</text>
    </svg>
  );
}

function HourlyClock() {
  return (
    <svg width="96" viewBox="0 0 105 105" aria-hidden="true">
      {/* clock */}
      <circle cx="48" cy="54" r="38" fill="#4F6BD8" />
      <circle cx="48" cy="54" r="30" fill="#FFFFFF" />
      <path d="M48 54 V34 M48 54 L62 62" stroke="#0B8A62" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="48" cy="54" r="4" fill="#0B8A62" />
      {/* pay tag */}
      <g transform="rotate(10 84 22)">
        <rect x="64" y="10" width="36" height="24" rx="8" fill="#FFC93D" />
        <text x="82" y="28" textAnchor="middle" fontSize="15" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">/h</text>
      </g>
      {/* sparkle */}
      <path d="M12 16 C12.8 19 14 20.4 17 21 C14 21.6 12.8 23 12 26 C11.2 23 10 21.6 7 21 C10 20.4 11.2 19 12 16" fill="#FFD966" />
    </svg>
  );
}

function StorefrontCheck() {
  return (
    <svg width="104" viewBox="0 0 115 95" aria-hidden="true">
      {/* awning */}
      <path d="M8 30 L15 8 H100 L107 30 Z" fill="#10B981" />
      <path d="M8 30 H107 V38 H8 Z" fill="#ECFDF5" stroke="#0B8A62" strokeWidth="3" />
      {/* storefront body */}
      <rect x="14" y="38" width="87" height="48" rx="4" fill="#ECFDF5" stroke="#0B8A62" strokeWidth="4" />
      {/* window */}
      <rect x="24" y="46" width="30" height="26" rx="3" fill="#FFFFFF" stroke="#0B8A62" strokeWidth="2.5" />
      {/* shelf lines inside window */}
      <path d="M24 55 H54 M24 63 H54" stroke="#34D399" strokeWidth="2.5" />
      {/* door */}
      <rect x="64" y="52" width="22" height="34" rx="2" fill="#FFFFFF" stroke="#0B8A62" strokeWidth="2.5" />
      <circle cx="80" cy="69" r="1.6" fill="#0B8A62" />
      {/* checkmark badge */}
      <circle cx="96" cy="20" r="14" fill="#FFC93D" stroke="#E8A820" strokeWidth="2.5" />
      <path d="M90 20 L95 25 L103 15" stroke="#B97E10" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneSnapshot() {
  return (
    <svg width="90" viewBox="0 0 100 105" aria-hidden="true">
      {/* phone */}
      <rect x="22" y="6" width="56" height="92" rx="12" fill="#4F6BD8" />
      <rect x="29" y="16" width="42" height="68" rx="4" fill="#FFFFFF" />
      {/* viewfinder corners */}
      <path d="M35 24 h8 M35 24 v8" stroke="#0B8A62" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M65 24 h-8 M65 24 v8" stroke="#0B8A62" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M35 76 h8 M35 76 v-8" stroke="#0B8A62" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M65 76 h-8 M65 76 v-8" stroke="#0B8A62" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* price tag inside frame */}
      <rect x="40" y="42" width="20" height="14" rx="3" fill="#FFC93D" />
      <text x="50" y="52" textAnchor="middle" fontSize="9" fontWeight="800" fill="#B97E10" fontFamily="system-ui, sans-serif">$</text>
      <circle cx="50" cy="91" r="4" fill="#0B8A62" />
      {/* sparkle */}
      <path d="M14 14 C14.8 17 16 18.4 19 19 C16 19.6 14.8 21 14 24 C13.2 21 12 19.6 9 19 C12 18.4 13.2 17 14 14" fill="#FFD966" />
    </svg>
  );
}

const ART_BY_CATEGORY: Record<string, () => React.ReactNode> = {
  remoteJobs: RemoteLaptop,
  mysteryShopping: StorefrontCheck,
  investing: InvestGrowth,
  aiTraining: AiRobot,
  surveys: SurveyBoard,
  research: StudyBook,
  gaming: GamePad,
  bandwidth: WifiRouter,
  microtasks: TaskPuzzle,
  cashback: CashbackBag,
  freelance: FreelanceLaptop,
  fintech: FintechCard,
  webTesting: BrowserTest,
  languages: TutorHeadset,
};

const SECOND_ART_BY_CATEGORY: Record<string, () => React.ReactNode> = {
  remoteJobs: HourlyClock,
  mysteryShopping: PhoneSnapshot,
  investing: CryptoCoin,
  aiTraining: AiRanking,
  surveys: RatingBubble,
  research: InterviewCall,
  gaming: Gem,
  bandwidth: CloudSync,
  microtasks: ClickButton,
  cashback: Receipt,
  freelance: Briefcase,
  fintech: PhoneChart,
  webTesting: DartTarget,
  languages: LanguageBubbles,
};

export function SectionDoodle({ categoryId, index = 0 }: { categoryId: string; index?: number }) {
  const Art = ART_BY_CATEGORY[categoryId];
  const SecondArt = SECOND_ART_BY_CATEGORY[categoryId];
  if (!Art) return null;
  const side = index % 2 === 0 ? 'right' : 'left';
  const otherSide = side === 'right' ? 'left' : 'right';

  return (
    <>
      <div
        data-doodle
        className={`pointer-events-none absolute top-24 hidden xl:block
          opacity-[0.85] dark:opacity-[0.38]
          ${side === 'right' ? '-right-32 2xl:-right-40' : '-left-32 2xl:-left-40'}`}
        style={{ transform: `rotate(${side === 'right' ? 5 : -5}deg)` }}
        aria-hidden="true"
      >
        <Art />
      </div>
      {SecondArt && (
        <div
          data-doodle
          className={`pointer-events-none absolute bottom-24 hidden xl:block
            opacity-[0.85] dark:opacity-[0.38]
            ${otherSide === 'right' ? '-right-32 2xl:-right-40' : '-left-32 2xl:-left-40'}`}
          style={{ transform: `rotate(${otherSide === 'right' ? -4 : 4}deg)` }}
          aria-hidden="true"
        >
          <SecondArt />
        </div>
      )}
    </>
  );
}
