import { Link } from  "react-router-dom"

const imagePath = "https://image.tmdb.org/t/p/w92"

function Result({ movies, onSelect }) {
    if (movies.length === 0) {
        return <p className="search_empty">No results found</p>
    }

    return (
        <>
            {movies.slice(0, 3).map(movie => (
                <Link key={movie.id} to={`/movies/${movie.id}`} className="search_result" onClick={onSelect}>
                    {
                        movie.poster_path
                        ? <img src={imagePath + movie.poster_path} alt="" className="search_result_poster" />
                        : <div className="search_result_poster" />
                    }
                    <div className="search_result_text">
                        <p className="search_result_title">{movie.title}</p>
                        {movie.release_date && <p className="search_result_year">{movie.release_date.slice(0, 4)}</p>}
                    </div>
                </Link>
            ))}
        </>
    )
}

export default Result
