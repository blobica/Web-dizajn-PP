

const karusel = document.getElementById("rase-karusel");
const karuselOkvir = document.getElementById("karusel-okvir");
const dugmeLevo = document.getElementById("karusel-levo");
const dugmeDesno = document.getElementById("karusel-desno");

function pomerajKarusel(smer) {
    const korak = 260;
    if (smer === 1 && karusel.scrollLeft + karusel.clientWidth >= karusel.scrollWidth - 5) {
        karusel.scrollTo({ left: 0, behavior: "smooth" });
    } else {
        karusel.scrollBy({ left: smer * korak, behavior: "smooth" });
    }
}

dugmeLevo.addEventListener("click", function () {
    pomerajKarusel(-1);
});

dugmeDesno.addEventListener("click", function () {
    pomerajKarusel(1);
});

let tajmerKarusela = setInterval(function () {
    pomerajKarusel(1);
}, 3000);

karuselOkvir.addEventListener("mouseenter", function () {
    clearInterval(tajmerKarusela);
});

karuselOkvir.addEventListener("mouseleave", function () {
    tajmerKarusela = setInterval(function () {
        pomerajKarusel(1);
    }, 3000);
});



const podaciORasama = {
    arapski: {
        naziv: "Arapski konj",
        slika: "./Slike/Rase/arapski_konj.jpg",
        visina: "145–155 cm",
        masa: "350–450 kg",
        poreklo: "Arabijsko poluostrvo",
        namena: "Izdržljivost",
        tip: "Punokrvni"
    },
    engleski: {
        naziv: "Engleski punokrvni konj",
        slika: "./Slike/Rase/engleski_punokrvni_konj.png",
        visina: "155–170 cm",
        masa: "450–550 kg",
        poreklo: "Engleska",
        namena: "Trke",
        tip: "Punokrvni"
    },
    akhal_teke: {
        naziv: "Akhal-teke",
        slika: "./Slike/Rase/akhal_teke.jpg",
        visina: "150–160 cm",
        masa: "400–500 kg",
        poreklo: "Turkmenistan",
        namena: "Izdržljivost i jahanje",
        tip: "Laki jahaći konj"
    },
    hanoveranski: {
        naziv: "Hanoveranski konj",
        slika: "./Slike/Rase/hanoveranski_konj.png",
        visina: "160–175 cm",
        masa: "550–650 kg",
        poreklo: "Nemačka",
        namena: "Konjički sport",
        tip: "Sportski polukrvni"
    },
    frizijski: {
        naziv: "Frizijski konj",
        slika: "./Slike/Rase/frizijski_konj.png",
        visina: "155–170 cm",
        masa: "500–650 kg",
        poreklo: "Holandija",
        namena: "Dresura i zaprega",
        tip: "Toplokrvni"
    },
    andaluzijski: {
        naziv: "Andaluzijski konj",
        slika: "./Slike/Rase/andaluzijski_konj.png",
        visina: "150–165 cm",
        masa: "450–600 kg",
        poreklo: "Španija",
        namena: "Klasična dresura",
        tip: "Toplokrvni"
    },
    lipicaner: {
        naziv: "Lipicaner",
        slika: "./Slike/Rase/lipicaner.png",
        visina: "148–162 cm",
        masa: "450–550 kg",
        poreklo: "Lipica, Slovenija",
        namena: "Klasična dresura",
        tip: "Toplokrvni"
    },
    apaluza: {
        naziv: "Apaluza",
        slika: "./Slike/Rase/apaluza.png",
        visina: "145–165 cm",
        masa: "430–570 kg",
        poreklo: "SAD",
        namena: "Vestern jahanje",
        tip: "Toplokrvni"
    },
    quarter: {
        naziv: "Američki Quarter Horse",
        slika: "./Slike/Rase/quarter_horse.jpg",
        visina: "145–163 cm",
        masa: "450–600 kg",
        poreklo: "SAD",
        namena: "Rad sa stokom i vestern",
        tip: "Toplokrvni"
    },
    sajrski: {
        naziv: "Šajrski konj",
        slika: "./Slike/Rase/sajrski_konj.jpg",
        visina: "165–180 cm",
        masa: "800–1.100 kg",
        poreklo: "Engleska",
        namena: "Vuča tereta",
        tip: "Hladnokrvni"
    },
    setlandski: {
        naziv: "Šetlandski poni",
        slika: "./Slike/Rase/setlandski_poni.jpg",
        visina: "70–107 cm",
        masa: "150–250 kg",
        poreklo: "Šetlandska ostrva, Škotska",
        namena: "Rekreacija i zaprege",
        tip: "Poni"
    }
};

function osveziPoredjenje(brojKolone) {
    const izabranaRasa = document.getElementById("izbor-rasa-" + brojKolone).value;
    const podaci = podaciORasama[izabranaRasa];

    const slika = document.getElementById("slika-rasa-" + brojKolone);
    slika.src = podaci.slika;
    slika.alt = podaci.naziv;

    document.getElementById("visina-" + brojKolone).textContent = podaci.visina;
    document.getElementById("masa-" + brojKolone).textContent = podaci.masa;
    document.getElementById("poreklo-" + brojKolone).textContent = podaci.poreklo;
    document.getElementById("namena-" + brojKolone).textContent = podaci.namena;
    document.getElementById("tip-" + brojKolone).textContent = podaci.tip;
}

document.getElementById("izbor-rasa-1").addEventListener("change", function () {
    osveziPoredjenje(1);
});

document.getElementById("izbor-rasa-2").addEventListener("change", function () {
    osveziPoredjenje(2);
});
