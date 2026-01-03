import './LobbyCard.css';

function LobbyCard({ lobby }) {
    return (
        <div className="lobby-card gamer-card">
            <div className="card-header">
                <h3>{lobby.title}</h3>
                <span className="game-tag">{lobby.game}</span>
            </div>

            <div className="card-body">
                <div className="info-row">
                    <span className="label">Rank:</span>
                    <span className="value">{lobby.rank}</span>
                </div>
                <div className="info-row">
                    <span className="label">Start:</span>
                    <span className="value">{lobby.players}/{lobby.maxPlayers}</span>
                </div>
                <div className="roles-tags">
                    {lobby.roles.map(role => (
                        <span key={role} className="role-tag">{role}</span>
                    ))}
                </div>
            </div>

            <div className="card-footer">
                <button className="join-btn">Join Lobby</button>
            </div>
        </div>
    );
}

export default LobbyCard;
