export const CITIES = [
    'Mumbai', 'Pune', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Ahmedabad'
];

export const STATIONS = {
    'Mumbai': ['CSMT', 'Dadar', 'LTT', 'Mumbai Central'],
    'Pune': ['Pune Junction', 'Shivajinagar'],
    'Delhi': ['New Delhi', 'Old Delhi', 'Nizamuddin', 'Anand Vihar'],
    'Bangalore': ['KSR Bengaluru', 'Yesvantpur', 'Cantonment'],
    'Hyderabad': ['Secunderabad', 'Hyderabad Deccan', 'Kacheguda'],
    'Chennai': ['Chennai Central', 'Egmore'],
    'Ahmedabad': ['Ahmedabad Junction', 'Sabarmati']
};

export const TRAINS = [
    { name: 'Deccan Queen', type: 'Express', baseFare: 120, speed: 'Fast' },
    { name: 'Shatabdi Express', type: 'Premium', baseFare: 500, speed: 'Fastest' },
    { name: 'Intercity Express', type: 'Standard', baseFare: 90, speed: 'Normal' },
    { name: 'Garib Rath', type: 'Budget', baseFare: 250, speed: 'Fast' },
    { name: 'Duronto Express', type: 'Non-stop', baseFare: 700, speed: 'Fastest' }
];
