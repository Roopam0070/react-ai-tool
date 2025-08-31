import React from 'react'

function RecentSearch({recentHistory, setRecentHistory, setSelectedHistory}) {
    const clearHistory = () => {
        localStorage.clear();
        setRecentHistory([])
    }
  return (
    <div className='col-span-1 dark:bg-zinc-800 bg-red-100'>
        <h1 className='text-xl dark:text-zinc-300 text-zinc-800 pt-3 flex text-center justify-center'>
          <span>Recent Search</span>
          <button className='cursor-pointer' onClick={clearHistory}>
            <svg
            xmlns="http://www.w3.org/2000/svg"
            width={20}
            height={20}
            style={{
              fill: "#fff",
            }}
            viewBox="0 0 256 256"
            >
            <path
              strokeMiterlimit={10}
              d="M14.984 2.486A1 1 0 0 0 14 3.5V4H8.5a1 1 0 0 0-1.014 1H6a1 1 0 1 0 0 2h18a1 1 0 1 0 0-2h-1.486A1 1 0 0 0 21.5 4H16v-.5a1 1 0 0 0-1.016-1.014zM6 9l1.793 15.234A1.997 1.997 0 0 0 9.777 26h10.446a1.998 1.998 0 0 0 1.984-1.766L24 9z"
              fontFamily="none"
              fontSize="none"
              fontWeight="none"
              style={{
                mixBlendMode: "normal",
              }}
              textAnchor="none"
              transform="scale(8.53333)"
            />
          </svg>
          </button>
        </h1>
        <ul className='text-left overflow-auto mt-2'>
          {recentHistory && recentHistory.map((item,id)=>(
            <li key={id} onClick={()=>setSelectedHistory(item)} className='pl-5 px-8 truncate dark:text-zinc-400 text-zinc-700 cursor-pointer dark:hover:bg-zinc-700 dark:hover:text-zinc-200 hover:bg-red-200 hover:text-zinc-800'>{item}</li>
          ))}
        </ul>
      </div>
  )
}

export default RecentSearch
