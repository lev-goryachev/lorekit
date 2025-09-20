#!/usr/bin/env node
const args = process.argv.slice(2);
if (args.includes('--help') || args.length === 0) {
  console.log(`Lorekit CLI (docm)
Usage: lore docm <command> [options]

Commands:
  init        Full generation (dry-run by default)
  on-commit   Incremental generation between --base and --head

Options:
  --config <path>   Path to docmesh.config.yaml
  --dry-run         Preview changes (no write)
  --write           Apply changes
  --base <ref>      Base git ref
  --head <ref>      Head git ref
`);
  process.exit(0);
}

console.log('Command stub:', args.join(' '));


