import React , {useState} from 'react'
import {GoogleGenAI} from '@google/genai'
import './aiExpense.css'


const AiExpense = ()=> {
    const [input, setInput] = useState('')
    const [loading,setLoading ] = useState(false)
    const [expense,setExpense] = useState([])

    const ai = new GoogleGenAI({
        apiKey : import.meta.env.VITE_GEMINI_API_KEY
    })

    const formHandler= async(e) => {
        e.preventDefault();
        setLoading(true);
        const text = input;
        if(!text) return;
        try{
            const today = new Date().toString().split('T')[0];
            const prompt = `
                            You are an expense extraction assistant.
                            Extract details in JSON format from the text: "${text}".
                            Include:
                            - title (short name of expense)
                            - amount (in number)
                            - category (like Food, Travel, etc.)
                            - description (short summary)
                            - date (use current date: ${today})`;
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents : prompt
            })     
                const cleanedText = (response.text || "")
                .replace(/```json/g, "")
                .replace(/```/g, "")
                .trim();

                const data = JSON.parse(cleanedText);
                console.log("Parsed object:", data); 

            const newExpense = {
            title: data.title || "Unknown",
            description: data.description || data.category || "No description",
            amount: data.amount || 0,
            date: data.date || today,
            }

            setExpense((prev) => [...prev,newExpense]);
        }catch(err){
            console.error('Error processing AI response:', err);
        }
        setLoading(false);
        alert(expense);
        console.log(expense);
        setInput('');
    }
    return (
        <>
        <form onSubmit={formHandler} className="form">
            <div>
                <h2>Add Expense with AI and Voice</h2>
                <input type="text" placeholder="eg say 100 rupees for groceries" onChange={(e)=> setInput(e.target.value)} value={input}/>
                <button type="submit" disabled={loading}>{loading ? 'Processing...' : 'Add with AI'}</button>
            </div>
        </form>
        {expense.map((item,index) => {
            return (<div className="aiInfo" key={index} >
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p>{item.amount}</p>
                <p>{item.date}</p>
            </div>
            )
        })}
        </>
    )
}

export default AiExpense;