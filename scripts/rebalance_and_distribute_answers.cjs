const fs = require('fs');
const path = require('path');

function getQuestionsFromBuildScript(scriptName) {
  const content = fs.readFileSync(path.join(__dirname, scriptName), 'utf8');
  let questions = [];
  const modCode = content.replace(/saveSubject\([^)]+\);/g, 'global.__extracted = questions;');
  eval(modCode);
  return global.__extracted;
}

function getEspecifica() {
  const content = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'especifica.ts'), 'utf8');
  const equalsIndex = content.indexOf(' = [');
  return JSON.parse(content.substring(equalsIndex + 3, content.lastIndexOf(']') + 1));
}

// Simple deterministic PRNG based on a seed
function mulberry32(a) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

function balanceAndShuffleQuestions(questions, subjectKey) {
  const n = questions.length;
  // Create a balanced list of target letters: for 150 questions, 30 of each letter
  const targetLetters = [];
  for (let i = 0; i < n; i++) {
    targetLetters.push(LETTERS[i % 5]);
  }

  // Shuffle targetLetters deterministically so that the pattern isn't just A,B,C,D,E,A,B,C,D,E...
  const rngSeed = subjectKey.split('').reduce((acc, c) => acc + c.charCodeAt(0), 12345);
  const rng = mulberry32(rngSeed);
  for (let i = targetLetters.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [targetLetters[i], targetLetters[j]] = [targetLetters[j], targetLetters[i]];
  }

  return questions.map((q, idx) => {
    const targetLetter = targetLetters[idx];
    const targetIndex = LETTERS.indexOf(targetLetter);

    // Find the correct option text
    const correctOpt = q.options.find(o => o.id === q.correctAnswer);
    if (!correctOpt) {
      throw new Error(`Question ${q.id} has invalid correctAnswer: ${q.correctAnswer}`);
    }
    const correctText = correctOpt.text;

    // Get the distractors
    const distractorTexts = q.options
      .filter(o => o.id !== q.correctAnswer)
      .map(o => o.text);

    // Shuffle distractors with a question-specific PRNG
    const qRng = mulberry32(q.id * 7919);
    for (let i = distractorTexts.length - 1; i > 0; i--) {
      const j = Math.floor(qRng() * (i + 1));
      [distractorTexts[i], distractorTexts[j]] = [distractorTexts[j], distractorTexts[i]];
    }

    // Build new options array where index targetIndex gets the correctText
    const newOptions = [];
    let distractorIdx = 0;
    for (let i = 0; i < 5; i++) {
      if (i === targetIndex) {
        newOptions.push({
          id: LETTERS[i],
          text: correctText
        });
      } else {
        newOptions.push({
          id: LETTERS[i],
          text: distractorTexts[distractorIdx++]
        });
      }
    }

    // Sanitize explanation if it had "A alternativa A..."
    let newExplanation = q.explanation;
    if (newExplanation.startsWith('A alternativa A ')) {
      newExplanation = 'A alternativa correta ' + newExplanation.substring('A alternativa A '.length);
    }

    return {
      ...q,
      options: newOptions,
      correctAnswer: targetLetter,
      explanation: newExplanation
    };
  });
}

function saveTS(filename, varName, questions) {
  const targetPath = path.join(__dirname, '..', 'src', 'data', filename);
  const content = `import type { Question } from '../types';\n\nexport const ${varName}: Question[] = ${JSON.stringify(questions, null, 2)};\n`;
  fs.writeFileSync(targetPath, content, 'utf8');
  console.log(`Successfully wrote ${questions.length} questions to ${filename}`);
}

// 1. Específica
const rawEsp = getEspecifica();
const espQuestions = balanceAndShuffleQuestions(rawEsp, 'especifica');
saveTS('especifica.ts', 'ESPECIFICA_QUESTIONS', espQuestions);

// 2. Português
const rawPort = getQuestionsFromBuildScript('build_portugues.cjs');
const portQuestions = balanceAndShuffleQuestions(rawPort, 'portugues');
saveTS('portugues.ts', 'PORTUGUES_QUESTIONS', portQuestions);

// 3. Matemática
const rawMat = getQuestionsFromBuildScript('build_matematica.cjs');
const matQuestions = balanceAndShuffleQuestions(rawMat, 'matematica');
saveTS('matematica.ts', 'MATEMATICA_QUESTIONS', matQuestions);

// 4. Tecnologia
const rawTec = getQuestionsFromBuildScript('build_tecnologia.cjs');
const tecQuestions = balanceAndShuffleQuestions(rawTec, 'tecnologia');
saveTS('tecnologia.ts', 'TECNOLOGIA_QUESTIONS', tecQuestions);

// 5. Conhecimentos Gerais
const rawGer = getQuestionsFromBuildScript('build_gerais.cjs');
const gerQuestions = balanceAndShuffleQuestions(rawGer, 'gerais');
saveTS('gerais.ts', 'GERAIS_QUESTIONS', gerQuestions);

console.log('\n--- Final Distribution Check ---');
[
  { name: 'especifica.ts', q: espQuestions },
  { name: 'portugues.ts', q: portQuestions },
  { name: 'matematica.ts', q: matQuestions },
  { name: 'tecnologia.ts', q: tecQuestions },
  { name: 'gerais.ts', q: gerQuestions }
].forEach(item => {
  const counts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  item.q.forEach(q => counts[q.correctAnswer]++);
  console.log(`${item.name} (${item.q.length} questions):`, counts);
});
