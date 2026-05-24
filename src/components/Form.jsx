import {React,useState} from 'react'

import './form.css'

const Form = ({onInfo}) => {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [amount, setAmount] = useState('')
    const [date, setDate] = useState('')
    const [loading,setLoading] = useState(false)

    const submitHandler =(e) => {
        e.preventDefault();

        setLoading(true);

        setTimeout(() => {
            setLoading(false);
            console.log({
            title,
            description,
            amount,
            date
        });

        onInfo({
            title,
            description,
            amount,
            date
        })

        setTitle('')
        setDescription('')
        setAmount('')
        setDate('')
        },4000)

        
    }

    return (
        <form onSubmit={submitHandler} className="form">
            <div className="form-container">
                <h2>Expense Form</h2>
            <div className="form-inputs">
                <input type="text" id="title" placeholder="Enter title" value={title} onChange={(e) => setTitle(e.target.value)}/>
                <input type="text" id="description" placeholder="Enter description" value={description} onChange={(e) => setDescription(e.target.value)}/>
                <input type="number" id="amount" placeholder="Enter amount" value={amount} onChange={(e) => setAmount(e.target.value)}/>
                <input type="date" id="date" placeholder="Enter date" value={date} onChange={(e) => setDate(e.target.value)}/>
                <button type="submit" disabled ={loading}>{loading ? "Adding" : "Add Expense" }</button>
            </div>
            </div>
        </form>
    )
}

export default Form;