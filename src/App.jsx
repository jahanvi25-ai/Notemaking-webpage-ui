import React, { useState } from 'react'

const App = () => {
const [title, Title] = useState('')
const [details, Details] = useState('')

const [Task , setTask] = useState([])

const submitHandler=(e)=>{
e.preventDefault();
if(title.trim()===''&& details.trim()===''){
  return;
}
const copy=[...Task]
copy.push({ id:Date.now(), title,details})
setTask(copy)
Details('')
Title('')
}
const deleteNote=(id)=>{
 const Delete=[...Task];
setTask(prev=>prev.filter(note=>note.id!==id));
}

  return (
    <div id='main'>
    <div id='one'>
    <form id='form' onSubmit={(e)=>{
      submitHandler(e)
    }}> 
    <input id='input' type="text" placeholder='Enter Note Headline'
    value={title} onChange={(e)=>{
      Title(e.target.value)
    }}
    ></input>
    <textarea id='textarea' placeholder=' Write Details'
    value={details} onChange={(e)=>{
      Details(e.target.value)
    }}></textarea>
    <button id='btn'> Add Notes</button>
   

    </form>
      </div>
     <div id='notes'>
      <h1>Recent Notes</h1>
      <div id='note' >
        {
          Task.map((elem)=>{
          
            return <div id='note1' key={elem.id}>
              <h3>{elem.title}</h3> 
              <p>{elem.details}</p>
               <button id='button' onClick={()=>{
                deleteNote(elem.id)
               }}>Delete</button>

              </div>
              
             })
           
        }
      

     </div>



     </div>
     </div>
     
  )
}

export default App