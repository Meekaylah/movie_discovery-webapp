import React, { useEffect, useState } from "react"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import "swiper/css/effect-fade";
import "./home.css"
import { EffectFade, Autoplay, Pagination } from 'swiper/modules';
import { Link } from "react-router-dom"
import MovieList from "../../components/movieList/movieList";
import Header from "../../components/header/Header";

const GLOBAL_MEAN = 6.5   // rough TMDB-wide vote_average
const MIN_VOTES = 500     // votes needed before a film's own average dominates

// IMDb-style Bayesian weighted rating, 0-10
const weightedRating = (movie) => {
    const R = movie?.vote_average ?? 0
    const v = movie?.vote_count ?? 0
    if (!v) return null
    return (v / (v + MIN_VOTES)) * R + (MIN_VOTES / (v + MIN_VOTES)) * GLOBAL_MEAN
}

// Mock IMDb score, shown out of 100
const mockImdb = (movie) => {
    const wr = weightedRating(movie)
    return wr === null ? null : (wr * 10).toFixed(1)
}

// Mock Tomatometer: estimated share of positive reviews, using a logistic
// curve centred where a film is roughly 50% fresh
const mockTomato = (movie) => {
    const wr = weightedRating(movie)
    if (wr === null) return null
    return Math.round(100 / (1 + Math.exp(-1.3 * (wr - 5.8))))
}

const Home = () => {

    const [ popularMovies, setPopularMovies ] = useState([])

    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${import.meta.env.VITE_TMDB_KEY}&language=en-US`)
        .then(res => res.json())
        .then(data => setPopularMovies(data.results))
    }, [])

    const nav = document.getElementById('nav')

    window.onscroll = function() {
        const scrollHeight = window.scrollY
        const height = document.querySelector(".mySwiper").offsetHeight
    if(scrollHeight > height - (height * 0.1)){
        nav.style.backgroundColor = "#100f0f"
    }else{
        nav.style.backgroundColor = "transparent"
    }
    }

    return (
        <>
            <Header />
            <Swiper
            direction={'vertical'}
            autoplay={{
                delay: 5000,
                disableOnInteraction: false,
            }}
            pagination={{
                clickable: true,
                dynamicBullets: true,
            }}
            effect={'fade'}
            modules={[EffectFade, Autoplay, Pagination]}
            className="mySwiper"
            >
                {
                    popularMovies.slice(0,5).map(movie => (
                        <SwiperSlide>
                            <Link style={{textDecoration:"none", color:"white"}} to={`/movies/${movie.id}`} >
                                <div className="posterImage">
                                    <img src={`https://image.tmdb.org/t/p/original/${movie && movie.backdrop_path}`} />
                                </div>
                                <div className="posterImage_overlay">
                                    <div className="posterImage_title">{movie ? movie.title: ""}</div>
                                    <div className="posterImage_imdb">
                                        <img src="/imdb.svg" className="imdb_img"/>
                                        <span>{mockImdb(movie) ?? "N/A"}/100</span>
                                        <span className="posterImage_rating">
                                            <img src="/tomato.svg" className="tomato_img"/>
                                            {mockTomato(movie) ?? "N/A"}%
                                        </span>
                                    </div>
                                    <div className="posterImage_description">{movie ? movie.overview : ""}</div>
                                    <button className="watch_btn">
                                        <img src="/play.svg" className="play_img"/>
                                        <span>WATCH TRAILER</span>
                                    </button>
                                </div>
                            </Link>
                        </SwiperSlide>
                    ))
                }
            </Swiper>
            <MovieList/>
        </>
    )
}

export default Home