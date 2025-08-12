/*
4. Statement
    - Title: Format Song Titles
    - Problem: You want to format all song titles in your playlist to have the first letter capitalized.
 */

    const playlist = ["we are the world", "birds", "new divide"];

    const formattedTitles = playlist.map(t => t.charAt(0).toUpperCase() + t.slice(1));

    console.log(formattedTitles);