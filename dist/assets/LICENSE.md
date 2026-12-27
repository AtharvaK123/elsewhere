Map data © OpenStreetMap contributors, available under the Open Database License (ODbL) 1.0.
https://www.openstreetmap.org/copyright
https://opendatacommons.org/licenses/odbl/1-0/

Included JSON files are extracts from the Overpass API. They retain geographic geometry and tags used to construct the 3D view. Retrieval timestamps are included in each file.

Destination photography: Unsplash, https://unsplash.com/license
Photo IDs and download URLs are recorded in scripts/fetch-assets.mjs in the source repository.

## Scan assets

These [Poly Haven assets](https://polyhaven.com/license) are CC0. The files in `scans/` are local derivatives.

- [Asphalt 02](https://polyhaven.com/a/asphalt_02) by Rob Tuytel
- [Brick Wall 001](https://polyhaven.com/a/brick_wall_001) by Dimitrios Savva and Rob Tuytel
- [Concrete Wall 006](https://polyhaven.com/a/concrete_wall_006) by Charlotte Baglioni and Dario Barresi
- [Rock 07](https://polyhaven.com/a/rock_07) by Jenelle van Heerden

Color maps are resized WebP files. Detail maps pack OpenGL normal X and Y in red and green, with displacement in blue. The rock mesh stores 7,914 quantized XYZ and UV records followed by triangle indices, all unsigned 16-bit little-endian values.

Weather data by [Open-Meteo](https://open-meteo.com/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The app converts model values to visual effects.
