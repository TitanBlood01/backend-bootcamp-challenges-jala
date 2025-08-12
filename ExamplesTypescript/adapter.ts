class Radio {
    playMusic(musicFormat: ImucisformatPlayer)
    {
        musicFormat.play()
    }
}

interface ImucisformatPlayer{
    play();
}

class Cassete implements ImucisformatPlayer{
    play(){
        console.log("Playing music from cassette")
    }
}

class Vinyl implements ImucisformatPlayer{
    play() {
        console.log("Playign music from vinyl");
    }
}

class Mp3{
    playDigitalFormat() {
        console.log("Playign music from mp3");
    }
}

class Mp3Adapter implements ImucisformatPlayer{
    private mp3: Mp3

    constructor(mp3:Mp3 = new Mp3){
        this.mp3 = mp3
    }
    play() {
        mp3.playDigitalFormat();
    }
}

const cassete = new Cassete();
const vinyl = new Vinyl();
const mp3 = new Mp3();

const mp3Adapter = new Mp3Adapter()

const radio = new Radio();
radio.playMusic(cassete);
radio.playMusic(vinyl);
radio.playMusic(mp3Adapter);
