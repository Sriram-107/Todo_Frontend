import React, { useEffect } from 'react'

export default function Debounce() {
    const [query, setQueryText] = useEffect();
    const [debounceQuery, setDebounceQueryText] = useEffect();

    useEffect(() => {
        const debounce = setTimeout(() => {
            setDebounceQueryText(query)
        },500);
        return () => {
            clearTimeout(debounce)
        }
    },[query])

    useEffect(() => {
        if(debounceQuery){
            // API call
            console.log(debounceQuery);
            
        }
    },[debounceQuery])
  return (
    <div>
        <input
        value={query}
        onChange={(e) => {
            setQueryText(e.target.value);
        }}
        ></input>
    </div>
  )
}
