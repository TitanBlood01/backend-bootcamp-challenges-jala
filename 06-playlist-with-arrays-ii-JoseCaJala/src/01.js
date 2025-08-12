/* 
1. Statement
    - Title: Check Song Existence
    - Problem: You need to check if a specific song is present in your playlist.
*/

const playlist = ["We are the world", "Birds", "Bohemian Rhapsody"];
const songToFind = "Birds";
const songExists = playlist.includes(songToFind);
console.log(songExists);