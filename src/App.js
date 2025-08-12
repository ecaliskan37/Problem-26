import { useEffect, useState, useRef } from 'react'

export default function Stopwatch() {
  const idRef = useRef(null)
  const [statu, setStatu] = useState(false)
  const [count, setCount] = useState(0)
  const [input, setInput] = useState(false)

  useEffect(() => {
    if (statu) {
      idRef.current = setInterval(() => setCount((p) => (p = p + 1)), 1000)
      return () => clearInterval(idRef.current)
    }
  }, [statu])

  // useEffect(() => {
  //   let bodyClassList = document.body.classList
  //   if (input) {
  //     bodyClassList.remove('light')
  //     bodyClassList.add('data-theme', 'dark')
  //   } else {
  //     bodyClassList.remove('dark')
  //     bodyClassList.add('data-theme', 'light')
  //   }
  // }, [input])

  const handle = (type) => {
    switch (type) {
      case 'Start':
        setStatu(true)
        break
      case 'Stop':
        setStatu(false)
        break
    }
  }

  return (
    <div className="h-screen w-screen" data-theme={input ? 'dark' : 'light'}>
      <div
        className={`p-12 mx-auto space-y-4 max-w-[300px] dark:bg-black bg:white`}
      >
        <label
          htmlFor="hs-basic-usage"
          className="relative inline-block w-11 h-6 cursor-pointer"
        >
          <input
            type="checkbox"
            id="hs-basic-usage"
            value={input}
            onChange={() => setInput((p) => !p)}
            className="peer sr-only"
          />
          <span className="absolute inset-0 bg-gray-200 rounded-full transition-colors duration-200 ease-in-out peer-checked:bg-blue-600 dark:bg-neutral-700 dark:peer-checked:bg-blue-500 peer-disabled:opacity-50 peer-disabled:pointer-events-none"></span>
          <span className="absolute top-1/2 start-0.5 -translate-y-1/2 size-5 bg-white rounded-full shadow-xs transition-transform duration-200 ease-in-out peer-checked:translate-x-full dark:bg-neutral-400 dark:peer-checked:bg-white"></span>
        </label>
        <div
          className={`font-bold text-center text-3xl 
          ${
            count == 1
              ? 'scale-95 transition-transform duration-200'
              : // 'animate-fade'
              count < 10
              ? 'text-green-400'
              : count < 30
              ? 'text-blue-300'
              : 'text-red-400'
          }`}
        >
          Zamanlayıcı: {count < 10 ? '0' + count : count}s
        </div>
        <div className="flex justify-between group hover:bg-amber-300">
          <button
            className="text-amber-500 font-bold
          focus:p-10 focus:border-2 active:shadow-red-500 focus:bg-red-500
          group-hover:enabled:bg-red-100"
            onClick={() => handle('Stop')}
          >
            Durdur
          </button>
          <button
            className="text-green-500 font-bold active:p-3 active:border-2
           focus:bg-lime-200 active:shadow-neutral-200 active:text-black
          group-hover:enabled:bg-pink-300"
            onClick={() => handle('Start')}
          >
            Başlat
          </button>
        </div>
      </div>
    </div>
  )
}
