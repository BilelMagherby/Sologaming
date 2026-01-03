import { useState } from 'react';
import { Helmet } from "react-helmet-async";
import './Friends.css';
import { mockPlayers } from '../utils/mockData';

function Friends() {
    // Initialize with the first 4 mock players as "current friends"
    const [friendsList, setFriendsList] = useState(mockPlayers.slice(0, 4));

    // Players available to add (simulated by taking the rest of the mock data)
    const potentialAllies = mockPlayers.slice(4);

    const addAlly = () => {
        // Simple logic: Add next available player from potential list if any, else random
        // For demo: just pick a random one from potential that isn't already added
        const currentIds = friendsList.map(f => f.id);
        const available = mockPlayers.filter(p => !currentIds.includes(p.id));

        if (available.length > 0) {
            const newFriend = available[0];
            setFriendsList([...friendsList, newFriend]);
        } else {
            alert("All known agents are already in your roster!");
        }
    };

    const removeAlly = (id) => {
        setFriendsList(friendsList.filter(f => f.id !== id));
    };

    return (
        <section className="friends-page">
            <Helmet>
                <title>Alliance - SquadMate</title>
            </Helmet>

            <div className="friends-header">
                <h1>ALLIANCE // ROSTER</h1>
                <button className="gamer-btn type-1" onClick={addAlly}>ADD ALLY +</button>
            </div>

            <div className="roster-list">
                {friendsList.length === 0 && (
                    <div className="empty-roster">NO ALLIES FOUND. RECRUIT AGENTS.</div>
                )}

                {friendsList.map(friend => (
                    <div key={friend.id} className="roster-item gamer-card">
                        <div className="roster-avatar">
                            {friend.name[0]}
                            <div className={`roster-status ${friend.status.replace(' ', '-').toLowerCase()}`}></div>
                        </div>

                        <div className="roster-info">
                            <h3>{friend.name}</h3>
                            <span className="roster-detail">{friend.game} • {friend.rank}</span>
                        </div>

                        <div className="roster-status-text">
                            {friend.status.toUpperCase()}
                        </div>

                        <div className="roster-actions">
                            <button className="icon-btn" title="Message">💬</button>
                            <button className="icon-btn" title="Invite">➕</button>
                            <button className="icon-btn remove" title="Remove" onClick={() => removeAlly(friend.id)}>❌</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Friends;
