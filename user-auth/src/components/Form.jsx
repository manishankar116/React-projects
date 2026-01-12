import React from 'react'

const Form = () => {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const handleSubmit =  async(e) => {
        e.preventDefault();
        await fetch('http://localhost:4000/newUser', {
            method : 'POST',
            headers : {'Content-Type' : 'application/json'},
            body : JSON.stringify({username, password})
        }).then((res) => res.json()).then(data => console.log(data))
    }
  return (
    <div className=' mt-24'>
        <form onClick={handleSubmit} className=' bg-slate-500 h-16'>
            <input type="text" name="name" id="name" value={username} onChange={e => setUsername(e.target.value)} />
            <input type="text" name="pass" id="pass" value={password} onChange={e => setPassword(e.target.value)} />
            <button type="submit" className=' bg-slate-400 text-orange-600'>Submit</button>
        </form>
    </div>
  )
}

export default Form