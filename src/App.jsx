import React from 'react'
import'./app.scss'
import Dock from './components/Dock'
import Nav from './components/Nav'
import Github from './components/windows/Github'
import Note from './components/windows/Note'
import Resume from './components/windows/Resume'
import Music from './components/windows/Music'
import Cli from './components/windows/Cli'

const App = () => {
   
  const [windowsState, setWindowsState] = React.useState({
    github: false,
    note: false,
    resume: false,
    music: false,
    cli: false
  })

  return (
    <main>
      <Nav />
      <Dock windowsState={windowsState} setWindowsState={setWindowsState} />
      {windowsState.github && <Github windowName="github" windowsState={windowsState} setWindowsState={setWindowsState}/>}
      {windowsState.note && <Note windowName="note" windowsState={windowsState} setWindowsState={setWindowsState}/>}
      {windowsState.resume && <Resume windowName="resume" windowsState={windowsState} setWindowsState={setWindowsState}/>}
      {windowsState.music && <Music windowName="music" windowsState={windowsState} setWindowsState={setWindowsState}/>}
      {windowsState.cli && <Cli windowName="cli" windowsState={windowsState} setWindowsState={setWindowsState}/>}
    </main>
  )
}

export default App