/* 
2. Statement
    - Title: Check for Explicit Content
    - Problem: You want to determine if there are any songs with explicit content in your playlist.
*/

const playlist = [
    {name: "We are the world", explicit: false},
    {name: "Birds", explicit: false},
    {name: "Bad Guy", explicit: true}
];

const hasExplicitContent = playlist.some(song => song.explicit);
console.log(hasExplicitContent);