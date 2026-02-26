// Ab hm jb kisi taskbar icon pr click krenge to wo ek window me open hoga, and uss window ko hm easily drag kr payenge and resize kr pauyenge. iss cheez ko krne ke liye hme ek package intall krna hoga jiska name "npm i react-rnd" hai, iss package ka kaam hi yhi hai components ko resize krna and drag krna.

import React from 'react'
import { Rnd } from 'react-rnd'
import './windows.scss'

const MacWindow = ({children, width="40vw", height="40vh", windowName, windowsState, setWindowsState }) => {
    return (
        <Rnd
        default={{
            width: width,
            height: height,
            x: 300,
            y: 200
        }}
            >
            <div className="window">
        <div className="nav">
            <div className="dots">
                <div  className="dot red" onClick={() => setWindowsState({...windowsState, [windowName]: false})}></div>
                <div className="dot yellow"></div>
                <div className="dot green"></div>
            </div>
            <div className="title"><p>{windowName}</p></div>
        </div>
        <div className="main-content">
            {children}
        </div>
        </div>
    </Rnd>
  )
}

export default MacWindow