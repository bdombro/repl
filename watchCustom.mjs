import fs from 'fs';
import typescript from 'typescript';

await main();

async function main() {
  const replFile = 'repl.ts';
  await runOnChange(replFile);
  fs.watch(replFile, async (eventType, filename) => {
    if (eventType === 'change') {
      await runOnChange(replFile);
    }
  });
}

async function runOnChange(filename) {
  const ts = fs.readFileSync(filename, 'utf8');
  if (ts === runOnChange.last) return;
  runOnChange.last = ts;

  const js = transpileTypeScript(ts);
  console.log(`\x1b[90m${new Date().toTimeString()}\x1b[0m`);
  try {
    // Use dynamic import of a data URL so top-level await works instead of eval(js)
    // Add a timestamp comment for cache busting instead of query params
    const jsWithTimestamp = `// ${Date.now()}\n${js}`;
    const moduleUrl = `data:text/javascript,${encodeURIComponent(jsWithTimestamp)}`;
    await import(moduleUrl);
  } catch (e) {
    console.error(e);
  }
  console.log('');
}
runOnChange.last = '';

function transpileTypeScript(sourceCode) {
  // Transpile options
  const compilerOptions = {
    target: typescript.ScriptTarget.ES2022,
    module: typescript.ModuleKind.ESNext,
    strict: false,
    esModuleInterop: true,
    skipLibCheck: true,
    forceConsistentCasingInFileNames: true,
  };

  const result = typescript.transpile(sourceCode, compilerOptions);
  return result;
}
