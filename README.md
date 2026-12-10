# Ohjelmisto 2 – kurssitehtävät

Tämä README esittelee Ohjelmisto 2 -kurssin tehtäväkokoelman. Tehtävissä harjoitellaan verkkosivujen rakentamista HTML:llä ja CSS:llä, JavaScript-ohjelmointia sekä Pythonin Flask-kehystä. Tehtävät ovat erillisiä harjoituksia eivätkä muodosta yhtä sovellusta.

## Sisältö

- [company-website](company-website/) – staattinen verkkosivusto, jossa on etusivu, tuotesivu ja yhteystietosivu.
- [flask](flask/) – Flask-harjoituksia. [app.py](flask/app.py) sisältää karkausvuoden tarkistavan JSON-rajapinnan.
- [flaskserver](flaskserver/) – erillisiä Flask-palvelimeen liittyviä tehtäviä.
- [images](images/) – kurssitehtäviin liittyviä kuvia ja kuvakaappauksia.
- [js4](js4/) – HTML-, CSS- ja JavaScript-harjoituksia, kuten DOM-elementtien ja tapahtumien käsittelyä.
- [jsmodule1+2](jsmodule1+2/) ja [jsmodule3](jsmodule3/) – JavaScript-moduulien tehtäviä.
- [jsmodule5](jsmodule5/) – TV-sarjojen hakusivu, joka hakee tulokset TVMaze-rajapinnasta.

## Tehtävien avaaminen

HTML-harjoituksia voi tarkastella avaamalla niiden HTML-sivut selaimessa. Esimerkiksi:

- [company-website/index.html](company-website/index.html)
- [js4/index.html](js4/index.html)
- [jsmodule5/index.html](jsmodule5/index.html)

TV-sarjojen haku tarvitsee internet-yhteyden, koska se käyttää TVMaze-rajapintaa.

## Flask-esimerkin käynnistäminen

Asenna Flask, siirry flask-kansioon ja käynnistä palvelin:

```powershell
py -m pip install Flask
Set-Location flask
py app.py
```

Kun palvelin on käynnissä, karkausvuositarkistusta voi kokeilla selaimessa esimerkiksi osoitteessa `http://127.0.0.1:5000/leap-year/2024`. Palvelin pysäytetään painamalla terminaalissa `Ctrl+C`.


