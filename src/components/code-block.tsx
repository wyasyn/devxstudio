'use client'
import React, { JSX } from 'react'
import { useTheme } from 'next-themes'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism'

type CodeBlockProps = {
  language?: string
  code: string
  filename?: string
  showLineNumbers?: boolean
  highlightLines?: string
}

const CodeBlock: React.FC<CodeBlockProps> = ({
  language = 'javascript',
  code,
  filename,
  showLineNumbers = true,
  highlightLines,
}) => {
  const { theme, resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  // Parse highlight lines string into array of numbers
  interface HighlightLinesParser {
    (highlightStr?: string): number[]
  }

  const parseHighlightLines: HighlightLinesParser = (highlightStr) => {
    if (!highlightStr) return []

    const lines: number[] = []
    const parts: string[] = highlightStr.split(',')

    parts.forEach((part: string) => {
      part = part.trim()
      if (part.includes('-')) {
        const [start, end]: number[] = part.split('-').map((n) => parseInt(n.trim()))
        for (let i = start; i <= end; i++) {
          lines.push(i)
        }
      } else {
        lines.push(parseInt(part))
      }
    })

    return lines
  }

  const highlightedLines = parseHighlightLines(highlightLines)

  // Custom line props for highlighting
  interface LineProps {
    style: React.CSSProperties
  }

  type LinePropsFn = (lineNumber: number) => LineProps

  const lineProps: LinePropsFn = (lineNumber) => {
    const style: React.CSSProperties = {}
    if (highlightedLines.includes(lineNumber)) {
      style.backgroundColor = isDark ? 'rgba(255, 255, 0, 0.1)' : 'rgba(255, 235, 59, 0.2)'
      style.display = 'block'
      style.margin = '0 -1rem'
      style.padding = '0 1rem'
    }
    return { style }
  }

  // Theme-aware styles
  const headerClasses = isDark
    ? 'bg-gray-800 text-gray-300 border-gray-700'
    : 'bg-gray-100 text-gray-700 border-gray-300'

  const buttonClasses = isDark
    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
    : 'bg-gray-200 hover:bg-gray-300 text-gray-700'

  const lineNumberStyle = {
    minWidth: '3em',
    paddingRight: '1em',
    color: isDark ? '#6B7280' : '#9CA3AF',
    backgroundColor: 'transparent',
    borderRight: isDark ? '1px solid #374151' : '1px solid #D1D5DB',
    marginRight: '1em',
  }

  return (
    <div className="code-block-container my-6">
      {filename && (
        <div
          className={`code-header px-4 py-2 text-sm font-mono rounded-t-lg border-b ${headerClasses}`}
        >
          <span className={isDark ? 'text-blue-400' : 'text-blue-600'}>📁</span> {filename}
        </div>
      )}

      <div className={`relative ${filename ? 'rounded-t-none' : ''} rounded-lg overflow-hidden`}>
        <SyntaxHighlighter
          language={language}
          style={isDark ? oneDark : oneLight}
          showLineNumbers={showLineNumbers}
          lineNumberStyle={lineNumberStyle}
          customStyle={{
            margin: 0,
            borderRadius: filename ? '0 0 0.5rem 0.5rem' : '0.5rem',
            fontSize: '0.875rem',
            lineHeight: '1.5',
          }}
          lineProps={lineProps}
          wrapLines={true}
        >
          {code}
        </SyntaxHighlighter>

        {/* Copy button */}
        <button
          className={`absolute top-2 right-2 p-2 rounded transition-colors ${buttonClasses}`}
          onClick={() => navigator.clipboard.writeText(code)}
          title="Copy code"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
        </button>
      </div>
    </div>
  )
}

// Usage in your blog post renderer
interface RichTextNode {
  type: string
  language?: string
  code?: string
  filename?: string
  showLineNumbers?: boolean
  highlightLines?: string
  content?: RichTextNode[]
  children?: RichTextNode[]
  level?: number
  text?: string
  bold?: boolean
  italic?: boolean
}

interface RichTextRendererProps {
  content: RichTextNode[]
}

const RichTextRenderer: React.FC<RichTextRendererProps> = ({ content }) => {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  interface CalloutNode extends RichTextNode {
    type: 'callout'
    content: RichTextNode[]
    calloutType: 'info' | 'warning' | 'success' | 'error'
  }

  interface CodeNode extends RichTextNode {
    type: 'code'
    language?: string
    code: string
    filename?: string
    showLineNumbers?: boolean
    highlightLines?: string
  }

  interface ParagraphNode extends RichTextNode {
    type: 'paragraph'
    children: RichTextNode[]
  }

  interface HeadingNode extends RichTextNode {
    type: 'heading'
    level: number
    children: RichTextNode[]
  }

  interface TextNode extends Omit<RichTextNode, 'code'> {
    type: 'text'
    text: string
    bold?: boolean
    italic?: boolean
    code?: boolean
  }

  type RenderableNode = CodeNode | CalloutNode | ParagraphNode | HeadingNode | TextNode

  const renderNode = (node: RenderableNode, index: number): React.ReactNode => {
    switch (node.type) {
      case 'code':
        return (
          <CodeBlock
            key={index}
            language={node.language}
            code={node.code}
            filename={node.filename}
            showLineNumbers={node.showLineNumbers}
            highlightLines={node.highlightLines}
          />
        )

      case 'callout':
        // Theme-aware callout styles
        const calloutStyles: Record<string, string> = isDark
          ? {
              info: 'bg-blue-900/20 border-blue-600/50 text-blue-200',
              warning: 'bg-yellow-900/20 border-yellow-600/50 text-yellow-200',
              success: 'bg-green-900/20 border-green-600/50 text-green-200',
              error: 'bg-red-900/20 border-red-600/50 text-red-200',
            }
          : {
              info: 'bg-blue-50 border-blue-200 text-blue-800',
              warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
              success: 'bg-green-50 border-green-200 text-green-800',
              error: 'bg-red-50 border-red-200 text-red-800',
            }

        const calloutType = (node as CalloutNode).calloutType || 'info'

        return (
          <div key={index} className={`p-4 border-l-4 rounded-r ${calloutStyles[calloutType]}`}>
            <RichTextRenderer content={node.content as RichTextNode[]} />
          </div>
        )

      case 'paragraph':
        return (
          <p key={index} className="mb-4">
            {node.children?.map((child, childIndex) =>
              renderNode(child as RenderableNode, childIndex),
            )}
          </p>
        )

      case 'heading':
        const HeadingTag = `h${node.level}` as keyof JSX.IntrinsicElements
        return React.createElement(
          HeadingTag as string,
          {
            key: index,
            className: `font-bold mb-4 ${node.level === 2 ? 'text-2xl' : 'text-xl'}`,
          },
          node.children?.map((child, childIndex) =>
            renderNode(child as RenderableNode, childIndex),
          ),
        )

      case 'text':
        let text: React.ReactNode = node.text
        if (node.bold) text = <strong>{text}</strong>
        if (node.italic) text = <em>{text}</em>
        if (node.code) {
          const inlineCodeClasses = isDark
            ? 'bg-gray-800 text-gray-200 px-1 rounded'
            : 'bg-gray-100 text-gray-800 px-1 rounded'
          text = <code className={inlineCodeClasses}>{text}</code>
        }
        return text

      default:
        return null
    }
  }

  return (
    <div className="prose max-w-none dark:prose-invert">
      {content?.map((node, index) => renderNode(node as RenderableNode, index))}
    </div>
  )
}

export { CodeBlock, RichTextRenderer }
