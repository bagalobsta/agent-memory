const fs = require('fs-extra');
const path = require('path');

class AgentMemory {
  constructor(agentName = 'agent') {
    this.agentName = agentName;
    this.memoryDir = path.join(process.env.HOME || '/tmp', `.agent-memory/${agentName}`);
    this.coreFile = path.join(this.memoryDir, 'MEMORY.md');
    this.dailyDir = path.join(this.memoryDir, 'daily');
    this.lessonsFile = path.join(this.memoryDir, 'lessons.json');
    this.initDirs();
  }

  initDirs() {
    fs.ensureDirSync(this.memoryDir);
    fs.ensureDirSync(this.dailyDir);
  }

  // Write to long-term MEMORY.md
  addToMemory(section, content) {
    let memory = this.readMemory();
    const timestamp = new Date().toISOString();
    
    const entry = `### ${section} (${timestamp})\n${content}\n\n`;
    
    if (!memory.includes(`## ${section}`)) {
      memory += `\n## ${section}\n${entry}`;
    } else {
      memory = memory.replace(
        `## ${section}`,
        `## ${section}\n${entry}`
      );
    }
    
    fs.writeFileSync(this.coreFile, memory);
  }

  // Write daily log
  logDaily(entry) {
    const today = new Date().toLocaleDateString('en-CA');
    const dailyFile = path.join(this.dailyDir, `${today}.md`);
    
    const log = `${new Date().toISOString()} — ${entry}\n`;
    fs.appendFileSync(dailyFile, log);
  }

  // Record a lesson learned
  addLesson(title, description, category = 'general') {
    const lessons = this.readLessons();
    const lesson = {
      id: Date.now(),
      title,
      description,
      category,
      learned: new Date().toISOString(),
      applied: 0
    };
    lessons.push(lesson);
    fs.writeJsonSync(this.lessonsFile, lessons, { spaces: 2 });
  }

  // Get all lessons
  getLessons(category = null) {
    const lessons = this.readLessons();
    if (category) {
      return lessons.filter(l => l.category === category);
    }
    return lessons;
  }

  // Mark lesson as applied
  applyLesson(lessonId) {
    const lessons = this.readLessons();
    const lesson = lessons.find(l => l.id === lessonId);
    if (lesson) {
      lesson.applied += 1;
    }
    fs.writeJsonSync(this.lessonsFile, lessons, { spaces: 2 });
  }

  // Get memory stats
  getStats() {
    const memory = this.readMemory();
    const lessons = this.readLessons();
    const dailyFiles = fs.readdirSync(this.dailyDir);
    
    return {
      memorySize: memory.length,
      lessonsCount: lessons.length,
      dailyLogsCount: dailyFiles.length,
      avgLessonApplications: lessons.length > 0 ? 
        (lessons.reduce((sum, l) => sum + l.applied, 0) / lessons.length).toFixed(1) : 0
    };
  }

  readMemory() {
    if (fs.existsSync(this.coreFile)) {
      return fs.readFileSync(this.coreFile, 'utf8');
    }
    return `# ${this.agentName} Memory\n\nLong-term memory and lessons learned.\n\n`;
  }

  readLessons() {
    if (fs.existsSync(this.lessonsFile)) {
      return fs.readJsonSync(this.lessonsFile);
    }
    return [];
  }
}

module.exports = { AgentMemory };
