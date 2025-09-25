import React from "react";

const WeatherDisplay = ({data, loading, error}) => {
    if(loading) return <p style={{color:"yellow"}}>Loading...</p>
    if(error) return <p>Error by fetching weather:{error?.message ?? "Getting Unknown Error"}</p>
    if(!data) return <p>Search the city to see the weather</p>

    const city = data.name;
    const temp = data.main?.temp;
    const weatherMain = data.weather?.[0]?.main;
    const weatherDesc = data.weather?.[0]?.description;

    return (
        <div style={{border: "1.5px solid white", padding: "12px", borderRadius:"10pz"}}>

            <h2>{city}</h2>
            <p>temperatur: {temp} degree celcius</p>
            <p>Condition:{weatherMain} ({weatherDesc}) </p>

        </div>
    )
}

export default React.memo(WeatherDisplay);