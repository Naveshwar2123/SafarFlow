import { STATIONS, TRAINS } from './mockData';

// Helper to get random item
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min) + min);

export const searchJourneys = ({ origin, destination, date, time }) => {
    console.log(`Searching journeys from ${origin} to ${destination} on ${date} at ${time}`);

    // Simulate API delay
    const results = [];

    // Rule: Basic validation
    if (!origin || !destination) return [];
    if (origin === destination) return [];

    // Logic: Generate 3-5 different journey options
    const numOptions = getRandomInt(3, 6);

    const originStations = STATIONS[origin] || ['Central Station'];
    const destStations = STATIONS[destination] || ['Main Station'];

    for (let i = 0; i < numOptions; i++) {
        const startStation = getRandom(originStations);
        const endStation = getRandom(destStations);
        const train = getRandom(TRAINS);

        // First Mile (Home -> Station)
        const firstMileMode = getRandom(['Cab', 'Auto', 'Bike', 'Bus']);
        const firstMileDist = getRandomInt(2, 15);
        const firstMileDuration = firstMileDist * (firstMileMode === 'Bus' ? 5 : 3) + 5; // mins
        const firstMileCost = calculateLocalFare(firstMileMode, firstMileDist);

        // Main Leg (Station -> Station)
        const mainDist = getRandomInt(100, 800); // km
        const mainDuration = Math.floor(mainDist / (train.speed === 'Fastest' ? 80 : 50) * 60); // mins
        const mainCost = train.baseFare + (mainDist * 0.5); // simplistic fare calc

        // Last Mile (Station -> Dest)
        const lastMileMode = getRandom(['Cab', 'Auto', 'Metro', 'Walk']);
        const lastMileDist = getRandomInt(1, 10);
        const lastMileDuration = lastMileDist * (lastMileMode === 'Walk' ? 12 : 4) + 5;
        const lastMileCost = lastMileMode === 'Walk' ? 0 : calculateLocalFare(lastMileMode, lastMileDist);

        const totalCost = Math.round(firstMileCost + mainCost + lastMileCost);
        const totalDuration = firstMileDuration + mainDuration + lastMileDuration + 30; // +30 buffer

        // Construct Journey Object
        results.push({
            id: `j-${Date.now()}-${i}`,
            trainName: train.name,
            totalCost,
            totalDurationmins: totalDuration,
            departureTime: time || '08:00',
            arrivalTime: addMinutes(time || '08:00', totalDuration),
            segments: [
                { type: 'first_mile', mode: firstMileMode, from: origin, to: startStation, duration: firstMileDuration, cost: firstMileCost, distance: firstMileDist },
                { type: 'main', mode: 'Train', vehicle: train.name, from: startStation, to: endStation, duration: mainDuration, cost: mainCost, distance: mainDist },
                { type: 'last_mile', mode: lastMileMode, from: endStation, to: destination, duration: lastMileDuration, cost: lastMileCost, distance: lastMileDist }
            ],
            tags: i === 0 ? ['Cheapest'] : (i === 1 ? ['Fastest'] : [])
        });
    }

    // Sort by cost by default
    return results.sort((a, b) => a.totalCost - b.totalCost);
};

const calculateLocalFare = (mode, km) => {
    switch (mode) {
        case 'Cab': return 40 + (km * 12); // Base 40, 12/km
        case 'Auto': return 25 + (km * 10); // Base 25, 10/km
        case 'Bike': return 15 + (km * 6); // Base 15, 6/km
        case 'Bus': return 10 + (km * 2); // Base 10, 2/km
        case 'Metro': return 20; // Flatish
        default: return 50;
    }
};

const addMinutes = (time, mins) => {
    const [h, m] = time.split(':').map(Number);
    const totalMins = h * 60 + m + mins;
    const newH = Math.floor(totalMins / 60) % 24;
    const newM = totalMins % 60;
    return `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')}`;
};
