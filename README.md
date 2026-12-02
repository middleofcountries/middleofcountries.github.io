# Middle of Countries

[![GitHub stars](https://img.shields.io/github/stars/middleofcountries/middleofcountries.github.io?style=for-the-badge&color=yellow)](https://github.com/middleofcountries/middleofcountries.github.io/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/middleofcountries/middleofcountries.github.io?style=for-the-badge&color=blue)](https://github.com/middleofcountries/middleofcountries.github.io/network)
[![GitHub issues](https://img.shields.io/github/issues/middleofcountries/middleofcountries.github.io?style=for-the-badge&color=red)](https://github.com/middleofcountries/middleofcountries.github.io/issues)
[![License](https://img.shields.io/badge/license-OAL--NC_1.0-purple?style=for-the-badge)](https://middleofcountries.github.io/license.html)
[![Website](https://img.shields.io/badge/website-middleofcountries.github.io-green?style=for-the-badge)](https://middleofcountries.github.io)

**Interactive map visualizing the geographic centers (centroids) of all countries.**  
An educational and academic study on global geography.

**Live site:** [middleofcountries.github.io](https://middleofcountries.github.io)

---

## About

Middle of Countries calculates and visualizes the **geographic centroid** of every country.
The centroid is computed as the area-weighted geometric center of the country's polygon boundary,
using **Natural Earth** and **GADM 4.1** boundary data on the **WGS84** coordinate system.

Used by educators, researchers, journalists, developers, and geography enthusiasts worldwide.

**13 languages:** English · Türkçe · Español · Français · Deutsch · Русский · 中文 · العربية · Português · Italiano · 日本語 · 한국어 · हिन्दी

---

## Download Dataset

The complete dataset is available as a downloadable JSON file.

[![Download JSON](https://img.shields.io/badge/Download-data.json-blue?style=for-the-badge&logo=json)](https://raw.githubusercontent.com/middleofcountries/middleofcountries.github.io/main/data.json)

**Direct link:** [`data.json`](https://raw.githubusercontent.com/middleofcountries/middleofcountries.github.io/main/data.json)

### What's in the dataset?

The JSON file contains the geographic center (centroid) of every country, computed as the **area-weighted geometric centroid** of the country's polygon boundary.

Each country record includes:

| Field | Description |
|-------|-------------|
| `name` | Country name in English |
| `slug` | URL identifier used in detail pages |
| `latitude` | Centroid latitude — WGS84, 6 decimal degrees |
| `longitude` | Centroid longitude — WGS84, 6 decimal degrees |
| `detail_page` | Link to the country's interactive map page |
| `maps.google` | Google Maps link at the centroid |
| `maps.openstreetmap` | OpenStreetMap link at the centroid |
| `maps.apple` | Apple Maps link at the centroid |

The file header (`_metadata`) contains full academic documentation: methodology, data sources, license, project history, and schema description.

### Quick example

```json
{
  "name": "Turkey",
  "slug": "turkiye",
  "latitude": 39.059753,
  "longitude": 34.902512,
  "detail_page": "https://middleofcountries.github.io/countries/right-in-the-middle-of-turkiye.html",
  "maps": {
    "google": "https://www.google.com/maps?q=39.059753,34.902512",
    "openstreetmap": "https://www.openstreetmap.org/?mlat=39.059753&mlon=34.902512&zoom=5",
    "apple": "https://maps.apple.com/?ll=39.059753,34.902512&z=5"
  }
}
```

### Use in your project

```js
// Fetch the dataset
const res  = await fetch('https://raw.githubusercontent.com/middleofcountries/middleofcountries.github.io/main/data.json');
const data = await res.json();
const countries = data.countries;

// Find a country
const turkey = countries.find(c => c.name === 'Turkey');
console.log(`Center of Turkey: ${turkey.latitude}, ${turkey.longitude}`);

// Open in Google Maps
window.open(turkey.maps.google);
```

```python
import requests

data = requests.get(
    'https://raw.githubusercontent.com/middleofcountries/'
    'middleofcountries.github.io/main/data.json'
).json()

for country in data['countries']:
    print(f"{country['name']}: {country['latitude']}, {country['longitude']}")
```

**Attribution required** when using this data:
```
Geographic centroid data © Middle of Countries (middleofcountries.github.io)
Licensed under Open Academic License (OAL-NC 1.0)
Source: Natural Earth / GADM 4.1 / WGS84
```

---

---

## Geographic Centers of All Countries (A–Z)

Coordinates are computed centroids sourced from this project's own dataset.
Click any link to open the location in your preferred map application.

**[Detail]** = Country detail page · **[G]** = Google Maps · **[OSM]** = OpenStreetMap · **[A]** = Apple Maps

| # | Country | Latitude | Longitude | Maps |
|---|---------|----------|-----------|------|
| 1 | [Afghanistan](https://middleofcountries.github.io/countries/right-in-the-middle-of-afghanistan.html) | `33.836267` | `66.008448` | [G](https://www.google.com/maps?q=33.836267,66.008448) · [OSM](https://www.openstreetmap.org/?mlat=33.836267&mlon=66.008448&zoom=5) · [A](https://maps.apple.com/?ll=33.836267,66.008448&z=5) |
| 2 | [Albania](https://middleofcountries.github.io/countries/right-in-the-middle-of-albania.html) | `41.142482` | `20.053819` | [G](https://www.google.com/maps?q=41.142482,20.053819) · [OSM](https://www.openstreetmap.org/?mlat=41.142482&mlon=20.053819&zoom=5) · [A](https://maps.apple.com/?ll=41.142482,20.053819&z=5) |
| 3 | [Algeria](https://middleofcountries.github.io/countries/right-in-the-middle-of-algeria.html) | `28.14889` | `2.653091` | [G](https://www.google.com/maps?q=28.14889,2.653091) · [OSM](https://www.openstreetmap.org/?mlat=28.14889&mlon=2.653091&zoom=5) · [A](https://maps.apple.com/?ll=28.14889,2.653091&z=5) |
| 4 | [Andorra](https://middleofcountries.github.io/countries/right-in-the-middle-of-andorra.html) | `42.541327` | `1.560756` | [G](https://www.google.com/maps?q=42.541327,1.560756) · [OSM](https://www.openstreetmap.org/?mlat=42.541327&mlon=1.560756&zoom=5) · [A](https://maps.apple.com/?ll=42.541327,1.560756&z=5) |
| 5 | [Angola](https://middleofcountries.github.io/countries/right-in-the-middle-of-angola.html) | `-12.292316` | `17.536985` | [G](https://www.google.com/maps?q=-12.292316,17.536985) · [OSM](https://www.openstreetmap.org/?mlat=-12.292316&mlon=17.536985&zoom=5) · [A](https://maps.apple.com/?ll=-12.292316,17.536985&z=5) |
| 6 | [Antigua and Barbuda](https://middleofcountries.github.io/countries/right-in-the-middle-of-antigua-and-barbuda.html) | `17.284096` | `-61.792184` | [G](https://www.google.com/maps?q=17.284096,-61.792184) · [OSM](https://www.openstreetmap.org/?mlat=17.284096&mlon=-61.792184&zoom=5) · [A](https://maps.apple.com/?ll=17.284096,-61.792184&z=5) |
| 7 | [Argentina](https://middleofcountries.github.io/countries/right-in-the-middle-of-argentina.html) | `-35.378679` | `-65.173077` | [G](https://www.google.com/maps?q=-35.378679,-65.173077) · [OSM](https://www.openstreetmap.org/?mlat=-35.378679&mlon=-65.173077&zoom=5) · [A](https://maps.apple.com/?ll=-35.378679,-65.173077&z=5) |
| 8 | [Armenia](https://middleofcountries.github.io/countries/right-in-the-middle-of-armenia.html) | `40.289009` | `44.932425` | [G](https://www.google.com/maps?q=40.289009,44.932425) · [OSM](https://www.openstreetmap.org/?mlat=40.289009&mlon=44.932425&zoom=5) · [A](https://maps.apple.com/?ll=40.289009,44.932425&z=5) |
| 9 | [Australia](https://middleofcountries.github.io/countries/right-in-the-middle-of-australia.html) | `-25.732311` | `134.491119` | [G](https://www.google.com/maps?q=-25.732311,134.491119) · [OSM](https://www.openstreetmap.org/?mlat=-25.732311&mlon=134.491119&zoom=5) · [A](https://maps.apple.com/?ll=-25.732311,134.491119&z=5) |
| 10 | [Austria](https://middleofcountries.github.io/countries/right-in-the-middle-of-austria.html) | `47.585657` | `14.130673` | [G](https://www.google.com/maps?q=47.585657,14.130673) · [OSM](https://www.openstreetmap.org/?mlat=47.585657&mlon=14.130673&zoom=5) · [A](https://maps.apple.com/?ll=47.585657,14.130673&z=5) |
| 11 | [Azerbaijan](https://middleofcountries.github.io/countries/right-in-the-middle-of-azerbaijan.html) | `40.28926` | `47.541278` | [G](https://www.google.com/maps?q=40.28926,47.541278) · [OSM](https://www.openstreetmap.org/?mlat=40.28926&mlon=47.541278&zoom=5) · [A](https://maps.apple.com/?ll=40.28926,47.541278&z=5) |
| 12 | [Bahamas](https://middleofcountries.github.io/countries/right-in-the-middle-of-bahamas.html) | `24.223986` | `-76.551494` | [G](https://www.google.com/maps?q=24.223986,-76.551494) · [OSM](https://www.openstreetmap.org/?mlat=24.223986&mlon=-76.551494&zoom=5) · [A](https://maps.apple.com/?ll=24.223986,-76.551494&z=5) |
| 13 | [Bahrain](https://middleofcountries.github.io/countries/right-in-the-middle-of-bahrain.html) | `26.035519` | `50.563496` | [G](https://www.google.com/maps?q=26.035519,50.563496) · [OSM](https://www.openstreetmap.org/?mlat=26.035519&mlon=50.563496&zoom=5) · [A](https://maps.apple.com/?ll=26.035519,50.563496&z=5) |
| 14 | [Bangladesh](https://middleofcountries.github.io/countries/right-in-the-middle-of-bangladesh.html) | `23.845678` | `90.242` | [G](https://www.google.com/maps?q=23.845678,90.242) · [OSM](https://www.openstreetmap.org/?mlat=23.845678&mlon=90.242&zoom=5) · [A](https://maps.apple.com/?ll=23.845678,90.242&z=5) |
| 15 | [Barbados](https://middleofcountries.github.io/countries/right-in-the-middle-of-barbados.html) | `13.181054` | `-59.561218` | [G](https://www.google.com/maps?q=13.181054,-59.561218) · [OSM](https://www.openstreetmap.org/?mlat=13.181054&mlon=-59.561218&zoom=5) · [A](https://maps.apple.com/?ll=13.181054,-59.561218&z=5) |
| 16 | [Belarus](https://middleofcountries.github.io/countries/right-in-the-middle-of-belarus.html) | `53.53188` | `28.033567` | [G](https://www.google.com/maps?q=53.53188,28.033567) · [OSM](https://www.openstreetmap.org/?mlat=53.53188&mlon=28.033567&zoom=5) · [A](https://maps.apple.com/?ll=53.53188,28.033567&z=5) |
| 17 | [Belgium](https://middleofcountries.github.io/countries/right-in-the-middle-of-belgium.html) | `50.637462` | `4.639961` | [G](https://www.google.com/maps?q=50.637462,4.639961) · [OSM](https://www.openstreetmap.org/?mlat=50.637462&mlon=4.639961&zoom=5) · [A](https://maps.apple.com/?ll=50.637462,4.639961&z=5) |
| 18 | [Belize](https://middleofcountries.github.io/countries/right-in-the-middle-of-belize.html) | `17.208319` | `-88.693889` | [G](https://www.google.com/maps?q=17.208319,-88.693889) · [OSM](https://www.openstreetmap.org/?mlat=17.208319&mlon=-88.693889&zoom=5) · [A](https://maps.apple.com/?ll=17.208319,-88.693889&z=5) |
| 19 | [Benin](https://middleofcountries.github.io/countries/right-in-the-middle-of-benin.html) | `9.641217` | `2.328741` | [G](https://www.google.com/maps?q=9.641217,2.328741) · [OSM](https://www.openstreetmap.org/?mlat=9.641217&mlon=2.328741&zoom=5) · [A](https://maps.apple.com/?ll=9.641217,2.328741&z=5) |
| 20 | [Bhutan](https://middleofcountries.github.io/countries/right-in-the-middle-of-bhutan.html) | `27.421509` | `90.406688` | [G](https://www.google.com/maps?q=27.421509,90.406688) · [OSM](https://www.openstreetmap.org/?mlat=27.421509&mlon=90.406688&zoom=5) · [A](https://maps.apple.com/?ll=27.421509,90.406688&z=5) |
| 21 | [Bolivia](https://middleofcountries.github.io/countries/right-in-the-middle-of-bolivia.html) | `-16.706877` | `-64.684754` | [G](https://www.google.com/maps?q=-16.706877,-64.684754) · [OSM](https://www.openstreetmap.org/?mlat=-16.706877&mlon=-64.684754&zoom=5) · [A](https://maps.apple.com/?ll=-16.706877,-64.684754&z=5) |
| 22 | [Bosnia and Herzegovina](https://middleofcountries.github.io/countries/right-in-the-middle-of-bosnia-and-herzegovina.html) | `44.171734` | `17.773408` | [G](https://www.google.com/maps?q=44.171734,17.773408) · [OSM](https://www.openstreetmap.org/?mlat=44.171734&mlon=17.773408&zoom=5) · [A](https://maps.apple.com/?ll=44.171734,17.773408&z=5) |
| 23 | [Botswana](https://middleofcountries.github.io/countries/right-in-the-middle-of-botswana.html) | `-22.185772` | `23.798987` | [G](https://www.google.com/maps?q=-22.185772,23.798987) · [OSM](https://www.openstreetmap.org/?mlat=-22.185772&mlon=23.798987&zoom=5) · [A](https://maps.apple.com/?ll=-22.185772,23.798987&z=5) |
| 24 | [Brazil](https://middleofcountries.github.io/countries/right-in-the-middle-of-brazil.html) | `-10.780859` | `-53.092482` | [G](https://www.google.com/maps?q=-10.780859,-53.092482) · [OSM](https://www.openstreetmap.org/?mlat=-10.780859&mlon=-53.092482&zoom=5) · [A](https://maps.apple.com/?ll=-10.780859,-53.092482&z=5) |
| 25 | [Brunei](https://middleofcountries.github.io/countries/right-in-the-middle-of-brunei.html) | `4.5165` | `114.727246` | [G](https://www.google.com/maps?q=4.5165,114.727246) · [OSM](https://www.openstreetmap.org/?mlat=4.5165&mlon=114.727246&zoom=5) · [A](https://maps.apple.com/?ll=4.5165,114.727246&z=5) |
| 26 | [Bulgaria](https://middleofcountries.github.io/countries/right-in-the-middle-of-bulgaria.html) | `42.768523` | `25.217513` | [G](https://www.google.com/maps?q=42.768523,25.217513) · [OSM](https://www.openstreetmap.org/?mlat=42.768523&mlon=25.217513&zoom=5) · [A](https://maps.apple.com/?ll=42.768523,25.217513&z=5) |
| 27 | [Burkina Faso](https://middleofcountries.github.io/countries/right-in-the-middle-of-burkina-faso.html) | `12.269554` | `-1.755528` | [G](https://www.google.com/maps?q=12.269554,-1.755528) · [OSM](https://www.openstreetmap.org/?mlat=12.269554&mlon=-1.755528&zoom=5) · [A](https://maps.apple.com/?ll=12.269554,-1.755528&z=5) |
| 28 | [Burundi](https://middleofcountries.github.io/countries/right-in-the-middle-of-burundi.html) | `-3.357425` | `29.875083` | [G](https://www.google.com/maps?q=-3.357425,29.875083) · [OSM](https://www.openstreetmap.org/?mlat=-3.357425&mlon=29.875083&zoom=5) · [A](https://maps.apple.com/?ll=-3.357425,29.875083&z=5) |
| 29 | [Cabo Verde](https://middleofcountries.github.io/countries/right-in-the-middle-of-cabo-verde.html) | `15.945152` | `-23.975655` | [G](https://www.google.com/maps?q=15.945152,-23.975655) · [OSM](https://www.openstreetmap.org/?mlat=15.945152&mlon=-23.975655&zoom=5) · [A](https://maps.apple.com/?ll=15.945152,-23.975655&z=5) |
| 30 | [Cambodia](https://middleofcountries.github.io/countries/right-in-the-middle-of-cambodia.html) | `12.715562` | `104.902804` | [G](https://www.google.com/maps?q=12.715562,104.902804) · [OSM](https://www.openstreetmap.org/?mlat=12.715562&mlon=104.902804&zoom=5) · [A](https://maps.apple.com/?ll=12.715562,104.902804&z=5) |
| 31 | [Cameroon](https://middleofcountries.github.io/countries/right-in-the-middle-of-cameroon.html) | `5.693058` | `12.736984` | [G](https://www.google.com/maps?q=5.693058,12.736984) · [OSM](https://www.openstreetmap.org/?mlat=5.693058&mlon=12.736984&zoom=5) · [A](https://maps.apple.com/?ll=5.693058,12.736984&z=5) |
| 32 | [Canada](https://middleofcountries.github.io/countries/right-in-the-middle-of-canada.html) | `61.376351` | `-98.293713` | [G](https://www.google.com/maps?q=61.376351,-98.293713) · [OSM](https://www.openstreetmap.org/?mlat=61.376351&mlon=-98.293713&zoom=5) · [A](https://maps.apple.com/?ll=61.376351,-98.293713&z=5) |
| 33 | [Central African Republic](https://middleofcountries.github.io/countries/right-in-the-middle-of-central-african-republic.html) | `6.566322` | `20.464809` | [G](https://www.google.com/maps?q=6.566322,20.464809) · [OSM](https://www.openstreetmap.org/?mlat=6.566322&mlon=20.464809&zoom=5) · [A](https://maps.apple.com/?ll=6.566322,20.464809&z=5) |
| 34 | [Chad](https://middleofcountries.github.io/countries/right-in-the-middle-of-chad.html) | `15.333078` | `18.646251` | [G](https://www.google.com/maps?q=15.333078,18.646251) · [OSM](https://www.openstreetmap.org/?mlat=15.333078&mlon=18.646251&zoom=5) · [A](https://maps.apple.com/?ll=15.333078,18.646251&z=5) |
| 35 | [Chile](https://middleofcountries.github.io/countries/right-in-the-middle-of-chile.html) | `-37.743607` | `-71.364375` | [G](https://www.google.com/maps?q=-37.743607,-71.364375) · [OSM](https://www.openstreetmap.org/?mlat=-37.743607&mlon=-71.364375&zoom=5) · [A](https://maps.apple.com/?ll=-37.743607,-71.364375&z=5) |
| 36 | [China](https://middleofcountries.github.io/countries/right-in-the-middle-of-china.html) | `36.559273` | `103.832592` | [G](https://www.google.com/maps?q=36.559273,103.832592) · [OSM](https://www.openstreetmap.org/?mlat=36.559273&mlon=103.832592&zoom=5) · [A](https://maps.apple.com/?ll=36.559273,103.832592&z=5) |
| 37 | [Colombia](https://middleofcountries.github.io/countries/right-in-the-middle-of-colombia.html) | `3.909413` | `-73.083842` | [G](https://www.google.com/maps?q=3.909413,-73.083842) · [OSM](https://www.openstreetmap.org/?mlat=3.909413&mlon=-73.083842&zoom=5) · [A](https://maps.apple.com/?ll=3.909413,-73.083842&z=5) |
| 38 | [Comoros](https://middleofcountries.github.io/countries/right-in-the-middle-of-comoros.html) | `-11.884217` | `43.680164` | [G](https://www.google.com/maps?q=-11.884217,43.680164) · [OSM](https://www.openstreetmap.org/?mlat=-11.884217&mlon=43.680164&zoom=5) · [A](https://maps.apple.com/?ll=-11.884217,43.680164&z=5) |
| 39 | [Congo (Congo-Brazzaville)](https://middleofcountries.github.io/countries/right-in-the-middle-of-congo-congo-brazzaville.html) | `-0.83888` | `15.218336` | [G](https://www.google.com/maps?q=-0.83888,15.218336) · [OSM](https://www.openstreetmap.org/?mlat=-0.83888&mlon=15.218336&zoom=5) · [A](https://maps.apple.com/?ll=-0.83888,15.218336&z=5) |
| 40 | [Costa Rica](https://middleofcountries.github.io/countries/right-in-the-middle-of-costa-rica.html) | `9.973437` | `-84.193528` | [G](https://www.google.com/maps?q=9.973437,-84.193528) · [OSM](https://www.openstreetmap.org/?mlat=9.973437&mlon=-84.193528&zoom=5) · [A](https://maps.apple.com/?ll=9.973437,-84.193528&z=5) |
| 41 | [Croatia](https://middleofcountries.github.io/countries/right-in-the-middle-of-croatia.html) | `45.067505` | `16.395725` | [G](https://www.google.com/maps?q=45.067505,16.395725) · [OSM](https://www.openstreetmap.org/?mlat=45.067505&mlon=16.395725&zoom=5) · [A](https://maps.apple.com/?ll=45.067505,16.395725&z=5) |
| 42 | [Cuba](https://middleofcountries.github.io/countries/right-in-the-middle-of-cuba.html) | `21.625298` | `-79.035212` | [G](https://www.google.com/maps?q=21.625298,-79.035212) · [OSM](https://www.openstreetmap.org/?mlat=21.625298&mlon=-79.035212&zoom=5) · [A](https://maps.apple.com/?ll=21.625298,-79.035212&z=5) |
| 43 | [Cyprus](https://middleofcountries.github.io/countries/right-in-the-middle-of-cyprus.html) | `34.915217` | `32.989992` | [G](https://www.google.com/maps?q=34.915217,32.989992) · [OSM](https://www.openstreetmap.org/?mlat=34.915217&mlon=32.989992&zoom=5) · [A](https://maps.apple.com/?ll=34.915217,32.989992&z=5) |
| 44 | [Czechia](https://middleofcountries.github.io/countries/right-in-the-middle-of-czechia.html) | `49.732448` | `15.314103` | [G](https://www.google.com/maps?q=49.732448,15.314103) · [OSM](https://www.openstreetmap.org/?mlat=49.732448&mlon=15.314103&zoom=5) · [A](https://maps.apple.com/?ll=49.732448,15.314103&z=5) |
| 45 | [Democratic Republic of the Congo](https://middleofcountries.github.io/countries/right-in-the-middle-of-democratic-republic-of-the-congo.html) | `-2.8798` | `23.645114` | [G](https://www.google.com/maps?q=-2.8798,23.645114) · [OSM](https://www.openstreetmap.org/?mlat=-2.8798&mlon=23.645114&zoom=5) · [A](https://maps.apple.com/?ll=-2.8798,23.645114&z=5) |
| 46 | [Denmark](https://middleofcountries.github.io/countries/right-in-the-middle-of-denmark.html) | `55.965377` | `10.05139` | [G](https://www.google.com/maps?q=55.965377,10.05139) · [OSM](https://www.openstreetmap.org/?mlat=55.965377&mlon=10.05139&zoom=5) · [A](https://maps.apple.com/?ll=55.965377,10.05139&z=5) |
| 47 | [Djibouti](https://middleofcountries.github.io/countries/right-in-the-middle-of-djibouti.html) | `11.750156` | `42.566454` | [G](https://www.google.com/maps?q=11.750156,42.566454) · [OSM](https://www.openstreetmap.org/?mlat=11.750156&mlon=42.566454&zoom=5) · [A](https://maps.apple.com/?ll=11.750156,42.566454&z=5) |
| 48 | [Dominica](https://middleofcountries.github.io/countries/right-in-the-middle-of-dominica.html) | `15.436441` | `-61.356918` | [G](https://www.google.com/maps?q=15.436441,-61.356918) · [OSM](https://www.openstreetmap.org/?mlat=15.436441&mlon=-61.356918&zoom=5) · [A](https://maps.apple.com/?ll=15.436441,-61.356918&z=5) |
| 49 | [Dominican Republic](https://middleofcountries.github.io/countries/right-in-the-middle-of-dominican-republic.html) | `18.896366` | `-70.496587` | [G](https://www.google.com/maps?q=18.896366,-70.496587) · [OSM](https://www.openstreetmap.org/?mlat=18.896366&mlon=-70.496587&zoom=5) · [A](https://maps.apple.com/?ll=18.896366,-70.496587&z=5) |
| 50 | [Ecuador](https://middleofcountries.github.io/countries/right-in-the-middle-of-ecuador.html) | `-1.426241` | `-78.772282` | [G](https://www.google.com/maps?q=-1.426241,-78.772282) · [OSM](https://www.openstreetmap.org/?mlat=-1.426241&mlon=-78.772282&zoom=5) · [A](https://maps.apple.com/?ll=-1.426241,-78.772282&z=5) |
| 51 | [Egypt](https://middleofcountries.github.io/countries/right-in-the-middle-of-egypt.html) | `26.49292` | `29.861209` | [G](https://www.google.com/maps?q=26.49292,29.861209) · [OSM](https://www.openstreetmap.org/?mlat=26.49292&mlon=29.861209&zoom=5) · [A](https://maps.apple.com/?ll=26.49292,29.861209&z=5) |
| 52 | [El Salvador](https://middleofcountries.github.io/countries/right-in-the-middle-of-el-salvador.html) | `13.73585` | `-88.871033` | [G](https://www.google.com/maps?q=13.73585,-88.871033) · [OSM](https://www.openstreetmap.org/?mlat=13.73585&mlon=-88.871033&zoom=5) · [A](https://maps.apple.com/?ll=13.73585,-88.871033&z=5) |
| 53 | [Equatorial Guinea](https://middleofcountries.github.io/countries/right-in-the-middle-of-equatorial-guinea.html) | `1.706961` | `10.332886` | [G](https://www.google.com/maps?q=1.706961,10.332886) · [OSM](https://www.openstreetmap.org/?mlat=1.706961&mlon=10.332886&zoom=5) · [A](https://maps.apple.com/?ll=1.706961,10.332886&z=5) |
| 54 | [Eritrea](https://middleofcountries.github.io/countries/right-in-the-middle-of-eritrea.html) | `15.357514` | `38.852944` | [G](https://www.google.com/maps?q=15.357514,38.852944) · [OSM](https://www.openstreetmap.org/?mlat=15.357514&mlon=38.852944&zoom=5) · [A](https://maps.apple.com/?ll=15.357514,38.852944&z=5) |
| 55 | [Estonia](https://middleofcountries.github.io/countries/right-in-the-middle-of-estonia.html) | `58.671014` | `25.535793` | [G](https://www.google.com/maps?q=58.671014,25.535793) · [OSM](https://www.openstreetmap.org/?mlat=58.671014&mlon=25.535793&zoom=5) · [A](https://maps.apple.com/?ll=58.671014,25.535793&z=5) |
| 56 | [Eswatini](https://middleofcountries.github.io/countries/right-in-the-middle-of-eswatini.html) | `-26.561914` | `31.480024` | [G](https://www.google.com/maps?q=-26.561914,31.480024) · [OSM](https://www.openstreetmap.org/?mlat=-26.561914&mlon=31.480024&zoom=5) · [A](https://maps.apple.com/?ll=-26.561914,31.480024&z=5) |
| 57 | [Ethiopia](https://middleofcountries.github.io/countries/right-in-the-middle-of-ethiopia.html) | `8.622952` | `39.600551` | [G](https://www.google.com/maps?q=8.622952,39.600551) · [OSM](https://www.openstreetmap.org/?mlat=8.622952&mlon=39.600551&zoom=5) · [A](https://maps.apple.com/?ll=8.622952,39.600551&z=5) |
| 58 | [Fiji](https://middleofcountries.github.io/countries/right-in-the-middle-of-fiji.html) | `-17.447562` | `163.407882` | [G](https://www.google.com/maps?q=-17.447562,163.407882) · [OSM](https://www.openstreetmap.org/?mlat=-17.447562&mlon=163.407882&zoom=5) · [A](https://maps.apple.com/?ll=-17.447562,163.407882&z=5) |
| 59 | [Finland](https://middleofcountries.github.io/countries/right-in-the-middle-of-finland.html) | `64.495359` | `26.270795` | [G](https://www.google.com/maps?q=64.495359,26.270795) · [OSM](https://www.openstreetmap.org/?mlat=64.495359&mlon=26.270795&zoom=5) · [A](https://maps.apple.com/?ll=64.495359,26.270795&z=5) |
| 60 | [France](https://middleofcountries.github.io/countries/right-in-the-middle-of-france.html) | `46.2276` | `2.2137` | [G](https://www.google.com/maps?q=46.2276,2.2137) · [OSM](https://www.openstreetmap.org/?mlat=46.2276&mlon=2.2137&zoom=5) · [A](https://maps.apple.com/?ll=46.2276,2.2137&z=5) |
| 61 | [Gabon](https://middleofcountries.github.io/countries/right-in-the-middle-of-gabon.html) | `-0.591656` | `11.789569` | [G](https://www.google.com/maps?q=-0.591656,11.789569) · [OSM](https://www.openstreetmap.org/?mlat=-0.591656&mlon=11.789569&zoom=5) · [A](https://maps.apple.com/?ll=-0.591656,11.789569&z=5) |
| 62 | [Gambia](https://middleofcountries.github.io/countries/right-in-the-middle-of-gambia.html) | `13.449729` | `-15.397582` | [G](https://www.google.com/maps?q=13.449729,-15.397582) · [OSM](https://www.openstreetmap.org/?mlat=13.449729&mlon=-15.397582&zoom=5) · [A](https://maps.apple.com/?ll=13.449729,-15.397582&z=5) |
| 63 | [Georgia](https://middleofcountries.github.io/countries/right-in-the-middle-of-georgia.html) | `42.168801` | `43.507526` | [G](https://www.google.com/maps?q=42.168801,43.507526) · [OSM](https://www.openstreetmap.org/?mlat=42.168801&mlon=43.507526&zoom=5) · [A](https://maps.apple.com/?ll=42.168801,43.507526&z=5) |
| 64 | [Germany](https://middleofcountries.github.io/countries/right-in-the-middle-of-germany.html) | `51.106364` | `10.381494` | [G](https://www.google.com/maps?q=51.106364,10.381494) · [OSM](https://www.openstreetmap.org/?mlat=51.106364&mlon=10.381494&zoom=5) · [A](https://maps.apple.com/?ll=51.106364,10.381494&z=5) |
| 65 | [Ghana](https://middleofcountries.github.io/countries/right-in-the-middle-of-ghana.html) | `7.953955` | `-1.216524` | [G](https://www.google.com/maps?q=7.953955,-1.216524) · [OSM](https://www.openstreetmap.org/?mlat=7.953955&mlon=-1.216524&zoom=5) · [A](https://maps.apple.com/?ll=7.953955,-1.216524&z=5) |
| 66 | [Greece](https://middleofcountries.github.io/countries/right-in-the-middle-of-greece.html) | `39.051181` | `22.974819` | [G](https://www.google.com/maps?q=39.051181,22.974819) · [OSM](https://www.openstreetmap.org/?mlat=39.051181&mlon=22.974819&zoom=5) · [A](https://maps.apple.com/?ll=39.051181,22.974819&z=5) |
| 67 | [Greenland](https://middleofcountries.github.io/countries/right-in-the-middle-of-greenland.html) | `74.735991` | `-41.345739` | [G](https://www.google.com/maps?q=74.735991,-41.345739) · [OSM](https://www.openstreetmap.org/?mlat=74.735991&mlon=-41.345739&zoom=5) · [A](https://maps.apple.com/?ll=74.735991,-41.345739&z=5) |
| 68 | [Grenada](https://middleofcountries.github.io/countries/right-in-the-middle-of-grenada.html) | `12.153373` | `-61.656682` | [G](https://www.google.com/maps?q=12.153373,-61.656682) · [OSM](https://www.openstreetmap.org/?mlat=12.153373&mlon=-61.656682&zoom=5) · [A](https://maps.apple.com/?ll=12.153373,-61.656682&z=5) |
| 69 | [Guatemala](https://middleofcountries.github.io/countries/right-in-the-middle-of-guatemala.html) | `15.696016` | `-90.360157` | [G](https://www.google.com/maps?q=15.696016,-90.360157) · [OSM](https://www.openstreetmap.org/?mlat=15.696016&mlon=-90.360157&zoom=5) · [A](https://maps.apple.com/?ll=15.696016,-90.360157&z=5) |
| 70 | [Guinea](https://middleofcountries.github.io/countries/right-in-the-middle-of-guinea.html) | `10.434649` | `-10.943061` | [G](https://www.google.com/maps?q=10.434649,-10.943061) · [OSM](https://www.openstreetmap.org/?mlat=10.434649&mlon=-10.943061&zoom=5) · [A](https://maps.apple.com/?ll=10.434649,-10.943061&z=5) |
| 71 | [Guinea-Bissau](https://middleofcountries.github.io/countries/right-in-the-middle-of-guinea-bissau.html) | `12.026922` | `-14.977514` | [G](https://www.google.com/maps?q=12.026922,-14.977514) · [OSM](https://www.openstreetmap.org/?mlat=12.026922&mlon=-14.977514&zoom=5) · [A](https://maps.apple.com/?ll=12.026922,-14.977514&z=5) |
| 72 | [Guyana](https://middleofcountries.github.io/countries/right-in-the-middle-of-guyana.html) | `4.793462` | `-58.980115` | [G](https://www.google.com/maps?q=4.793462,-58.980115) · [OSM](https://www.openstreetmap.org/?mlat=4.793462&mlon=-58.980115&zoom=5) · [A](https://maps.apple.com/?ll=4.793462,-58.980115&z=5) |
| 73 | [Haiti](https://middleofcountries.github.io/countries/right-in-the-middle-of-haiti.html) | `18.938371` | `-72.690874` | [G](https://www.google.com/maps?q=18.938371,-72.690874) · [OSM](https://www.openstreetmap.org/?mlat=18.938371&mlon=-72.690874&zoom=5) · [A](https://maps.apple.com/?ll=18.938371,-72.690874&z=5) |
| 74 | [Honduras](https://middleofcountries.github.io/countries/right-in-the-middle-of-honduras.html) | `14.821009` | `-86.625227` | [G](https://www.google.com/maps?q=14.821009,-86.625227) · [OSM](https://www.openstreetmap.org/?mlat=14.821009&mlon=-86.625227&zoom=5) · [A](https://maps.apple.com/?ll=14.821009,-86.625227&z=5) |
| 75 | [Hungary](https://middleofcountries.github.io/countries/right-in-the-middle-of-hungary.html) | `47.163244` | `19.396759` | [G](https://www.google.com/maps?q=47.163244,19.396759) · [OSM](https://www.openstreetmap.org/?mlat=47.163244&mlon=19.396759&zoom=5) · [A](https://maps.apple.com/?ll=47.163244,19.396759&z=5) |
| 76 | [Iceland](https://middleofcountries.github.io/countries/right-in-the-middle-of-iceland.html) | `64.998316` | `-18.596446` | [G](https://www.google.com/maps?q=64.998316,-18.596446) · [OSM](https://www.openstreetmap.org/?mlat=64.998316&mlon=-18.596446&zoom=5) · [A](https://maps.apple.com/?ll=64.998316,-18.596446&z=5) |
| 77 | [India](https://middleofcountries.github.io/countries/right-in-the-middle-of-india.html) | `22.887986` | `79.607122` | [G](https://www.google.com/maps?q=22.887986,79.607122) · [OSM](https://www.openstreetmap.org/?mlat=22.887986&mlon=79.607122&zoom=5) · [A](https://maps.apple.com/?ll=22.887986,79.607122&z=5) |
| 78 | [Indonesia](https://middleofcountries.github.io/countries/right-in-the-middle-of-indonesia.html) | `-2.222961` | `117.270434` | [G](https://www.google.com/maps?q=-2.222961,117.270434) · [OSM](https://www.openstreetmap.org/?mlat=-2.222961&mlon=117.270434&zoom=5) · [A](https://maps.apple.com/?ll=-2.222961,117.270434&z=5) |
| 79 | [Iran](https://middleofcountries.github.io/countries/right-in-the-middle-of-iran.html) | `32.570678` | `54.276947` | [G](https://www.google.com/maps?q=32.570678,54.276947) · [OSM](https://www.openstreetmap.org/?mlat=32.570678&mlon=54.276947&zoom=5) · [A](https://maps.apple.com/?ll=32.570678,54.276947&z=5) |
| 80 | [Iraq](https://middleofcountries.github.io/countries/right-in-the-middle-of-iraq.html) | `33.039804` | `43.744977` | [G](https://www.google.com/maps?q=33.039804,43.744977) · [OSM](https://www.openstreetmap.org/?mlat=33.039804&mlon=43.744977&zoom=5) · [A](https://maps.apple.com/?ll=33.039804,43.744977&z=5) |
| 81 | [Ireland](https://middleofcountries.github.io/countries/right-in-the-middle-of-ireland.html) | `53.178221` | `-8.145044` | [G](https://www.google.com/maps?q=53.178221,-8.145044) · [OSM](https://www.openstreetmap.org/?mlat=53.178221&mlon=-8.145044&zoom=5) · [A](https://maps.apple.com/?ll=53.178221,-8.145044&z=5) |
| 82 | [Israel](https://middleofcountries.github.io/countries/right-in-the-middle-of-israel.html) | `31.447612` | `34.997009` | [G](https://www.google.com/maps?q=31.447612,34.997009) · [OSM](https://www.openstreetmap.org/?mlat=31.447612&mlon=34.997009&zoom=5) · [A](https://maps.apple.com/?ll=31.447612,34.997009&z=5) |
| 83 | [Italy](https://middleofcountries.github.io/countries/right-in-the-middle-of-italy.html) | `42.786668` | `12.071983` | [G](https://www.google.com/maps?q=42.786668,12.071983) · [OSM](https://www.openstreetmap.org/?mlat=42.786668&mlon=12.071983&zoom=5) · [A](https://maps.apple.com/?ll=42.786668,12.071983&z=5) |
| 84 | [Jamaica](https://middleofcountries.github.io/countries/right-in-the-middle-of-jamaica.html) | `18.155226` | `-77.31881` | [G](https://www.google.com/maps?q=18.155226,-77.31881) · [OSM](https://www.openstreetmap.org/?mlat=18.155226&mlon=-77.31881&zoom=5) · [A](https://maps.apple.com/?ll=18.155226,-77.31881&z=5) |
| 85 | [Japan](https://middleofcountries.github.io/countries/right-in-the-middle-of-japan.html) | `37.551177` | `137.978348` | [G](https://www.google.com/maps?q=37.551177,137.978348) · [OSM](https://www.openstreetmap.org/?mlat=37.551177&mlon=137.978348&zoom=5) · [A](https://maps.apple.com/?ll=37.551177,137.978348&z=5) |
| 86 | [Jordan](https://middleofcountries.github.io/countries/right-in-the-middle-of-jordan.html) | `31.245576` | `36.770923` | [G](https://www.google.com/maps?q=31.245576,36.770923) · [OSM](https://www.openstreetmap.org/?mlat=31.245576&mlon=36.770923&zoom=5) · [A](https://maps.apple.com/?ll=31.245576,36.770923&z=5) |
| 87 | [Kazakhstan](https://middleofcountries.github.io/countries/right-in-the-middle-of-kazakhstan.html) | `48.155651` | `67.286999` | [G](https://www.google.com/maps?q=48.155651,67.286999) · [OSM](https://www.openstreetmap.org/?mlat=48.155651&mlon=67.286999&zoom=5) · [A](https://maps.apple.com/?ll=48.155651,67.286999&z=5) |
| 88 | [Kenya](https://middleofcountries.github.io/countries/right-in-the-middle-of-kenya.html) | `0.550766` | `37.82244` | [G](https://www.google.com/maps?q=0.550766,37.82244) · [OSM](https://www.openstreetmap.org/?mlat=0.550766&mlon=37.82244&zoom=5) · [A](https://maps.apple.com/?ll=0.550766,37.82244&z=5) |
| 89 | [Kiribati](https://middleofcountries.github.io/countries/right-in-the-middle-of-kiribati.html) | `0.615187` | `-51.525436` | [G](https://www.google.com/maps?q=0.615187,-51.525436) · [OSM](https://www.openstreetmap.org/?mlat=0.615187&mlon=-51.525436&zoom=5) · [A](https://maps.apple.com/?ll=0.615187,-51.525436&z=5) |
| 90 | [Kuwait](https://middleofcountries.github.io/countries/right-in-the-middle-of-kuwait.html) | `29.340042` | `47.594623` | [G](https://www.google.com/maps?q=29.340042,47.594623) · [OSM](https://www.openstreetmap.org/?mlat=29.340042&mlon=47.594623&zoom=5) · [A](https://maps.apple.com/?ll=29.340042,47.594623&z=5) |
| 91 | [Kyrgyzstan](https://middleofcountries.github.io/countries/right-in-the-middle-of-kyrgyzstan.html) | `41.457672` | `74.531796` | [G](https://www.google.com/maps?q=41.457672,74.531796) · [OSM](https://www.openstreetmap.org/?mlat=41.457672&mlon=74.531796&zoom=5) · [A](https://maps.apple.com/?ll=41.457672,74.531796&z=5) |
| 92 | [Laos](https://middleofcountries.github.io/countries/right-in-the-middle-of-laos.html) | `18.502302` | `103.737872` | [G](https://www.google.com/maps?q=18.502302,103.737872) · [OSM](https://www.openstreetmap.org/?mlat=18.502302&mlon=103.737872&zoom=5) · [A](https://maps.apple.com/?ll=18.502302,103.737872&z=5) |
| 93 | [Latvia](https://middleofcountries.github.io/countries/right-in-the-middle-of-latvia.html) | `56.85182` | `24.908622` | [G](https://www.google.com/maps?q=56.85182,24.908622) · [OSM](https://www.openstreetmap.org/?mlat=56.85182&mlon=24.908622&zoom=5) · [A](https://maps.apple.com/?ll=56.85182,24.908622&z=5) |
| 94 | [Lebanon](https://middleofcountries.github.io/countries/right-in-the-middle-of-lebanon.html) | `33.920093` | `35.87983` | [G](https://www.google.com/maps?q=33.920093,35.87983) · [OSM](https://www.openstreetmap.org/?mlat=33.920093&mlon=35.87983&zoom=5) · [A](https://maps.apple.com/?ll=33.920093,35.87983&z=5) |
| 95 | [Lesotho](https://middleofcountries.github.io/countries/right-in-the-middle-of-lesotho.html) | `-29.57973` | `28.228623` | [G](https://www.google.com/maps?q=-29.57973,28.228623) · [OSM](https://www.openstreetmap.org/?mlat=-29.57973&mlon=28.228623&zoom=5) · [A](https://maps.apple.com/?ll=-29.57973,28.228623&z=5) |
| 96 | [Liberia](https://middleofcountries.github.io/countries/right-in-the-middle-of-liberia.html) | `6.452233` | `-9.319864` | [G](https://www.google.com/maps?q=6.452233,-9.319864) · [OSM](https://www.openstreetmap.org/?mlat=6.452233&mlon=-9.319864&zoom=5) · [A](https://maps.apple.com/?ll=6.452233,-9.319864&z=5) |
| 97 | [Libya](https://middleofcountries.github.io/countries/right-in-the-middle-of-libya.html) | `27.030278` | `18.009605` | [G](https://www.google.com/maps?q=27.030278,18.009605) · [OSM](https://www.openstreetmap.org/?mlat=27.030278&mlon=18.009605&zoom=5) · [A](https://maps.apple.com/?ll=27.030278,18.009605&z=5) |
| 98 | [Liechtenstein](https://middleofcountries.github.io/countries/right-in-the-middle-of-liechtenstein.html) | `47.138206` | `9.5409` | [G](https://www.google.com/maps?q=47.138206,9.5409) · [OSM](https://www.openstreetmap.org/?mlat=47.138206&mlon=9.5409&zoom=5) · [A](https://maps.apple.com/?ll=47.138206,9.5409&z=5) |
| 99 | [Lithuania](https://middleofcountries.github.io/countries/right-in-the-middle-of-lithuania.html) | `55.327024` | `23.888249` | [G](https://www.google.com/maps?q=55.327024,23.888249) · [OSM](https://www.openstreetmap.org/?mlat=55.327024&mlon=23.888249&zoom=5) · [A](https://maps.apple.com/?ll=55.327024,23.888249&z=5) |
| 100 | [Luxembourg](https://middleofcountries.github.io/countries/right-in-the-middle-of-luxembourg.html) | `49.766824` | `6.071764` | [G](https://www.google.com/maps?q=49.766824,6.071764) · [OSM](https://www.openstreetmap.org/?mlat=49.766824&mlon=6.071764&zoom=5) · [A](https://maps.apple.com/?ll=49.766824,6.071764&z=5) |
| 101 | [Madagascar](https://middleofcountries.github.io/countries/right-in-the-middle-of-madagascar.html) | `-19.373168` | `46.705998` | [G](https://www.google.com/maps?q=-19.373168,46.705998) · [OSM](https://www.openstreetmap.org/?mlat=-19.373168&mlon=46.705998&zoom=5) · [A](https://maps.apple.com/?ll=-19.373168,46.705998&z=5) |
| 102 | [Malawi](https://middleofcountries.github.io/countries/right-in-the-middle-of-malawi.html) | `-13.217226` | `34.289908` | [G](https://www.google.com/maps?q=-13.217226,34.289908) · [OSM](https://www.openstreetmap.org/?mlat=-13.217226&mlon=34.289908&zoom=5) · [A](https://maps.apple.com/?ll=-13.217226,34.289908&z=5) |
| 103 | [Malaysia](https://middleofcountries.github.io/countries/right-in-the-middle-of-malaysia.html) | `3.792393` | `109.698868` | [G](https://www.google.com/maps?q=3.792393,109.698868) · [OSM](https://www.openstreetmap.org/?mlat=3.792393&mlon=109.698868&zoom=5) · [A](https://maps.apple.com/?ll=3.792393,109.698868&z=5) |
| 104 | [Maldives](https://middleofcountries.github.io/countries/right-in-the-middle-of-maldives.html) | `3.827816` | `73.302271` | [G](https://www.google.com/maps?q=3.827816,73.302271) · [OSM](https://www.openstreetmap.org/?mlat=3.827816&mlon=73.302271&zoom=5) · [A](https://maps.apple.com/?ll=3.827816,73.302271&z=5) |
| 105 | [Mali](https://middleofcountries.github.io/countries/right-in-the-middle-of-mali.html) | `17.344163` | `-3.539079` | [G](https://www.google.com/maps?q=17.344163,-3.539079) · [OSM](https://www.openstreetmap.org/?mlat=17.344163&mlon=-3.539079&zoom=5) · [A](https://maps.apple.com/?ll=17.344163,-3.539079&z=5) |
| 106 | [Malta](https://middleofcountries.github.io/countries/right-in-the-middle-of-malta.html) | `35.921027` | `14.403754` | [G](https://www.google.com/maps?q=35.921027,14.403754) · [OSM](https://www.openstreetmap.org/?mlat=35.921027&mlon=14.403754&zoom=5) · [A](https://maps.apple.com/?ll=35.921027,14.403754&z=5) |
| 107 | [Marshall Islands](https://middleofcountries.github.io/countries/right-in-the-middle-of-marshall-islands.html) | `7.114469` | `170.099531` | [G](https://www.google.com/maps?q=7.114469,170.099531) · [OSM](https://www.openstreetmap.org/?mlat=7.114469&mlon=170.099531&zoom=5) · [A](https://maps.apple.com/?ll=7.114469,170.099531&z=5) |
| 108 | [Mauritania](https://middleofcountries.github.io/countries/right-in-the-middle-of-mauritania.html) | `20.256218` | `-10.343398` | [G](https://www.google.com/maps?q=20.256218,-10.343398) · [OSM](https://www.openstreetmap.org/?mlat=20.256218&mlon=-10.343398&zoom=5) · [A](https://maps.apple.com/?ll=20.256218,-10.343398&z=5) |
| 109 | [Mauritius](https://middleofcountries.github.io/countries/right-in-the-middle-of-mauritius.html) | `-20.185542` | `57.849699` | [G](https://www.google.com/maps?q=-20.185542,57.849699) · [OSM](https://www.openstreetmap.org/?mlat=-20.185542&mlon=57.849699&zoom=5) · [A](https://maps.apple.com/?ll=-20.185542,57.849699&z=5) |
| 110 | [Mexico](https://middleofcountries.github.io/countries/right-in-the-middle-of-mexico.html) | `23.949171` | `-102.530308` | [G](https://www.google.com/maps?q=23.949171,-102.530308) · [OSM](https://www.openstreetmap.org/?mlat=23.949171&mlon=-102.530308&zoom=5) · [A](https://maps.apple.com/?ll=23.949171,-102.530308&z=5) |
| 111 | [Micronesia](https://middleofcountries.github.io/countries/right-in-the-middle-of-micronesia.html) | `6.967277` | `155.260653` | [G](https://www.google.com/maps?q=6.967277,155.260653) · [OSM](https://www.openstreetmap.org/?mlat=6.967277&mlon=155.260653&zoom=5) · [A](https://maps.apple.com/?ll=6.967277,155.260653&z=5) |
| 112 | [Moldova](https://middleofcountries.github.io/countries/right-in-the-middle-of-moldova.html) | `47.195102` | `28.461397` | [G](https://www.google.com/maps?q=47.195102,28.461397) · [OSM](https://www.openstreetmap.org/?mlat=47.195102&mlon=28.461397&zoom=5) · [A](https://maps.apple.com/?ll=47.195102,28.461397&z=5) |
| 113 | [Monaco](https://middleofcountries.github.io/countries/right-in-the-middle-of-monaco.html) | `43.739846` | `7.398974` | [G](https://www.google.com/maps?q=43.739846,7.398974) · [OSM](https://www.openstreetmap.org/?mlat=43.739846&mlon=7.398974&zoom=5) · [A](https://maps.apple.com/?ll=43.739846,7.398974&z=5) |
| 114 | [Mongolia](https://middleofcountries.github.io/countries/right-in-the-middle-of-mongolia.html) | `46.825806` | `103.056287` | [G](https://www.google.com/maps?q=46.825806,103.056287) · [OSM](https://www.openstreetmap.org/?mlat=46.825806&mlon=103.056287&zoom=5) · [A](https://maps.apple.com/?ll=46.825806,103.056287&z=5) |
| 115 | [Montenegro](https://middleofcountries.github.io/countries/right-in-the-middle-of-montenegro.html) | `42.785818` | `19.2385` | [G](https://www.google.com/maps?q=42.785818,19.2385) · [OSM](https://www.openstreetmap.org/?mlat=42.785818&mlon=19.2385&zoom=5) · [A](https://maps.apple.com/?ll=42.785818,19.2385&z=5) |
| 116 | [Morocco](https://middleofcountries.github.io/countries/right-in-the-middle-of-morocco.html) | `29.841692` | `-8.396435` | [G](https://www.google.com/maps?q=29.841692,-8.396435) · [OSM](https://www.openstreetmap.org/?mlat=29.841692&mlon=-8.396435&zoom=5) · [A](https://maps.apple.com/?ll=29.841692,-8.396435&z=5) |
| 117 | [Mozambique](https://middleofcountries.github.io/countries/right-in-the-middle-of-mozambique.html) | `-17.268722` | `35.53789` | [G](https://www.google.com/maps?q=-17.268722,35.53789) · [OSM](https://www.openstreetmap.org/?mlat=-17.268722&mlon=35.53789&zoom=5) · [A](https://maps.apple.com/?ll=-17.268722,35.53789&z=5) |
| 118 | [Myanmar](https://middleofcountries.github.io/countries/right-in-the-middle-of-myanmar.html) | `21.16767` | `96.48929` | [G](https://www.google.com/maps?q=21.16767,96.48929) · [OSM](https://www.openstreetmap.org/?mlat=21.16767&mlon=96.48929&zoom=5) · [A](https://maps.apple.com/?ll=21.16767,96.48929&z=5) |
| 119 | [Namibia](https://middleofcountries.github.io/countries/right-in-the-middle-of-namibia.html) | `-22.129247` | `17.211133` | [G](https://www.google.com/maps?q=-22.129247,17.211133) · [OSM](https://www.openstreetmap.org/?mlat=-22.129247&mlon=17.211133&zoom=5) · [A](https://maps.apple.com/?ll=-22.129247,17.211133&z=5) |
| 120 | [Nauru](https://middleofcountries.github.io/countries/right-in-the-middle-of-nauru.html) | `-0.520783` | `166.933132` | [G](https://www.google.com/maps?q=-0.520783,166.933132) · [OSM](https://www.openstreetmap.org/?mlat=-0.520783&mlon=166.933132&zoom=5) · [A](https://maps.apple.com/?ll=-0.520783,166.933132&z=5) |
| 121 | [Nepal](https://middleofcountries.github.io/countries/right-in-the-middle-of-nepal.html) | `28.247922` | `83.916253` | [G](https://www.google.com/maps?q=28.247922,83.916253) · [OSM](https://www.openstreetmap.org/?mlat=28.247922&mlon=83.916253&zoom=5) · [A](https://maps.apple.com/?ll=28.247922,83.916253&z=5) |
| 122 | [Netherlands](https://middleofcountries.github.io/countries/right-in-the-middle-of-netherlands.html) | `52.069791` | `5.216814` | [G](https://www.google.com/maps?q=52.069791,5.216814) · [OSM](https://www.openstreetmap.org/?mlat=52.069791&mlon=5.216814&zoom=5) · [A](https://maps.apple.com/?ll=52.069791,5.216814&z=5) |
| 123 | [New Zealand](https://middleofcountries.github.io/countries/right-in-the-middle-of-new-zealand.html) | `-41.829364` | `171.470705` | [G](https://www.google.com/maps?q=-41.829364,171.470705) · [OSM](https://www.openstreetmap.org/?mlat=-41.829364&mlon=171.470705&zoom=5) · [A](https://maps.apple.com/?ll=-41.829364,171.470705&z=5) |
| 124 | [Nicaragua](https://middleofcountries.github.io/countries/right-in-the-middle-of-nicaragua.html) | `12.845495` | `-85.03341` | [G](https://www.google.com/maps?q=12.845495,-85.03341) · [OSM](https://www.openstreetmap.org/?mlat=12.845495&mlon=-85.03341&zoom=5) · [A](https://maps.apple.com/?ll=12.845495,-85.03341&z=5) |
| 125 | [Niger](https://middleofcountries.github.io/countries/right-in-the-middle-of-niger.html) | `17.418464` | `9.386034` | [G](https://www.google.com/maps?q=17.418464,9.386034) · [OSM](https://www.openstreetmap.org/?mlat=17.418464&mlon=9.386034&zoom=5) · [A](https://maps.apple.com/?ll=17.418464,9.386034&z=5) |
| 126 | [Nigeria](https://middleofcountries.github.io/countries/right-in-the-middle-of-nigeria.html) | `9.595315` | `8.091239` | [G](https://www.google.com/maps?q=9.595315,8.091239) · [OSM](https://www.openstreetmap.org/?mlat=9.595315&mlon=8.091239&zoom=5) · [A](https://maps.apple.com/?ll=9.595315,8.091239&z=5) |
| 127 | [North Korea](https://middleofcountries.github.io/countries/right-in-the-middle-of-north-korea.html) | `40.150643` | `127.183778` | [G](https://www.google.com/maps?q=40.150643,127.183778) · [OSM](https://www.openstreetmap.org/?mlat=40.150643&mlon=127.183778&zoom=5) · [A](https://maps.apple.com/?ll=40.150643,127.183778&z=5) |
| 128 | [North Macedonia](https://middleofcountries.github.io/countries/right-in-the-middle-of-north-macedonia.html) | `41.595005` | `21.68383` | [G](https://www.google.com/maps?q=41.595005,21.68383) · [OSM](https://www.openstreetmap.org/?mlat=41.595005&mlon=21.68383&zoom=5) · [A](https://maps.apple.com/?ll=41.595005,21.68383&z=5) |
| 129 | [Norway](https://middleofcountries.github.io/countries/right-in-the-middle-of-norway.html) | `68.794273` | `15.4096` | [G](https://www.google.com/maps?q=68.794273,15.4096) · [OSM](https://www.openstreetmap.org/?mlat=68.794273&mlon=15.4096&zoom=5) · [A](https://maps.apple.com/?ll=68.794273,15.4096&z=5) |
| 130 | [Oman](https://middleofcountries.github.io/countries/right-in-the-middle-of-oman.html) | `20.601918` | `56.092661` | [G](https://www.google.com/maps?q=20.601918,56.092661) · [OSM](https://www.openstreetmap.org/?mlat=20.601918&mlon=56.092661&zoom=5) · [A](https://maps.apple.com/?ll=20.601918,56.092661&z=5) |
| 131 | [Pakistan](https://middleofcountries.github.io/countries/right-in-the-middle-of-pakistan.html) | `29.948497` | `69.341343` | [G](https://www.google.com/maps?q=29.948497,69.341343) · [OSM](https://www.openstreetmap.org/?mlat=29.948497&mlon=69.341343&zoom=5) · [A](https://maps.apple.com/?ll=29.948497,69.341343&z=5) |
| 132 | [Palau](https://middleofcountries.github.io/countries/right-in-the-middle-of-palau.html) | `7.197636` | `134.348033` | [G](https://www.google.com/maps?q=7.197636,134.348033) · [OSM](https://www.openstreetmap.org/?mlat=7.197636&mlon=134.348033&zoom=5) · [A](https://maps.apple.com/?ll=7.197636,134.348033&z=5) |
| 133 | [Panama](https://middleofcountries.github.io/countries/right-in-the-middle-of-panama.html) | `8.514557` | `-80.121295` | [G](https://www.google.com/maps?q=8.514557,-80.121295) · [OSM](https://www.openstreetmap.org/?mlat=8.514557&mlon=-80.121295&zoom=5) · [A](https://maps.apple.com/?ll=8.514557,-80.121295&z=5) |
| 134 | [Papua New Guinea](https://middleofcountries.github.io/countries/right-in-the-middle-of-papua-new-guinea.html) | `-6.470121` | `145.231524` | [G](https://www.google.com/maps?q=-6.470121,145.231524) · [OSM](https://www.openstreetmap.org/?mlat=-6.470121&mlon=145.231524&zoom=5) · [A](https://maps.apple.com/?ll=-6.470121,145.231524&z=5) |
| 135 | [Paraguay](https://middleofcountries.github.io/countries/right-in-the-middle-of-paraguay.html) | `-23.227519` | `-58.398423` | [G](https://www.google.com/maps?q=-23.227519,-58.398423) · [OSM](https://www.openstreetmap.org/?mlat=-23.227519&mlon=-58.398423&zoom=5) · [A](https://maps.apple.com/?ll=-23.227519,-58.398423&z=5) |
| 136 | [Peru](https://middleofcountries.github.io/countries/right-in-the-middle-of-peru.html) | `-9.154388` | `-74.378065` | [G](https://www.google.com/maps?q=-9.154388,-74.378065) · [OSM](https://www.openstreetmap.org/?mlat=-9.154388&mlon=-74.378065&zoom=5) · [A](https://maps.apple.com/?ll=-9.154388,-74.378065&z=5) |
| 137 | [Philippines](https://middleofcountries.github.io/countries/right-in-the-middle-of-philippines.html) | `11.76275` | `122.874682` | [G](https://www.google.com/maps?q=11.76275,122.874682) · [OSM](https://www.openstreetmap.org/?mlat=11.76275&mlon=122.874682&zoom=5) · [A](https://maps.apple.com/?ll=11.76275,122.874682&z=5) |
| 138 | [Poland](https://middleofcountries.github.io/countries/right-in-the-middle-of-poland.html) | `52.124772` | `19.394322` | [G](https://www.google.com/maps?q=52.124772,19.394322) · [OSM](https://www.openstreetmap.org/?mlat=52.124772&mlon=19.394322&zoom=5) · [A](https://maps.apple.com/?ll=52.124772,19.394322&z=5) |
| 139 | [Portugal](https://middleofcountries.github.io/countries/right-in-the-middle-of-portugal.html) | `39.587147` | `-8.590837` | [G](https://www.google.com/maps?q=39.587147,-8.590837) · [OSM](https://www.openstreetmap.org/?mlat=39.587147&mlon=-8.590837&zoom=5) · [A](https://maps.apple.com/?ll=39.587147,-8.590837&z=5) |
| 140 | [Qatar](https://middleofcountries.github.io/countries/right-in-the-middle-of-qatar.html) | `25.313075` | `51.186831` | [G](https://www.google.com/maps?q=25.313075,51.186831) · [OSM](https://www.openstreetmap.org/?mlat=25.313075&mlon=51.186831&zoom=5) · [A](https://maps.apple.com/?ll=25.313075,51.186831&z=5) |
| 141 | [Romania](https://middleofcountries.github.io/countries/right-in-the-middle-of-romania.html) | `45.853464` | `24.972942` | [G](https://www.google.com/maps?q=45.853464,24.972942) · [OSM](https://www.openstreetmap.org/?mlat=45.853464&mlon=24.972942&zoom=5) · [A](https://maps.apple.com/?ll=45.853464,24.972942&z=5) |
| 142 | [Russia](https://middleofcountries.github.io/countries/right-in-the-middle-of-russia.html) | `61.966853` | `96.627588` | [G](https://www.google.com/maps?q=61.966853,96.627588) · [OSM](https://www.openstreetmap.org/?mlat=61.966853&mlon=96.627588&zoom=5) · [A](https://maps.apple.com/?ll=61.966853,96.627588&z=5) |
| 143 | [Rwanda](https://middleofcountries.github.io/countries/right-in-the-middle-of-rwanda.html) | `-1.992751` | `29.919061` | [G](https://www.google.com/maps?q=-1.992751,29.919061) · [OSM](https://www.openstreetmap.org/?mlat=-1.992751&mlon=29.919061&zoom=5) · [A](https://maps.apple.com/?ll=-1.992751,29.919061&z=5) |
| 144 | [Saint Kitts and Nevis](https://middleofcountries.github.io/countries/right-in-the-middle-of-saint-kitts-and-nevis.html) | `17.271042` | `-62.698545` | [G](https://www.google.com/maps?q=17.271042,-62.698545) · [OSM](https://www.openstreetmap.org/?mlat=17.271042&mlon=-62.698545&zoom=5) · [A](https://maps.apple.com/?ll=17.271042,-62.698545&z=5) |
| 145 | [Saint Lucia](https://middleofcountries.github.io/countries/right-in-the-middle-of-saint-lucia.html) | `13.902671` | `-60.970316` | [G](https://www.google.com/maps?q=13.902671,-60.970316) · [OSM](https://www.openstreetmap.org/?mlat=13.902671&mlon=-60.970316&zoom=5) · [A](https://maps.apple.com/?ll=13.902671,-60.970316&z=5) |
| 146 | [Saint Vincent and the Grenadines](https://middleofcountries.github.io/countries/right-in-the-middle-of-saint-vincent-and-the-grenadines.html) | `13.216216` | `-61.203353` | [G](https://www.google.com/maps?q=13.216216,-61.203353) · [OSM](https://www.openstreetmap.org/?mlat=13.216216&mlon=-61.203353&zoom=5) · [A](https://maps.apple.com/?ll=13.216216,-61.203353&z=5) |
| 147 | [Samoa](https://middleofcountries.github.io/countries/right-in-the-middle-of-samoa.html) | `-13.754596` | `-172.161249` | [G](https://www.google.com/maps?q=-13.754596,-172.161249) · [OSM](https://www.openstreetmap.org/?mlat=-13.754596&mlon=-172.161249&zoom=5) · [A](https://maps.apple.com/?ll=-13.754596,-172.161249&z=5) |
| 148 | [San Marino](https://middleofcountries.github.io/countries/right-in-the-middle-of-san-marino.html) | `43.936466` | `12.442223` | [G](https://www.google.com/maps?q=43.936466,12.442223) · [OSM](https://www.openstreetmap.org/?mlat=43.936466&mlon=12.442223&zoom=5) · [A](https://maps.apple.com/?ll=43.936466,12.442223&z=5) |
| 149 | [Sao Tome and Principe](https://middleofcountries.github.io/countries/right-in-the-middle-of-sao-tome-and-principe.html) | `0.444259` | `6.726442` | [G](https://www.google.com/maps?q=0.444259,6.726442) · [OSM](https://www.openstreetmap.org/?mlat=0.444259&mlon=6.726442&zoom=5) · [A](https://maps.apple.com/?ll=0.444259,6.726442&z=5) |
| 150 | [Saudi Arabia](https://middleofcountries.github.io/countries/right-in-the-middle-of-saudi-arabia.html) | `24.122327` | `44.536864` | [G](https://www.google.com/maps?q=24.122327,44.536864) · [OSM](https://www.openstreetmap.org/?mlat=24.122327&mlon=44.536864&zoom=5) · [A](https://maps.apple.com/?ll=24.122327,44.536864&z=5) |
| 151 | [Senegal](https://middleofcountries.github.io/countries/right-in-the-middle-of-senegal.html) | `14.367789` | `-14.471306` | [G](https://www.google.com/maps?q=14.367789,-14.471306) · [OSM](https://www.openstreetmap.org/?mlat=14.367789&mlon=-14.471306&zoom=5) · [A](https://maps.apple.com/?ll=14.367789,-14.471306&z=5) |
| 152 | [Serbia](https://middleofcountries.github.io/countries/right-in-the-middle-of-serbia.html) | `44.222148` | `20.789252` | [G](https://www.google.com/maps?q=44.222148,20.789252) · [OSM](https://www.openstreetmap.org/?mlat=44.222148&mlon=20.789252&zoom=5) · [A](https://maps.apple.com/?ll=44.222148,20.789252&z=5) |
| 153 | [Seychelles](https://middleofcountries.github.io/countries/right-in-the-middle-of-seychelles.html) | `-6.489978` | `52.062316` | [G](https://www.google.com/maps?q=-6.489978,52.062316) · [OSM](https://www.openstreetmap.org/?mlat=-6.489978&mlon=52.062316&zoom=5) · [A](https://maps.apple.com/?ll=-6.489978,52.062316&z=5) |
| 154 | [Sierra Leone](https://middleofcountries.github.io/countries/right-in-the-middle-of-sierra-leone.html) | `8.563086` | `-11.795016` | [G](https://www.google.com/maps?q=8.563086,-11.795016) · [OSM](https://www.openstreetmap.org/?mlat=8.563086&mlon=-11.795016&zoom=5) · [A](https://maps.apple.com/?ll=8.563086,-11.795016&z=5) |
| 155 | [Singapore](https://middleofcountries.github.io/countries/right-in-the-middle-of-singapore.html) | `1.358921` | `103.813468` | [G](https://www.google.com/maps?q=1.358921,103.813468) · [OSM](https://www.openstreetmap.org/?mlat=1.358921&mlon=103.813468&zoom=5) · [A](https://maps.apple.com/?ll=1.358921,103.813468&z=5) |
| 156 | [Slovakia](https://middleofcountries.github.io/countries/right-in-the-middle-of-slovakia.html) | `48.704935` | `19.480383` | [G](https://www.google.com/maps?q=48.704935,19.480383) · [OSM](https://www.openstreetmap.org/?mlat=48.704935&mlon=19.480383&zoom=5) · [A](https://maps.apple.com/?ll=48.704935,19.480383&z=5) |
| 157 | [Slovenia](https://middleofcountries.github.io/countries/right-in-the-middle-of-slovenia.html) | `46.116119` | `14.808104` | [G](https://www.google.com/maps?q=46.116119,14.808104) · [OSM](https://www.openstreetmap.org/?mlat=46.116119&mlon=14.808104&zoom=5) · [A](https://maps.apple.com/?ll=46.116119,14.808104&z=5) |
| 158 | [Solomon Islands](https://middleofcountries.github.io/countries/right-in-the-middle-of-solomon-islands.html) | `-8.909583` | `159.638095` | [G](https://www.google.com/maps?q=-8.909583,159.638095) · [OSM](https://www.openstreetmap.org/?mlat=-8.909583&mlon=159.638095&zoom=5) · [A](https://maps.apple.com/?ll=-8.909583,159.638095&z=5) |
| 159 | [Somalia](https://middleofcountries.github.io/countries/right-in-the-middle-of-somalia.html) | `4.748837` | `45.706144` | [G](https://www.google.com/maps?q=4.748837,45.706144) · [OSM](https://www.openstreetmap.org/?mlat=4.748837&mlon=45.706144&zoom=5) · [A](https://maps.apple.com/?ll=4.748837,45.706144&z=5) |
| 160 | [South Africa](https://middleofcountries.github.io/countries/right-in-the-middle-of-south-africa.html) | `-29.015029` | `25.163341` | [G](https://www.google.com/maps?q=-29.015029,25.163341) · [OSM](https://www.openstreetmap.org/?mlat=-29.015029&mlon=25.163341&zoom=5) · [A](https://maps.apple.com/?ll=-29.015029,25.163341&z=5) |
| 161 | [South Korea](https://middleofcountries.github.io/countries/right-in-the-middle-of-south-korea.html) | `36.373353` | `127.819094` | [G](https://www.google.com/maps?q=36.373353,127.819094) · [OSM](https://www.openstreetmap.org/?mlat=36.373353&mlon=127.819094&zoom=5) · [A](https://maps.apple.com/?ll=36.373353,127.819094&z=5) |
| 162 | [South Sudan](https://middleofcountries.github.io/countries/right-in-the-middle-of-south-sudan.html) | `7.283531` | `30.30112` | [G](https://www.google.com/maps?q=7.283531,30.30112) · [OSM](https://www.openstreetmap.org/?mlat=7.283531&mlon=30.30112&zoom=5) · [A](https://maps.apple.com/?ll=7.283531,30.30112&z=5) |
| 163 | [Spain](https://middleofcountries.github.io/countries/right-in-the-middle-of-spain.html) | `40.227234` | `-3.652637` | [G](https://www.google.com/maps?q=40.227234,-3.652637) · [OSM](https://www.openstreetmap.org/?mlat=40.227234&mlon=-3.652637&zoom=5) · [A](https://maps.apple.com/?ll=40.227234,-3.652637&z=5) |
| 164 | [Sri Lanka](https://middleofcountries.github.io/countries/right-in-the-middle-of-sri-lanka.html) | `7.615915` | `80.703163` | [G](https://www.google.com/maps?q=7.615915,80.703163) · [OSM](https://www.openstreetmap.org/?mlat=7.615915&mlon=80.703163&zoom=5) · [A](https://maps.apple.com/?ll=7.615915,80.703163&z=5) |
| 165 | [Sudan](https://middleofcountries.github.io/countries/right-in-the-middle-of-sudan.html) | `15.980242` | `29.935402` | [G](https://www.google.com/maps?q=15.980242,29.935402) · [OSM](https://www.openstreetmap.org/?mlat=15.980242&mlon=29.935402&zoom=5) · [A](https://maps.apple.com/?ll=15.980242,29.935402&z=5) |
| 166 | [Suriname](https://middleofcountries.github.io/countries/right-in-the-middle-of-suriname.html) | `4.131245` | `-55.911071` | [G](https://www.google.com/maps?q=4.131245,-55.911071) · [OSM](https://www.openstreetmap.org/?mlat=4.131245&mlon=-55.911071&zoom=5) · [A](https://maps.apple.com/?ll=4.131245,-55.911071&z=5) |
| 167 | [Sweden](https://middleofcountries.github.io/countries/right-in-the-middle-of-sweden.html) | `62.7771` | `16.754466` | [G](https://www.google.com/maps?q=62.7771,16.754466) · [OSM](https://www.openstreetmap.org/?mlat=62.7771&mlon=16.754466&zoom=5) · [A](https://maps.apple.com/?ll=62.7771,16.754466&z=5) |
| 168 | [Switzerland](https://middleofcountries.github.io/countries/right-in-the-middle-of-switzerland.html) | `46.798957` | `8.215354` | [G](https://www.google.com/maps?q=46.798957,8.215354) · [OSM](https://www.openstreetmap.org/?mlat=46.798957&mlon=8.215354&zoom=5) · [A](https://maps.apple.com/?ll=46.798957,8.215354&z=5) |
| 169 | [Syria](https://middleofcountries.github.io/countries/right-in-the-middle-of-syria.html) | `35.023003` | `38.504565` | [G](https://www.google.com/maps?q=35.023003,38.504565) · [OSM](https://www.openstreetmap.org/?mlat=35.023003&mlon=38.504565&zoom=5) · [A](https://maps.apple.com/?ll=35.023003,38.504565&z=5) |
| 170 | [Taiwan](https://middleofcountries.github.io/countries/right-in-the-middle-of-taiwan.html) | `23.752985` | `120.949875` | [G](https://www.google.com/maps?q=23.752985,120.949875) · [OSM](https://www.openstreetmap.org/?mlat=23.752985&mlon=120.949875&zoom=5) · [A](https://maps.apple.com/?ll=23.752985,120.949875&z=5) |
| 171 | [Tajikistan](https://middleofcountries.github.io/countries/right-in-the-middle-of-tajikistan.html) | `38.529886` | `71.015834` | [G](https://www.google.com/maps?q=38.529886,71.015834) · [OSM](https://www.openstreetmap.org/?mlat=38.529886&mlon=71.015834&zoom=5) · [A](https://maps.apple.com/?ll=38.529886,71.015834&z=5) |
| 172 | [Tanzania](https://middleofcountries.github.io/countries/right-in-the-middle-of-tanzania.html) | `-6.275097` | `34.813586` | [G](https://www.google.com/maps?q=-6.275097,34.813586) · [OSM](https://www.openstreetmap.org/?mlat=-6.275097&mlon=34.813586&zoom=5) · [A](https://maps.apple.com/?ll=-6.275097,34.813586&z=5) |
| 173 | [Thailand](https://middleofcountries.github.io/countries/right-in-the-middle-of-thailand.html) | `15.1144` | `101.003333` | [G](https://www.google.com/maps?q=15.1144,101.003333) · [OSM](https://www.openstreetmap.org/?mlat=15.1144&mlon=101.003333&zoom=5) · [A](https://maps.apple.com/?ll=15.1144,101.003333&z=5) |
| 174 | [Timor-Leste](https://middleofcountries.github.io/countries/right-in-the-middle-of-timor-leste.html) | `-8.823779` | `125.851076` | [G](https://www.google.com/maps?q=-8.823779,125.851076) · [OSM](https://www.openstreetmap.org/?mlat=-8.823779&mlon=125.851076&zoom=5) · [A](https://maps.apple.com/?ll=-8.823779,125.851076&z=5) |
| 175 | [Togo](https://middleofcountries.github.io/countries/right-in-the-middle-of-togo.html) | `8.526788` | `0.962272` | [G](https://www.google.com/maps?q=8.526788,0.962272) · [OSM](https://www.openstreetmap.org/?mlat=8.526788&mlon=0.962272&zoom=5) · [A](https://maps.apple.com/?ll=8.526788,0.962272&z=5) |
| 176 | [Tonga](https://middleofcountries.github.io/countries/right-in-the-middle-of-tonga.html) | `-20.066556` | `-174.868512` | [G](https://www.google.com/maps?q=-20.066556,-174.868512) · [OSM](https://www.openstreetmap.org/?mlat=-20.066556&mlon=-174.868512&zoom=5) · [A](https://maps.apple.com/?ll=-20.066556,-174.868512&z=5) |
| 177 | [Trinidad and Tobago](https://middleofcountries.github.io/countries/right-in-the-middle-of-trinidad-and-tobago.html) | `10.46883` | `-61.25845` | [G](https://www.google.com/maps?q=10.46883,-61.25845) · [OSM](https://www.openstreetmap.org/?mlat=10.46883&mlon=-61.25845&zoom=5) · [A](https://maps.apple.com/?ll=10.46883,-61.25845&z=5) |
| 178 | [Tunisia](https://middleofcountries.github.io/countries/right-in-the-middle-of-tunisia.html) | `34.119405` | `9.554626` | [G](https://www.google.com/maps?q=34.119405,9.554626) · [OSM](https://www.openstreetmap.org/?mlat=34.119405&mlon=9.554626&zoom=5) · [A](https://maps.apple.com/?ll=34.119405,9.554626&z=5) |
| 179 | [Turkmenistan](https://middleofcountries.github.io/countries/right-in-the-middle-of-turkmenistan.html) | `39.115934` | `59.375961` | [G](https://www.google.com/maps?q=39.115934,59.375961) · [OSM](https://www.openstreetmap.org/?mlat=39.115934&mlon=59.375961&zoom=5) · [A](https://maps.apple.com/?ll=39.115934,59.375961&z=5) |
| 180 | [Tuvalu](https://middleofcountries.github.io/countries/right-in-the-middle-of-tuvalu.html) | `-7.759093` | `178.520378` | [G](https://www.google.com/maps?q=-7.759093,178.520378) · [OSM](https://www.openstreetmap.org/?mlat=-7.759093&mlon=178.520378&zoom=5) · [A](https://maps.apple.com/?ll=-7.759093,178.520378&z=5) |
| 181 | [Türkiye](https://middleofcountries.github.io/countries/right-in-the-middle-of-turkiye.html) | `39.245472` | `35.487361` | [G](https://www.google.com/maps?q=39.245472,35.487361) · [OSM](https://www.openstreetmap.org/?mlat=39.245472&mlon=35.487361&zoom=5) · [A](https://maps.apple.com/?ll=39.245472,35.487361&z=5) |
| 182 | [Uganda](https://middleofcountries.github.io/countries/right-in-the-middle-of-uganda.html) | `1.275691` | `32.36704` | [G](https://www.google.com/maps?q=1.275691,32.36704) · [OSM](https://www.openstreetmap.org/?mlat=1.275691&mlon=32.36704&zoom=5) · [A](https://maps.apple.com/?ll=1.275691,32.36704&z=5) |
| 183 | [Ukraine](https://middleofcountries.github.io/countries/right-in-the-middle-of-ukraine.html) | `49.160078` | `31.255306` | [G](https://www.google.com/maps?q=49.160078,31.255306) · [OSM](https://www.openstreetmap.org/?mlat=49.160078&mlon=31.255306&zoom=5) · [A](https://maps.apple.com/?ll=49.160078,31.255306&z=5) |
| 184 | [United Arab Emirates](https://middleofcountries.github.io/countries/right-in-the-middle-of-united-arab-emirates.html) | `23.907828` | `54.303746` | [G](https://www.google.com/maps?q=23.907828,54.303746) · [OSM](https://www.openstreetmap.org/?mlat=23.907828&mlon=54.303746&zoom=5) · [A](https://maps.apple.com/?ll=23.907828,54.303746&z=5) |
| 185 | [United Kingdom](https://middleofcountries.github.io/countries/right-in-the-middle-of-united-kingdom.html) | `54.147048` | `-2.886952` | [G](https://www.google.com/maps?q=54.147048,-2.886952) · [OSM](https://www.openstreetmap.org/?mlat=54.147048&mlon=-2.886952&zoom=5) · [A](https://maps.apple.com/?ll=54.147048,-2.886952&z=5) |
| 186 | [United States](https://middleofcountries.github.io/countries/right-in-the-middle-of-united-states.html) | `39.833333` | `-98.583333` | [G](https://www.google.com/maps?q=39.833333,-98.583333) · [OSM](https://www.openstreetmap.org/?mlat=39.833333&mlon=-98.583333&zoom=5) · [A](https://maps.apple.com/?ll=39.833333,-98.583333&z=5) |
| 187 | [Uruguay](https://middleofcountries.github.io/countries/right-in-the-middle-of-uruguay.html) | `-32.798251` | `-56.01713` | [G](https://www.google.com/maps?q=-32.798251,-56.01713) · [OSM](https://www.openstreetmap.org/?mlat=-32.798251&mlon=-56.01713&zoom=5) · [A](https://maps.apple.com/?ll=-32.798251,-56.01713&z=5) |
| 188 | [Uzbekistan](https://middleofcountries.github.io/countries/right-in-the-middle-of-uzbekistan.html) | `41.755984` | `63.140411` | [G](https://www.google.com/maps?q=41.755984,63.140411) · [OSM](https://www.openstreetmap.org/?mlat=41.755984&mlon=63.140411&zoom=5) · [A](https://maps.apple.com/?ll=41.755984,63.140411&z=5) |
| 189 | [Vanuatu](https://middleofcountries.github.io/countries/right-in-the-middle-of-vanuatu.html) | `-16.201268` | `167.700844` | [G](https://www.google.com/maps?q=-16.201268,167.700844) · [OSM](https://www.openstreetmap.org/?mlat=-16.201268&mlon=167.700844&zoom=5) · [A](https://maps.apple.com/?ll=-16.201268,167.700844&z=5) |
| 190 | [Vatican City](https://middleofcountries.github.io/countries/right-in-the-middle-of-vatican-city.html) | `41.903314` | `12.453418` | [G](https://www.google.com/maps?q=41.903314,12.453418) · [OSM](https://www.openstreetmap.org/?mlat=41.903314&mlon=12.453418&zoom=5) · [A](https://maps.apple.com/?ll=41.903314,12.453418&z=5) |
| 191 | [Venezuela](https://middleofcountries.github.io/countries/right-in-the-middle-of-venezuela.html) | `7.127732` | `-66.16884` | [G](https://www.google.com/maps?q=7.127732,-66.16884) · [OSM](https://www.openstreetmap.org/?mlat=7.127732&mlon=-66.16884&zoom=5) · [A](https://maps.apple.com/?ll=7.127732,-66.16884&z=5) |
| 192 | [Vietnam](https://middleofcountries.github.io/countries/right-in-the-middle-of-vietnam.html) | `16.642183` | `106.300935` | [G](https://www.google.com/maps?q=16.642183,106.300935) · [OSM](https://www.openstreetmap.org/?mlat=16.642183&mlon=106.300935&zoom=5) · [A](https://maps.apple.com/?ll=16.642183,106.300935&z=5) |
| 193 | [Yemen](https://middleofcountries.github.io/countries/right-in-the-middle-of-yemen.html) | `15.905421` | `47.590602` | [G](https://www.google.com/maps?q=15.905421,47.590602) · [OSM](https://www.openstreetmap.org/?mlat=15.905421&mlon=47.590602&zoom=5) · [A](https://maps.apple.com/?ll=15.905421,47.590602&z=5) |
| 194 | [Zambia](https://middleofcountries.github.io/countries/right-in-the-middle-of-zambia.html) | `-13.46011` | `27.774212` | [G](https://www.google.com/maps?q=-13.46011,27.774212) · [OSM](https://www.openstreetmap.org/?mlat=-13.46011&mlon=27.774212&zoom=5) · [A](https://maps.apple.com/?ll=-13.46011,27.774212&z=5) |
| 195 | [Zimbabwe](https://middleofcountries.github.io/countries/right-in-the-middle-of-zimbabwe.html) | `-19.002537` | `29.851885` | [G](https://www.google.com/maps?q=-19.002537,29.851885) · [OSM](https://www.openstreetmap.org/?mlat=-19.002537&mlon=29.851885&zoom=5) · [A](https://maps.apple.com/?ll=-19.002537,29.851885&z=5) |

---

## Data Sources

| Source | License | Usage |
|--------|---------|-------|
| [Natural Earth](https://naturalearthdata.com) | Public Domain | Country boundary polygons |
| [GADM 4.1](https://gadm.org) | Academic use | Detailed boundary data |
| [datasets/geo-countries](https://github.com/datasets/geo-countries) | Open Data Commons | GeoJSON country polygons |

All centroids use **WGS84** (standard GPS coordinate system), 6-decimal precision.

---

## Methodology

1. Country boundary polygon obtained from Natural Earth / GADM 4.1
2. Centroid calculated using **area-weighted polygon averaging**
3. For non-contiguous territories, the largest polygon is used
4. Coordinates stored in decimal degrees, WGS84 ellipsoid

> The geometric centroid may fall outside the country boundary for concave-shaped countries.
> This is mathematically correct behavior — see [methodology page](https://middleofcountries.github.io/methodology.html).

---

## License

**Open Academic License (OAL-NC 1.0)** — Free for academic, educational, and non-commercial use.

Required attribution:
```
Geographic centroid data © Middle of Countries (middleofcountries.github.io)
Licensed under Open Academic License (OAL-NC 1.0)
Source: Natural Earth / GADM 4.1 / WGS84
```

For commercial use: middleofcountries@gmail.com

---

## Contributing

- **Data correction:** [Open an issue](https://github.com/middleofcountries/middleofcountries.github.io/issues/new) with country name, current and correct coordinates, and source
- **Feature request:** [Suggest here](https://github.com/middleofcountries/middleofcountries.github.io/issues)
- **Bug report:** [Report here](https://github.com/middleofcountries/middleofcountries.github.io/issues)
- **Translation:** Help add more languages
- **Documentation:** [docs.html](https://middleofcountries.github.io/docs.html)

---

## Contact

- Site: [middleofcountries.github.io](https://middleofcountries.github.io)
- Email: middleofcountries@gmail.com
- Issues: [github.com/middleofcountries](https://github.com/middleofcountries/middleofcountries.github.io/issues)
- Docs: [middleofcountries.github.io/docs.html](https://middleofcountries.github.io/docs.html)

---

### Keywords

`geography` `geographic-center` `centroid` `world-map` `interactive-map` `coordinates`
`natural-earth` `gadm` `wgs84` `geojson` `countries` `cartography` `gis`
`educational` `academic` `open-data` `multilingual` `javascript` `leaflet`
`country-list` `latitude` `longitude` `google-maps` `openstreetmap` `apple-maps`