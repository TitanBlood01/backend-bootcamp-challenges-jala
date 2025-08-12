/*
   2. Statement
    
    Title: Rearrange the Playlist
    
    Problem: You want to move the last song to the beginning of your playlist. 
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

const lastSong = awesomeMixVol2.pop();

awesomeMixVol2.unshift(lastSong);

console.log(awesomeMixVol2);