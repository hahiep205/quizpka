const LEAF = "M0 0C3-11 14-16 25-14C24-3 13 5 0 0Z"
const LEAF_DARK = "#3E9F66"
const LEAF_LIGHT = "#69BE86"
const TRUNK = "#94694A"

/** Hình cây lớn dần theo 6 cấp trong TADV_GROWTH_STAGES (1 = hạt giống, 6 = kết trái). */
export function TadvPlant({ stage, className }: { stage: number; className?: string }) {
  return (
    <svg viewBox="10 9 76 82" fill="none" aria-hidden="true" className={className} data-plant-stage={stage}>
      <ellipse cx="48" cy="84" rx="31" ry="6.5" fill="#D8B48C" />
      <ellipse cx="48" cy="82.5" rx="17" ry="3.5" fill="#BF9468" />

      {stage <= 1 ? (
        <>
          <ellipse cx="48" cy="73" rx="8" ry="10.5" transform="rotate(16 48 73)" fill="#A9774A" />
          <path d="M50.5 63c.2-4 2.2-6.8 5.5-8" stroke={LEAF_DARK} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : null}

      {stage === 2 ? (
        <>
          <path d="M48 82c-.8-9-.8-17 0-25" stroke={LEAF_DARK} strokeWidth="3.5" strokeLinecap="round" />
          <path d={LEAF} transform="translate(48 59)" fill={LEAF_LIGHT} />
          <path d={LEAF} transform="translate(48 59) scale(-.86 .86)" fill={LEAF_DARK} />
        </>
      ) : null}

      {stage === 3 ? (
        <>
          <path d="M48 82c-1.4-16 1.2-32 0-47" stroke={LEAF_DARK} strokeWidth="3.5" strokeLinecap="round" />
          <path d={LEAF} transform="translate(47.5 70) scale(1.02)" fill={LEAF_DARK} />
          <path d={LEAF} transform="translate(47.5 62) scale(-1.02 1.02)" fill={LEAF_LIGHT} />
          <path d={LEAF} transform="translate(48 51) scale(.88)" fill={LEAF_LIGHT} />
          <path d={LEAF} transform="translate(48 43) scale(-.82 .82)" fill={LEAF_DARK} />
          <path d={LEAF} transform="translate(48 36) rotate(-32) scale(.68)" fill={LEAF_LIGHT} />
        </>
      ) : null}

      {stage === 4 ? (
        <>
          <path d="M48 83V36M48 62 31 45M48 54l18-17" stroke={TRUNK} strokeWidth="5" strokeLinecap="round" />
          <circle cx="29" cy="41" r="11" fill={LEAF_DARK} />
          <circle cx="68" cy="34" r="12" fill={LEAF_DARK} />
          <circle cx="47" cy="25" r="13" fill={LEAF_LIGHT} />
        </>
      ) : null}

      {stage >= 5 ? (
        <>
          <path d="M48 83V48M48 66 36 54M48 62l12-11" stroke={TRUNK} strokeWidth="6" strokeLinecap="round" />
          <circle cx="28" cy="43" r="15" fill={LEAF_DARK} />
          <circle cx="68" cy="43" r="15" fill={LEAF_DARK} />
          <circle cx="48" cy="46" r="14" fill={LEAF_DARK} />
          <circle cx="37" cy="27" r="15" fill={LEAF_LIGHT} />
          <circle cx="59" cy="26" r="16" fill={LEAF_LIGHT} />
        </>
      ) : null}

      {stage >= 6 ? (
        <g fill="#EE7F3B">
          <circle cx="27" cy="46" r="4" />
          <circle cx="40" cy="31" r="4" />
          <circle cx="61" cy="22" r="4" />
          <circle cx="54" cy="46" r="4" />
          <circle cx="72" cy="41" r="4" />
        </g>
      ) : null}
    </svg>
  )
}
