import { useEffect, useState } from "react"
import "./movieDetail.css"
import { useParams } from "react-router-dom"
import { UilTicket, UilListUl, UilAngleDown } from "@iconscout/react-unicons"
import Sidebar from "../../components/sidebar/sidebar"

const IMG = "https://image.tmdb.org/t/p"

const formatRuntime = (mins) => {
    if (!mins) return ""
    const h = Math.floor(mins / 60)
    const m = mins % 60
    return h ? `${h}h ${m}m` : `${m}m`
}

const formatVotes = (n = 0) => {
    if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`
    if (n >= 1000) return `${Math.round(n / 1000)}k`
    return `${n}`
}

// Prefer an official YouTube trailer, then any trailer, then a teaser
const getTrailer = (videos) => {
    const youtube = (videos?.results ?? []).filter(video => video.site === "YouTube")
    return youtube.find(video => video.type === "Trailer" && video.official)
        ?? youtube.find(video => video.type === "Trailer")
        ?? youtube.find(video => video.type === "Teaser")
        ?? null
}

// US age rating, e.g. PG-13
const getCertification = (releaseDates) => {
    const us = releaseDates?.results?.find(entry => entry.iso_3166_1 === "US")
    return us?.release_dates?.find(release => release.certification)?.certification ?? ""
}

const uniqueNames = (people, max) => [...new Set(people.map(person => person.name))].slice(0, max)

const MovieDetail = () => {
    const [movie, setMovie] = useState()
    const [playing, setPlaying] = useState(false)
    const { id } = useParams()

    useEffect(() => {
        let ignore = false
        setMovie(undefined)
        setPlaying(false)
        window.scrollTo(0, 0)

        fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${import.meta.env.VITE_TMDB_KEY}&language=en-US&append_to_response=videos,credits,release_dates,recommendations`)
        .then(res => res.json())
        .then(data => { if (!ignore) setMovie(data) })

        return () => { ignore = true }
    }, [id])

    const trailer = getTrailer(movie?.videos)
    const year = movie?.release_date ? movie.release_date.slice(0, 4) : ""
    const certification = getCertification(movie?.release_dates)
    const runtime = formatRuntime(movie?.runtime)

    const crew = movie?.credits?.crew ?? []
    const directors = uniqueNames(crew.filter(person => person.job === "Director"), 3)
    const writers = uniqueNames(crew.filter(person => person.department === "Writing"), 3)
    const stars = uniqueNames(movie?.credits?.cast ?? [], 3)

    const collage = (movie?.recommendations?.results ?? []).filter(item => item.poster_path).slice(0, 3)

    return (
        <div className="detail_layout">
            <Sidebar />
            <main className="detail_page">
                <div className="detail_trailer">
                    {
                        playing && trailer
                        ?
                        <iframe
                            src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                            title={`${movie.title} trailer`}
                            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                            allowFullScreen
                        />
                        :
                        <>
                            {movie?.backdrop_path && <img src={`${IMG}/original${movie.backdrop_path}`} alt="" />}
                            {
                                trailer &&
                                <button type="button" className="detail_play" onClick={() => setPlaying(true)}>
                                    <span className="detail_play_circle">
                                        <svg width="42" height="48" viewBox="0 0 42 48" aria-hidden="true">
                                            <path d="M6 3.5v41a3 3 0 0 0 4.6 2.5l31-20.5a3 3 0 0 0 0-5L10.6 1A3 3 0 0 0 6 3.5z" fill="#fff" />
                                        </svg>
                                    </span>
                                    <span>Watch Trailer</span>
                                </button>
                            }
                        </>
                    }
                </div>

                <div className="detail_heading">
                    <div className="detail_meta">
                        <span data-testid="movie-title">{movie?.title ?? ""}</span>
                        {year && <><span className="detail_dot">•</span><span data-testid="movie-release-date">{year}</span></>}
                        {certification && <><span className="detail_dot">•</span><span>{certification}</span></>}
                        {runtime && <><span className="detail_dot">•</span><span data-testid="movie-runtime">{runtime}</span></>}
                    </div>
                    <div className="detail_genres">
                        {(movie?.genres ?? []).map(genre => (
                            <span className="detail_genre" key={genre.id}>{genre.name}</span>
                        ))}
                    </div>
                    {
                        movie?.vote_count > 0 &&
                        <div className="detail_rating">
                            <span className="detail_star">★</span>
                            <span className="detail_score">{movie.vote_average.toFixed(1)}</span>
                            <span className="detail_votes">| {formatVotes(movie.vote_count)}</span>
                        </div>
                    }
                </div>

                <div className="detail_body">
                    <div className="detail_left">
                        <p className="detail_overview" data-testid="movie-overview">{movie?.overview ?? ""}</p>

                        {directors.length > 0 && <p className="detail_credit">Director : <span>{directors.join(", ")}</span></p>}
                        {writers.length > 0 && <p className="detail_credit">Writers : <span>{writers.join(", ")}</span></p>}
                        {stars.length > 0 && <p className="detail_credit">Stars : <span>{stars.join(", ")}</span></p>}

                        <div className="detail_bar">
                            <span className="detail_bar_badge">Top rated movie #65</span>
                            <div className="detail_bar_awards">
                                <span>Awards 9 nominations</span>
                                <UilAngleDown size="30" />
                            </div>
                        </div>
                    </div>

                    <div className="detail_right">
                        <button type="button" className="detail_btn detail_btn_primary">
                            <UilTicket size="25" />
                            <span>See Showtimes</span>
                        </button>
                        <button type="button" className="detail_btn detail_btn_secondary">
                            <UilListUl size="25" />
                            <span>More watch options</span>
                        </button>
                        {
                            collage.length > 0 &&
                            <div className="detail_collage">
                                {collage.map(item => (
                                    <img key={item.id} src={`${IMG}/w342${item.poster_path}`} alt={item.title} />
                                ))}
                                <div className="detail_collage_caption">
                                    <UilListUl size="20" />
                                    <span>The Best Movies and Shows in September</span>
                                </div>
                            </div>
                        }
                    </div>
                </div>
            </main>
        </div>
    )
}

export default MovieDetail
