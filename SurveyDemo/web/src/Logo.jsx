// Логотип «Группа Лента» (воссоздан как SVG): жёлтое кольцо-росток + серый текст.
// Текст светло-серый — рассчитан на тёмный фон шапки.
export default function Logo({ height = 38 }) {
  return (
    <svg height={height} viewBox="0 0 190 60" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Группа Лента">
      {/* кольцо */}
      <circle cx="29" cy="30" r="19" stroke="#F6C500" strokeWidth="10" fill="none" />
      {/* росток: стебель + два листа */}
      <rect x="27" y="29" width="4" height="15" rx="2" fill="#F6C500" />
      <path d="M29 35 C 22 30 15 33 13.5 40 C 20.5 41.5 26.5 40 29 35 Z" fill="#F6C500" />
      <path d="M29 35 C 36 30 43 33 44.5 40 C 37.5 41.5 31.5 40 29 35 Z" fill="#F6C500" />
      {/* текст */}
      <text x="62" y="28" fontFamily="'Arial Black', Arial, sans-serif" fontWeight="800" fontSize="21" letterSpacing="1.5" fill="#C7CCD4">ГРУППА</text>
      <text x="62" y="52" fontFamily="'Arial Black', Arial, sans-serif" fontWeight="800" fontSize="21" letterSpacing="1.5" fill="#C7CCD4">ЛЕНТА</text>
    </svg>
  )
}
