import { useState, useEffect } from "react";

function DebounceSearch() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    if (debouncedSearch.trim() === "") {
      return;
    }

    console.log("API search", debouncedSearch);
  }, [debouncedSearch]);

  return (
    <>
      <h2>Search Products</h2>
      <input
        type="text"
        placeholder="Search Products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Searching: {debouncedSearch}</p>
    </>
  );
}

export default DebounceSearch; 