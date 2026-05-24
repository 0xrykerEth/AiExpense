import React,{useState} from 'react'
import Navbar from './components/Navbar'
import Form from './components/Form'
import List from './components/List'
import AiExpense from './components/AiExpense'

function App() {
  const [info, setInfo] = useState([]);

 

  const addInfo = (data) => {
    setInfo((prev) => [...prev,data])
  }
  console.log(info);

  return (
    <React.Fragment>
      <Navbar />
      <Form onInfo={addInfo}/>
      <AiExpense />
      <List info={info}  />
    </React.Fragment>
  )
}

export default App
