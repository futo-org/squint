import { ScreenshotTheme } from './enum.js';

export const Constants = {
  Regions: {
    CellSize: 16,
    MaxRegions: 20,
  },
  Manifest: {
    FileName: 'manifest.json',
    Themes: new Set<string>(Object.values(ScreenshotTheme)),
  },
  Publish: {
    DefaultServer: 'https://squint.futo.org/api',
    ServerEnv: 'SQUINT_SERVER',
    Audience: 'squint.futo.org',
    UploadContentType: 'application/octet-stream',
    TempPrefix: 'squint-publish-',
  },
  Cli: {
    Usage:
      'Usage: squint publish <dir> --project <slug> [--release <name>] [--pull-request <n> --commit <sha> --branch <ref>] [--server <url>]',
  },
  Playwright: {
    AttachmentPrefix: 'squint',
    AttachmentSeparator: ':',
    ContentType: 'image/png',
    OutputDir: 'squint-report',
    DefaultViewport: 'default',
    FileExtension: '.png',
    ScreenshotOptions: {
      Page: { fullPage: true, animations: 'disabled' },
      Element: { animations: 'disabled' },
    } as const,
  },
  Github: {
    PullRequestEvents: new Set(['pull_request', 'pull_request_target']),
    WorkflowRunEvent: 'workflow_run',
    PullRequestRef: /^refs\/pull\/(\d+)\/merge$/,
  },
};
