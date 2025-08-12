/* 
    3. Statement
    - Title: Filter Songs by artist
    - Problem: You want to filter out all songs in your playlist that belong to a specific genre.
*/

const playlist = [
    {name: "We are the world", artist: "Michael Jackson", genre: "pop"},
    {name: "Birds", artist: "Imagine Dragons", genre: "light rock"},
    {name: "Bohemian Rhapsody", artist: "Freddie Mercury", genre: "Rock"}
]

const rockSongs = playlist.filter(song => song.genre === "Rock");
console.log(rockSongs);