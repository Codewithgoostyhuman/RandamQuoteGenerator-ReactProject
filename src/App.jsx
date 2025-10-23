import { useState,useEffect } from 'react'
import Card from './components/Card'
import "./quote.css"


function App() {
  //use effect is used to perform side effects in function components after the component renders.
  // we pass function and a dependecy to use effect
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)
  async function fetchQuote(){
    setLoading(true)
    try{ const response = await fetch('https://dummyjson.com/quotes');
      const data =await response.json();
      const randomIndex = Math.floor(Math.random()*data.quotes.length);
      const randomQuote = data.quotes[randomIndex];
      setQuote(randomQuote);
      
    }catch(err)
    {
      console.error("Error fetching quote",err);
    }
    setLoading(false)
  } ;
useEffect(()=>{
  console.log("Use effect: Fetched first quote...");
  fetchQuote();
},[])

  return (
    <div className='App'>
      <Card quotes={quote} load={loading} onNewQuote = {fetchQuote} />
      
    </div>
  )
}

export default App
