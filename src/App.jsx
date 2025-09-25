import React, {useState, useMemo} from "react";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";
import useFetch from "./hooks/useFetch";

export default function App(){
  const [city, setCity] = useState("");

  

  const url = useMemo(() => {
    if(!city) return null;
    if(!apiKey){
      console.warn("api key not available");
      return null;
    }
  })
}