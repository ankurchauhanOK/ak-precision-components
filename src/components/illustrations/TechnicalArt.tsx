type ArtProps = {
  variant:
    | "shaft"
    | "bushing"
    | "hub"
    | "bracket"
    | "housing"
    | "assembly"
    | "automotive"
    | "industrial"
    | "agricultural"
    | "general"
    | "tooling"
    | "inspection"
    | "caliper"
    | "gauge"
    | "drawing"
    | "final";
  className?: string;
};

const LINE = "#D9D6CC";
const LINE_SOFT = "#8A918A";
const ACCENT = "#86AE8F";

function Defs() {
  return (
    <defs>
      <pattern id="tech-grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E9E6DC" strokeWidth="0.5" opacity="0.07" />
      </pattern>
      <radialGradient id="tech-glow" cx="50%" cy="46%" r="62%">
        <stop offset="0%" stopColor="#3C5A48" stopOpacity="0.4" />
        <stop offset="58%" stopColor="#17251F" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#080B09" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="tech-metal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F5F2E8" stopOpacity="0.11" />
        <stop offset="52%" stopColor="#F5F2E8" stopOpacity="0.02" />
        <stop offset="100%" stopColor="#F5F2E8" stopOpacity="0.07" />
      </linearGradient>
    </defs>
  );
}

function Frame() {
  return (
    <g aria-hidden="true">
      <rect width="800" height="600" fill="#080B09" />
      <rect width="800" height="600" fill="url(#tech-grid)" />
      <rect width="800" height="600" fill="url(#tech-glow)" />
      <g stroke={LINE_SOFT} strokeWidth="0.8" opacity="0.32" fill="none">
        <path d="M24 24h34M24 24v34M776 24h-34M776 24v34M24 576h34M24 576v-34M776 576h-34M776 576v-34" />
      </g>
      <g stroke={ACCENT} strokeWidth="0.8" opacity="0.4" fill="none">
        <path d="M400 42v26M400 532v26M56 300h26M718 300h26" />
        <circle cx="400" cy="55" r="3.5" />
        <circle cx="400" cy="545" r="3.5" />
        <circle cx="69" cy="300" r="3.5" />
        <circle cx="731" cy="300" r="3.5" />
      </g>
    </g>
  );
}

function Cross({ x, y, r = 13 }: { x: number; y: number; r?: number }) {
  return (
    <g stroke={ACCENT} strokeWidth="0.9" fill="none" opacity="0.72">
      <circle cx={x} cy={y} r={r * 0.42} />
      <path d={`M${x - r} ${y}h${r * 2}M${x} ${y - r}v${r * 2}`} />
    </g>
  );
}

function ShaftArt() {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Frame />
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.5" strokeLinejoin="round">
        <path d="M178 268c-18 0-32 15-32 34s14 34 32 34l46 10c22 5 38 21 40 43l4 33c1 11 10 19 21 19h50c12 0 21-9 21-21v-37c0-14 8-27 21-33l72-34c9-4 14-12 14-22V240c0-10-5-18-14-22l-72-34c-13-6-21-19-21-33v-37c0-12-9-21-21-21h-50c-11 0-20 8-21 19l-4 33c-2 22-18 38-40 43z" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.35">
        <ellipse cx="196" cy="302" rx="26" ry="44" />
        <ellipse cx="196" cy="302" rx="10" ry="18" />
        <path d="M314 246c0-34 0-68 0-102M314 358c0 34 0 68 0 102" opacity="0.55" />
        <path d="M429 232c0-23 0-47 0-71M429 372c0 24 0 48 0 72" opacity="0.55" />
        <path d="M343 183l112-16M343 419l112 16" />
        <path d="M455 167l77 28M455 433l77-28" />
        <ellipse cx="532" cy="302" rx="22" ry="38" />
        <ellipse cx="532" cy="302" rx="8" ry="14" />
        <path d="M554 280c14 5 23 12 23 22s-9 17-23 22" />
        <path d="M586 279l30 2M586 323l30-2M616 281c9 4 13 12 13 20s-4 16-13 20" />
        <path d="M205 258c0 29 0 58 0 88" opacity="0.65" />
        <path d="M262 242l0 120M300 234l0 136" opacity="0.4" />
        <path d="M360 256l0 92M397 248l0 108" opacity="0.32" />
      </g>
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.72">
        <path d="M155 355h430" strokeDasharray="4 7" />
        <path d="M196 355v-16M532 355v-16" />
        <path d="M196 347h336" />
        <path d="M196 343l12 4-12 4M532 343l-12 4 12 4" />
        <path d="M213 214h86M213 204v20M299 204v20" opacity="0.55" />
        <path d="M345 170h162M345 160v20M507 160v20" opacity="0.55" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1">
        <path d="M222 227l13 13-13 13-13-13z" opacity="0.7" />
        <path d="M285 221l13 13-13 13-13-13z" opacity="0.7" />
        <circle cx="174" cy="293" r="2.2" fill={LINE} stroke="none" />
        <circle cx="224" cy="311" r="2.2" fill={LINE} stroke="none" />
      </g>
      <g stroke={LINE_SOFT} strokeWidth="0.8" fill="none" opacity="0.32">
        <path d="M120 475l90-38 120 35-90 38z" />
        <path d="M470 166l40-22 60 16-40 23z" />
      </g>
      <Cross x={400} y={302} r={26} />
    </svg>
  );
}

function BushingArt() {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Frame />
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.5">
        <path d="M214 262c-38 0-68 20-68 44s30 44 68 44h288c37 0 66-20 66-44s-29-44-66-44z" />
        <path d="M214 262c-38 0-68 20-68 44s30 44 68 44" fill="none" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.35">
        <ellipse cx="214" cy="306" rx="68" ry="44" />
        <ellipse cx="214" cy="306" rx="32" ry="21" />
        <ellipse cx="214" cy="306" rx="18" ry="11" />
        <path d="M502 262c37 0 66 20 66 44s-29 44-66 44" />
        <ellipse cx="502" cy="306" rx="66" ry="44" />
        <ellipse cx="502" cy="306" rx="27" ry="18" />
        <path d="M146 306h-22M568 306h22" />
        <path d="M300 268v76M360 274v64M420 278v56" opacity="0.35" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.2">
        <path d="M248 267l29-47 32 6-26 47z" />
        <path d="M251 337l29 47 32-6-26-47z" />
        <path d="M300 223c8-5 19-5 27 0M300 353c8 5 19 5 27 0" />
        <ellipse cx="324" cy="234" rx="8" ry="5" />
        <ellipse cx="324" cy="342" rx="8" ry="5" />
        <path d="M316 234h16M324 226v16M316 342h16M324 334v16" stroke={ACCENT} strokeWidth="0.8" />
      </g>
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.7">
        <path d="M120 374h620" strokeDasharray="4 7" />
        <path d="M146 374v-16M568 374v-16" />
        <path d="M146 366h422" />
        <path d="M146 362l12 4-12 4M568 362l-12 4 12 4" />
        <path d="M214 226v-38M502 226v-38" strokeDasharray="3 6" />
        <path d="M192 196h44M480 196h44" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1" opacity="0.55">
        <path d="M232 290h18M232 322h18M468 290h18M468 322h18" />
        <path d="M170 286l-14-14M170 326l-14 14M546 286l14-14M546 326l14 14" />
      </g>
      <g fill="none" stroke={LINE_SOFT} strokeWidth="0.8" opacity="0.3">
        <path d="M568 407l82-33 72 22-82 34z" />
        <path d="M104 433l72-30 62 20-72 30z" />
      </g>
      <Cross x={360} y={306} r={30} />
    </svg>
  );
}

function HubArt() {
  const bolt = (angle: number) => {
    const rad = (angle * Math.PI) / 180;
    return { x: 508 + Math.cos(rad) * 126, y: 294 + Math.sin(rad) * 126 };
  };
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Frame />
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.5">
        <path d="M238 226c-15 0-27 18-27 40v92c0 22 12 40 27 40h96c39 0 73-14 104-41l80-68c12-10 19-26 19-42s-7-32-19-42l-80-68c-31-27-65-41-104-41h-96c-15 0-27 18-27 40z" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.35">
        <ellipse cx="334" cy="306" rx="63" ry="146" />
        <ellipse cx="334" cy="306" rx="34" ry="78" />
        <path d="M471 160c29 0 52 65 52 146s-23 146-52 146" />
        <ellipse cx="510" cy="306" rx="74" ry="152" />
        <ellipse cx="510" cy="306" rx="62" ry="132" />
        <ellipse cx="510" cy="306" rx="37" ry="82" />
        <ellipse cx="510" cy="306" rx="26" ry="58" />
        <path d="M238 226c0 52 0 108 0 160M298 216c0 60 0 120 0 180" opacity="0.4" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.2">
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const p = bolt(a);
          return (
            <g key={a}>
              <circle cx={p.x} cy={p.y} r="12" />
              <circle cx={p.x} cy={p.y} r="6" />
            </g>
          );
        })}
        <circle cx="510" cy="306" r="96" strokeDasharray="5 7" opacity="0.5" />
        <path d="M510 210v-22M510 402v22M414 306h-22M606 306h22" stroke={ACCENT} strokeWidth="0.9" />
      </g>
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.7">
        <path d="M152 474h530" strokeDasharray="4 7" />
        <path d="M238 474v-18M510 474v-18" />
        <path d="M238 466h272" />
        <path d="M238 462l12 4-12 4M510 462l-12 4 12 4" />
        <path d="M291 190l-18-32M729 274l32 14" strokeDasharray="3 6" />
      </g>
      <g fill="none" stroke={LINE_SOFT} strokeWidth="0.8" opacity="0.3">
        <path d="M570 454l92-38 76 22-92 40z" />
        <path d="M150 198l42-16 34 10-42 17z" />
      </g>
      <Cross x={430} y={306} r={28} />
    </svg>
  );
}

function BracketArt() {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Frame />
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.5" strokeLinejoin="round">
        <path d="M194 404l254-74 196 46-254 76z" />
        <path d="M194 404v34l254 46 196-52v-36l-196 46z" />
        <path d="M390 394v-196l196 48v196z" />
        <path d="M390 198l58-34 196 48-58 34z" />
        <path d="M390 198l-196 62 196 48 196-42-196-48z" opacity="0.7" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.25">
        <path d="M194 404l254-74 196 76-254 74z" />
        <path d="M448 330v204M644 406v-208M448 330l-254 74" />
        <path d="M448 534l196-52" />
        <path d="M390 198l58-34 196 48-58 34" />
        <path d="M448 330l196 48" />
        <path d="M448 198l196 48" opacity="0.65" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.1">
        {[
          { x: 304, y: 408 },
          { x: 382, y: 386 },
          { x: 520, y: 430 },
          { x: 600, y: 408 },
        ].map((p, i) => (
          <g key={i}>
            <ellipse cx={p.x} cy={p.y} rx="19" ry="10" transform={`rotate(-16 ${p.x} ${p.y})`} />
            <ellipse cx={p.x} cy={p.y} rx="11" ry="5.5" transform={`rotate(-16 ${p.x} ${p.y})`} />
          </g>
        ))}
        {[
          { x: 486, y: 278 },
          { x: 566, y: 300 },
        ].map((p, i) => (
          <g key={i}>
            <ellipse cx={p.x} cy={p.y} rx="16" ry="24" />
            <ellipse cx={p.x} cy={p.y} rx="9" ry="14" />
          </g>
        ))}
        <path d="M448 330l-40-84 40 22 40 84z" fill="rgba(134,174,143,0.06)" />
        <path d="M390 404l98 22" opacity="0.5" />
        <path d="M392 222l36 9M560 198l40 10" opacity="0.5" />
      </g>
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.72">
        <path d="M176 486h500" strokeDasharray="4 7" />
        <path d="M194 486v-16M648 486v-16" />
        <path d="M194 478h454" />
        <path d="M194 474l12 4-12 4M648 474l-12 4 12 4" />
        <path d="M304 456v42M600 456v42" strokeDasharray="3 6" />
        <path d="M286 484h36M582 484h36" />
        <path d="M444 534v30M644 482v30" strokeDasharray="3 6" />
      </g>
      <g fill="none" stroke={LINE_SOFT} strokeWidth="0.8" opacity="0.32">
        <path d="M120 352l58-22 42 12-58 23z" />
        <path d="M654 454l66-26 44 12-66 27z" />
      </g>
      <Cross x={448} y={330} r={26} />
    </svg>
  );
}

function HousingArt() {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Frame />
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.55" strokeLinejoin="round">
        <path d="M180 226l300-62 146 58-300 66z" />
        <path d="M180 226v248l146 58V284z" />
        <path d="M326 532l300-66V218l-146-54z" />
        <path d="M180 226l146 58 300-66-146-54z" opacity="0.8" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.25">
        <path d="M180 226l300-62 146 58-300 66z" />
        <path d="M180 474l146 58 300-66M326 532V284M180 474V226" />
        <path d="M326 284l300-66" opacity="0.5" />
        <path d="M326 284l-146-58" opacity="0.5" />
        <path d="M186 232l140 52M186 466l140 54" opacity="0.35" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.2">
        <ellipse cx="421" cy="385" rx="102" ry="94" transform="rotate(-12 421 385)" />
        <ellipse cx="421" cy="385" rx="72" ry="66" transform="rotate(-12 421 385)" />
        <ellipse cx="421" cy="385" rx="36" ry="33" transform="rotate(-12 421 385)" strokeDasharray="4 5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
          const rad = (a * Math.PI) / 180;
          return (
            <circle
              key={a}
              cx={421 + Math.cos(rad) * 89}
              cy={385 + Math.sin(rad) * 82}
              r="6"
            />
          );
        })}
        <ellipse cx="539" cy="320" rx="40" ry="34" transform="rotate(-12 539 320)" />
        <ellipse cx="539" cy="320" rx="21" ry="18" transform="rotate(-12 539 320)" />
        <path d="M455 414l70-18M464 439l70-18M472 464l70-18" opacity="0.55" />
        <path d="M356 370l-50 12M366 344l-50 12" opacity="0.4" />
      </g>
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.72">
        <path d="M421 268v-60M421 502v38" strokeDasharray="4 6" />
        <circle cx="421" cy="385" r="14" opacity="0.55" />
        <path d="M310 205l-42-28M574 508l28 30" strokeDasharray="3 6" />
        <path d="M506 264l44-26M531 278l44-26" opacity="0.5" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1" opacity="0.65">
        <path d="M326 532l38-14 34 10M326 532l4-22 34-10" />
        <path d="M632 466l28-8M632 448l28-8M632 430l28-8" opacity="0.45" />
      </g>
      <g fill="none" stroke={LINE_SOFT} strokeWidth="0.8" opacity="0.3">
        <path d="M120 432l84-30 64 18-84 32z" />
        <path d="M570 144l50-18 38 10-50 19z" />
      </g>
      <Cross x={421} y={385} r={26} />
    </svg>
  );
}

function AssemblyArt() {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Frame />
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.55">
        <path d="M130 412l560-146" strokeDasharray="5 8" />
        <path d="M187 396l-20-10M329 356l-20-10M479 314l-20-10M628 272l-20-10" />
      </g>
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.4">
        <path d="M130 368l52-18 56 18-52 20z" />
        <path d="M130 368v44l52 20v-44z" />
        <path d="M182 388l56-20v44l-56 20z" />
        <path d="M128 306l50-18 52 18-52 18z" />
        <path d="M128 306v42l50 18v-42z" />
        <path d="M178 324l52-18v42l-52 18z" />
        <path d="M230 360c-4-22 6-40 28-44s40 6 44 28-6 40-28 44-40-6-44-28z" />
        <ellipse cx="252" cy="352" rx="18" ry="32" transform="rotate(-25 252 352)" />
        <path d="M318 296l54-18 50 16-54 20z" />
        <path d="M318 296v20l50 18v-20z" />
        <path d="M368 314l54-20v20l-54 20z" />
        <ellipse cx="400" cy="284" rx="24" ry="12" transform="rotate(-18 400 284)" />
        <path d="M400 272v-34M400 258l14 8M400 258l-14 8" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.25">
        <path d="M130 368l52 20 56-20M130 412l52 20 56-20M128 306l50 18 52-18M128 348l50 18 52-18" />
        <path d="M182 388v44M178 324v42M230 360c-4-22 6-40 28-44" />
        <path d="M232 336c-6 8-8 18-6 28M258 404c6-8 8-18 6-28" />
        <path d="M318 296l50 18 54-20M318 316l50 18 54-20M368 314v20" />
        <path d="M383 250l34 10M383 236l34 10M383 222l34 10" opacity="0.5" />
        <path d="M258 336l10 4-4 10-10-4z" opacity="0.6" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.2">
        <path d="M494 270l94-26 72 24-94 28z" />
        <path d="M494 270v22l72 28v-24z" />
        <path d="M566 296l94-26v22l-94 28z" />
        <path d="M514 278l36-10 24 8-36 10zM522 298l36-10M584 286l36-10M592 306l36-10" opacity="0.55" />
        <path d="M494 270l150-34 40 34-150 34z" opacity="0.45" />
        <ellipse cx="644" cy="252" rx="12" ry="18" transform="rotate(-18 644 252)" />
      </g>
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.65">
        <path d="M156 476h490" strokeDasharray="4 7" />
        <path d="M156 476v-14M646 476v-14" />
        <path d="M156 468h490" />
        <path d="M156 464l12 4-12 4M646 464l-12 4 12 4" />
      </g>
      <Cross x={400} y={300} r={30} />
    </svg>
  );
}

function RotorArt() {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Frame />
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.5">
        <ellipse cx="350" cy="318" rx="170" ry="164" />
        <path d="M350 154c94 0 170 73 170 164s-76 164-170 164" fill="none" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.35">
        <ellipse cx="350" cy="318" rx="170" ry="164" />
        <ellipse cx="350" cy="318" rx="145" ry="139" opacity="0.65" />
        <ellipse cx="350" cy="318" rx="94" ry="90" />
        <ellipse cx="350" cy="318" rx="52" ry="50" />
        <ellipse cx="350" cy="318" rx="23" ry="22" />
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return (
            <path
              key={i}
              d={`M${350 + Math.cos(a) * 98} ${318 + Math.sin(a) * 94}L${350 + Math.cos(a) * 140} ${318 + Math.sin(a) * 134}`}
              opacity="0.55"
            />
          );
        })}
        {[0, 72, 144, 216, 288].map((a) => {
          const rad = (a * Math.PI) / 180;
          const x = 350 + Math.cos(rad) * 64;
          const y = 318 + Math.sin(rad) * 61;
          return <circle key={a} cx={x} cy={y} r="9" />;
        })}
        <path d="M350 138v360M178 318h344" strokeDasharray="4 6" opacity="0.35" />
      </g>
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.45">
        <path d="M516 208c28-10 58-4 78 16 11 11 16 26 14 41l-14 104c-3 23-22 40-45 40h-16c-14 0-25-11-25-25V233c0-12 3-20 8-25z" />
        <path d="M518 334l66-24v36l-66 24z" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.2">
        <path d="M516 208c28-10 58-4 78 16 11 11 16 26 14 41l-14 104c-3 23-22 40-45 40h-16c-14 0-25-11-25-25V233c0-12 3-20 8-25z" />
        <path d="M518 334l66-24v36l-66 24z" />
        <path d="M525 238l48 18M521 270l52 20M517 302l56 21" opacity="0.5" />
        <path d="M560 240l18 8M552 280l22 10M548 320l24 10" />
      </g>
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.7">
        <path d="M350 500v-40M350 136v-30" strokeDasharray="4 6" />
        <path d="M512 382l-22 22M500 372l24 10" />
        <path d="M180 490h350" strokeDasharray="4 7" />
        <path d="M180 490v-14M530 490v-14" />
        <path d="M180 482h350" />
      </g>
      <Cross x={350} y={318} r={30} />
    </svg>
  );
}

function GearPumpArt() {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Frame />
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.5">
        <path d="M178 256l236-62 208 66-236 64z" />
        <path d="M178 256v156l208 74V322z" />
        <path d="M386 486l236-64V258l-208-64z" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.35">
        <path d="M178 256l236-62 208 66-236 64z" />
        <path d="M178 412l208 74 236-64M386 486V322M178 412V256" />
        <path d="M386 322l236-64M386 322l-208-66" opacity="0.55" />
        <ellipse cx="312" cy="324" rx="66" ry="70" transform="rotate(-10 312 324)" />
        <ellipse cx="430" cy="300" rx="66" ry="70" transform="rotate(-10 430 300)" />
        <circle cx="312" cy="324" r="44" strokeDasharray="4 5" />
        <circle cx="430" cy="300" r="44" strokeDasharray="4 5" />
        <circle cx="312" cy="324" r="15" />
        <circle cx="430" cy="300" r="15" />
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return (
            <path
              key={i}
              d={`M${312 + Math.cos(a) * 44} ${324 + Math.sin(a) * 46}l${Math.cos(a) * 10} ${Math.sin(a) * 10}M${430 + Math.cos(a) * 44} ${300 + Math.sin(a) * 46}l${Math.cos(a) * 10} ${Math.sin(a) * 10}`}
              opacity="0.55"
            />
          );
        })}
        <path d="M254 278l-22-20M488 250l20-22M312 394v26M430 370v26" opacity="0.5" />
        <path d="M386 322v164M386 486l-208-74" opacity="0.4" />
      </g>
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.65">
        <path d="M312 214v-56M430 190v-54" strokeDasharray="3 6" />
        <path d="M312 250l62-14M430 226l62-14" opacity="0.5" />
        <path d="M180 504h438" strokeDasharray="4 7" />
        <path d="M180 504v-14M618 504v-14" />
        <path d="M180 496h438" />
      </g>
      <Cross x={386} y={330} r={28} />
    </svg>
  );
}

function PtoArt() {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Frame />
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.45">
        <path d="M124 298l78-20 38 34-78 22z" />
        <path d="M162 312l38-34 6 42-38 34z" />
        <path d="M166 270l32-10 16 18-32 12z" />
        <path d="M202 320l70 32 16-42-70-32z" />
        <path d="M270 352l170-48 20 44-170 50z" />
        <path d="M440 304l78-22 38 34-78 22z" />
        <path d="M440 304l-20-44 78-22 38 34z" opacity="0.75" />
        <path d="M478 318l38-34 6 42-38 34z" />
        <path d="M482 276l32-10 16 18-32 12z" />
        <path d="M556 340l50-14 14 22-50 14z" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.3">
        <path d="M124 298l78-20 38 34-78 22zM162 312l38-34 6 42-38 34M166 270l32-10 16 18-32 12" />
        <path d="M202 320l70 32 16-42-70-32" />
        <path d="M270 352l170-48 20 44-170 50M440 304l78-22 38 34-78 22" />
        <path d="M440 260l78-22 38 34-78 22M478 318l38-34 6 42-38 34M482 276l32-10 16 18-32 12" />
        <path d="M556 340l50-14 14 22-50 14z" />
        <ellipse cx="200" cy="290" rx="16" ry="20" />
        <ellipse cx="270" cy="298" rx="16" ry="20" />
        <ellipse cx="440" cy="286" rx="16" ry="20" />
        <ellipse cx="481" cy="288" rx="16" ry="20" />
        <circle cx="200" cy="290" r="6" />
        <circle cx="270" cy="298" r="6" />
        <circle cx="440" cy="286" r="6" />
        <circle cx="481" cy="288" r="6" />
        <path d="M270 330l170-48M273 342l170-48" opacity="0.5" />
        <path d="M300 360l12 4-6 12-12-4zM390 335l12 4-6 12-12-4z" opacity="0.55" />
        <path d="M588 344l24-6 8 12-24 8z" />
      </g>
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.65">
        <path d="M120 426h530" strokeDasharray="4 7" />
        <path d="M120 426v-14M650 426v-14" />
        <path d="M120 418h530" />
        <path d="M120 414l12 4-12 4M650 414l-12 4 12 4" />
        <path d="M204 250v-34M478 248v-34" strokeDasharray="3 6" />
      </g>
      <Cross x={380} y={310} r={28} />
    </svg>
  );
}

function PillowBlockArt() {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Frame />
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.5">
        <path d="M188 412l244-64 180 58-244 66z" />
        <path d="M188 412v36l180 58 244-66v-36l-244 66z" />
        <path d="M250 390h190l60-30H310z" />
        <path d="M320 360c0-82 62-142 140-142s140 60 140 142v52c0 20-16 36-36 36H356c-20 0-36-16-36-36z" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.35">
        <path d="M188 412l244-64 180 58-244 66zM188 448l180 58 244-66M188 412v36" />
        <path d="M320 360c0-82 62-142 140-142s140 60 140 142v52c0 20-16 36-36 36H356c-20 0-36-16-36-36z" />
        <ellipse cx="460" cy="356" rx="106" ry="98" />
        <ellipse cx="460" cy="356" rx="72" ry="66" />
        <ellipse cx="460" cy="356" rx="24" ry="22" />
        <ellipse cx="460" cy="356" rx="58" ry="53" strokeDasharray="4 5" />
        <path d="M354 362c0-58 0-58 0-58M566 362c0-58 0-58 0-58" opacity="0.4" />
        <path d="M320 412h40M560 412h40" />
        <ellipse cx="300" cy="432" rx="18" ry="8" transform="rotate(-16 300 432)" />
        <ellipse cx="604" cy="432" rx="18" ry="8" transform="rotate(-16 604 432)" />
        <path d="M398 312l124-4M400 300l124-4" opacity="0.4" />
        <path d="M460 218v-24M460 494v24M318 356h-26M602 356h26" stroke={ACCENT} strokeWidth="0.9" />
      </g>
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.65">
        <path d="M160 520h560" strokeDasharray="4 7" />
        <path d="M188 520v-14M668 520v-14" />
        <path d="M188 512h480" />
        <path d="M188 508l12 4-12 4M668 508l-12 4 12 4" />
        <path d="M300 466v34M620 466v34" strokeDasharray="3 6" />
      </g>
      <Cross x={460} y={356} r={28} />
    </svg>
  );
}

function FixtureArt() {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Frame />
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.5">
        <path d="M160 382l300-78 220 62-300 82z" />
        <path d="M160 382v36l220 66 300-82v-36l-300 82z" />
        <path d="M304 342l84-22 62 18-84 24z" />
        <path d="M304 342v58l62 20v-58z" />
        <path d="M366 400l84-24v-58l-84 24z" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.3">
        <path d="M160 382l300-78 220 62-300 82zM160 418l220 66 300-82M160 382v36" />
        <path d="M304 342l84-22 62 18-84 24zM304 400l62 20 84-24M304 342v58M366 400v-58M388 338v58" />
        {Array.from({ length: 5 }).map((_, i) => (
          <g key={i}>
            <ellipse cx={210 + i * 42} cy={388 - i * 11} rx="8" ry="4" transform={`rotate(-14 ${210 + i * 42} ${388 - i * 11})`} />
          </g>
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <g key={`b${i}`}>
            <ellipse cx={250 + i * 42} cy={428 - i * 11} rx="8" ry="4" transform={`rotate(-14 ${250 + i * 42} ${428 - i * 11})`} />
          </g>
        ))}
        <path d="M268 355l-24-26 10-10 24 26zM520 330l28-24 10 10-28 24z" />
        <path d="M474 360l24-8 14 18-24 8z" />
        <path d="M494 350v-48M494 310l-18-18M494 310l18-14" />
      </g>
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.68">
        <path d="M140 496h560" strokeDasharray="4 7" />
        <path d="M140 496v-14M700 496v-14" />
        <path d="M140 488h560" />
        <path d="M140 484l12 4-12 4M700 484l-12 4 12 4" />
        <path d="M300 310v-38M520 300v-38" strokeDasharray="3 6" />
      </g>
      <Cross x={400} y={380} r={26} />
    </svg>
  );
}

function InspectionArt() {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Defs />
      <Frame />
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.45">
        <path d="M120 436l300-82 260 72-300 86z" />
        <path d="M120 436v34l260 76 300-86v-34l-300 86z" />
        <path d="M286 370l90-24 56 32-90 26z" />
        <path d="M286 370v52l56 34v-52z" />
        <path d="M342 404l90-26v-32l-90 24z" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.3">
        <path d="M120 436l300-82 260 72-300 86zM120 470l260 76 300-86" />
        <path d="M286 370l90-24 56 32-90 26zM286 422l56 34 90-26M286 370v52M342 404v52M376 378v52" />
        <path d="M122 454l258 70" opacity="0.35" />
        <ellipse cx="350" cy="414" rx="34" ry="30" transform="rotate(-14 350 414)" />
        <ellipse cx="350" cy="414" rx="18" ry="16" transform="rotate(-14 350 414)" />
      </g>
      <g fill="url(#tech-metal)" stroke={LINE} strokeWidth="1.4">
        <path d="M486 218l70-20 14 34-70 22z" />
        <path d="M486 218l-38 30 6 14 36-22z" />
        <path d="M448 248l-64 52 10 12 62-50z" />
        <path d="M386 300l-14 18 14 10 12-16z" />
        <path d="M560 388l54-14 10 26-54 14z" />
        <path d="M560 388l-28 58 16 8 26-56z" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1.25">
        <path d="M486 218l70-20 14 34-70 22zM486 218l-38 30 6 14 36-22zM448 248l-64 52 10 12 62-50zM386 300l-14 18 14 10 12-16z" />
        <path d="M560 388l54-14 10 26-54 14zM560 388l-28 58 16 8 26-56z" />
        <circle cx="496" cy="230" r="3" />
        <circle cx="520" cy="222" r="3" />
        <circle cx="544" cy="216" r="3" />
        <path d="M512 256l-12 14M534 250l-12 14" opacity="0.5" />
        <path d="M570 396l12 4M566 406l12 4M562 416l12 4" opacity="0.5" />
      </g>
      <g fill="none" stroke={ACCENT} strokeWidth="0.9" opacity="0.72">
        <path d="M250 330v-64M250 280l50 20M250 280l-50 20" />
        <circle cx="250" cy="280" r="4" />
        <path d="M350 470v-32M350 466l-18-8M350 466l18-8" />
        <path d="M296 342l108-32M296 330l108-32" opacity="0.5" />
        <path d="M444 252l-22-22M624 218l24 18" strokeDasharray="3 6" />
        <circle cx="350" cy="414" r="58" strokeDasharray="4 7" opacity="0.45" />
      </g>
      <g fill="none" stroke={LINE} strokeWidth="1" opacity="0.45">
        <path d="M160 490l28-8M160 478l28-8M160 466l28-8" />
        <path d="M660 340l28-8M660 328l28-8" />
      </g>
      <Cross x={350} y={414} r={24} />
    </svg>
  );
}

function BadgeArt({ variant }: { variant: "caliper" | "gauge" | "drawing" | "final" }) {
  const common = (
    <g fill="none" stroke={LINE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {variant === "caliper" && (
        <>
          <path d="M62 118h116M64 96h54M64 140h54M118 96v44M172 118l32 22M204 140l22-8" />
          <path d="M78 84v24M154 84v24M78 142v24M154 142v24" />
          <path d="M178 108h38M178 128h38" />
          <path d="M186 108v20M196 108v20M206 108v20" opacity="0.55" />
        </>
      )}
      {variant === "gauge" && (
        <>
          <circle cx="150" cy="148" r="58" />
          <circle cx="150" cy="148" r="44" opacity="0.55" />
          <path d="M150 148l28-32M108 148h84M150 106v84" opacity="0.45" />
          <path d="M150 90v-22M150 228v-20" />
          <path d="M118 90v-26M182 90v-26" />
          <path d="M92 148h-24M208 148h24" />
          <circle cx="150" cy="148" r="7" />
        </>
      )}
      {variant === "drawing" && (
        <>
          <rect x="72" y="76" width="156" height="148" rx="2" />
          <path d="M72 106h156M96 76v148" opacity="0.45" />
          <circle cx="164" cy="152" r="34" />
          <circle cx="164" cy="152" r="16" />
          <path d="M130 152h-26M198 152h24M164 118v-24M164 186v22" />
          <path d="M104 188h48M110 200h36" opacity="0.45" />
        </>
      )}
      {variant === "final" && (
        <>
          <path d="M150 72l54 18v44c0 35-23 61-54 72-31-11-54-37-54-72V90z" />
          <path d="M126 148l18 18 34-40" />
          <circle cx="150" cy="140" r="56" strokeDasharray="4 7" opacity="0.45" />
        </>
      )}
    </g>
  );
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs>
        <pattern id="badge-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0v24" fill="none" stroke="#E9E6DC" strokeWidth="0.5" opacity="0.06" />
        </pattern>
      </defs>
      <rect width="300" height="300" fill="#0B0F0C" />
      <rect width="300" height="300" fill="url(#badge-grid)" />
      <g stroke={ACCENT} strokeWidth="1" opacity="0.45" fill="none">
        <path d="M10 10h16M10 10v16M290 10h-16M290 10v16M10 290h16M10 290v-16M290 290h-16M290 290v-16" />
        <circle cx="150" cy="150" r="104" strokeDasharray="3 7" opacity="0.4" />
      </g>
      {common}
    </svg>
  );
}

export default function TechnicalArt({ variant, className = "" }: ArtProps) {
  let content: React.ReactNode;
  switch (variant) {
    case "shaft":
      content = <ShaftArt />;
      break;
    case "bushing":
      content = <BushingArt />;
      break;
    case "hub":
      content = <HubArt />;
      break;
    case "bracket":
      content = <BracketArt />;
      break;
    case "housing":
      content = <HousingArt />;
      break;
    case "assembly":
      content = <AssemblyArt />;
      break;
    case "automotive":
      content = <RotorArt />;
      break;
    case "industrial":
      content = <GearPumpArt />;
      break;
    case "agricultural":
      content = <PtoArt />;
      break;
    case "general":
      content = <PillowBlockArt />;
      break;
    case "tooling":
      content = <FixtureArt />;
      break;
    case "inspection":
      content = <InspectionArt />;
      break;
    case "caliper":
    case "gauge":
    case "drawing":
    case "final":
      content = <BadgeArt variant={variant} />;
      break;
    default:
      content = <ShaftArt />;
  }

  return <div className={className}>{content}</div>;
}
