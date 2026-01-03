import { useState } from 'react';
import { Helmet } from "react-helmet-async";
import './Lobbies.css';
import LobbyCard from "../components/LobbyCard";
import { mockLobbies } from "../utils/mockData";

function Lobbies() {
    const [lobbies, setLobbies] = useState(mockLobbies);
    const [activeFilter, setActiveFilter] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form State
    const [newGame, setNewGame] = useState('Valorant');
    const [newRank, setNewRank] = useState('Any');
    const [newTitle, setNewTitle] = useState('');

    const filteredLobbies = activeFilter === 'All'
        ? lobbies
        : lobbies.filter(l => l.game === activeFilter);

    const handleCreateLobby = (e) => {
        e.preventDefault();
        const newLobby = {
            id: Date.now().toString(),
            title: newTitle || 'New Squad Ops',
            game: newGame,
            rank: newRank,
            roles: ['Any'],
            host: 'Bilel-magherby',
            players: 1,
            maxPlayers: 5
        };

        setLobbies([newLobby, ...lobbies]);
        setIsModalOpen(false);
        setNewTitle('');
    };

    return (
        <section className="lobbies-page">
            <Helmet>
                <title>Live Lobbies - SquadMate</title>
                <meta name="description" content="Join or host live gaming lobbies instantly." />
            </Helmet>

            <div className="lobbies-header">
                <h1>LIVE OPERATIONS // <span className="highlight-text">{filteredLobbies.length} ACTIVE</span></h1>

                <div className="lobby-controls">
                    <div className="game-tabs">
                        <button
                            className={`tab-btn ${activeFilter === 'All' ? 'active' : ''}`}
                            onClick={() => setActiveFilter('All')}
                        >ALL OPS</button>
                        <button
                            className={`tab-btn ${activeFilter === 'Valorant' ? 'active' : ''}`}
                            onClick={() => setActiveFilter('Valorant')}
                        >VALORANT</button>
                        <button
                            className={`tab-btn ${activeFilter === 'CS2' ? 'active' : ''}`}
                            onClick={() => setActiveFilter('CS2')}
                        >CS2</button>
                    </div>
                    <button className="create-lobby-btn" onClick={() => setIsModalOpen(true)}>
                        + CREATE LOBBY
                    </button>
                </div>
            </div>

            <div className="lobbies-grid">
                {filteredLobbies.map(lobby => (
                    <LobbyCard key={lobby.id} lobby={lobby} />
                ))}
            </div>

            {/* Simple Modal Overlay */}
            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content gamer-card">
                        <h2>INITIATE NEW OPERATION</h2>
                        <form onSubmit={handleCreateLobby}>
                            <div className="form-group">
                                <label>LOBBY TITLE</label>
                                <input
                                    type="text"
                                    value={newTitle}
                                    onChange={(e) => setNewTitle(e.target.value)}
                                    placeholder="e.g. Road to Immortal"
                                    autoFocus
                                />
                            </div>

                            <div className="form-group">
                                <label>GAME PROTOCOL</label>
                                <select value={newGame} onChange={(e) => setNewGame(e.target.value)}>
                                    <option value="Valorant">VALORANT</option>
                                    <option value="CS2">CS2</option>
                                    <option value="Overwatch">OVERWATCH</option>
                                    <option value="Apex">APEX</option>
                                    <option value="LoL">LEAGUE OF LEGENDS</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>REQUIRED RANK</label>
                                <select value={newRank} onChange={(e) => setNewRank(e.target.value)}>
                                    <option value="Any">ANY RANK</option>
                                    <option value="Iron/Bronze">IRON / BRONZE</option>
                                    <option value="Gold/Plat">GOLD / PLAT</option>
                                    <option value="Diamond+">DIAMOND+</option>
                                </select>
                            </div>

                            <div className="modal-actions">
                                <button type="button" className="gamer-btn secondary" onClick={() => setIsModalOpen(false)}>CANCEL</button>
                                <button type="submit" className="gamer-btn type-1">LAUNCH LOBBY</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </section>
    );
}

export default Lobbies;
