import React from 'react'
import './dock.scss'

const Dock = ({ windowsState, setWindowsState }) => {
  return (
    <footer className='dock'>
  <div
    onClick={() => setWindowsState({ ...windowsState, github: !windowsState.github })}
   className='icon github' data-label="GitHub"><img src="/doc-icons/github.svg" alt="" /></div>
  <div 
  onClick={() => setWindowsState({ ...windowsState, note: !windowsState.note })}
  className='icon note' data-label="Notes"><img src="/doc-icons/note.svg" alt="" /></div>
  <div 
  onClick={() => setWindowsState({ ...windowsState, resume: !windowsState.resume })}
  className='icon pdf' data-label="PDF"><img src="/doc-icons/pdf.svg" alt="" /></div>
  <div
     onClick={()=> {window.open("https://calendar.google.com/", "_blank")}}  
  className='icon calender' data-label="Calendar"><img src="/doc-icons/calender.svg" alt="" /></div>
  <div
      onClick={() => setWindowsState({ ...windowsState, music: !windowsState.music })}
  className='icon spotify' data-label="Spotify"><img src="/doc-icons/spotify.svg" alt="" /></div>
  <div 
   onClick={()=> {window.open("mailto:hello.sahilshaikh@gmail.com", "_blank")}}  
  className='icon mails' data-label="Mail"><img src="/doc-icons/mails.svg" alt="" /></div>
  <div
     onClick={()=> {window.open("https://www.linkedin.com/in/sahilshaikhhere/", "_blank")}}
  className='icon link' data-label="Links"><img src="/doc-icons/link.svg" alt="" /></div>
  <div 
    onClick={() => setWindowsState({ ...windowsState, cli: !windowsState.cli })}
  className='icon cli' data-label="Terminal"><img src="/doc-icons/cli.svg" alt="" /></div>
</footer>
  )
}

export default Dock