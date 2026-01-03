import { useState } from 'react';
import { Helmet } from "react-helmet-async";
import './Scout.css';
import { mockPlayers } from '../utils/mockData';

function Scout() {
    const [filterGame, setFilterGame] = useState('All');

    const filtered = filterGame === 'All'
        ? mockPlayers
        : mockPlayers.filter(p => p.game === filterGame);

    return (
        <section className="scout-page">
            <Helmet>
                <title>Scout Players - SquadMate</title>
            </Helmet>

            <div className="scout-header">
                <h1>SCOUT // AGENTS</h1>
                <div className="filters-hud">
                    <label>FILTER SYSTEM:</label>
                    <select value={filterGame} onChange={(e) => setFilterGame(e.target.value)}>
                        <option value="All">ALL GAMES</option>
                        <option value="Valorant">VALORANT</option>
                        <option value="CS2">CS2</option>
                        <option value="Overwatch">OVERWATCH</option>
                    </select>
                </div>
            </div>

            <div className="players-grid">
                {filtered.map(player => (
                    <div key={player.id} className="player-card gamer-card">
                        <div className="status-indicator" data-status={player.status}></div>
                        <div className={`avatar-placeholder ${player.status === 'Online' ? 'pulse' : ''}`}>
                            {player.name[0]}
                        </div>
                        <div className="player-info">
                            <h3>{player.name}</h3>
                            <div className="player-stats">
                                <span>RANK: <span className="stat-val">{player.rank}</span></span>
                                <span>GAME: <span className="stat-val">{player.game}</span></span>
                                <span>ROLE: <span className="stat-val">{player.role}</span></span>
                            </div>
                        </div>
                        <div className="player-actions">
                            <button className="gamer-btn secondary small">INVITE</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Scout;
