import { readFileSync } from 'fs'

function countFile(filePath, varName) {
  let content = readFileSync(filePath, 'utf-8')
  // strip const declaration and trailing semicolon
  content = content.trim()
  if (content.startsWith(`const ${varName} =`)) {
    content = content.replace(`const ${varName} =`, '')
  }
  if (content.endsWith(';')) {
    content = content.slice(0, -1)
  }
  
  try {
    const data = JSON.parse(content)
    console.log(`\n=== File: ${filePath} ===`)
    console.log(`Total packs/groups: ${data.length}`)
    
    let totalFiles = 0
    const catCounts = {}
    
    data.forEach(pack => {
      const filesCount = pack.files ? pack.files.length : 0
      totalFiles += filesCount
      catCounts[pack.category] = (catCounts[pack.category] || 0) + filesCount
    })
    
    console.log(`Total files inside: ${totalFiles}`)
    console.log("Counts by category:", catCounts)
  } catch (error) {
    console.error(`Error parsing ${filePath}:`, error.message)
  }
}

countFile('../../MotionAki/assets_data.js', 'ASSETS_DATA')
countFile('../../MotionAki/drive_assets_data.js', 'DRIVE_ASSETS_DATA')
