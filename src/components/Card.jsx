import React from 'react'
import '../quote.css'


const Card = ({quotes,load,onNewQuote}) => {
  return (
    <div className='card'>
      <h2 className='title'>Zeeshan's Random Quote Generator</h2>
    {load?(
        <p className='loading'>Loading...</p>
    ):(
        <>
        <p className='quote'>"{quotes?.quote}"</p>
        <p className='author'>~{quotes?.author}</p>
        
        </>
        
    )}
      <button className='new-quote' onClick={onNewQuote}>New Quote</button>
    </div>
  )
}

export default Card
