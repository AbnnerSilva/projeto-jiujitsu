const slides = document.querySelectorAll(".slide")
const btnProximo = document.getElementById("proximo")
const btnAnterior = document.getElementById("anterior")

let slideAtual = 0;

function mostrarSlide(indice) {
    
    
    slides.forEach( slide => {
        slide.classList.remove("ativo");
    });

    slides[indice].classList.add("ativo");

}


btnProximo.addEventListener("click", () => {

    slideAtual++;

    if (slideAtual>= slides.length) {
        slideAtual = 0;
    }

    mostrarSlide(slideAtual);

});

btnAnterior.addEventListener("click", () => {
    
    slideAtual--;
    
    if ( slideAtual <0) {
        slideAtual = slides.length - 1;
    }

    mostrarSlide(slideAtual);


});

/*   segunda parte do javascript alterar tudo para funcionar na segunda seção */

const videos = document.querySelectorAll(".slide-vd");

const btnProximoVideo = document.getElementById("proximo-vd");
const btnAnteriorVideo = document.getElementById("anterior-vd");

let videoAtual = 0;

function mostrarVideo(indice) {

    videos.forEach(video => {
        video.classList.remove("slide-vd-ativo");
    });

    videos[indice].classList.add("slide-vd-ativo");
}

btnProximoVideo.addEventListener("click", () => {

    videoAtual++;

    if (videoAtual >= videos.length) {
        videoAtual = 0;
    }

    mostrarVideo(videoAtual);
});

btnAnteriorVideo.addEventListener("click", () => {

    videoAtual--;

    if (videoAtual < 0) {
        videoAtual = videos.length - 1;
    }

    mostrarVideo(videoAtual);
});