// Kiko. All joint positions are in the 128-unit view box.
export default function Ninja() {
  return (
    <svg
      className="shinobi"
      aria-hidden="true"
      viewBox="0 0 128 128"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <radialGradient id="kikoHood" cx=".32" cy=".13" r=".88">
          <stop stopColor="#626579" />
          <stop offset=".42" stopColor="#292b3c" />
          <stop offset=".85" stopColor="#10101c" />
          <stop offset="1" stopColor="#55261f" />
        </radialGradient>
        <linearGradient id="kikoBand" x1="0" y1="0" x2="1" y2=".35">
          <stop stopColor="#9d1e06" />
          <stop offset=".32" stopColor="#ff5513" />
          <stop offset=".67" stopColor="#ffb155" />
          <stop offset="1" stopColor="#d73807" />
        </linearGradient>
      </defs>
      <g className="post">
        <path
          d="M113 121V58L119 51L125 58V121Z"
          fill="#221822"
          stroke="#dd733f"
          strokeWidth="1.6"
        />
        <path d="M110 68H127M110 73H127M110 104H127M110 109H127" stroke="#ff8841" strokeWidth="3" />
        <path d="M118 80L122 88L118 95L115 88Z" fill="#ffba7e" />
      </g>
      <ellipse cx="67" cy="119" rx="37" ry="5" fill="#ff5a181c" />
      <g className="bodyRig">
        <path d="M25 58L40 77" stroke="#e99961" strokeWidth="10" />
        <path d="M25 58L40 77" stroke="#271e24" strokeWidth="7" />
        <path d="M20 65L29 58M26 70L34 63M28 79L44 66" stroke="#ffac66" strokeWidth="3" />
        <g className="ties" fill="#ed4810">
          <path d="M42 46C25 21 13 48 1 25Q6 53 40 53Z" />
          <path d="M40 50C21 60 19 41 6 62L14 60 11 67Q30 56 44 58Z" fill="#ff8142" />
        </g>
        <g stroke="#151520" strokeWidth="17">
          <path className="footA" d="M59 97 49 112 40 112" />
          <path className="footB" d="M75 97 84 112 93 112" />
        </g>
        <g stroke="#747384" strokeWidth="1.5">
          <path className="footA" d="M45 120H37Q29 115 37 109M45 105 55 111" />
          <path className="footB" d="M86 120H96Q104 115 96 109M89 105 79 111" />
        </g>
        <path d="M51 68 41 99Q67 114 92 98L81 68" fill="#262631" stroke="#767582" strokeWidth="2" />
        <path d="M45 80 82 101 89 95 53 76 M86 80 55 101 48 98 79 76" fill="#101018" />
        <path d="M45 95Q67 99 89 93" stroke="#f9601e" strokeWidth="6" />
        <g className="armA">
          <path d="M49 77 33 89 26 81" stroke="#858391" strokeWidth="16" />
          <path d="M49 77 33 89 26 81" stroke="#191923" strokeWidth="13" />
          <path d="M28 90 36 81" stroke="#ff662b" strokeWidth="4" />
        </g>
        <g className="armB">
          <path d="M85 77 99 87 111 79" stroke="#ff9d62" strokeWidth="16" />
          <path d="M85 77 99 87 111 79" stroke="#15151e" strokeWidth="13" />
          <path d="M98 81 106 88" stroke="#ff662b" strokeWidth="4" />
        </g>
        <g className="headRig">
          <path
            d="M29 48C26 18 48 5 69 6Q108 6 109 44Q112 78 69 81Q27 81 29 48"
            fill="url(#kikoHood)"
            stroke="#ff9961"
            strokeWidth="2"
          />
          <path d="M32 35Q38 2 81 10L64 16 80 16Q55 20 47 33Z" fill="#353541" />
          <path d="M30 39Q70 29 108 38L106 29Q71 21 31 30Z" fill="url(#kikoBand)" />
          <path d="M28 37Q62 29 107 30" stroke="#ffae68" strokeWidth="2" />
          <path
            d="M69 19 73 26 81 29 73 32 69 40 65 32 57 29 65 26Z"
            fill="#17171c"
            stroke="#ffe5aa"
            strokeWidth="1.8"
          />
          <path
            d="M38 47Q66 39 102 45L100 60Q72 71 42 61Z"
            fill="#05050a"
            stroke="#474651"
            strokeWidth="2"
          />
          <g className="eyes">
            <path d="M44 48 64 54Q59 70 44 48 M97 47 78 54Q85 70 97 47" fill="#ff6724" />
            <path d="M43 44 62 49M98 43 81 49" stroke="#ad7c6c" strokeWidth="1.4" />
            <path d="M48 49Q62 49 63 54Q58 66 48 49M94 48Q81 49 80 54Q86 65 94 48" fill="#ffdca7" />
            <path d="M49 49 63 54M94 48 80 54" stroke="#ff6c28" strokeWidth="3" />
          </g>
          <path d="M39 64 66 73 59 75 M95 62 76 75 92 70" fill="#34343d" />
          <path d="M39 73Q64 84 96 71L89 83Q60 96 39 73" fill="#ff5a17" />
          <path d="M53 81Q72 84 91 76" stroke="#ffb060" strokeWidth="2" />
          <path d="M54 66L69 71L86 65L70 78Z" fill="#4d4e5e" />
          <path d="M70 72L85 66L70 78Z" fill="#212232" />
        </g>
      </g>
    </svg>
  );
}
