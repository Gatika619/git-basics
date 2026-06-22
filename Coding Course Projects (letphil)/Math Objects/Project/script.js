const scoreTracker = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
};
// roll dice funtion get random number 1-6
function rollDice () {
    const roll=Math.floor(Math.random() * 6) + 1;
    scoreTracker[roll]++ //increase count of rolled number
    console.log(`🎲 You Rolled a ${roll}`);

}

rollDice();

function displayScores() {
    console.log(`🔢 Diced Roll Score Tracker:`);
    for (const roll in scoreTracker) {
        console.log(`${roll}: ${scoreTracker[roll]} times`);
    }
}

//simulating dice rolls
for (let i = 0; i < 100; i++) {
    rollDice();
}
 displayScores()