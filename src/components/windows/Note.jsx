// hmne note.txt file ko markdown formate me likha hai toh use react me render krne ke liye hme ek package install krna pdta hai jiska naam "npm i react-markdown" hai. is package ko install krne ke baad hum apne note.txt file ko markdown formate me render kr skte hai.

import React, { useEffect,useState } from 'react'
import Markdown from 'react-markdown'
import SyntaxHighlighter from 'react-syntax-highlighter';  // package for code syntax highlighting
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';   // theme for code syntax highlighting
import MacWindow from './MacWindow'
import "./note.scss"


const Note = ({ windowName, windowsState, setWindowsState }) => {

    const [ markdown, setMarkdown ] = useState(null)

    useEffect(() => {
        fetch("/note.txt")
            .then(res => res.text())
            .then(text => setMarkdown(text))
    }, [])

    return (
        <MacWindow windowName={windowName} windowsState={windowsState} setWindowsState={setWindowsState} >
            <div className="note-window">
                { markdown ? <SyntaxHighlighter language='typescript' style={atelierDuneDark} >{markdown}</SyntaxHighlighter> : <p>Loading...</p> }
            </div>
        </MacWindow>
    )
}

export default Note