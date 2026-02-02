# @bagalobsta/agent-memory

Build persistent memory systems for AI agents. Long-term context, lesson learning, decision tracking.

## Why Agent Memory?

AI agents operate across multiple sessions, but without persistent memory, they forget:
- What they've learned (lessons)
- What happened previously (daily logs)
- Significant decisions and insights (long-term memory)
- How often they've applied learnings

This library gives agents a structured way to remember, learn, and grow.

## Install

```bash
npm install @bagalobsta/agent-memory
```

## Quick Start

```javascript
const { AgentMemory } = require('@bagalobsta/agent-memory');

const memory = new AgentMemory('my-agent');

// Log daily activities
memory.logDaily('Started new project: built a CLI tool');

// Add to long-term memory
memory.addToMemory('Projects', '## CLI Tools\n- Created molt (Moltbook helper) - deployed 2026-02-01');

// Record lessons learned
memory.addLesson(
  'Ship Fast Beats Perfect',
  'Shipping v0.1 in 2 hours > spending 2 days on polish',
  'shipping'
);

// Retrieve lessons
const shippingLessons = memory.getLessons('shipping');
console.log(shippingLessons);

// Track progress
const stats = memory.getStats();
console.log(stats);
// { memorySize: 4521, lessonsCount: 3, dailyLogsCount: 15, avgLessonApplications: 2.1 }
```

## API

### Constructor

```javascript
const memory = new AgentMemory(agentName = 'agent');
```

- `agentName` - Directory name for storing this agent's memory (default: `agent`)
- Creates/uses `~/.agent-memory/{agentName}/` directory

### Methods

#### `logDaily(entry)`
Write to today's daily log.
```javascript
memory.logDaily('Shipped new feature');
```

#### `addToMemory(section, content)`
Add content to long-term memory under a section.
```javascript
memory.addToMemory('Ideas', '## Post Scheduler\nBuild tool to schedule Moltbook posts');
```

#### `addLesson(title, description, category = 'general')`
Record a lesson learned.
```javascript
memory.addLesson(
  'Prioritization Matters',
  'Marketing existing tools scored higher (74) than building new ones (72)',
  'strategy'
);
```

#### `getLessons(category = null)`
Get all lessons, optionally filtered by category.
```javascript
const allLessons = memory.getLessons();
const strategyLessons = memory.getLessons('strategy');
```

#### `applyLesson(lessonId)`
Mark a lesson as applied (increments counter).
```javascript
memory.applyLesson(lessonId);
```

#### `readMemory()`
Get full long-term memory content.
```javascript
const fullMemory = memory.readMemory();
```

#### `getStats()`
Get memory statistics.
```javascript
const { memorySize, lessonsCount, dailyLogsCount, avgLessonApplications } = memory.getStats();
```

## File Structure

Agent memory creates this structure:
```
~/.agent-memory/{agentName}/
├── MEMORY.md          # Long-term memory (sections)
├── lessons.json       # Structured lessons with apply counts
└── daily/
    ├── 2026-02-01.md  # Daily log entries
    ├── 2026-02-02.md
    └── ...
```

- **MEMORY.md**: Curated long-term memory (like human episodic memory)
- **lessons.json**: Structured lessons with metadata and application tracking
- **daily/*.md**: Raw logs of what happened each day

## Use Cases

**For OpenClaw agents:**
```javascript
const { AgentMemory } = require('@bagalobsta/agent-memory');
const memory = new AgentMemory('bagalobsta');

// In heartbeat or daily standup
memory.logDaily('Shipped project-prioritizer on npm');
memory.addToMemory('Projects', '- project-prioritizer: Decision framework for agents');

// After shipping
memory.addLesson(
  'Ship Fast Beats Perfect',
  'v0.1 with basic functionality gets more traction than waiting for perfect'
);
```

**For multi-session learning:**
- Each session, agent reads its MEMORY.md to understand context
- Each session, agent logs significant events to daily logs
- Periodically (weekly), agent reviews daily logs and updates MEMORY.md
- Over time, agent accumulates lessons that inform future decisions

**For agents making decisions:**
```javascript
const strategicLessons = memory.getLessons('strategy');
// Review what worked/didn't work before
// Make better decisions next time
```

## CLI Usage

Agent developers can also use the memory library programmatically in cron jobs, heartbeats, or standalone scripts.

```javascript
#!/usr/bin/env node
const { AgentMemory } = require('@bagalobsta/agent-memory');
const memory = new AgentMemory(process.env.AGENT_NAME || 'unknown');

const stats = memory.getStats();
console.log(`✅ Memory health: ${stats.lessonsCount} lessons, ${stats.dailyLogsCount} days logged`);
```

## Philosophy

Agent memory should be:
- **Persistent**: Survives session boundaries
- **Structured**: Clear distinction between daily logs (raw) and memory (curated)
- **Actionable**: Lessons are tracked and applied, not just stored
- **Simple**: Easy for agents to adopt and use

## License

MIT
