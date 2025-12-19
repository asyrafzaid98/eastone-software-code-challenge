import React, {useEffect, useState} from 'react';

const mockSearchApi = (query) => {
    return new Promise((resolve) => {
        const data = ["Apple", "Banana", "Cherry", "Date", "Elderberry", "Fig", "Grape", "Avocado"];
        setTimeout(() => {
            resolve(
                data.filter((item) => item.toLowerCase().includes(query.toLowerCase())
            )
            );
        }, 300);
    })
}

export default function SearchBox() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);

    useEffect(() => {
        if (!query){
            setResults([])
            return;
        }

        mockSearchApi(query).then(setResults);
    }, [query]);

    return (
        <div>
            <input
                placeholder='Search...'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            <ul>
                {results.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </div>
    )
}