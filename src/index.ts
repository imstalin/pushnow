#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import { setLogin, store } from './config.js';
import { apiGet, apiPost, apiDelete } from './api.js';
import { initProject } from './init.js';
import { deploy } from './deploy.js';
import fs from 'node:fs/promises';
import path from 'node:path';
import { withSpinner } from './cli-util.js';
import { petname } from './petname.js';

const program = new Command();
program
  .name('pushnow')
  .description('Deployly.app CLI')
  .version('0.1.0');

program
  .command('login')
  .description('Login with token and API URL')
  .requiredOption('--token <token>')
  .requiredOption('--api <url>')
  .action((opts) => {
    setLogin(opts.api, opts.token);
    console.log('Saved to config:', store.path);
  });

program
  .command('whoami')
  .description('Show current user')
  .action(async () => {
    const me = await apiGet('/v1/whoami');
    console.log(chalk.green(JSON.stringify(me, null, 2)));
  });

program
  .command('init')
  .description('Create pushnow.json and detect dist dir')
  .action(async () => {
    const res = await initProject();
    console.log(chalk.green(`Created ${res.file} (dist: ${res.dist})`));
  });

program
  .command('deploy')
  .description('Deploy static site from dist')
  .option('--dist <dir>')
  .option('--dry-run')
  .action(async (opts) => {
    const file = path.join(process.cwd(), 'pushnow.json');
    let cfg: any = { dist: opts.dist };
    try { if (!cfg.dist) cfg = JSON.parse(await fs.readFile(file, 'utf8')); } catch {}
    const dir = opts.dist || cfg.dist || 'dist';

    const result = await withSpinner('Deploying…', async () => deploy(dir, !!opts.dryRun));
    if ((result as any).dryRun) {
      console.log(chalk.yellow(`Dry run complete. Files scanned: ${(result as any).files}`));
    } else {
      console.log(chalk.green(`Preview: ${(result as any).preview_url}`));
    }
  });

const deploys = program.command('deploys').description('Manage deploys');

deploys.command('ls').action(async () => {
  const list = await apiGet('/v1/deploys');
  console.table(list);
});

deploys.command('get').argument('<id>').action(async (id) => {
  const one = await apiGet(`/v1/deploys/${id}`);
  console.log(JSON.stringify(one, null, 2));
});

program
  .command('logs')
  .argument('<id>')
  .description('Show client-side logs (MVP)')
  .action(async (id) => {
    // For MVP this could read from a local .pushnow/logs/<id>.log if you write during deploy
    console.log(chalk.gray(`No remote logs yet. (deploy: ${id})`));
  });

const alias = program.command('alias').description('Manage aliases');

alias
  .argument('<deploy-id>')
  .argument('<name>')
  .description('Bind name → https://<name>.deployly.app')
  .action(async (deployId, name) => {
    const res = await apiPost(`/v1/aliases`, { deployId, name });
    console.log(chalk.green(JSON.stringify(res, null, 2)));
  });

alias
  .command('rm')
  .argument('<name>')
  .action(async (name) => {
    const res = await apiDelete(`/v1/aliases/${encodeURIComponent(name)}`);
    console.log(chalk.green(JSON.stringify(res, null, 2)));
  });

program
  .command('rollback')
  .argument('<deploy-id>')
  .option('--alias <name>', 'Alias to repoint')
  .action(async (deployId, opts) => {
    const res = await apiPost(`/v1/rollbacks`, { deployId, alias: opts.alias });
    console.log(chalk.green(JSON.stringify(res, null, 2)));
  });

program
  .command('petname')
  .argument('<seed>')
  .action((seed) => console.log(petname(seed)));

program.parseAsync();

