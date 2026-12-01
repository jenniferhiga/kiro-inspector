/**
 * Babel plugin that injects two attributes on every JSX element during
 * development:
 *
 *   data-source="src/pages/home.tsx:42"             (relative, for prompts)
 *   data-source-abs="/Users/.../src/pages/home.tsx:42"  (absolute, for editor URLs)
 *
 * Why two? The relative path is portable and short, which is what you want
 * in the copied prompt. The absolute path is what OS-level editor protocol
 * handlers (kiro://, vscode://, cursor://) need to find the file — they
 * resolve the path from the filesystem root, not from your project.
 *
 * Works with any project structure (src/, app/, pages/, etc.)
 */
module.exports = function addSourceAttributes() {
  const t = require('@babel/types')
  const path = require('path')

  return {
    visitor: {
      JSXOpeningElement(nodePath, state) {
        const filename = state.filename
        if (!filename || filename.includes('node_modules')) return

        const line = nodePath.node.loc?.start?.line
        if (!line) return

        // Relative path for the copied prompt
        const cwd = state.cwd || process.cwd()
        const relPath = path.relative(cwd, filename).replace(/\\/g, '/')
        // Absolute path for editor protocol handlers
        const absPath = filename.replace(/\\/g, '/')

        const attrs = nodePath.node.attributes
        const hasAttr = (name) =>
          attrs.some(a => t.isJSXAttribute(a) && t.isJSXIdentifier(a.name, { name }))

        if (!hasAttr('data-source')) {
          attrs.push(
            t.jsxAttribute(
              t.jsxIdentifier('data-source'),
              t.stringLiteral(relPath + ':' + line)
            )
          )
        }
        if (!hasAttr('data-source-abs')) {
          attrs.push(
            t.jsxAttribute(
              t.jsxIdentifier('data-source-abs'),
              t.stringLiteral(absPath + ':' + line)
            )
          )
        }
      },
    },
  }
}
