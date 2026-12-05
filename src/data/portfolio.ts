/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION & CONTENT
 * ============================================================================
 * Edit this single file to customize your name, role, bio, projects, skills,
 * experience, and contact links across the entire website.
 */

export type AccentTheme = 'lime' | 'cyan' | 'violet' | 'ember';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: 'Full-Stack' | 'AI & Systems' | 'Open Source' | 'UI Engineering';
  year: string;
  featured?: boolean;
  metrics: string;
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  visualTheme: {
    primary: string;
    secondary: string;
    pattern: 'nodes' | 'waves' | 'grid' | 'terminal';
  };
  caseStudy: {
    problem: string;
    architecture: string;
    highlights: string[];
    impact: string;
    snippet: {
      filename: string;
      code: string;
    };
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface CapabilityItem {
  id: string;
  label: string;
  title: string;
  description: string;
  metric: string;
  tags: string[];
}

export const PORTFOLIO = {
  profile: {
    // Replace with your own name, brand handle, and details
    name: 'Alex Mercer',
    initials: 'AM',
    handle: '@alexmercer.dev',
    location: 'San Francisco / Remote',
    availability: 'Available for select roles & collaborations',
    email: 'hello@alexmercer.dev',
    resumeUrl: '#contact',
    roles: [
      'Full-Stack Software Engineer',
      'Distributed Systems Builder',
      'Creative Technologist',
      'Developer Experience Architect',
    ],
    headlinePrefix: 'Engineering',
    headlineHighlight: 'fast, tactile',
    headlineSuffix: 'software that scales.',
    bio: 'I design and build resilient web applications, developer tools, and interactive interfaces. Obsessed with sub-50ms latency, clean abstractions, and craft you can feel on every click.',
    stats: [
      { value: '5+', label: 'Years shipping production systems' },
      { value: '30+', label: 'Products & open-source releases' },
      { value: '99.98%', label: 'Uptime across edge workloads' },
    ],
    socials: [
      { label: 'GitHub', url: 'https://github.com', handle: 'github.com/alexmercer' },
      { label: 'LinkedIn', url: 'https://linkedin.com', handle: 'linkedin.com/in/alexmercer' },
      { label: 'X / Twitter', url: 'https://x.com', handle: '@alexmercer_dev' },
    ],
  },

  techStack: {
    rowOne: [
      'TypeScript',
      'React 19',
      'Next.js',
      'Node.js',
      'Go',
      'Rust',
      'PostgreSQL',
      'Redis',
      'GraphQL',
      'Tailwind CSS',
    ],
    rowTwo: [
      'Docker',
      'Kubernetes',
      'AWS',
      'Cloudflare Workers',
      'WebSockets',
      'WebGL / Canvas',
      'Kafka',
      'Terraform',
      'Playwright',
      'GitHub Actions',
    ],
  },

  projects: [
    {
      id: 'pulseflow',
      title: 'PulseFlow Engine',
      tagline: 'Real-time distributed workflow orchestrator & live telemetry studio',
      category: 'AI & Systems',
      year: '2026',
      featured: true,
      metrics: '1.2M+ events/min · <18ms p99',
      stack: ['TypeScript', 'Go', 'WebSockets', 'Redis Streams', 'React'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
      visualTheme: {
        primary: '#a3e635',
        secondary: '#22d3ee',
        pattern: 'nodes',
      },
      caseStudy: {
        problem:
          'Engineering teams running multi-step background jobs had zero real-time visibility into DAG bottlenecks, retries, or worker saturation.',
        architecture:
          'Built a Go ingestion daemon backed by Redis Streams and partitioned worker queues, streaming compacted state diffs over WebSockets to a 60fps React DAG canvas.',
        highlights: [
          'Zero-allocation binary frame parser reducing browser memory churn by 64%.',
          'Deterministic replay mode lets engineers scrub through past execution graphs frame-by-frame.',
          'Automatic backpressure shedding with adaptive consumer group scaling.',
        ],
        impact: 'Cut incident triage time from 25 minutes to under 90 seconds across 40+ microservices.',
        snippet: {
          filename: 'stream-aggregator.ts',
          code: `export function coalesceEvents(batch: SpanEvent[]): StatePatch[] {
  const index = new Map<string, StatePatch>();
  for (const ev of batch) {
    index.set(ev.nodeId, { status: ev.status, latencyMs: ev.duration });
  }
  return Array.from(index.values());
}`,
        },
      },
    },
    {
      id: 'kinetix-ui',
      title: 'Kinetix Command UI',
      tagline: 'Zero-dependency React primitives for keyboard-first web apps',
      category: 'Open Source',
      year: '2025',
      featured: true,
      metrics: '4.8k ★ GitHub · 3.9kB gzipped',
      stack: ['React', 'TypeScript', 'ARIA', 'CSS Transforms', 'Vitest'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
      visualTheme: {
        primary: '#22d3ee',
        secondary: '#a78bfa',
        pattern: 'grid',
      },
      caseStudy: {
        problem:
          'Command palettes and fuzzy search menus in complex SaaS apps often break screen-reader focus or stutter past 2,000 items.',
        architecture:
          'Designed an accessible headless state machine with virtualized list rendering, scored fuzzy matching, and hardware-accelerated micro-spring transitions.',
        highlights: [
          'Full WAI-ARIA combobox compliance tested across NVDA, VoiceOver, and Playwright.',
          'Sub-millisecond fuzzy scoring over 10,000+ indexed actions using bitmask prefiltering.',
          'Tree-shakeable ESM bundle with zero runtime dependencies.',
        ],
        impact: 'Adopted by 120+ production developer tools and internal engineering portals.',
        snippet: {
          filename: 'fuzzy-score.ts',
          code: `export function scoreAction(query: string, target: string): number {
  let qi = 0, score = 0, streak = 0;
  for (let ti = 0; ti < target.length && qi < query.length; ti++) {
    if (target[ti].toLowerCase() === query[qi].toLowerCase()) {
      streak++;
      score += 10 + streak * 4;
      qi++;
    } else streak = 0;
  }
  return qi === query.length ? score : -1;
}`,
        },
      },
    },
    {
      id: 'velox-cloud',
      title: 'Velox Edge KV',
      tagline: 'Multi-region edge caching layer with instant cache-tag invalidation',
      category: 'Full-Stack',
      year: '2025',
      metrics: '99.98% uptime · 12ms global TTFB',
      stack: ['Next.js', 'Cloudflare Workers', 'PostgreSQL', 'Rust', 'Tailwind'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
      visualTheme: {
        primary: '#a78bfa',
        secondary: '#fb923c',
        pattern: 'waves',
      },
      caseStudy: {
        problem:
          'Global storefronts suffered stale read anomalies after CMS updates because regional caches purged asynchronously over minutes.',
        architecture:
          'Combined a Rust edge proxy with an optimistic versioned tag ledger replicated across 35 edge PoPs and a Next.js management console.',
        highlights: [
          'Global tag invalidation propagates across edge regions in under 450ms.',
          'Live cache-hit heatmap and query inspector built directly into the dashboard.',
          'Drop-in SDK compatible with standard Fetch API cache headers.',
        ],
        impact: 'Reduced origin database read load by 82% while eliminating stale checkout pricing.',
        snippet: {
          filename: 'edge-purge.ts',
          code: `export async function purgeByTag(tag: string, regions: EdgeNode[]) {
  const epoch = Date.now();
  await Promise.allSettled(
    regions.map((node) => node.bumpEpoch(tag, epoch))
  );
  return { tag, epoch, propagated: regions.length };
}`,
        },
      },
    },
    {
      id: 'shader-lab',
      title: 'Canvas Synth Lab',
      tagline: 'Interactive generative shader & audio-reactive typography playground',
      category: 'UI Engineering',
      year: '2024',
      metrics: '60fps WebGL2 · Instant URL sharing',
      stack: ['TypeScript', 'WebGL2', 'GLSL', 'Web Audio API', 'Vite'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com',
      visualTheme: {
        primary: '#fb923c',
        secondary: '#a3e635',
        pattern: 'terminal',
      },
      caseStudy: {
        problem:
          'Creative developers prototyping GLSL shaders lacked a lightweight browser studio with live uniform sliders and shareable compressed presets.',
        architecture:
          'Engineered a sandboxed WebGL2 render pipeline with reactive uniform bindings, live FPS/frame-time profiler, and URL-hash preset serialization.',
        highlights: [
          'Real-time GLSL error diagnostics mapped directly to editor line gutters.',
          'Export any frame as high-DPI PNG or self-contained React component.',
          'Zero-latency Web Audio FFT analyzer driving shader displacement uniforms.',
        ],
        impact: 'Featured in weekly creative coding showcases with 18k+ shared shader presets.',
        snippet: {
          filename: 'uniform-bridge.ts',
          code: `export function syncUniforms(gl: WebGL2RenderingContext, map: UniformMap) {
  for (const [name, { loc, value }] of Object.entries(map)) {
    if (typeof value === 'number') gl.uniform1f(loc, value);
    else gl.uniform2fv(loc, value);
  }
}`,
        },
      },
    },
  ] satisfies ProjectItem[],

  capabilities: [
    {
      id: 'arch',
      label: '01 / ARCHITECTURE',
      title: 'Full-Stack & Distributed Systems',
      description:
        'Designing clean APIs, event-driven pipelines, and resilient data models that stay fast under real production load.',
      metric: '<25ms API p95',
      tags: ['Node.js', 'Go', 'PostgreSQL', 'Redis', 'Kafka'],
    },
    {
      id: 'ui',
      label: '02 / INTERFACE CRAFT',
      title: 'Interactive UI & Design Systems',
      description:
        'Building tactile interfaces with fluid motion, keyboard-first workflows, and obsessive attention to accessibility.',
      metric: '100 Lighthouse',
      tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Motion', 'ARIA'],
    },
    {
      id: 'infra',
      label: '03 / CLOUD & DX',
      title: 'Edge Infrastructure & Tooling',
      description:
        'Automating CI/CD, observability, and edge deployments so teams ship safely multiple times a day.',
      metric: '10x Faster Deploys',
      tags: ['Docker', 'Kubernetes', 'Cloudflare', 'Terraform', 'CI/CD'],
    },
    {
      id: 'ai',
      label: '04 / APPLIED AI',
      title: 'Agentic & Streaming Workflows',
      description:
        'Integrating LLMs, semantic search, and structured tool execution into reliable, observable product experiences.',
      metric: 'Streaming UX',
      tags: ['SSE / Streams', 'Embeddings', 'Eval Harnesses', 'Tool Use'],
    },
  ] satisfies CapabilityItem[],

  experience: [
    {
      id: 'exp-1',
      role: 'Senior Software Engineer',
      company: 'Aether Systems',
      period: '2024 — Present',
      location: 'San Francisco, CA',
      summary:
        'Leading core developer experience and real-time observability products for cloud-native engineering teams.',
      highlights: [
        'Architected a live WebSocket telemetry workspace handling 15k+ concurrent dashboard sessions.',
        'Led migration to a unified TypeScript + React 19 design system, cutting UI bundle size by 41%.',
        'Mentored 6 engineers on API contracts, load testing, and zero-downtime schema migrations.',
      ],
      stack: ['TypeScript', 'React', 'Go', 'PostgreSQL', 'Redis'],
    },
    {
      id: 'exp-2',
      role: 'Software Engineer',
      company: 'NovaCommerce Labs',
      period: '2022 — 2024',
      location: 'Remote',
      summary:
        'Built high-throughput storefront APIs, edge caching layers, and merchant analytics dashboards.',
      highlights: [
        'Improved global checkout TTFB by 68% by introducing multi-region edge caching with tag invalidation.',
        'Designed an interactive visual query builder used daily by 3,000+ merchant analysts.',
        'Automated end-to-end regression suites with Playwright, slashing production UI bugs by 75%.',
      ],
      stack: ['Next.js', 'Node.js', 'Cloudflare Workers', 'GraphQL', 'Playwright'],
    },
    {
      id: 'exp-3',
      role: 'Frontend & Creative Engineer',
      company: 'Studio Kinetic',
      period: '2020 — 2022',
      location: 'Austin, TX',
      summary:
        'Crafted interactive product launches, WebGL experiences, and custom component libraries for tech startups.',
      highlights: [
        'Delivered 14 bespoke web launches with custom SVG/Canvas animations and 98+ performance scores.',
        'Built accessible interactive product demos that lifted trial signups by 32% on average.',
      ],
      stack: ['React', 'TypeScript', 'WebGL', 'Tailwind CSS', 'Vite'],
    },
  ] satisfies ExperienceItem[],
};
