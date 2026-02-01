#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const { AgentMemory } = require('../lib/index.js');

const memory = new AgentMemory('agent');

program
  .name('agent-memory')
  .version('1.0.0')
  .description('Persistent memory for AI agents');

program
  .command('log <entry>')
  .description('Log daily entry')
  .action((entry) => {
    memory.logDaily(entry);
    console.log(chalk.green('✅ Logged'));
  });

program
  .command('learn <title> <description>')
  .option('-c, --category <cat>', 'Category', 'general')
  .description('Record a lesson learned')
  .action((title, description, options) => {
    memory.addLesson(title, description, options.category);
    console.log(chalk.green('✅ Lesson recorded'));
  });

program
  .command('lessons [category]')
  .description('Show all lessons')
  .action((category) => {
    const lessons = memory.getLessons(category);
    console.log(chalk.cyan('\n📚 Lessons Learned\n'));
    lessons.forEach((l, i) => {
      console.log(`${i + 1}. ${chalk.yellow(l.title)} [${l.category}]`);
      console.log(`   ${l.description}`);
      console.log(`   Applied: ${l.applied} times\n`);
    });
  });

program
  .command('apply <lessonId>')
  .description('Mark lesson as applied')
  .action((id) => {
    memory.applyLesson(parseInt(id));
    console.log(chalk.green('✅ Lesson applied'));
  });

program
  .command('stats')
  .description('Show memory statistics')
  .action(() => {
    const stats = memory.getStats();
    console.log(chalk.cyan('\n📊 Memory Stats\n'));
    console.log(`Memory size: ${stats.memorySize} characters`);
    console.log(`Lessons learned: ${stats.lessonsCount}`);
    console.log(`Daily logs: ${stats.dailyLogsCount}`);
    console.log(`Avg applications per lesson: ${stats.avgLessonApplications}\n`);
  });

program.parse(process.argv);
