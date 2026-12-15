export function BrandMark({ size = 44 }: { size?: number }) {
  const width = (size * 166) / 80;

  return (
    <span
      aria-hidden="true"
      className="relative inline-flex shrink-0 items-center justify-center transition-transform duration-500 group-hover:-rotate-2"
      style={{ width, height: size }}
    >
      <svg
        viewBox="10 10 166 80"
        width={width}
        height={size}
        className="block"
        focusable="false"
      >
        <rect x="10" y="10" width="80" height="80" fill="#A3342B" />
        <rect
          x="96"
          y="10"
          width="80"
          height="80"
          className="fill-[#191712] dark:fill-[#F4EFE3]"
        />
        <path d="M237 298H755V269H237ZM235 440H753V411H235ZM56 707H768L831 788Q831 788 842.5 779.0Q854 770 871.5 755.5Q889 741 909.0 725.0Q929 709 945 695Q941 679 917 679H65ZM448 845 582 831Q581 821 573.5 813.5Q566 806 546 803V-53Q546 -58 534.0 -65.5Q522 -73 504.0 -78.5Q486 -84 468 -84H448ZM180 580V622L284 580H769V551H277V240Q277 236 264.5 228.5Q252 221 233.5 215.0Q215 209 194 209H180ZM720 580H710L758 632L860 555Q855 549 844.5 543.0Q834 537 819 534V250Q819 247 805.0 240.0Q791 233 772.0 226.5Q753 220 736 220H720ZM411 293H531V277Q456 165 330.0 79.0Q204 -7 43 -61L34 -46Q116 -5 188.0 50.0Q260 105 317.0 167.5Q374 230 411 293ZM546 294Q589 233 658.0 183.0Q727 133 809.5 97.0Q892 61 972 42L970 31Q941 25 919.5 3.0Q898 -19 889 -54Q812 -22 744.5 27.5Q677 77 623.5 142.0Q570 207 534 286Z" transform="translate(27.377 68.022) scale(0.047363 -0.047363)" fill="#F4EFE3" />
        <path
          d="M650 756Q650 746 650.0 737.0Q650 728 650 720V316Q650 304 654.0 300.0Q658 296 673 296H717Q730 296 742.0 296.0Q754 296 760 296Q771 296 780 298Q792 299 802 302H812L816 300Q835 293 842.5 284.5Q850 276 850 263Q850 244 837.0 232.5Q824 221 793.0 216.0Q762 211 707 211H645Q609 211 591.0 218.5Q573 226 566.5 244.0Q560 262 560 291V756ZM439 538Q439 486 431.5 432.0Q424 378 402.5 325.5Q381 273 336.0 226.0Q291 179 215 142L205 153Q269 208 299.5 270.5Q330 333 339.5 401.0Q349 469 349 538V757H439ZM840 41V12H165V41ZM110 595 215 554H796L844 610L938 536Q933 529 923.5 524.0Q914 519 897 516V-40Q897 -43 886.5 -49.5Q876 -56 858.0 -61.5Q840 -67 816 -67H800V525H203V-45Q203 -50 182.5 -60.5Q162 -71 126 -71H110V554ZM857 834Q857 834 868.5 825.0Q880 816 897.5 802.5Q915 789 935.0 774.0Q955 759 971 745Q967 729 943 729H46L37 757H796Z"
          transform="translate(110.296 68.548) scale(0.048619 -0.048619)"
          className="fill-[#F4EFE3] dark:fill-[#191712]"
        />
        <path
          d="M 85 15 H 15 V 85 H 85"
          fill="none"
          stroke="#F4EFE3"
          strokeOpacity="0.55"
          strokeWidth="0.8"
        />
        <path
          d="M 101 15 H 171 V 85 H 101"
          fill="none"
          stroke="#F4EFE3"
          strokeOpacity="0.55"
          strokeWidth="0.8"
          className="dark:stroke-[#191712]"
        />
      </svg>
    </span>
  );
}
