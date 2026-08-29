import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement>;

/**
 * Hand-rolled icon set so the site ships zero icon-library JS.
 * All icons are 24x24, 1.6 stroke, and inherit `currentColor`.
 */
function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export const LayersIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M12 3 3 7.5l9 4.5 9-4.5L12 3Z" />
    <path d="m3 12.5 9 4.5 9-4.5" />
    <path d="m3 17 9 4.5L21 17" />
  </Svg>
);

export const ActivityIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M3 12h3.5l2.5-7 3.5 14 2.5-7H21" />
  </Svg>
);

export const ShieldCheckIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M12 3 5 5.6v5.2c0 4.3 2.9 8.3 7 9.6 4.1-1.3 7-5.3 7-9.6V5.6L12 3Z" />
    <path d="m9 12 2.2 2.2L15.5 10" />
  </Svg>
);

export const ScaleIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M4 20V10m5 10V6m5 14v-7m5 7V4" />
    <path d="M3 20h18" />
  </Svg>
);

export const WalletIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6H18a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8.5Z" />
    <path d="M3 9.5h13.5A1.5 1.5 0 0 1 18 11v2a1.5 1.5 0 0 1-1.5 1.5H3" />
    <circle cx="7.5" cy="12.5" r="1" fill="currentColor" stroke="none" />
  </Svg>
);

export const GlobeIcon = (props: IconProps) => (
  <Svg {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3.5 9h17M3.5 15h17" />
    <path d="M12 3c2.4 2.4 3.6 5.4 3.6 9S14.4 18.6 12 21c-2.4-2.4-3.6-5.4-3.6-9S9.6 5.4 12 3Z" />
  </Svg>
);

export const GitBranchIcon = (props: IconProps) => (
  <Svg {...props}>
    <circle cx="6.5" cy="5.5" r="2.5" />
    <circle cx="6.5" cy="18.5" r="2.5" />
    <circle cx="17.5" cy="9" r="2.5" />
    <path d="M6.5 8v8" />
    <path d="M15 10.5c-1 3-4 3.5-5.9 3.7" />
  </Svg>
);

export const SlidersIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M5 21v-7M5 10V3m7 18v-11m0-3V3m7 18v-5m0-3V3" />
    <path d="M2.5 12.5h5m4-5h5m4 6.5h-5" />
  </Svg>
);

export const RocketIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M13.5 4.5C16 6 18 9 18.5 12.5l-4 2.5-5-5 2.5-4c.5-.9 1-1.4 1.5-1.5Z" />
    <path d="m9.5 10-4 1.5a1 1 0 0 0-.4 1.7l1.6 1.6" />
    <path d="m14 14.5-1.5 4a1 1 0 0 0 1.7.4l1.6-1.6" />
    <path d="M6.5 17.5 4 20" />
  </Svg>
);

export const LockIcon = (props: IconProps) => (
  <Svg {...props}>
    <rect x="4.5" y="10" width="15" height="10.5" rx="2.5" />
    <path d="M8.25 10V7.5a3.75 3.75 0 0 1 7.5 0V10" />
  </Svg>
);

export const GaugeIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M4 17a9 9 0 1 1 16 0" />
    <path d="m12 13.5 4-4" />
    <circle cx="12" cy="15" r="1.6" />
  </Svg>
);

export const BookIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H4V5.5Z" />
    <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H14a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5H20V5.5Z" />
  </Svg>
);

export const TerminalIcon = (props: IconProps) => (
  <Svg {...props}>
    <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
    <path d="m7.5 10 2.5 2-2.5 2M12.5 14h4" />
  </Svg>
);

export const CheckIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </Svg>
);

export const MinusIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M6 12h12" />
  </Svg>
);

export const ArrowRightIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M4 12h15" />
    <path d="m13 6 6 6-6 6" />
  </Svg>
);

export const ChevronDownIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="m6 9.5 6 6 6-6" />
  </Svg>
);

export const MenuIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
);

export const CloseIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);

export const MailIcon = (props: IconProps) => (
  <Svg {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7.5 7.1 5a1.5 1.5 0 0 0 1.8 0L20 7.5" />
  </Svg>
);

export const SparkIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M12 3.5 13.6 9 19 10.5 13.6 12 12 17.5 10.4 12 5 10.5 10.4 9 12 3.5Z" />
    <path d="M18 17.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" />
  </Svg>
);

export const iconMap = {
  layers: LayersIcon,
  activity: ActivityIcon,
  shield: ShieldCheckIcon,
  scale: ScaleIcon,
  wallet: WalletIcon,
  globe: GlobeIcon,
  branch: GitBranchIcon,
  sliders: SlidersIcon,
  rocket: RocketIcon,
  lock: LockIcon,
  gauge: GaugeIcon,
  book: BookIcon,
  terminal: TerminalIcon,
  spark: SparkIcon,
} as const;

export type IconName = keyof typeof iconMap;
