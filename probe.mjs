import { github, config as cfg } from './lib/github.mjs';
import { ownerWords } from './lib/decide.mjs';
const api = github({ cfg, env: { GITHUB_REPOSITORY: cfg.gateRepo, GITHUB_TOKEN: process.env.GITHUB_TOKEN }, fetch: (url, o) => {
  if (o.method !== 'GET' && !url.endsWith('/graphql')) throw Error('読むだけ');
  return fetch(url, o);
} });
for (const id of [18, 26]) console.log('札 #' + id, JSON.stringify(ownerWords(await api.issue(id), await api.comments(id), cfg)));