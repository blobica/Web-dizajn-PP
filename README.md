/* FONTOVI I OSNOVNI STILOVI */
@font-face {
    font-family: "Cormorant Garamond";
    src: url("./Fontovi/CormorantGaramond-Regular.ttf") format("truetype");
    font-style: normal;
    font-weight: 400;
    font-display: swap;
}
@font-face {
    font-family: "Cormorant Garamond";
    src: url("./Fontovi/CormorantGaramond-Italic.ttf") format("truetype");
    font-style: italic;
    font-weight: 400;
    font-display: swap;
}
@font-face {
    font-family: "Montserrat";
    src: url("./Fontovi/Montserrat-Regular.ttf") format("truetype");
    font-style: normal;
    font-weight: 400;
    font-display: swap;
}
@font-face {
    font-family: "Montserrat";
    src: url("./Fontovi/Montserrat-SemiBold.ttf") format("truetype");
    font-style: normal;
    font-weight: 600;
    font-display: swap;
}
* { box-sizing: border-box; }
html {
    scroll-behavior: smooth;
    scroll-padding-top: 120px;
}
body {
    margin: 0;
    background: #718D80;
    background-image: linear-gradient(rgba(25,47,40,.25), rgba(25,47,40,.40)), url("./Slike/pozadina.jpg");
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    color: #29332F;
    font: 15px/1.8 "Montserrat", Arial, sans-serif;
}
.sajt {
    width: 80%;
    margin: auto;
    background: #F7F8F5;
}
h1, h2, h3, h4 {
    margin: 0 0 12px;
    color: #192F28;
    font: 400 32px/1.18 "Cormorant Garamond", Georgia, serif;
}
h1 { font-size: 64px; }
h2 { font-size: 46px; }
h4 { font-size: 27px; }
p { margin: 0 0 16px; }
p:last-child { margin-bottom: 0; }
a {
    color: #385B4B;
    text-decoration: none;
}
a:hover { text-decoration: underline; }
img {
    display: block;
    max-width: 100%;
    height: auto;
}

/* ZAGLAVLJE I MENI */
.zaglavlje {
    position: sticky;
    top: 0;
    z-index: 100;
    background: #192F28;
    border-bottom: 1px solid #385B4B;
    box-shadow: 0 3px 14px rgba(0, 0, 0, .1);
}
.navigacija {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 4px 4%;
    min-height: 72px;
    gap: 20px;
}
.logo { width: 170px; }
.logo img {
    width: 100%;
    max-height: 64px;
    object-fit: contain;
}
.meni {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 6px 18px;
    list-style: none;
    padding: 0;
    margin: 0;
}
.meni a {
    display: block;
    padding: 6px 0;
    color: #DFE7E0;
    font-size: 13px;
    border-bottom: 2px solid transparent;
    transition: color 0.3s, border-color 0.3s;
}
.meni a:hover, .meni a.aktivna {
    border-color: #9BB1A4;
    color: white;
    text-decoration: none;
}

/* POČETNA STRANICA */
.hero {
    position: relative;
    background: #192F28;
}
.hero-slika { width: 100%; }
.hero::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, rgba(16,25,21,.84), transparent 80%);
}
.hero-tekst {
    position: absolute;
    z-index: 1;
    top: 50%;
    left: 7%;
    transform: translateY(-50%);
    color: white;
}
.hero h1 {
    font-size: 100px;
    letter-spacing: .13em;
    color: white;
    margin: 0;
    animation: pojavljivanje 0.8s;
}
@keyframes pojavljivanje {
    from { opacity: 0; }
    to { opacity: 1; }
}
.slogan {
    font: italic 35px/1.2 "Cormorant Garamond", Georgia, serif;
    margin: 12px 0 25px;
}
.dugme {
    display: inline-block;
    padding: 12px 20px;
    border: 1px solid #385B4B;
    background: #385B4B;
    color: white;
    font: 600 13px/1.5 "Montserrat", Arial, sans-serif;
    cursor: pointer;
}
.dugme:hover {
    background: #192F28;
    color: white;
    text-decoration: none;
}
.dugme-svetlo {
    background: #F7F8F5;
    color: #192F28;
}
.sekcija { padding: 44px 4%; }
.uvod, .centrirano { text-align: center; }
.uvod p, .uvodni-tekst, .zaj-opis {
    max-width: 920px;
    margin-left: auto;
    margin-right: auto;
}
.uvod { padding-bottom: 20px; }
.nadnaslov {
    color: #385B4B;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: .15em;
    text-transform: uppercase;
    margin-bottom: 10px;
}
.naslov-sekcije {
    text-align: center;
    border-bottom: 1px solid #9BB1A4;
    padding-bottom: 12px;
    margin-bottom: 28px;
}

/* ZAJEDNIČKE KARTICE I FOTOGRAFIJE */
.kartice {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px 2%;
    margin: 24px auto;
}
.dve-kolone > * { width: 49%; }
.tri-kolone > * { width: 32%; }
.cetiri-kolone > * { width: 23.5%; }
.kartica, .lista-kartica li, .lista-izazova li {
    min-width: 0;
    background: white;
    border: 1px solid #D5DFD7;
}
.kartica {
    display: flex;
    flex-direction: column;
    color: #29332F;
}
a.kartica:hover {
    border-color: #9BB1A4;
    box-shadow: 0 6px 18px rgba(25,47,40,.15);
    text-decoration: none;
}
.kartica-slika {
    aspect-ratio: 3 / 2;
    overflow: hidden;
}
.kartica-slika img, .kartica > figure img, .kartica > img, .fotografije img {
    width: 100%;
    object-fit: contain;
}
.kartica > figure img, .kartica > img, .fotografije img { aspect-ratio: 3 / 2; }
.kartica-slika img { height: 100%; }
.teme .kartica-slika,
.cetiri-kolone .kartica-slika {
    aspect-ratio: 4 / 3;
}
.kartica-slika, .kartica > figure {
    margin: 0;
    background: #DFE7E0;
}
.kartica-tekst {
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 20px;
}
.kartica h3 { font-size: 29px; }
.kartica p { font-size: 14px; }
.kartica-link, .sport-pogledaj, .rase-kartica-link {
    display: flex;
    justify-content: space-between;
    margin-top: auto;
    color: #385B4B;
    font-size: 12px;
    font-weight: 600;
}
.kartica-link:hover, .sport-pogledaj:hover { text-decoration: underline; }
.sport-pogledaj {
    padding-top: 12px;
    border-top: 1px solid #9BB1A4;
}
.bez-okvira .kartica {
    background: transparent;
    border: 0;
}
.bez-okvira .kartica-tekst { padding: 16px 0; }
.slika-clanka { margin: 24px 0; }
.slika-clanka img { width: 100%; }
.opis-slike {
    color: #385B4B;
    font-size: 12px;
    text-align: center;
    padding: 8px;
}
.fotografije figure, .velika-slika figure, .divlji-przevalski figure { margin: 0; }
.velika-slika {
    max-width: 950px;
    margin: 30px auto;
}
.ilustracija {
    background: white;
    border: 1px solid #D5DFD7;
    padding: 20px;
}

/* REKLAMA I PODNOŽJE */
.donji-sadrzaj { padding-top: 0; }
.zanimljivost {
    padding: 18px;
    margin-bottom: 30px;
    border-top: 1px solid #9BB1A4;
    border-bottom: 1px solid #9BB1A4;
    text-align: center;
}
.reklama {
    display: flex;
    align-items: center;
    background: #DFE7E0;
}
.reklama-tekst {
    flex: 1;
    padding: 35px;
}
.reklama img {
    width: 30%;
    max-width: 320px;
}
.reklama-slogan, .podnaslov-stranice {
    font: italic 26px/1.3 "Cormorant Garamond", Georgia, serif;
}
.podnozje {
    padding: 36px 4% 20px;
    background: #192F28;
    color: #DFE7E0;
    font-size: 13px;
}
.podnozje-mreza {
    display: flex;
    justify-content: space-between;
    gap: 24px;
}
.podnozje-mreza > div { flex: 1; }
.podnozje h3 {
    color: white;
    font: 600 14px/1.5 "Montserrat", Arial, sans-serif;
}
.podnozje p { margin-bottom: 5px; }
.podnozje a { color: #DFE7E0; }
.podnozje-logo {
    font: 36px/1 "Cormorant Garamond", Georgia, serif;
    letter-spacing: .12em;
}
.podnozje-brend p { font: italic 19px/1.5 "Cormorant Garamond", Georgia, serif; }
.podnozje-linkovi {
    display: flex;
    flex-wrap: wrap;
    padding: 0;
    margin: 0;
    list-style: none;
}
.podnozje-linkovi li { width: 50%; }
.kontakt { text-decoration: underline; }
.autorska-prava {
    border-top: 1px solid #516D60;
    padding-top: 16px;
    margin-top: 28px;
    text-align: center;
    font-size: 11px;
}

/* UNUTRAŠNJE STRANICE */
.editorijal-uvod {
    display: flex;
    align-items: stretch;
    background: #192F28;
}
.editorijal-uvod-tekst {
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 44.5%;
    min-width: 0;
    padding: 18px 4%;
}
.editorijal-uvod h1 {
    font-size: 52px;
    color: white;
    line-height: 1.02;
}
.podnaslov-stranice {
    color: #DFE7E0;
    padding-top: 15px;
    border-top: 1px solid #9BB1A4;
}
.editorijal-uvod > img {
    width: 55.5%;
    min-width: 0;
    aspect-ratio: 19 / 10;
    object-fit: cover;
}
.uvodni-tekst {
    padding: 40px 4% 30px;
    font-size: 16px;
}
.tematski-sadrzaj, .istorijska-linija {
    margin: 0 4% 20px;
    padding: 24px 0;
    border-top: 1px solid #9BB1A4;
    border-bottom: 1px solid #9BB1A4;
    text-align: center;
}
.tematski-sadrzaj h2, .istorijska-linija h2 { font-size: 34px; }
.tematski-sadrzaj ol, .istorijska-linija ol {
    display: flex;
    flex-wrap: wrap;
    list-style: none;
    padding: 0;
    margin: 18px 0 0;
    gap: 12px 1%;
}
.tematski-sadrzaj li { width: 24%; }
.sadrzaj-tri-kolone li { width: 32%; }
.sadrzaj-pet-kolona li { width: 19%; }
.tematski-sadrzaj a {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100%;
    min-height: 105px;
    padding: 12px;
    border: 1px solid #9BB1A4;
    font-weight: 600;
    font-size: 13px;
}
.tematski-sadrzaj a span, .broj-tacke {
    display: block;
    font: 35px/1.2 "Cormorant Garamond", Georgia, serif;
}
.tematski-sadrzaj a:hover {
    background: #385B4B;
    color: white;
    text-decoration: none;
}
.editorijal-povratak {
    position: sticky;
    top: 82px;
    z-index: 5;
    display: flex;
    justify-content: flex-end;
    margin: 0 4%;
    pointer-events: none;
}
.editorijal-povratak a {
    pointer-events: auto;
    padding: 7px 15px;
    border: 1px solid #9BB1A4;
    background: #F7F8F5;
    font-size: 12px;
    font-weight: 600;
}
.editorijal-povratak a:hover { background: #DFE7E0; }
.editorijal-poglavlje {
    padding: 44px 0 0;
    border-bottom: 1px solid #D5DFD7;
}
.zaglavlje-poglavlja {
    display: flex;
    align-items: center;
    gap: 30px;
    margin: 0 4% 30px;
    padding-bottom: 18px;
    border-bottom: 1px solid #9BB1A4;
}
.broj-poglavlja {
    font: 110px/.9 "Cormorant Garamond", Georgia, serif;
    color: #AEC2B5;
}
.naslovi-poglavlja h2 { font-size: 50px; }
.podnaslov-poglavlja {
    color: #385B4B;
    font: italic 25px/1.3 "Cormorant Garamond", Georgia, serif;
}
.telo-poglavlja { padding: 0 4% 40px; }
.telo-poglavlja > p, .rase-zakljucak p {
    max-width: 850px;
    margin-left: auto;
    margin-right: auto;
}
.telo-poglavlja > .slika-clanka, .divlji-przevalski {
    max-width: 1000px;
    margin: 30px auto;
}
.svetla-sekcija { background: #DFE7E0; }
.slika-uz-tekst {
    display: flex;
    align-items: center;
    gap: 4%;
    max-width: 1120px;
    margin: 28px auto;
}
.slika-uz-tekst > figure {
    width: 38%;
    max-width: 440px;
    margin: 0;
}
.tekst-blok {
    flex: 1;
    min-width: 0;
}
.slika-desno, .rase-profil:nth-child(even) .slika-uz-tekst { flex-direction: row-reverse; }
.tekst-blok h3 { font-size: 36px; }
.clanak p a { text-decoration: underline; }
.medjunaslov, .podcelina { margin-top: 30px; }

/* ZANIMLJIVOSTI I TABELE */
.tamni-blok, .editorijal-citat, .rase-zakljucak, .sport-video-sekcija, .divlji-przevalski-naslov {
    background: #192F28;
    color: #DFE7E0;
}
.tamni-blok {
    margin: 20px 0;
    padding: 24px;
}
.editorijal-uvod .nadnaslov, .tamni-blok .nadnaslov, .rase-zakljucak .nadnaslov, .sport-video-sekcija .nadnaslov, .divlji-przevalski-naslov .nadnaslov { color: #9BB1A4; }
.tamni-blok h3, .tamni-blok h4, .rase-zakljucak h2, .sport-video-sekcija h2, .divlji-przevalski-naslov h3 { color: white; }
.napomena {
    background: #DFE7E0;
    border-left: 3px solid #9BB1A4;
    padding: 20px;
    margin: 24px auto;
}
.svetla-sekcija .napomena { background: #F7F8F5; }
.zanimljivosti-mreza {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
}
.zanimljivosti-mreza > * {
    flex: 1 1 240px;
    border-left: 1px solid #9BB1A4;
    padding-left: 20px;
}
.istorijska-zanimljivost {
    margin: 0;
    padding: 30px 4%;
}
.editorijal-poglavlje-2 .istorijska-zanimljivost, .editorijal-poglavlje-5 .istorijska-zanimljivost {
    background: #DFE7E0;
    color: #29332F;
}
.editorijal-poglavlje-2 .istorijska-zanimljivost h3, .editorijal-poglavlje-5 .istorijska-zanimljivost h3 { color: #192F28; }
.editorijal-citat {
    margin: 0;
    padding: 48px 4%;
    text-align: center;
    font: italic 38px/1.3 "Cormorant Garamond", Georgia, serif;
}
.tabela-okvir {
    overflow-x: auto;
    margin: 28px auto;
}
.edukativna-tabela {
    width: 100%;
    min-width: 460px;
    border-collapse: collapse;
    font-size: 13px;
}
.edukativna-tabela caption {
    font: 30px/1.3 "Cormorant Garamond", Georgia, serif;
    text-align: left;
    margin-bottom: 10px;
}
.edukativna-tabela th, .edukativna-tabela td {
    padding: 14px;
    border: 1px solid #C7D6CC;
    text-align: left;
    vertical-align: top;
}
.edukativna-tabela thead {
    color: white;
    background: #385B4B;
}
.edukativna-tabela tbody tr { background: white; }
.edukativna-tabela tbody tr:nth-child(odd) { background: #DFE7E0; }

/* ISTORIJA */
.istorijska-linija ol { gap: 16px 0; }
.istorijska-linija li {
    width: 16.666%;
    position: relative;
}
.istorijska-linija li::before {
    content: "";
    position: absolute;
    top: 49px;
    left: 0;
    right: 0;
    border-top: 1px solid #9BB1A4;
}
.istorijska-linija li:first-child::before { left: 50%; }
.istorijska-linija li:last-child::before { right: 50%; }
.istorijska-linija a {
    position: relative;
    display: block;
    padding: 0 8px;
    font-size: 13px;
    font-weight: 600;
}
.tacka-linije {
    display: block;
    width: 12px;
    height: 12px;
    margin: 1px auto 12px;
    border: 2px solid #385B4B;
    border-radius: 50%;
    background: #F7F8F5;
}
.istorijska-linija a:hover .tacka-linije { background: #385B4B; }

/* RASE */
.rase-grupa .kartica-slika img { object-fit: cover; }
.rase-grupa .kartica-tekst { padding: 24px; }
.rase-grupa p, .rase-grupa .kartica-tekst { font-size: 16px; }
.rase-grupa h3 { font-size: 32px; }
.rase-grupa-link {
    margin-top: auto;
    text-decoration: underline;
}
.rase-katalog {
    padding: 30px 4%;
    background: #DFE7E0;
    text-align: center;
}
.rase-uputstvo, .rase-tabela-napomena, .zaj-uputstvo, .sport-video-uputstvo { font-size: 12px; }
.rase-karusel {
    overflow-x: auto;
    padding: 8px 4px 16px;
}
.rase-traka {
    display: flex;
    gap: 16px;
    list-style: none;
    padding: 0;
    margin: 0;
}
.rase-traka li { flex: 0 0 195px; }
.rase-traka .kartica { height: 100%; }
.naziv-kartice {
    font: 25px/1.2 "Cormorant Garamond", Georgia, serif;
    padding: 12px;
}
.rase-kartica-link { padding: 8px 12px; }
.rase-karusel-krajevi, .rase-profil-navigacija {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-top: 15px;
    font-size: 12px;
}
.rase-karusel-krajevi a {
    border: 1px solid #9BB1A4;
    padding: 5px 10px;
}
.rase-profili { padding: 0 4%; }
.rase-profil {
    padding: 28px 0;
    border-bottom: 1px solid #9BB1A4;
}
.rase-profil h3 { font-size: 43px; }
.rase-osobine {
    padding: 12px 18px;
    background: #DFE7E0;
    border-left: 3px solid #9BB1A4;
    font-size: 13px;
}
.rase-osobine > div {
    display: flex;
    gap: 10px;
    padding: 5px 0;
    border-bottom: 1px solid #B9C9BE;
}
.rase-osobine dt {
    width: 100px;
    font-weight: 600;
    color: #385B4B;
}
.rase-osobine dd {
    flex: 1;
    margin: 0;
}
.rase-profil-navigacija {
    border-top: 1px solid #D5DFD7;
    padding-top: 15px;
}
.rase-profil-navigacija > * { flex: 1; }
.rase-profil-navigacija span { display: block; }
.rase-profil-navigacija > :last-child { text-align: right; }
.rase-zakljucak {
    text-align: center;
    padding: 44px 4%;
}

/* PONAŠANJE I DIVLJI KONJI */
.pon-sluh {
    display: flex;
    gap: 24px;
    align-items: center;
}
.pon-sluh > * { flex: 1; }
.lista-kartica, .lista-izazova ul {
    list-style: none;
    padding: 0;
}
.lista-kartica li, .lista-izazova li { padding: 20px; }
.lista-izazova ul {
    display: flex;
    flex-wrap: wrap;
    gap: 14px 2%;
}
.lista-izazova li { width: 49%; }
.divlji-przevalski-naslov { padding: 24px; }
.divlji-przevalski-tekst { padding-top: 24px; }

/* SPORTOVI I VIDEO */
.sport-video-sekcija {
    padding: 50px 4%;
    text-align: center;
}
.sport-video-biblioteka {
    max-width: 960px;
    margin: 24px auto;
}
.sport-video-biblioteka iframe {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    border: 1px solid #516D60;
    background: #101C17;
}
.sport-video-izbor {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px 2%;
    margin-top: 18px;
}
.sport-video-izbor a {
    width: 18.4%;
    background: #254138;
    color: white;
    font-size: 12px;
    border: 1px solid #516D60;
}
.sport-video-izbor a:hover { background: #385B4B; }
.sport-video-slicica {
    display: block;
    position: relative;
}
.sport-video-slicica img {
    width: 100%;
    aspect-ratio: 3 / 2;
    object-fit: cover;
}
.sport-video-play {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    padding: 4px 10px;
    border-radius: 50%;
    background: #192F28;
}
.sport-video-izbor a > span:last-child {
    display: block;
    padding: 10px;
}
.sport-citat {
    background: #DFE7E0;
    color: #192F28;
}
body.video-plejer {
    margin: 0;
    overflow: hidden;
    background: #101C17;
}
.video-plejer video {
    display: block;
    width: 100%;
    height: 100vh;
    object-fit: contain;
}

/* FORMULAR */
.zaj-prijava {
    background: #DFE7E0;
    text-align: center;
    padding: 44px 4%;
}
.zaj-formular {
    max-width: 620px;
    background: white;
    border: 1px solid #C7D6CC;
    padding: 32px;
    margin: 24px auto 0;
    text-align: left;
}
.zaj-polja, .zaj-form-dugmad {
    display: flex;
    flex-wrap: wrap;
    gap: 20px 4%;
}
.zaj-polje { width: 48%; }
.zaj-email { width: 100%; }
.zaj-polje label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 8px;
}
.zaj-polje input {
    width: 100%;
    padding: 12px;
    border: 1px solid #9BB1A4;
    background: #F7F8F5;
    font: 14px "Montserrat", Arial, sans-serif;
}
.zaj-form-dugmad { margin-top: 24px; }
.zaj-form-dugmad button { flex: 1; }

/* GALERIJA */
.foto-okvir { position: relative; }
.zaj-uvecaj {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #192F28;
    color: white;
    padding: 4px 16px;
    border-radius: 50%;
    opacity: 0;
    font-size: 25px;
}
.foto-kartica:hover .zaj-uvecaj, .foto-kartica:focus .zaj-uvecaj { opacity: 1; }
.zaj-lightbox {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 200;
    background: rgba(13,25,20,.96);
    color: white;
    padding: 20px;
    overflow: auto;
    overscroll-behavior: contain;
}
.zaj-lightbox:target {
    display: flex;
    align-items: center;
    justify-content: center;
}
.zaj-lightbox-pozadina {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}
.zaj-lightbox-sadrzaj {
    position: relative;
    width: 100%;
    max-width: 1280px;
    background: #14251E;
    border: 1px solid #516D60;
    padding: 20px;
    margin: auto;
}
.zaj-lightbox-zaglavlje, .zaj-lightbox-mreza {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
}
.zaj-lightbox-zaglavlje { margin-bottom: 12px; }
.zaj-lightbox .nadnaslov { color: #9BB1A4; margin: 0; }
.zaj-lightbox-zatvori, .zaj-lightbox-strelica {
    flex-shrink: 0;
    width: 44px;
    height: 44px;
    color: white;
    border: 1px solid #516D60;
    text-align: center;
    font: 34px/42px Arial, sans-serif;
}
.zaj-lightbox-zatvori:hover, .zaj-lightbox-strelica:hover {
    background: #385B4B;
    text-decoration: none;
}
.zaj-lightbox figure {
    flex: 1;
    min-width: 0;
    text-align: center;
    margin: 0;
}
.zaj-lightbox figure img {
    width: 95vh;
    max-width: 100%;
    aspect-ratio: 3 / 2;
    object-fit: contain;
    margin: auto;
}
.zaj-lightbox figcaption {
    min-height: 68px;
    margin-top: 12px;
    font: 30px/1.2 "Cormorant Garamond", Georgia, serif;
}
.zaj-lightbox figcaption small {
    display: block;
    color: #9BB1A4;
    font: 12px/1.5 "Montserrat", Arial, sans-serif;
}

/* MANJI EKRANI */
@media (max-width: 1150px) {
    html { scroll-padding-top: 150px; }
    .navigacija { flex-direction: column; gap: 2px; }
    .logo { width: 130px; }
    .editorijal-povratak { top: 120px; }
    .editorijal-uvod h1 { font-size: 40px; }
    .podnaslov-stranice { font-size: 22px; }
    .cetiri-kolone > *, .tri-kolone > * { width: 49%; }
    .istorijska-linija li { width: 33.333%; }
    .istorijska-linija li:nth-child(3)::before { right: 50%; }
    .istorijska-linija li:nth-child(4)::before { left: 50%; }
}
@media (max-width: 800px) {
    .sajt { width: 94%; }
    .editorijal-uvod, .slika-uz-tekst, .slika-desno, .rase-profil:nth-child(even) .slika-uz-tekst,
    .reklama, .podnozje-mreza, .pon-sluh { flex-direction: column; }
    .editorijal-uvod-tekst, .editorijal-uvod > img, .slika-uz-tekst > figure { width: 100%; }
    .editorijal-uvod-tekst { padding: 24px 4%; }
    .slika-uz-tekst { gap: 18px; }
    .tekst-prvi > figure { order: -1; }
    .hero-tekst { position: static; transform: none; text-align: center; padding: 24px; }
    .hero::after { display: none; }
    .hero h1 { font-size: 60px; }
    .reklama img { width: 65%; }
    .tematski-sadrzaj li { width: 49%; }
    .broj-poglavlja { font-size: 75px; }
    .naslovi-poglavlja h2 { font-size: 38px; }
    .sport-video-izbor a { width: 32%; }
    .editorijal-povratak { top: 145px; }
}
@media (max-width: 580px) {
    html { scroll-padding-top: 180px; }
    .sajt { width: 100%; }
    .meni { gap: 0 12px; }
    .meni a { font-size: 12px; }
    h2 { font-size: 35px; }
    .editorijal-uvod h1 { font-size: 38px; }
    .zaglavlje-poglavlja { gap: 12px; }
    .broj-poglavlja { font-size: 52px; }
    .naslovi-poglavlja h2 { font-size: 30px; }
    .dve-kolone > *, .tri-kolone > *, .cetiri-kolone > *, .lista-izazova li, .zaj-polje { width: 100%; }
    .istorijska-linija li { width: 50%; }
    .istorijska-linija li:nth-child(odd)::before { left: 50%; right: 0; }
    .istorijska-linija li:nth-child(even)::before { left: 0; right: 50%; }
    .sport-video-izbor a { width: 49%; }
    .editorijal-povratak { top: 152px; }
    .rase-profil-navigacija { flex-wrap: wrap; }
    .zaj-lightbox, .zaj-lightbox-sadrzaj { padding: 10px; }
    .zaj-lightbox-mreza { flex-wrap: wrap; }
    .zaj-lightbox figure { flex: 0 0 100%; order: -1; }
    .zaj-lightbox figcaption { font-size: 24px; min-height: 78px; }
    .editorijal-citat { font-size: 30px; }
    .zaj-formular { padding: 20px; }
}
