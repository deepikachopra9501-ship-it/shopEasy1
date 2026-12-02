import { useState, useEffect } from "react"

function DebounceSearch() {
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    //wait until the user stops typing for 1 second and then
    // update the debouncedSearch state

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 1000)

        return () => clearTimeout(timer);
    }, [search]); 

    return (
        <div>
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
            />
            <p>Debounced Search: {debouncedSearch}</p>
        </div>
    );
}

export default DebounceSearch