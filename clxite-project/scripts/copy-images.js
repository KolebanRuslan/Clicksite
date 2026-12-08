import { copyFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'fs'
import { join, relative, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const srcDir = join(__dirname, '../src/assets/images')
const destDir = join(__dirname, '../public/images')

function copyDirectory(src, dest) {
  // Create destination directory if it doesn't exist
  if (!existsSync(dest)) {
    mkdirSync(dest, { recursive: true })
  }

  // Read all items in the source directory
  const items = readdirSync(src)

  items.forEach(item => {
    const srcPath = join(src, item)
    const destPath = join(dest, item)
    const stat = statSync(srcPath)

    if (stat.isDirectory()) {
      // Recursively copy subdirectories
      copyDirectory(srcPath, destPath)
    } else {
      // Copy files
      copyFileSync(srcPath, destPath)
      const relativePath = relative(join(__dirname, '..'), destPath)
      console.log(`✓ Copied: ${item} -> ${relativePath}`)
    }
  })
}

console.log('Copying images from src/assets/images to public/images...')
copyDirectory(srcDir, destDir)
console.log('✓ All images copied successfully!')
