'use client';

import {CodeBlock} from '@animate-ui/react/primitives/code-block';

const CODE = `const developer = {
  name: 'Ivan Pavlenko',
  role: 'Full Stack Developer',
  experience: '7+ years',

  stack: {
    frontend: [
      'React', 'TypeScript',
      'Next.js', 'Vue.js',
    ],
    backend: [
      'Node.js', 'NestJS',
      'Express.js',
    ],
  },

  principles: [
    'Clean Architecture',
    'SOLID', 'DRY', 'KISS',
  ],

  availableForWork: true,
} as const;`;

const LINE_COUNT = CODE.split('\n').length;
const LINE_HEIGHT = '1.625rem';
const CODE_PADDING_Y = '1.5rem';
const CODE_HEIGHT = `calc(${LINE_COUNT} * ${LINE_HEIGHT} + ${CODE_PADDING_Y})`;

const controls = [
    {label: 'Close', className: 'bg-text-muted'},
    {label: 'Minimize', className: 'bg-secondary'},
    {label: 'Zoom', className: 'bg-accent'},
] as const;

export function DeveloperCodeEditor() {
    return (
        <div className="developer-editor relative mx-auto w-full max-w-[36rem]">
            <style>{EDITOR_CSS}</style>
            <div
                role="region"
                aria-label="TypeScript example, developer.ts"
                className="overflow-hidden rounded-[16px] border border-line bg-surface shadow-[0_0_32px_var(--color-glow)]"
            >
                <div className="relative flex h-10 items-center border-b border-line bg-elevated px-4">
                    <div className="flex items-center gap-2" aria-hidden="true">
                        {controls.map((control) => (
                            <span key={control.label} className={`size-3 rounded-full ${control.className}`}/>
                        ))}
                    </div>
                    <p className="pointer-events-none absolute inset-x-0 text-center font-mono text-[13px] text-text-secondary">
                        developer.ts
                    </p>
                </div>
                <CodeBlock
                    code={CODE}
                    lang="typescript"
                    theme="dark"
                    themes={{light: 'github-dark', dark: 'github-dark'}}
                    writing
                    delay={500}
                    duration={9000}
                    inView
                    inViewOnce
                    className="developer-editor__code overflow-hidden"
                    style={{height: CODE_HEIGHT}}
                />
                <div
                    className="flex h-7 items-center justify-between border-t border-line bg-elevated px-3 font-mono text-[11px] text-text-muted">
                    <span>TypeScript</span>
                    <span>UTF-8</span>
                </div>
            </div>
        </div>
    );
}

const EDITOR_CSS = `
.developer-editor__code pre,
.developer-editor__code code {
  margin: 0;
  background: transparent !important;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.developer-editor__code code {
  display: flex;
  flex-direction: column;
  font-size: 0;
  line-height: 0;
}

.developer-editor__code pre {
  padding: 0.75rem 1rem;
  counter-reset: editor-line;
}

.developer-editor__code .line {
  display: block;
  font-size: 13px;
  line-height: ${LINE_HEIGHT};
  min-height: ${LINE_HEIGHT};
  white-space: pre;
  counter-increment: editor-line;
}

.developer-editor__code .line::before {
  content: counter(editor-line);
  display: inline-block;
  width: 2ch;
  margin-right: 1.25rem;
  color: var(--color-text-muted);
  text-align: right;
  user-select: none;
}

.developer-editor__code[data-writing='true']:not([data-done='true']) .line:last-child::after {
  content: '';
  display: inline-block;
  width: 1px;
  height: 1em;
  margin-left: 1px;
  vertical-align: text-bottom;
  background: var(--color-accent);
  animation: developer-editor-caret 1s steps(1) infinite;
}

@media (prefers-reduced-motion: reduce) {
  .developer-editor__code[data-writing='true']:not([data-done='true']) .line:last-child::after {
    content: none;
    animation: none;
  }
}

@keyframes developer-editor-caret {
  50% {
    opacity: 0;
  }
}
`;
