/*
    4. tatement
    
    Title: Extract a Subset
    
    Problem: You need to create a new playlist with only the first three songs from your existing playlist.
*/
const awesomeMixVol2 = [
    "We will Rock you",
    "The Nights",
    "Iridescent",
    "Radioactive",
    "Thunder",
    "Another one bites the dust",
    "Thriller",
    "I was made for loving you"
]

const modifyPlaylist = awesomeMixVol2.slice(0,3);

console.log(modifyPlaylist);