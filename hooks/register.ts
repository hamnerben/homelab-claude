import type { Register } from 'claude-code'

// homelab-claude: one Claude setup shared by Ben's three computers (see README.md).
// Guards secrets: refuses reading .env / token / key files and commands that print secrets.

// Rules and notes reach each session through CLAUDE.md imports (see README.md), not a hook: Ben's org requires the
// built-in sec-default plugin, which skips personal plugins' prompt hooks (found 2027-01-01).

export const register: Register = on => {
  // ---------------------------------------------------------------- secrets guard

  // file names that hold secrets (either slash; .env.example and public keys are fine)
  const SECRET_PATH = /(^|[\\/])\.env(?!\.example)(\.[^\\/]*)?$|\.env$|[\\/]token$|[\\/]credentials?(\.json)?$|[\\/]\.ssh[\\/]id_[^\\/.]+$|[\\/]secrets?[\\/]/i
  const READERS = new Set(['cat', 'head', 'tail', 'less', 'more', 'bat', 'grep', 'egrep', 'rg', 'ag', 'sed', 'awk', 'strings', 'xxd', 'od', 'hexdump', 'base64', 'type', 'get-content', 'gc', 'select-string', 'findstr', 'cp', 'scp', 'rsync', 'python', 'python3', 'node', 'perl', 'jq', 'yq', 'sort', 'uniq', 'diff', 'cut', 'tr', 'nl', 'tac'])
  const SECRET_WORD = /\.env\b(?!\.example)|[\\/]token\b|credentials|\.ssh[\\/]id_(?!.*\.pub)/i
  const PRINTS = /(^|[;&|]\s*)(env|printenv|set)\s*($|[;&|>])|\bprintenv\b|\bset\s+-x\b|\bdocker\s+(inspect|compose\s+config)\b|\bdocker-compose\s+config\b|\bGet-ChildItem\s+env:|\bdir\s+env:/i
  const why = 'homelab-claude: secrets never pass through an AI. Use them by reference only (source the file into a command), or ask Ben.'

  const denyPath = (p: unknown) => typeof p === 'string' && SECRET_PATH.test(p)

  on('tool.call', { tool: ['Read', 'Edit', 'Write', 'NotebookEdit'] }, ($, e: any, next) => {
    const p = e.file_path || e.notebook_path
    return denyPath(p) ? { deny: `${why} (${e.tool} ${p})` } : next(e)
  }).catch(($, e, next) => (next.called ? next(e) : { deny: 'homelab-claude: its secrets guard failed, so the call was stopped.' }))

  on('tool.call', { tool: 'Grep' }, ($, e: any, next) => (denyPath(e.path) || (typeof e.glob === 'string' && /\.env|token/i.test(e.glob)) ? { deny: `${why} (Grep ${e.path || e.glob})` } : next(e)))
    .catch(($, e, next) => (next.called ? next(e) : { deny: 'homelab-claude: its secrets guard failed, so the call was stopped.' }))

  on('tool.call', { tool: 'Bash' }, ($, e: any, next) => {
    const c = String(e.command || '')
    // the rules' own "is it filled in?" check (awk ... length ... exit, no print) stays allowed
    const lengthCheck = /\bawk\b/.test(c) && /length\(/.test(c) && !/print/.test(c)
    if (PRINTS.test(c)) return { deny: `${why} (this command would print the environment or a config with secrets)` }
    // a part of the command (split at ; & | ( ) newlines) that starts with a reader and names a secret file;
    // judging each part alone keeps "... token ... | tail" from counting (false alarm, 2027-01-01)
    const reads = c.split(/[;&|()\n]|\$\(|`/).some(seg => {
      const part = seg.trim().replace(/^['"]+/, '').replace(/^(sudo|env\s+\S+=\S+|command|exec|time)\s+/, '')
      const word = (part.split(/\s+/)[0] || '').toLowerCase().replace(/^.*[\\/]/, '')
      return READERS.has(word) && SECRET_WORD.test(part)
    }) || /<\s*\S*(\.env|[\\/]token\b|credentials)/i.test(c)
    if (!lengthCheck && reads) return { deny: `${why} (this command reads a secret file)` }
    return next(e)
  }).catch(($, e, next) => (next.called ? next(e) : { deny: 'homelab-claude: its secrets guard failed, so the call was stopped.' }))
}
