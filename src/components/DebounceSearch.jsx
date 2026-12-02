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

    },)

}

export default DebounceSearch