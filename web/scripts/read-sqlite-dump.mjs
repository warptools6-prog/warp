import fs from 'fs'
import path from 'path'

const dumpFile = 'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/sqlite-dump.txt'

if (fs.existsSync(dumpFile)) {
  const content = fs.readFileSync(dumpFile, 'utf-16le')
  console.log('Tamanho de sqlite-dump.txt:', content.length, 'caracteres')
  const lines = content.split(/\r?\n/)
  console.log('Total de linhas:', lines.length)

  const insertLines = lines.filter(l => l.toUpperCase().includes('INSERT INTO'))
  console.log('Linhas INSERT INTO:', insertLines.length)
  for (const l of insertLines.slice(0, 10)) {
    console.log(l.slice(0, 150))
  }
} else {
  console.log('sqlite-dump.txt nao encontrado')
}
