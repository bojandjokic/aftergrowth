# REVSTRAY:Unbounded · Balkan Classics

![REVSTRAY:Unbounded](REVSTRAY.jpg)

## 4.0 · Vožnja i oštećenja

Pogon, masa i podloga utiču na ubrzanje i ponašanje u krivinama. Svaki točak pojedinačno reaguje na neravnine. U ručnom režimu koristi Z za kvačilo i E/Q za promenu stepena prenosa.

Udar ostavlja udubljenje na mestu kontakta. Teža oštećenja utiču na gume, farove i vidljivost iz kabine. Popravka vraća oblik karoserije. Poboljšani su odsjaji na mokrom asfaltu, prelazi osvetljenja i prikaz udaljenog saobraćaja.

U kokpitu (taster C) analogni instrumenti imaju noćno osvetljenje, a ODO beleži pređeni put. Vozilo zadržava pravac bez upravljanja. Pazi na rupe i vozila iz suprotnog smera. Direktan čeoni sudar izaziva 100% štete. Policija pokušava da te pretekne i blokira put.

U grupi **Klasici** nalaze se Fića Milicija, Stojadin, Yugo 55 prilagođen iz modela Koral 45 i Fiat Punto koji zamenjuje Fiat 126p.

Na svakoj od dve raskrsnice možeš skrenuti levo na prečicu, nastaviti glavnim putem ili skrenuti desno do pumpe. Sve tri rute se spajaju pre sledećeg checkpointa. Na pumpi uspori na najviše 25 km/h i pritisni **F**. U meniju pumpe **T** dodaje 25 sekundi za 1.000 $ u režimima sa odbrojavanjem, **F** pokreće servis za 15 sekundi kada je dostupan, a **Enter** nastavlja vožnju.

Novi profili počinju sa vozilom Ferrari 458 Italia. Postojeći profili zadržavaju svoj izbor.

U verziji 3.4 ispravljene su ose rotacije i geometrija točkova u grupi Sport & GT. Oba modela Bube, Mercedes 300 CE i BMW E36 Sedan su uklonjeni. Stari profili prelaze na Golf II ako je izabrano uklonjeno vozilo.

[Deo 1](REVSTRAY_offline.zip.00) · [Deo 2](REVSTRAY_offline.zip.01) · [Deo 3](REVSTRAY_offline.zip.02) · [Deo 4](REVSTRAY_offline.zip.03) · [Deo 5](REVSTRAY_offline.zip.04) · [Deo 6](REVSTRAY_offline.zip.05) · [Galerija](Sport34.jpg) · [Izvori i licence](CREDITS.md)

Za najjednostavnije pokretanje preuzmi ceo projekat preko **Code → Download ZIP**, raspakuj ga i otvori index.html uz foldere src i assets.

Ako želiš samo jedan HTML, preuzmi svih šest offline delova u isti folder i spoji ih u terminalu.

**macOS / Linux**

```sh
cat REVSTRAY_offline.zip.0? > REVSTRAY_offline.zip
```

**Windows CMD**

```bat
copy /b REVSTRAY_offline.zip.00+REVSTRAY_offline.zip.01+REVSTRAY_offline.zip.02+REVSTRAY_offline.zip.03+REVSTRAY_offline.zip.04+REVSTRAY_offline.zip.05 REVSTRAY_offline.zip
```

Raspakuj ZIP i otvori REVSTRAY_Unbounded.html u desktop pregledaču sa WebGL podrškom. Za serversku verziju koristi index.html iz korena repozitorijuma. Za ponovno generisanje samostalne verzije pokreni `python3 build.py`. Izlaz je REVSTRAY_Unbounded.html.

U garaži su grupe Rally & GTI, Sport & GT i Klasici. BMW M3 E30 Policija preuzima mesto 24. Na 132 m i 504 m svake etape pazi na poprečni saobraćaj. Uspori pred dvostrukim krivinama i zaobiđi radove na 1116 m. Iznad 200 km/h kreće potera dva presretača. Izdrži 10 sekundi ili će te usporiti. Nova potera počinje tek posle povratka na 200 km/h ili manje i novog prelaska praga. Nagoya City Bus i kamion su u saobraćaju. Raniji modeli su zadržani radi kompatibilnosti sa profilima. Performanse vozila prilagođene su igri.


![Galerija vozila](Sport34.jpg)

## Vožnja

- WASD ili strelice za vožnju, Shift za turbo, razmak za drift. Q i E menjaju stepen prenosa u ručnom režimu.
- C menja kameru. Četiri pritiska od početnog pogleda vode u kabinu. X menja brzinu brisača.
- B menja kišu, N menja doba dana. Izazovi sa fiksnim uslovima ograničavaju ove komande.
- T menja stanicu. Za sopstvenu muziku odaberi lokalne audio-fajlove u meniju. Snimci se biraju ponovo nakon učitavanja.
- H otvara foto-režim. Povuci mišem za rotaciju i koristi točkić za zum. Esc zatvara prikaz.
- G uključuje prikaz preko celog ekrana. P pauzira. R vraća vozilo na put. V otvara pregled vozila. Esc vodi u meni tokom vožnje.
- Na standardnom kontroleru levi stik upravlja, RT i LT daju gas i koče, A aktivira turbo, B drift, Y kameru.

## Etape i garaža

U Endless Run počinješ sa 35 sekundi. Svaka kapija dodaje 16 sekundi. Posle tri kapije sledi servis na prelazu u narednu etapu. F popravlja vozilo uz kaznu od 15 sekundi. Enter ili Esc preskače servis. Pregled vozila i povratak na put ne popravljaju štetu.

U karijeri osvoji tri trke za pehar. Kapija donosi 100 €, etapa 1.000 €, čista etapa još 500 €, oboren lični rekord 750 €, pobeda 2.500 €, a pehar 15.000 €. Početni budžet je 4.500 €. Slobodna vožnja nema odbrojavanje.

Profili, kupljena vozila i rekordi čuvaju se lokalno u browseru. Koristi isti browser i istu putanju fajla. Privatni režim i blokirano lokalno skladište mogu sprečiti trajno čuvanje. Replay prati putanju igrača. Za vožnju protiv svog duha prvo završi odgovarajuću trku.

## Projekat

index.html učitava skripte iz src redom. Izmene izvornog koda objedini komandom python3 build.py iz direktorijuma Aftergrowth. Za lokalni server možeš pokrenuti python3 -m http.server 8080 i otvoriti http://localhost:8080.

Three.js je priložen sa licencom. Igra sklapa vozila u kodu radi animacije delova. GLB datoteke su statični izvozi za dalju obradu. Predeli koriste zajedničku proceduralnu osnovu i regionalne detalje. Fizika je arkadna. Događaji na putu su skriptovani. Radio generiše instrumentalne petlje preko Web Audio API-ja.

## Grafika 2.2

Za najviše detalja na računaru izaberi High ili Ultra u podešavanjima profila. High koristi dinamičke odraze okruženja na vozilima. Ultra dodatno osvežava senku vozila svakog kadra. Od Medium naviše koriste se odrazi iz druge kamere na kiši i na podu garaže. Low zadržava jednostavnije osvetljenje za slabije grafičke kartice.

Za razgledanje izaberi V, za fotografiju H, za promenu vremena B i za promenu doba dana N. Koristi miš i točkić za ugao i udaljenost kamere.

Optički efekti su u src/optics.js. Odraz na putu računa se u odnosu na nagib podloge kod igrača i bledi u daljini. Na naglim promenama nagiba moguća su odstupanja. Odraz okruženja se postepeno osvežava. Detalji, materijali i osvetljenje računaju se u igri. GLB izvozi su statični i ne sadrže efekte renderera.

## Izdanje 2.3

U verziji 2.3 novi profili su počinjali sa modelom Ferrari 458 Italia. Postojeći profili sa iste adrese dobijaju ga besplatno u garaži. Promena imena HTML fajla može promeniti pristup lokalnim snimcima u browseru. Vozač se prikazuje tokom vožnje. Za pregled auta koristi V i prevlačenje mišem. Za odraze u vožnji preporučuje se High. Na sporijem računaru izaberi Medium.

Projekat sadrži originalni model assets/photo/auto.glb. Učitava se prilagođena verzija iz mesh.bin i nodes.json, ugrađena sa teksturama u skripte photoAssets*.js. Za ponovno pakovanje originalnog modela može se koristiti python3 pack.py uz DracoPy i NumPy. Obična izgradnja pomoću python3 build.py ne zahteva dodatne pakete. Ostalih 17 modela nastaje u kodu, a njihovi statični izvozi su u assets. Promene na motociklima uključuju profil pneumatika, šare, oblik rezervoara, poklopac, detalje motora i zadnja svetla.

## Autori i izvori

Ferrari 458 Italia — vicent091036. Pripisivanje prema primeru Three.js. Licenca CC BY 4.0. Model je prilagođen za igru promenom zapisa geometrije, materijala, animacije upravljanja i povezivanjem sa vozačem. Izvorna stranica na Sketchfabu nije bila dostupna prilikom izrade. Informacija o licenci preuzeta je iz sekundarnih izvora. Za javnu distribuciju proveriti originalne uslove.

- https://sketchfab.com/models/57bf6cc56931426e87494f554df1dab6
- https://github.com/mrdoob/three.js/blob/dev/examples/webgl_materials_car.html
- https://github.com/mrdoob/three.js/blob/dev/examples/models/gltf/ferrari.glb
- https://creativecommons.org/licenses/by/4.0/

Poly Haven — CC0. Materijali imaju mape boje, normale i hrapavosti. Panorame su u RGBE formatu. Spoljašnja ima 1024 × 512, a hala 2048 × 1024 piksela.

- https://polyhaven.com/license
- https://polyhaven.com/a/asphalt_02
- https://polyhaven.com/a/aerial_grass_rock
- https://polyhaven.com/a/rocky_terrain_02
- https://polyhaven.com/a/empty_warehouse_01
- https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky

## Izdanje 2.4

U garaži je 18 vozila. Leva i desna strelica menjaju model, a V otvara pregled tokom vožnje. U pregledu možeš da okrećeš model mišem i zumiraš točkićem. Na High i Ultra vozila koriste dinamične odraze okruženja. Za slabiji računar izaberi Medium ili Low. Novi detalji povećavaju opterećenje grafike.

Svih 18 modela ima unapred izračunato ambijentalno senčenje. Podaci su u assets/photo/shade0.bin do shade17.bin. Lak na kiši dobija sitne kapljice vidljive izbliza. Zaobljeni paneli, kabine i detalji motocikala definišu se u src/design.js i src/core.js. Završno senčenje nalazi se u src/finish.js. Prototipovi iz saobraćaja dele geometriju sa modelima u garaži. Ferrari koristi uvezeni model. Ostali modeli su proceduralni. Statični GLB izvozi ne uključuju animacije, natpise sa tekstura i sve efekte igre.

Za ponovno računanje senčenja posle izmene geometrije pokreni python3 build.py pa python3 bake24/dump.py, zatim python3 bake24/bake.py i na kraju python3 build.py iz direktorijuma Aftergrowth. Ovaj opcioni postupak koristi Python, numpy, embreex i playwright sa instaliranim Chromiumom. Za samo igranje nije potrebna instalacija.

## Izdanje 2.5 • Klasici

Nov profil počinje za volanom Ferrarija 458 Italia. U garaži su odmah dostupni Yugo 55, Zastava 101 sa okruglim farovima, italijanski Fiat 125, Yugo 45 i Zastava 101 Mediteran. Izaberi model, zatim režim trke i pokreni vožnju. U pregledu vozila pritisni V, vuci mišem i koristi točkić za zumiranje. Na profilu koji već ima izabrano vozilo promeni ga u garaži.

Klasični modeli zamenjuju pozicije serija Linea i Summit u garaži i u saobraćaju. Ako koristiš isti prostor za čuvanje podataka, delovi i boje vezani za te pozicije ostaju sačuvani. Sportski spojler iz ranije verzije ne prikazuje se na klasicima. Sportski automobili Vesper GT i Ferrari 458 Italia, motocikli, autobusi i kamioni ostaju u igri.

Nove karoserije su originalne interpretacije iz src/classics.js. Proporcije i oprema su približne, performanse su podešene za igru. Fotografije nisu zalepljene na vozila. U prikazu igre točkovi su pokretni, a staklo, svetla, odsjaji, tablice i senčenje računaju se u browseru. Statične GLB verzije u direktorijumu assets sadrže spojenu geometriju sa materijalima. Ne uključuju animacije, tekstualne oznake i efekte renderera.

Za orijentaciju pri oblikovanju korišćeni su podaci i prikazi modela iz sledećih izvora.

- https://historicdb.fia.com/sites/default/files/car_attachment/1601063701/homologation_form_number_5245_group_a.pdf
- https://historicdb.fia.com/sites/default/files/car_attachment/1601066401/homologation_form_number_5166_group_1.pdf
- https://sketchfab.com/3d-models/zastava-101-stojadin-52c885cfc52a4ac1acb14f84a3feacfa

## Izdanje 2.6 • Pregled u hali

Pritisni V za pregled vozila i koristi točkić miša za zumiranje. Za odraze u vožnji izaberi High ili Ultra. Svih šest klasika ima preoblikovane branike, detaljnija sedišta, stakla farova sa reflektorima, dorađene točkove i proračunate kontaktne senke. U garaži se za osvetljenje i odraze koristi HDR panorama hale.

Modeli su autorske aproksimacije izrađene u kodu. Dimenzije i detalji mogu odstupati od fabričkih. Statični GLB fajlovi ne sadrže sve natpise, animacije i efekte materijala iz igre.

## Izdanje 2.7 • Klasici

Prerađeni su profili krova, okviri vrata i bočna stakla. Yugo ima šire pravougaone farove i novu masku, Zastava 101 okrugle farove i hromirani okvir, a Fiat 125 četiri četvrtasta fara i uspravne zadnje lampe. Buba je dobila drugačije zaobljenje blatobrana, nova kućišta farova i pokazivača pravca. Pojedini detalji kombinuju različita godišta. Modeli su izrađeni u kodu prema vizuelnim referencama.

## Izdanje 2.8

Uvodni ekran prikazuje faze učitavanja igre. Kiša koristi prethodni kadar za odraze na asfaltu i GPU za zamućenje u pokretu. Sneg, magla i prašina pojavljuju se postepeno, a udaljene deonice puta pripremaju se tokom više kadrova.

Za pokretanje možeš koristiti i index.html.
