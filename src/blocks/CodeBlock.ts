import { Block } from 'payload'

export const CodeBlock: Block = {
  slug: 'code',
  labels: {
    singular: 'Code',
    plural: 'Code',
  },
  fields: [
    {
      name: 'language',
      type: 'select',
      label: 'Programming Language',
      defaultValue: 'javascript',
      options: [
        { label: 'JavaScript', value: 'javascript' },
        { label: 'TypeScript', value: 'typescript' },
        { label: 'Python', value: 'python' },
        { label: 'Java', value: 'java' },
        { label: 'C++', value: 'cpp' },
        { label: 'C#', value: 'csharp' },
        { label: 'PHP', value: 'php' },
        { label: 'Ruby', value: 'ruby' },
        { label: 'Go', value: 'go' },
        { label: 'Rust', value: 'rust' },
        { label: 'Swift', value: 'swift' },
        { label: 'Kotlin', value: 'kotlin' },
        { label: 'HTML', value: 'html' },
        { label: 'CSS', value: 'css' },
        { label: 'SCSS', value: 'scss' },
        { label: 'JSON', value: 'json' },
        { label: 'XML', value: 'xml' },
        { label: 'YAML', value: 'yaml' },
        { label: 'Markdown', value: 'markdown' },
        { label: 'SQL', value: 'sql' },
        { label: 'Bash', value: 'bash' },
        { label: 'Shell', value: 'shell' },
        { label: 'PowerShell', value: 'powershell' },
        { label: 'Docker', value: 'dockerfile' },
        { label: 'GraphQL', value: 'graphql' },
        { label: 'Plain Text', value: 'text' },
      ],
    },
    {
      name: 'code',
      type: 'textarea',
      label: 'Code',
      required: true,
      admin: {
        rows: 15,
        placeholder: 'Paste your code here...',
      },
    },
    {
      name: 'filename',
      type: 'text',
      label: 'Filename (Optional)',
      admin: {
        placeholder: 'e.g., app.js, styles.css, config.json',
      },
    },
    {
      name: 'showLineNumbers',
      type: 'checkbox',
      label: 'Show Line Numbers',
      defaultValue: true,
    },
    {
      name: 'highlightLines',
      type: 'text',
      label: 'Highlight Lines (Optional)',
      admin: {
        placeholder: 'e.g., 1,3,5-8 or 10-15',
        description:
          'Specify line numbers to highlight. Use commas for individual lines and hyphens for ranges.',
      },
    },
  ],
}
