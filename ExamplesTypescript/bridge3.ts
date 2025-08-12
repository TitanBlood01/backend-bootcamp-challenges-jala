interface MusicPlatform{
    playMusic(song: string): string;
}

class SpotifyPlatform implements MusicPlatform{
    playMusic(song: string): string {
        return `Reproduciendo "${song}" en Spotify con anuncios`
    }
}

class YoutubePlatform implements MusicPlatform{
    playMusic(song: string): string {
        return `Reproduciendo "${song}" en Youtube con video`
    }
}

class BasicPlayer {
    protected platform: MusicPlatform;
    
    constructor(platform: MusicPlatform) {
        this.platform = platform;
    }

    play(song: string): string {
        const result = this.platform.playMusic(song);
        return `Reproductor Basico: ${result}`;
    }
}

class PremiumPlayer extends BasicPlayer {
    play(song: string): string {
        const result = this.platform.playMusic(song)
        return `Reproductor Premium: ${result} + Control de graves y agudos`
    }
}


function userPlayMusic(basicPlayer: BasicPlayer) {
    console.log(basicPlayer.play("Bohemian Rhapsody"));
}

let spotifyPlayer = new SpotifyPlatform();
let basicPlayer = new BasicPlayer(spotifyPlayer);
userPlayMusic(basicPlayer);

console.log('');

let youtubePlayer = new YoutubePlatform();
basicPlayer = new PremiumPlayer(youtubePlayer);
userPlayMusic(basicPlayer);