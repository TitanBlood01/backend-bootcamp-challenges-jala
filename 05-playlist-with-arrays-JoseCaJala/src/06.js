/* 
    6. Statement
    
    Title: Review the Playlist
    
    Problem: You want to display each song in your playlist along with its **index**.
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

awesomeMixVol2.forEach((song, index) => {
    console.log(`${index}: ${song}`)
});