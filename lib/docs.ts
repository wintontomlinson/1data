import type { IconName } from '@/components/icons';

export type DocsBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; label: string; code: string }
  | { type: 'callout'; title: string; text: string };

export type DocsSection = {
  id: string;
  title: string;
  icon: IconName;
  summary: string;
  readingTime: string;
  blocks: DocsBlock[];
};

export const docsSections: DocsSection[] = [
  {
    id: 'getting-started',
    title: 'Getting started',
    icon: 'rocket',
    summary: 'Install the CLI, authenticate, and create your first workspace.',
    readingTime: '4 min read',
    blocks: [
      {
        type: 'paragraph',
        text: 'A workspace is the top-level container for your projects, environments, members, and billing. Most organisations run a single workspace per company and separate concerns with projects and environments underneath it.',
      },
      {
        type: 'code',
        label: 'Terminal',
        code: `npm i -g @1data/cli
1data login
1data workspace create acme --region eu-west-1`,
      },
      { type: 'heading', text: 'What you get on day one' },
      {
        type: 'list',
        items: [
          'A production and a staging environment, pre-wired with separate secrets.',
          'A project-scoped API token for CI, with least-privilege defaults.',
          'Logs, metrics, and traces enabled — no agent to install.',
        ],
      },
      {
        type: 'callout',
        title: 'Use the free developer tier to evaluate',
        text: 'The developer tier needs no credit card and includes one environment, 1 vCPU, and 7-day retention. Upgrade in place when you are ready for production traffic.',
      },
    ],
  },
  {
    id: 'first-service',
    title: 'Deploying your first service',
    icon: 'branch',
    summary: 'Connect a repository, build an image, and roll out with health gates.',
    readingTime: '6 min read',
    blocks: [
      {
        type: 'paragraph',
        text: 'Connect a GitHub or GitLab repository and 1Data detects your framework, produces a reproducible build, and deploys behind a managed HTTPS endpoint. Every pull request gets its own preview environment that is torn down on merge.',
      },
      {
        type: 'code',
        label: '1data.yaml',
        code: `service: checkout-api
runtime: node@20
build:
  command: npm ci && npm run build
deploy:
  regions: [eu-west-1, us-east-1]
  scaling:
    min: 2
    max: 40
    target: { cpu: 65 }
  healthcheck:
    path: /healthz
    grace: 20s`,
      },
      { type: 'heading', text: 'Rollout strategy' },
      {
        type: 'list',
        items: [
          'New revisions receive traffic only after the health check passes in every region.',
          'Failed checks abort the rollout automatically and keep the previous revision live.',
          '`1data rollback` restores the last healthy revision in seconds, including config and secrets.',
        ],
      },
      {
        type: 'callout',
        title: 'Bring your own image',
        text: 'Already building containers in CI? Skip the managed build and push to the 1Data registry, then reference the digest in your deploy step.',
      },
    ],
  },
  {
    id: 'environments',
    title: 'Environments',
    icon: 'sliders',
    summary: 'Isolate config, secrets, regions, and budgets per stage.',
    readingTime: '5 min read',
    blocks: [
      {
        type: 'paragraph',
        text: 'Environments are hard isolation boundaries: separate networks, secrets, databases, and permissions. Promotion moves an immutable artifact between environments, so what you tested is exactly what ships.',
      },
      { type: 'heading', text: 'Typical topology' },
      {
        type: 'list',
        items: [
          'preview — ephemeral, one per pull request, seeded from anonymised fixtures.',
          'staging — long-lived, single region, mirrors production configuration.',
          'production — multi-region, restricted deploy permissions, change approvals on.',
        ],
      },
      {
        type: 'code',
        label: 'Terminal',
        code: `1data env create staging --region eu-west-1
1data secrets set DATABASE_URL --env staging
1data promote checkout-api --from staging --to production`,
      },
      {
        type: 'callout',
        title: 'Budgets are per environment',
        text: 'Cap non-production spend with a hard limit so a runaway load test cannot affect your monthly invoice. Production budgets alert instead of capping.',
      },
    ],
  },
  {
    id: 'observability',
    title: 'Observability',
    icon: 'activity',
    summary: 'Query logs, metrics, and traces that are correlated by default.',
    readingTime: '7 min read',
    blocks: [
      {
        type: 'paragraph',
        text: 'Every request is assigned a trace ID that flows through your services, your database queries, and your logs. From a latency spike you can reach the exact span, release, and SQL statement responsible without reproducing anything locally.',
      },
      {
        type: 'code',
        label: 'Query',
        code: `service = "checkout-api"
  and env = "production"
  and status >= 500
| stats count() by release, route
| sort count desc`,
      },
      { type: 'heading', text: 'Instrumentation' },
      {
        type: 'list',
        items: [
          'OpenTelemetry is wired in automatically for supported runtimes; custom spans use the standard OTel SDK.',
          'Export raw telemetry to your own backend over OTLP, or stream to a SIEM on Enterprise.',
          'Alerts can target routes, custom metrics, or SLO burn rate, and route to Slack, PagerDuty, or webhooks.',
        ],
      },
      {
        type: 'callout',
        title: 'Retention and sampling',
        text: 'Starter keeps 7 days, Pro keeps 30 with full trace sampling, and Enterprise can retain up to 13 months. Sampling rules are configurable per route.',
      },
    ],
  },
  {
    id: 'security',
    title: 'Security and compliance',
    icon: 'shield',
    summary: 'SSO/SAML, RBAC, audit logs, encryption, and residency controls.',
    readingTime: '8 min read',
    blocks: [
      {
        type: 'paragraph',
        text: 'Access is governed by SSO with SCIM provisioning and role-based access control scoped to workspace, project, or environment. Every privileged action — deploys, secret reads, role changes, data exports — is written to an append-only audit log.',
      },
      { type: 'heading', text: 'Controls available today' },
      {
        type: 'list',
        items: [
          'SAML 2.0 and OIDC SSO with SCIM 2.0 provisioning and group-to-role mapping.',
          'TLS 1.3 in transit, AES-256 at rest, with customer-managed keys on Enterprise.',
          'Secrets stored in an isolated vault, scoped per environment, never printed in build logs.',
          'Regional data pinning for primary data, backups, and telemetry.',
          'SOC 2 Type II and ISO 27001 aligned controls, annual third-party penetration tests.',
        ],
      },
      {
        type: 'code',
        label: 'Terminal',
        code: `1data audit export --from 2026-07-01 --to 2026-08-01 --format jsonl
1data roles grant deployer --team payments --env production`,
      },
      {
        type: 'callout',
        title: 'Need our security package?',
        text: 'Request the current SOC 2 report, penetration test summary, DPA, and sub-processor list from the contact page and we will share them under NDA.',
      },
    ],
  },
];

export const docsResources = [
  {
    icon: 'terminal' as IconName,
    title: 'CLI reference',
    description: 'Every command, flag, and exit code for `1data`, with copyable examples.',
  },
  {
    icon: 'book' as IconName,
    title: 'API reference',
    description: 'REST and webhook endpoints for deploys, environments, secrets, and billing.',
  },
  {
    icon: 'gauge' as IconName,
    title: 'Architecture guides',
    description: 'Reference topologies for multi-region, BYOC, and regulated workloads.',
  },
];
