export default function Cloud() {
  return (
    <svg
      class="art"
      viewBox="0 0 460 380"
      aria-hidden="true"
      fill="none"
      stroke="#191919"
      stroke-width="4"
      stroke-linejoin="round"
      stroke-linecap="round"
    >
      <defs>
        <g id="rack">
          <rect x="117" y="0" width="236" height="54" rx="12" fill="#191919" />
          <rect x="110" y="-6" width="236" height="54" rx="12" fill="#fff" />
          <circle cx="135" cy="21" r="7" fill="#ff843c" />
          <circle cx="159" cy="21" r="7" fill="#58d8be" />
          <path d="M255 17h66m-66 9h66" stroke-width="3" />
        </g>
        <path
          id="cloud"
          d="M155 146a39 39 0 0 1 2-78 61 61 0 0 1 118-6 44 44 0 1 1 15 84Z"
        />
      </defs>
      <path
        d="M230 142v63M112 226H69v-62h26m250 128h50V167h-25"
        stroke-dasharray="6 9"
      />
      <g fill="#ff843c">
        <rect x="86" y="155" width="18" height="18" rx="4" />
        <rect x="354" y="158" width="18" height="18" rx="4" />
      </g>
      <use href="#cloud" x="7" y="7" fill="#191919" />
      <use href="#cloud" fill="#69dfc7" />
      <path d="M176 72q9-29 38-30" stroke="white" stroke-width="7" />
      <path d="M202 83l16 15-16 15m28 0h25" stroke-width="7" />
      <use href="#rack" y="286" />
      <use href="#rack" y="240" />
      <use href="#rack" y="194" />
      <path d="M355 59v28m-14-14h28M89 96v17m-9-9h18M77 268v22m-11-11h22" />
      <circle cx="230" cy="173" r="7" fill="#ff843c" />
    </svg>
  );
}
