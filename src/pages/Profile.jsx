import { Helmet } from "react-helmet-async";
import './Profile.css';

function Profile() {
    return (
        <section className="profile-page">
            <Helmet>
                <title>Command Center - SquadMate</title>
            </Helmet>

            <div className="profile-header">
                <div className="profile-avatar-large gamer-card">
                    <span>U</span>
                    <div className="level-badge">LVL 55</div>
                </div>

                <div className="profile-identity">
                    <h1>Bilel-magherby</h1>
                    <div className="gamertags">
                        <span className="tag">VAL: Zero#EUW</span>
                        <span className="tag">STEAM: ZeroCool</span>
                    </div>
                    <p className="bio">"I don't miss. I reload."</p>
                </div>

                <div className="profile-actions">
                    <button className="gamer-btn type-1">EDIT PROFILE</button>
                    <button className="gamer-btn secondary">SETTINGS</button>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card gamer-card">
                    <h3>GLOBAL RANK</h3>
                    <div className="big-stat neon-cyan">DIAMOND I</div>
                    <div className="trend up">▲ 12 RR</div>
                </div>
                <div className="stat-card gamer-card">
                    <h3>K/D RATIO</h3>
                    <div className="big-stat neon-purple">1.45</div>
                    <div className="trend down">▼ 0.02</div>
                </div>
                <div className="stat-card gamer-card">
                    <h3>WIN RATE</h3>
                    <div className="big-stat neon-green">58%</div>
                    <div className="trend up">▲ 3%</div>
                </div>
            </div>

            <div className="recent-matches">
                <h2>RECENT OPERATIONS</h2>
                <div className="match-row win">
                    <span className="match-result">VICTORY</span>
                    <span className="match-map">HAVEN</span>
                    <span className="match-kda">24 / 12 / 8</span>
                    <span className="match-score">13 - 9</span>
                </div>
                <div className="match-row loss">
                    <span className="match-result">DEFEAT</span>
                    <span className="match-map">ASCENT</span>
                    <span className="match-kda">15 / 18 / 4</span>
                    <span className="match-score">10 - 13</span>
                </div>
                <div className="match-row win">
                    <span className="match-result">VICTORY</span>
                    <span className="match-map">BIND</span>
                    <span className="match-kda">31 / 9 / 2</span>
                    <span className="match-score">13 - 4</span>
                </div>
            </div>

        </section>
    );
}

export default Profile;
