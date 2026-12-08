"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (search !== "") {
    router.push("/profile/" + search);
  }}

  return (
    <main>
      <h1>Explore</h1>
      <input 
        type="text" 
        placeholder="Search for a user" 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </main>
  );
}
