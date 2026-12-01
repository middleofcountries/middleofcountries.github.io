# Middle of Countries

[![GitHub stars](https://img.shields.io/github/stars/middleofcountries/middleofcountries.github.io?style=for-the-badge&color=yellow)](https://github.com/middleofcountries/middleofcountries.github.io/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/middleofcountries/middleofcountries.github.io?style=for-the-badge&color=blue)](https://github.com/middleofcountries/middleofcountries.github.io/network)
[![GitHub issues](https://img.shields.io/github/issues/middleofcountries/middleofcountries.github.io?style=for-the-badge&color=red)](https://github.com/middleofcountries/middleofcountries.github.io/issues)
[![License](https://img.shields.io/badge/license-OAL--NC_1.0-purple?style=for-the-badge)](https://middleofcountries.github.io/license.html)
[![Website](https://img.shields.io/badge/website-middleofcountries.github.io-green?style=for-the-badge)](https://middleofcountries.github.io)

**Interactive map visualizing the geographic centers (centroids) of all countries.**
An educational and academic study on global geography.

**Live:** [middleofcountries.github.io](https://middleofcountries.github.io)

---

## About

Middle of Countries is an open academic project that calculates and visualizes the **geographic centroid** of every country in the world. The centroid is computed as the geometric center of the country's polygon boundary.

This project is used by educators, researchers, journalists, and geography enthusiasts worldwide.

---

## Features

- Interactive world map with geographic centers for all countries
- 13 language support (English, Turkish, Spanish, French, German, Russian, Chinese, Arabic, Portuguese, Italian, Japanese, Korean, Hindi)
- Dark mode support
- Methodology documentation
- Open Academic License with free non-commercial use
- Data sourced from Natural Earth and GADM 4.1

---

## Data Sources

| Source | License | Usage |
|--------|---------|-------|
| [Natural Earth](https://naturalearthdata.com) | Public Domain | Country boundary polygons |
| [GADM 4.1](https://gadm.org) | Academic use | Detailed boundary data |
| [datasets/geo-countries](https://github.com/datasets/geo-countries) | Open Data Commons | GeoJSON country polygons |

All centroids are calculated using **WGS84 coordinate system** (standard GPS coordinates).

---

## Methodology

The geographic center of each country is calculated as the **geometric centroid** of the country's polygon:

1. Country boundary polygon is obtained from Natural Earth / GADM
2. Centroid is calculated using polygon area-weighted averaging
3. For non-contiguous territories, the largest polygon is used
4. Coordinates are stored in decimal degrees (WGS84)

> Note: The geometric centroid may fall outside the country boundary for concave-shaped countries (e.g., in a bay or lake). This is mathematically correct behavior.

---

## Usage & Attribution

This data is free for academic, educational, and non-commercial use.

When using the data, include this attribution:

```
Geographic centroid data © 2025 Middle of Countries (middleofcountries.github.io)
Licensed under Open Academic License (OAL-NC 1.0)
Source data: Natural Earth / GADM 4.1 / WGS84 Ellipsoid
```

For commercial use, contact: middleofcountries@gmail.com

---

## Contributing

We welcome contributions:

- **Data corrections**: Found an incorrect coordinate? [Open an issue](https://github.com/middleofcountries/middleofcountries.github.io/issues/new)
- **New features**: Suggest improvements via [feature request](https://github.com/middleofcountries/middleofcountries.github.io/issues)
- **Bug reports**: [Report a bug](https://github.com/middleofcountries/middleofcountries.github.io/issues)
- **Translations**: Help us add more languages

---

## License

**Open Academic License (OAL-NC 1.0)** — Free for academic, educational, and non-commercial use.

See [license page](https://middleofcountries.github.io/license.html) for full terms.

---

## Contact

- Website: [middleofcountries.github.io](https://middleofcountries.github.io)
- Email: middleofcountries@gmail.com
- Issues: [GitHub Issues](https://github.com/middleofcountries/middleofcountries.github.io/issues)

---

### Keywords

`geography` `geographic-center` `centroid` `world-map` `interactive-map` `coordinates`
`natural-earth` `gadm` `wgs84` `geojson` `countries` `cartography` `gis`
`educational` `academic` `open-data` `multilingual` `javascript` `leaflet`
