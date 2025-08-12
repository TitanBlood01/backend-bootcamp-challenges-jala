/*
6. Statement
    - Title: Find Longest Song Duration
    - Problem: You want to find the duration of the longest song in your playlist.
*/

const playlist = [
    {name: "We are the world", duration: 134},
    {name: "Birds", duration: 125},
    {name: "Edge of the revolution", duration: 150},
]

const longestDuration = playlist.reduce((max, song) => 
    song.duration > max.duration ? song : max
  );
console.log(longestDuration);