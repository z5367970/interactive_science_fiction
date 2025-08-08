

function changeHeading() {


    document.getElementById('heading1').innerHTML = "Trust us";


}

function changeHeading2() {


    document.getElementById('heading2').innerHTML = "Data breach";


}



function changeBackground() {

    document.getElementById("background").style.background = "radial-gradient(rgba(57, 111, 194, 1), #f2e8b9)";
    document.getElementById("background2").style.background = "linear-gradient(to right, orange , white)";


}

function changeBackground2() {

    document.getElementById("background").style.background = "radial-gradient(rgba(60, 150, 46, 0), rgba(233, 243, 99, 1))";
    document.getElementById("background2").style.background = "linear-gradient(to right, red , black)";
    document.getElementById("background3").style.background = "linear-gradient(to right, red , black)";


}


function playVid() {

    let vid = document.getElementById("myVideoB");

    if (vid.paused) {
        vid.play();

    } else {
        vid.pause();
    }
}



function playAudio() {

    var Audio = document.getElementById("myGlitchAudio");
    Audio.play();

}


function popupBtn() {

    mywindow = window.open("popup.html", "mywindow", "location=1,status=1,scrollbars=1, width=600,height=700");
    mywindow.moveTo(0, 0);
}

 

var currentpic = 0;

function nextslide2() {
    var images = new Array();
    images[0] = 'images/no1.png';
    images[1] = 'images/no1.png';
    images[2] = 'images/no2.png';
    images[3] = 'images/no3.png';
  

    var lastpic = images.length - 1;
    if (currentpic == lastpic) {
        currentpic = 0;
        document.getElementById('slide2').src = images[currentpic];
    } else {
        currentpic++;
        document.getElementById('slide2').src = images[currentpic];
    }


}

 
    function playAudio() {

    var Audio = document.getElementById("Audio");
    Audio.play();

    }