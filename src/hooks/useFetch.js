import { useState, useEffect } from "react";
import axios from "axios";

// const 5YOUR_API_KEY = 75d9fb2948fc12b68c3dd86b51a383d3
const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if(!url) return;
        setLoading(true);
        setError(null);

        axios.get(url)
        .then((res) => setData(res.data))
        .catch((err) => setError(err))
        .finally(() => setLoading(false));
    }, [url]);

    return {data, loading, error};
}

export default useFetch;