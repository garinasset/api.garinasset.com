interface TerminalLink {
  label: string
  href: string
}

interface TerminalLine {
  type: 'command' | 'text' | 'group' | 'api' | 'contact' | 'prompt' | 'spacer'
  text?: string
  status?: '✓' | '✳'
  links?: TerminalLink[]
}

const TYPING_SPEED_MS = 16

const lines: TerminalLine[] = [
  {
    type: 'command',
    text: '我是谁?',
  },
  {
    type: 'text',
    text: 'API 目录 - 嘉林资产 .',
  },
  {
    type: 'text',
    text: '',
  },
  {
    type: 'text',
    text: '我们已经做的和正在做的 :',
  },
  {
    type: 'group',
    text: '嘉林网络基础设施',
  },
  {
    type: 'api',
    text: '道岔 DNS',
    status: '✓',
    links: [
      {
        label: 'OpenWrt - Luci',
        href: 'https://github.com/garinasset/updns',
      },
      {
        label: '官方主页',
        href: 'https://downloads.garinasset.com/updns/',
      },
    ],
  },
  {
    type: 'group',
    text: '嘉林资讯',
  },
  {
    type: 'api',
    text: '沿线新鲜事',
    status: '✳',
    links: [
      {
        label: 'API',
        href: '#',
      },
      {
        label: '官方主页',
        href: 'https://line.garinasset.com',
      },
    ],
  },
  {
    type: 'group',
    text: '嘉林数据',
  },
  {
    type: 'api',
    text: 'IP 地理',
    status: '✓',
    links: [
      {
        label: 'API',
        href: 'https://api.garinasset.com/ip/redoc',
      },
      {
        label: '官方主页',
        href: 'https://ip.garinasset.com',
      },
    ],
  },
  {
    type: 'api',
    text: '厘查',
    status: '✳',
    links: [
      {
        label: 'API',
        href: '#',
      },
      {
        label: '官方主页',
        href: 'https://leak-check.garinasset.com',
      },
    ],
  },
  {
    type: 'api',
    text: '洞见',
    status: '✳',
    links: [
      {
        label: 'API',
        href: '#',
      },
      {
        label: '官方主页',
        href: '#',
      },
    ],
  },
  {
    type: 'spacer',
  },
  {
    type: 'text',
    text: '未来我们还会做更多伟大的事情 .',
  },
  {
    type: 'contact',
    text: '✉️ ',
    links: [
      {
        label: '联系我们',
        href: 'mailto:contact@garinasset.com?subject=API 目录',
      },
    ],
  },
  {
    type: 'prompt',
  },
]

function Prompt() {
  return (
    <span className="terminal-prompt">
      <span className="terminal-user-at-host">
        api@garinasset.com
      </span>

      <span className="terminal-path">:~</span>

      <span className="terminal-symbol">$</span>
    </span>
  )
}

function TerminalLineView({ line, isLastInGroup }: { line: TerminalLine; isLastInGroup: boolean }) {
  const text = line.text ?? ''

  if (line.type === 'command') {
    return (
      <div>
        <Prompt />

        <span className="ml-2">
          {text}
        </span>
      </div>
    )
  }

  if (line.type === 'group') {
    return (
      <div className="mt-3 text-zinc-400">
        <span className="mr-2 text-zinc-600" aria-hidden="true">▸</span>
        {text}
      </div>
    )
  }

  if (line.type === 'spacer') {
    return <div className="h-3" aria-hidden="true" />
  }

  if (line.type === 'api') {
    return (
      <div className="flex items-start">
        <span className="mr-2 whitespace-pre text-zinc-600" aria-hidden="true">
          {isLastInGroup ? '└──' : '├──'}
        </span>
        <div>
          <span className="mr-2 text-emerald-400">{line.status}</span>
          {text}

          {line.links && (
            <span className="ml-3 inline-flex flex-wrap gap-x-4">
              {line.links.map((link) => {
                const available = link.href !== '#'

                if (!available) {
                  return (
                    <span
                      key={link.label}
                      className="text-zinc-700"
                    >
                      [{link.label}]
                    </span>
                  )
                }

                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      text-zinc-400
                      underline
                      underline-offset-4
                      transition-colors
                      hover:text-white
                    "
                  >
                    [{link.label}]
                  </a>
                )
              })}
            </span>
          )}
        </div>
      </div>
    )
  }

  if (line.type === 'contact') {
    return (
      <div>
        {text}

        {line.links && (
          <span className="ml-0">
            {line.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="
                  text-zinc-400
                  underline
                  underline-offset-4
                  transition-colors
                  hover:text-white
                "
              >
                {link.label}
              </a>
            ))}
          </span>
        )}
      </div>
    )
  }

  if (line.type === 'prompt') {
    return (
      <div>
        <Prompt />
        {' '}
        <span className="terminal-cursor" />
      </div>
    )
  }

  return <div>{text}</div>
}

export function Terminal() {
  return (
    <section className="font-mono text-sm leading-7 text-zinc-300 sm:text-base">
      {/* 静态终端标题 */}
      <div className="px-5 pt-8 sm:px-8 sm:pt-10">
        <div
          className="
            text-center
            text-base
            font-bold
            tracking-[0.2em]
            text-white
            sm:text-lg
          "
        >
          api.garinasset.com
        </div>
      </div>

      {/* 静态全宽分割线 */}
      <div className="mt-4 h-px w-full bg-zinc-800" />

      {/* 终端输出 */}
      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10">
        {lines.map((line, index) => {
          const delay = lines
            .slice(0, index)
            .reduce((total, previousLine) => {
              const previousText = previousLine.text ?? ''

              return total + previousText.length * TYPING_SPEED_MS
            }, 0)
          const textLength = line.text?.length ?? 0
          const duration = textLength * TYPING_SPEED_MS
          const steps = Math.max(textLength, 1)

          return (
            <div
              key={index}
              className="terminal-line"
              style={{
                animation: `terminal-typewriter ${duration}ms steps(${steps}, end) ${delay}ms both`,
              }}
            >
              <TerminalLineView line={line} isLastInGroup={lines[index + 1]?.type !== 'api'} />
            </div>
          )
        })}
      </div>
    </section>
  )
}