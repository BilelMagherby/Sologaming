/* mockData.js */
export const mockLobbies = [
    {
        id: '1',
        title: 'Ranked Grind to Diamond',
        game: 'Valorant',
        rank: 'Plat 2+',
        roles: ['Controller', 'Sentinel'],
        host: 'JettMain99',
        players: 3,
        maxPlayers: 5
    },
    {
        id: '2',
        title: 'Chill Casuals',
        game: 'CS2',
        rank: 'Any',
        roles: ['Any'],
        host: 'AWPGod',
        players: 4,
        maxPlayers: 5
    },
    {
        id: '3',
        title: 'Need Healer for Comp',
        game: 'Overwatch',
        rank: 'Gold',
        roles: ['Support'],
        host: 'TankDiff',
        players: 4,
        maxPlayers: 5
    },
    {
        id: '4',
        title: 'Late Night Apex Push',
        game: 'Apex',
        rank: 'Diamond',
        roles: ['Recon', 'Support'],
        host: 'WraithMain',
        players: 2,
        maxPlayers: 3
    },
    {
        id: '5',
        title: 'Tactical Tryhards Only',
        game: 'Valorant',
        rank: 'Ascendant',
        roles: ['Duelist'],
        host: 'HeadshotMachine',
        players: 4,
        maxPlayers: 5
    },
    {
        id: '6',
        title: 'Summoners Rift Clash',
        game: 'LoL',
        rank: 'Emerald',
        roles: ['Jungle', 'Top'],
        host: 'Yasuo0/10',
        players: 3,
        maxPlayers: 5
    }
];

export const mockPlayers = [
    { id: 1, name: 'ViperMain', rank: 'Immortal', game: 'Valorant', role: 'Controller', status: 'Online' },
    { id: 2, name: 'AWP_King', rank: 'Global Elite', game: 'CS2', role: 'Sniper', status: 'In Game' },
    { id: 3, name: 'MercyOrThrow', rank: 'Diamond', game: 'Overwatch', role: 'Support', status: 'Online' },
    { id: 4, name: 'FakerFanBoy', rank: 'Challenger', game: 'LoL', role: 'Mid', status: 'Offline' },
    { id: 5, name: 'ApexPredator', rank: 'Predator', game: 'Apex', role: 'Fragger', status: 'Online' },
    { id: 6, name: 'TacticalFeed', rank: 'Silver', game: 'Valorant', role: 'Duelist', status: 'In Lobby' },
    { id: 7, name: 'SmokeCriminal', rank: 'Ascendant', game: 'Valorant', role: 'Controller', status: 'Online' },
    { id: 8, name: 'HealBot2000', rank: 'Platinum', game: 'Overwatch', role: 'Support', status: 'In Game' },
];
