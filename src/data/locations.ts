export type Location = {
    id: number;
    name: string;
    description: string;
    position: [number, number];
};

export const locations: Location[] = [
    {
        id: 1,
        name: '東京駅',
        description: '東京の主要ターミナル駅です。',
        position: [35.681236, 139.767125],
    },
    {
        id: 2,
        name: '皇居外苑',
        description: '東京駅からも近い広い公園エリアです。',
        position: [35.680959, 139.758761],
    },
    {
        id: 3,
        name: '日本橋',
        description: '歴史ある橋と商業エリアです。',
        position: [35.684095, 139.774503],
    },
];