const fs = require('fs');
const path = require('path');

const files = [
  'src/data/especifica.ts',
  'src/data/portugues.ts',
  'src/data/matematica.ts',
  'src/data/tecnologia.ts',
  'src/data/gerais.ts'
];

files.forEach(relPath => {
  const fullPath = path.join(__dirname, '..', relPath);
  let content = fs.readFileSync(fullPath, 'utf8');
  content = content.replace("import { Question } from '../types';", "import type { Question } from '../types';");
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log(`Updated ${relPath}`);
});
