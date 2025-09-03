import React from 'react'

function Weather(props) {
     const { city, temperatureC, condition } = props.data;
  const temperatureF = (temperatureC * 9/5) + 32;
  return (
    <>
       <h3>Weather Report</h3>
      <p><strong>City:</strong> {city}</p>
      <p><strong>Temperature:</strong> {temperatureC}°C / {temperatureF.toFixed(1)}°F</p>
      <p><strong>Condition:</strong> {condition}</p>
      <hr/>
    </>
  )
}

export default Weather
