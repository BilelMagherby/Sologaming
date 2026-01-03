import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <section className="home">
            <div className="home-content">
                <div className="hero">
                    <h1>NEVER PLAY SOLO AGAIN</h1>
                    <div className="glitch-sub">/// FIND YOUR SQUAD ///</div>
                    <p>
                        Ranked is war. Don't go in alone. <br />
                        Connect with competitive gamers by rank, game, and role.
                    </p>
                    <div className="cta-group">
                        <Link to="/lobbies" className="gamer-btn type-1">START MATCHMAKING</Link>
                        <Link to="/scout" className="gamer-btn secondary">SCOUT PLAYERS</Link>
                    </div>
                </div>

                <div className="features-grid">
                    <div className="feature-block gamer-card">
                        <div className="feature-icon">🎯</div>
                        <h3>WANT A DUO?</h3>
                        <p>Stop rolling the dice with randoms. Filter by K/D, mic usage, and playstyle.</p>
                    </div>
                    <div className="feature-block gamer-card">
                        <div className="feature-icon">⚡</div>
                        <h3>LIVE LOBBIES</h3>
                        <p>Jump into active squads looking for a +1 right now. No waiting.</p>
                    </div>
                    <div className="feature-block gamer-card">
                        <div className="feature-icon">🏆</div>
                        <h3>CLIMB RANK</h3>
                        <p>SquadMate users have a 40% higher win rate than solo queuers.</p>
                    </div>
                </div>

                <div className="games-showcase">
                    <h2>SUPPORTED OPERATIONS</h2>
                    <div className="game-logos">
                        <div className="game-logo">VALORANT</div>
                        <div className="game-logo">CS2</div>
                        <div className="game-logo">LEAGUE</div>
                        <div className="game-logo">APEX</div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Home;
