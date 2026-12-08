import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

function convertToCRLF(content) {
  // Replace all line endings with CRLF
  return content.replace(/\r?\n/g, '\r\n')
}

function processDirectory(dir) {
  const items = readdirSync(dir)
  
  items.forEach(item => {
    const fullPath = join(dir, item)
    const stat = statSync(fullPath)
    
    if (stat.isDirectory()) {
      processDirectory(fullPath)
    } else if (item.endsWith('.html') || item.endsWith('.css') || item.endsWith('.js') || item.endsWith('.php')) {
      try {
        const content = readFileSync(fullPath, 'utf8')
        const converted = convertToCRLF(content)
        writeFileSync(fullPath, converted, 'utf8')
        console.log(`✓ Converted: ${item}`)
      } catch (error) {
        console.error(`✗ Error converting ${item}:`, error.message)
      }
    }
  })
}

console.log('\nConverting files to Windows format (CRLF)...\n')

const distDir = join(__dirname, '../dist')
console.log('Converting dist/ directory...')
processDirectory(distDir)

console.log('\n✓ All files converted to Windows format (CRLF)\n')
