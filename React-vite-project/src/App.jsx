import { useState, useEffect } from 'react'

import './App.css'

function App() {
  // const [Name, setName] = useState('')
  // const [selectedValue, setSelectedValue] = useState('Bengaluru')
  // const cities = ['Bengaluru', 'Kolkata', 'Pune']

  // // Get the next city to show as the new option
  // const getNextCity = (current) => {
  //   const idx = cities.indexOf(current)
  //   return cities[(idx + 1) % cities.length]
  // }

  // const handleChange = (e) => {
  //   setSelectedValue(e.target.value)
  // }

  // useEffect(() => {
  //   const handler = setTimeout(() => {
  //     console.log(Name)
  //   }, 500)
  //   return () => clearTimeout(handler)
  // }, [Name])

  return (
    <>
      {/* <div>
        <input
          type="text"
          value={Name}
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        />
        <p>
          Your name is {Name}
        </p>
        <br />
        <select id="my-select" value={selectedValue} onChange={handleChange}>
          <option value={selectedValue}>{selectedValue}</option>
          <option value={getNextCity(selectedValue)}>{getNextCity(selectedValue)}</option>
        </select>
      </div> */}
      
      <h1 class="text-10xl text-center underline">Password Generator</h1>
    </>
  )
}

export default App
