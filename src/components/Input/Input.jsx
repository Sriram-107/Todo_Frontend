import React, { useState } from 'react'

export default function Input() {
    const [toDo, setToDo] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        
    }
  return (
   <section className='input-section'>
    <form action="" onSubmit={handleSubmit}>
    <input type="text" value={toDo} onChange={(e) => setToDo(e.target.value)}/>
    <button type='submit'></button>
    </form>
   </section>
  )
}
