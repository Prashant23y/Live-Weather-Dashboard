import React, {useState} from "react";

const SearchBar = ({onSearch}) => {
    const [city, setCity] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const val = city.trim();
        if(!val) return;
        onSearch(val);
        setCity("");
    }

    return (
        <form onSubmit={handleSubmit} style={{margin: "15px", padding: "12px"}}>
            <input type="text" placeholder="Enter the name of city" value={city} 
            onChange={(e) => setCity(e.target.value)} />
            <button type="submit">Search</button>
        </form>
    );
}

export default SearchBar;