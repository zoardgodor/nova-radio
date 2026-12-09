const gyorsitotar_neve = "nova-radio-v18";

const fajlok = [
    "./?v=18",
    "./index.html?v=18",
    "./styles.css?v=18",
    "./script.js?v=18",
    "./translations.js?v=18",
    "./manifest.json?v=18",
    "./icon-192.png?v=18",
    "./icon-512.png?v=18"
];


self.addEventListener(
"install",
esemeny=>{

    self.skipWaiting();

    esemeny.waitUntil(
        caches.open(gyorsitotar_neve)
        .then(gyorsitotar=>gyorsitotar.addAll(fajlok))
    );

});


self.addEventListener(
"fetch",
esemeny=>{

    esemeny.respondWith(
        caches.match(esemeny.request)
        .then(valasz=>{

            return valasz || fetch(esemeny.request);

        })
    );

});


self.addEventListener(
"activate",
esemeny=>{

    esemeny.waitUntil(
        caches.keys()
        .then(kulcsok=>{

            return Promise.all(
                kulcsok
                .filter(kulcs=>kulcs !== gyorsitotar_neve)
                .map(kulcs=>caches.delete(kulcs))
            );

        })
        .then(()=>self.clients.claim())
    );

});
