import React from 'react'
import Answers from './Answers'

function QuestionAnswer({item,id}) {
  return (
    <div key={id+Math.random()} className={item.type==='q'?'flex justify-end':''}>
    {
        item.type=='q'?
        <li className='float-right p-1 border-8 dark:bg-zinc-700 dark:border-zinc-700 bg-red-100 border-red-100 rounded-tl-3xl rounded-br-3xl rounded-bl-3xl w-fit' key={id+Math.random()}><Answers ans={item.text} index={id} totalResult={1} type={item.type}/></li>
        : item.text.map((ansItem,ansId)=>(
        <li className='text-left p-1' key={ansId+Math.random()}><Answers ans={ansItem} index={ansId} totalResult={item.text.length} type={item.type}/></li>
        ))
    }
    </div>
  )
}

export default QuestionAnswer
