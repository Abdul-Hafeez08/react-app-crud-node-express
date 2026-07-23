import React, { useState } from 'react'

export default function LoginSignup() {

    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [toggle, setToggle] = useState(false)
    function handleSignup(e) {
        e.preventDefault()
        let user = {
            username,
            email,
            password
        }
        console.log(user)
        setUsername('')
        setEmail('')
        setPassword('')
        setToggle(!toggle)
    }
    function handleLogin(e) {
        e.preventDefault()
        console.log({ email, password })
        
        setEmail('')
        setPassword('')
        setToggle(!toggle)
    }
    return (
        <div>
            {!toggle && <div className="signup">
                <h1>Create Account</h1>
                <form onSubmit={handleSignup}>
                    <input onChange={(e) => setUsername(e.target.value)} type="text" name="username" placeholder='Enter username' value={username} />
                    <input onChange={(e) => setEmail(e.target.value)} type="email" name="email" placeholder='Enter email' value={email} />
                    <input onChange={(e) => setPassword(e.target.value)} type="password" name="password" placeholder='Enter password' value={password} />
                    <button>Signup</button>
                </form>

                <p>Already have an Acc? <button onClick={() => setToggle(!toggle)}>Login</button></p>
            </div>}


            {toggle && <div className="login">
                <h1>Login Account</h1>
                <form onSubmit={handleLogin}>
                    <input onChange={(e) => setEmail(e.target.value)} type="email" name="email" placeholder='Enter email' value={email} />
                    <input onChange={(e) => setPassword(e.target.value)} type="password" name="password" placeholder='Enter password' value={password} />
                    <button>Login</button>
                </form>
                <p>Don't have an Acc? <button onClick={() => setToggle(!toggle)}>Signup</button></p>

            </div>}
        </div>
    )
}
