import { describe, test, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { KITS } from './extension-firefox.test';

// Mozilla's add-on linter (the one behind `web-ext lint`) on each Firefox zip. Errors fail; warnings are printed.
async function lint(path: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mod: any = await import('addons-linter');
  const createInstance = mod.createInstance ?? mod.default?.createInstance;
  const linter = createInstance({
    config: { _: [path], logLevel: 'fatal', stack: false, pretty: false, warningsAsErrors: false, metadata: false, output: 'none', boring: false, selfHosted: false },
    runAsBinary: false,
  });
  return linter.run();
}

describe.skipIf(!existsSync('dist/index.html'))('Firefox lint', () => {
  for (const kit of KITS) {
    const version = JSON.parse(readFileSync(`${kit.dir}/manifest.json`, 'utf8')).version;
    const zip = `${kit.base}-${version}-firefox.zip`;
    test(`${kit.name}: no lint errors`, async () => {
      const r = await lint(zip);
      console.log(`lint ${kit.name}: ${r.errors.length} errors, ${r.warnings.length} warnings`);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      for (const w of r.warnings as any[]) console.log(`lint ${kit.name} warning ${w.code}: ${w.message} ${w.file ?? ''}`);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      expect((r.errors as any[]).map((e) => `${e.code}: ${e.message} ${e.file ?? ''}`)).toEqual([]);
    }, 180_000);
  }
});
