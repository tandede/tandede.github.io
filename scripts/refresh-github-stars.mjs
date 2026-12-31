// Run with an authenticated GitHub CLI: node --experimental-strip-types scripts/refresh-github-stars.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { openSourceProjects } from '../app/open-source-data.ts';

const repos = openSourceProjects.map(({ href }) => {
  const match = /^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/?$/i.exec(href);
  if (!match) throw new Error(`Invalid GitHub repository URL: ${href}`);
  return `${match[1]}/${match[2]}`.toLowerCase();
}).sort();

const fields = repos.map((repo, index) => {
  const [owner, name] = repo.split('/');
  return `r${index}: repository(owner: "${owner}", name: "${name}") { isPrivate stargazerCount }`;
});
const { data, errors } = JSON.parse(execFileSync('gh', ['api', 'graphql', '--input', '-'], {
  input: JSON.stringify({ query: `query { ${fields.join('\n')} }` }),
  encoding: 'utf8',
  timeout: 30_000,
}));
if (errors?.length || !data) throw new Error('Incomplete GitHub response. Retaining the previous snapshot.');

// Validate the complete response before replacing the last known good values.
const stars = Object.fromEntries(repos.map((repo, index) => {
  const entry = data[`r${index}`];
  if (entry?.isPrivate !== false || !Number.isSafeInteger(entry.stargazerCount) || entry.stargazerCount < 0) {
    throw new Error(`Missing public star count for ${repo}. Retaining the previous snapshot.`);
  }
  return [repo, entry.stargazerCount];
}));
const file = new URL('../app/github-stars.json', import.meta.url);
const previous = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null;
// The timestamp describes the last change. A check alone should not cause a Pages deployment.
if (isDeepStrictEqual(previous?.stars, stars)) {
  console.log(`Star counts unchanged for all ${repos.length} repositories.`);
} else {
  const snapshot = { updatedAt: new Date().toISOString(), stars };
  writeFileSync(file, JSON.stringify(snapshot, null, 2) + '\n');
  console.log(`Updated star counts for ${repos.length} repositories at ${snapshot.updatedAt}.`);
}
