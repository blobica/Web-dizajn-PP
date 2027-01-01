const filmovi = {
    spirit: {
        naslov: "Spirit: pastuv sa Simarona",
        info: "2002 · Animirani · Avantura",
        opis: "Spirit: pastuv sa Simarona je avanturistički film koji prati divljeg pastuva mustanga koji odbija da bude pokoren dok se bori da se vrati svom krdu u američkim divljinama. Osnovna poruka ovog animiranog filma jeste važnost slobode, otpornosti i poštovanja prirode.",
        link: "https://www.youtube.com/watch?v=C2CUnGBMo80",
        dugme: "--> Trejler <--"
    },
    blek: {
        naslov: "Blek bjuti",
        info: "1994 · Drama",
        opis: "Blek bjuti je Viktorijanska drama koja prati konja istog imena. Blek bjuti, prelepi crni pastuv u Engleskoj 1870-ih godina, priseća se svog života. Od rođenja, preko bezbrižnih dana u mladosti, pa sve do brojnih nedaća sa kojima se suočio kada je odrastao. Prolazi kroz ruke mnogih vlasnika, kako dobrih tako i loših, sve dok konačno ne pronađe sreću i spokoj.",
        link: "https://www.youtube.com/watch?v=-qCPMP4mNcQ",
        dugme: "--> Trejler <--"
    },
    vindstorm: {
        naslov: "Vindstorm",
        info: "2013 · Porodični · Avantura",
        opis: "Nakon što je pala na ispitima i zapala u nevolje u školi, trinaestogodišnja Mika biva poslata da leto provede u štali svoje stroge bake, umesto u letnjem kampu. Tamo ona razvija neobičnu vezu sa Vindstormom, pogrešno shvaćenim, navodno opasnim crnim pastuvom i pomaže da se on spase od toga da bude odveden.",
        link: "https://www.youtube.com/watch?v=2cyMjpV5L1U",
        dugme: "--> Ceo film <--"
    },
    sedl: {
        naslov: "Sedl klab",
        info: "2001 · Serija · Prijateljstvo",
        opis: "Serija prati doživljaje tri devojke koje osnivaju klub pod nazivom Sedl klab, nakon što su otkrile da dele strast prema jahanju. Njihova rivalka je još jedna mlada jahačica iz iste ergele, Veronika Dianđelo. Tokom serije, članice kluba se suočavaju sa rivalstvom sa Veronikom, treniraju za takmičenja i konjičke smotre, te prolaze kroz svakodnevne drame koje nastaju među prijateljima i osobljem u izmišljenoj ergeli Pajn holou.",
        link: "https://www.youtube.com/watch?v=OniDLwJiHLQ",
        dugme: "--> Sezona 1 - prve 4 epizode <--"
    }
};

function prikaziFilm(id) {
    const film = filmovi[id];
    document.getElementById("film-naslov").textContent = film.naslov;
    document.getElementById("film-info").textContent = film.info;
    document.getElementById("film-slika").src = film.slika;
    document.getElementById("film-opis").textContent = film.opis;
    document.getElementById("film-link").href = film.link;
    document.getElementById("film-link").textContent = film.dugme;

    const okvir = document.getElementById("detalji");
    okvir.hidden = false;
    okvir.scrollIntoView({ behavior: "smooth" });
}

function zatvoriFilm() {
    document.getElementById("detalji").hidden = true;
}
