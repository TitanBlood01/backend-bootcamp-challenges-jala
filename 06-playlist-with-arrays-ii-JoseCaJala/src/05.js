/*
5. Statement
    - Title: Calculate Total Duration
    - Problem: You want to calculate the total duration of all songs in your playlist.
*/

const playlist = [
    {name: "We are the world", duration: 134 },
    {name: "Birds", duration: 125 },
    {name: "Edge of the revolution", duration: 150 }
]

const totalDuration = playlist.reduce((sum, song) => sum + song.duration, 0);
console.log(totalDuration);