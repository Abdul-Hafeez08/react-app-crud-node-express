import React, { useState } from 'react'

export default function ColorBox() {

    const [color, setColor] = useState('yellow')

    return (
        <div style={{ backgroundColor: color, height: 300 }}>
            <h1>Color Box</h1>
            <input type="text" value={color} placeholder='Enter color name'
                onChange={(e) => setColor(e.target.value)} />
        </div>
    )
}
