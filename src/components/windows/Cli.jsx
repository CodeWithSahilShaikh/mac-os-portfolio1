import React, { useRef } from 'react';
import ConsoleEmulator from 'react-console-emulator';
import MacWindow from './MacWindow';

const Cli = ({ windowName, windowsState, setWindowsState }) => {
  const consoleRef = useRef(null);

  const welcomeMessage = `
╔════════════════════════════════════════════════════════════════╗
║            🚀 SAHIL'S INTERACTIVE PORTFOLIO CLI 🚀            ║
║                Welcome to My Terminal!                         ║
╚════════════════════════════════════════════════════════════════╝

👋 Hi! I'm Sahil, a Frontend Developer from New Delhi, India.

📋 Commands: about | skills | projects | github | contact | education | ascii-art
👉 Type 'help' for more info!
`;

  const commands = {
    about: {
      description: 'Learn about me',
      fn: () => `
👨‍💻 Frontend Developer from New Delhi, India
🏆 Motto: "Wait for the Win"
🌱 Learning MERN Stack | React Enthusiast
      `
    },
    skills: {
      description: 'Tech stack',
      fn: () => `
🎨 Frontend: HTML5 (95%) | CSS3 (90%) | JavaScript (90%) | React (70%)
⚙️  Backend: Node.js (50%) | JavaScript Basics (90%)
📦 Tools: React, Git, DOM Manipulation, CSS Animations
      `
    },
    projects: {
      description: 'My projects',
      fn: () => `
1. Realtime-Digital-Clock ⭐
2. Piano ⭐
3. Desktop-Window-UI
4. STRIKE--Website ⭐
5. Quiz-Game
6. Custom-404-Page ⭐
7. Full-Stack Project
8. My-JS-Notes

🔗 github.com/CodeWithSahilShaikh
      `
    },
    github: {
      description: 'GitHub stats',
      fn: () => `
👤 CodeWithSahilShaikh
📊 14 Public Repos | 4+ Stars ⭐
👥 2 Followers | Following 5
🔗 github.com/CodeWithSahilShaikh
      `
    },
    contact: {
      description: 'Connect with me',
      fn: () => `
🐙 GitHub: github.com/CodeWithSahilShaikh
🐦 Twitter: twitter.com/SahilShaikhhere
📍 New Delhi, India

Let's build something amazing together! 🚀
      `
    },
    education: {
      description: 'My education',
      fn: () => `
💼 BCA (2024-2027) - Bachelor's Degree
🥇 Web Developer Certification (80.60%) - Sun Foundation
📚 Self-taught: React, MERN Stack, Data Structures

Learning Path: Frontend → React → Full-Stack Mastery
      `
    },
    'ascii-art': {
      description: 'Easter egg',
      fn: () => `
███████╗ █████╗ ██╗  ██╗██╗██╗     
██╔════╝██╔══██╗██║  ██║██║██║     
███████╗███████║███████║██║██║     

🚀 Tech: HTML5 | CSS3 | JavaScript | React
⭐ Portfolio: 14+ Projects on GitHub
🎯 Goal: Master Full-Stack Development

"Code is poetry. Keep learning, keep building!" 🏆
      `
    }
  };

  return (
    <MacWindow windowName={windowName} windowsState={windowsState} setWindowsState={setWindowsState} width="50vw" height="50vh">
      <div style={{ width: '100%', height: '100%' }}>
        <ConsoleEmulator
          ref={consoleRef}
          commands={commands}
          welcomeMessage={welcomeMessage}
          promptLabel={'sahilshaikh@portfolio ~$'}
          autoFocus
          dangerMode={false}
        />
      </div>
    </MacWindow>
  );
};

export default Cli;


