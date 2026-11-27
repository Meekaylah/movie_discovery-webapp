import "./sidebar.css"
import { Link } from "react-router-dom"
import { UilEstate, UilVideo, UilTvRetro, UilCalendarAlt, UilSignout } from "@iconscout/react-unicons"

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <Link to="/" className="sidebar_logo">
                <img src="/Logo.png" alt="" />
                <span>MovieBox</span>
            </Link>

            <div className="sidebar_nav">
                <Link to="/" className="sidebar_item">
                    <UilEstate size="25" />
                    <span>Home</span>
                </Link>
                <div className="sidebar_item sidebar_item_active">
                    <UilVideo size="25" />
                    <span>Movies</span>
                </div>
                <div className="sidebar_item">
                    <UilTvRetro size="25" />
                    <span>TV Series</span>
                </div>
                <div className="sidebar_item">
                    <UilCalendarAlt size="25" />
                    <span>Upcoming</span>
                </div>
            </div>

            <div className="sidebar_quiz">
                <p className="sidebar_quiz_title">Play movie quizes and earn free tickets</p>
                <p className="sidebar_quiz_text">50k people are playing now</p>
                <button type="button" className="sidebar_quiz_btn">Start playing</button>
            </div>

            <Link to="/" className="sidebar_item sidebar_logout">
                <UilSignout size="25" />
                <span>Log out</span>
            </Link>
        </aside>
    )
}

export default Sidebar
