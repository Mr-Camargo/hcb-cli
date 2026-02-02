import { Command } from 'commander';

const program = new Command();

program
  .name('HCB CLI')
  .description('The unofficial CLI for HCB')
  .version('0.0.1-beta');

program
  .command('greet')
  .description('Greet someone')
  .option('-n, --name <name>', 'name to greet', 'World')
  .action((options) => {
    console.log(`Hello, ${options.name}`);
  });

program.parse();