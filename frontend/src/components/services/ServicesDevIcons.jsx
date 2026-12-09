import React from "react";
import {
  CloudflareIcon,
  DockerIcon,
  Figma,
  Flutter,
  Graphql,
  Kubernetes,
  NodejsIcon,
  Postgresql,
  Python,
  _React as ReactIcon,
  StorybookIcon,
  TailwindIcon,
  TypescriptIcon,
  Vite,
} from "@dev.icons/react";
import {
  Aws as AwsMono,
  DockerIcon as DockerMono,
  Figma as FigmaMono,
  Framer as FramerMono,
  GithubIcon as GithubMono,
  NextjsIcon as NextjsMono,
  NodejsIcon as NodejsMono,
  _React as ReactMono,
  TypescriptIcon as TypescriptMono,
  VercelIcon as VercelMono,
} from "@dev.icons/react/mono";

const HERO_WATERMARKS = [
  { key: "wm-figma", Icon: FigmaMono, slot: "wm-figma", size: 196 },
  { key: "wm-react", Icon: ReactMono, slot: "wm-react", size: 240 },
  { key: "wm-docker", Icon: DockerMono, slot: "wm-docker", size: 212 },
];

const HERO_TILES = [
  { key: "figma", Icon: Figma, label: "Figma", slot: "figma", tone: "neutral" },
  {
    key: "react",
    Icon: ReactIcon,
    label: "React",
    slot: "react",
    tone: "blue",
  },
  {
    key: "ts",
    Icon: TypescriptIcon,
    label: "TypeScript",
    slot: "ts",
    tone: "blue",
  },
  {
    key: "next",
    Icon: NextjsMono,
    label: "Next.js",
    slot: "next",
    tone: "mono",
    hideSm: true,
  },
  {
    key: "tailwind",
    Icon: TailwindIcon,
    label: "Tailwind CSS",
    slot: "tailwind",
    tone: "blue",
    hideSm: true,
  },
  {
    key: "node",
    Icon: NodejsIcon,
    label: "Node.js",
    slot: "node",
    tone: "green",
    hideMd: true,
  },
  {
    key: "flutter",
    Icon: Flutter,
    label: "Flutter",
    slot: "flutter",
    tone: "blue",
    hideMd: true,
  },
  {
    key: "docker",
    Icon: DockerIcon,
    label: "Docker",
    slot: "docker",
    tone: "blue",
    hideMd: true,
  },
  {
    key: "aws",
    Icon: AwsMono,
    label: "AWS",
    slot: "aws",
    tone: "mono",
    hideMd: true,
  },
  {
    key: "graphql",
    Icon: Graphql,
    label: "GraphQL",
    slot: "graphql",
    tone: "pink",
    hideMd: true,
  },
  {
    key: "postgres",
    Icon: Postgresql,
    label: "PostgreSQL",
    slot: "postgres",
    tone: "blue",
    hideMd: true,
  },
];

const GROUP_ICONS = {
  design: {
    watermark: FigmaMono,
    tiles: [
      { key: "figma", Icon: Figma, label: "Figma", slot: "g-1" },
      { key: "framer", Icon: FramerMono, label: "Framer", slot: "g-2", mono: true },
      { key: "storybook", Icon: StorybookIcon, label: "Storybook", slot: "g-3" },
      { key: "tailwind", Icon: TailwindIcon, label: "Tailwind", slot: "g-4" },
      { key: "vite", Icon: Vite, label: "Vite", slot: "g-5", hideSm: true },
    ],
  },
  develop: {
    watermark: ReactMono,
    tiles: [
      { key: "react", Icon: ReactIcon, label: "React", slot: "g-1" },
      { key: "ts", Icon: TypescriptIcon, label: "TypeScript", slot: "g-2" },
      { key: "next", Icon: NextjsMono, label: "Next.js", slot: "g-3", mono: true },
      { key: "node", Icon: NodejsIcon, label: "Node.js", slot: "g-4" },
      { key: "python", Icon: Python, label: "Python", slot: "g-5", hideSm: true },
      { key: "flutter", Icon: Flutter, label: "Flutter", slot: "g-6", hideMd: true },
      { key: "graphql", Icon: Graphql, label: "GraphQL", slot: "g-7", hideMd: true },
      { key: "postgres", Icon: Postgresql, label: "PostgreSQL", slot: "g-8", hideMd: true },
    ],
  },
  support: {
    watermark: NodejsMono,
    tiles: [
      { key: "docker", Icon: DockerIcon, label: "Docker", slot: "g-1" },
      { key: "aws", Icon: AwsMono, label: "AWS", slot: "g-2", mono: true },
      { key: "k8s", Icon: Kubernetes, label: "Kubernetes", slot: "g-3" },
      { key: "cloudflare", Icon: CloudflareIcon, label: "Cloudflare", slot: "g-4" },
      { key: "vercel", Icon: VercelMono, label: "Vercel", slot: "g-5", mono: true, hideMd: true },
    ],
  },
};

const CLOSING_TILES = [
  { key: "c-figma", Icon: Figma, label: "Figma", slot: "c-1" },
  { key: "c-react", Icon: ReactIcon, label: "React", slot: "c-2" },
  { key: "c-ts", Icon: TypescriptIcon, label: "TypeScript", slot: "c-3" },
  { key: "c-docker", Icon: DockerIcon, label: "Docker", slot: "c-4", hideSm: true },
  { key: "c-aws", Icon: AwsMono, label: "AWS", slot: "c-5", mono: true, hideMd: true },
];

/**
 * Architectural Devicon decoration field layered behind the /services hero headline.
 */
export function HeroDeviconBackdrop() {
  return (
    <div className="sp-hero-devicons" aria-hidden="true">
      <div className="sp-hero-aura sp-hero-aura-a" />
      <div className="sp-hero-aura sp-hero-aura-b" />
      <div className="sp-hero-dot-grid" />

      {HERO_WATERMARKS.map(({ key, Icon, slot, size }) => (
        <span className={`sp-dev-glyph sp-slot-${slot}`} key={key}>
          <Icon size={size} />
        </span>
      ))}

      {HERO_TILES.map(({ key, Icon, label, slot, tone, hideSm, hideMd }) => (
        <div
          key={key}
          title={label}
          className={[
            "sp-dev-tile",
            `sp-slot-${slot}`,
            `sp-dev-tone-${tone}`,
            hideSm ? "sp-dev-hide-sm" : "",
            hideMd ? "sp-dev-hide-md" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <Icon size={36} />
        </div>
      ))}
    </div>
  );
}

/**
 * Category-matched Devicons layered softly behind Design / Develop / Support headings.
 */
export function GroupDeviconBackdrop({ groupId }) {
  const config = GROUP_ICONS[groupId];
  if (!config) return null;
  const Watermark = config.watermark;

  return (
    <div
      className={`sp-group-devicons sp-group-devicons-${groupId}`}
      aria-hidden="true"
    >
      <span className="sp-group-watermark">
        <Watermark size={250} />
      </span>

      <div className="sp-group-tile-cluster">
        {config.tiles.map(({ key, Icon, slot, mono, hideSm, hideMd }) => (
          <div
            key={key}
            className={[
              "sp-dev-tile",
              "sp-dev-tile-sm",
              `sp-group-${slot}`,
              mono ? "sp-dev-tone-mono" : "",
              hideSm ? "sp-dev-hide-sm" : "",
              hideMd ? "sp-dev-hide-md" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <Icon size={30} />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Subtle studio stack constellation layered behind the /services closing CTA headline.
 */
export function ClosingDeviconBackdrop() {
  return (
    <div className="sp-closing-devicons" aria-hidden="true">
      {CLOSING_TILES.map(({ key, Icon, slot, mono, hideSm, hideMd }) => (
        <div
          key={key}
          className={[
            "sp-dev-tile",
            "sp-dev-tile-sm",
            `sp-closing-${slot}`,
            mono ? "sp-dev-tone-mono" : "",
            hideSm ? "sp-dev-hide-sm" : "",
            hideMd ? "sp-dev-hide-md" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <Icon size={30} />
        </div>
      ))}
    </div>
  );
}
