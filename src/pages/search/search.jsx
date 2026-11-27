import Result from "../../components/result/result";
import axios from "axios"
import { useState, useEffect, useRef } from "react";
import "./search.css"
import { UilSearch } from "@iconscout/react-unicons"
const searchAPI = `https://api.themoviedb.org/3/search/movie?&api_key=${import.meta.env.VITE_TMDB_KEY}&query=`;

function Search() {
    const [open, setOpen] = useState(false)
    const [movies, setMovies] = useState(null)   // null until a search has returned
    const [search, setSearch] = useState("")
    const wrapperRef = useRef(null)

    const query = search.trim()

    const changeTheSearch = (event) => {
        setSearch(event.target.value)
        setOpen(true)
    }

    const closeAndClear = () => {
        setOpen(false)
        setSearch("")
    }

    // Search 300ms after the last keystroke, ignoring answers to older queries
    useEffect(() => {
        if (!query) {
            setMovies(null)
            return
        }

        let ignore = false
        const timer = setTimeout(() => {
            axios.get(searchAPI + encodeURIComponent(query))
            .then((response) => {
                if (!ignore) setMovies(response.data.results)
            })
            .catch((error) => {
                console.error(error)
            })
        }, 300)

        return () => {
            ignore = true
            clearTimeout(timer)
        }
    }, [query])

    // Close the dropdown when clicking anywhere outside the search
    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setOpen(false)
            }
        }

        document.addEventListener("mousedown", handleOutsideClick)
        return () => document.removeEventListener("mousedown", handleOutsideClick)
    }, [])

    const handleKeyDown = (e) => {
        if (e.key === "Escape") setOpen(false)
    }

    return (
        <div className="all-search" ref={wrapperRef} onKeyDown={handleKeyDown}>
            <div className="search-bar">
                <input
                    type="search"
                    value={search}
                    onChange={changeTheSearch}
                    onFocus={() => setOpen(true)}
                    placeholder="What do you want to watch?"
                />
                <UilSearch size="16" color="#fff" />
            </div>
            {
                open && query && movies !== null &&
                <div className="search_dropdown">
                    <Result movies={movies} onSelect={closeAndClear} />
                </div>
            }
        </div>
    )
}

export default Search
