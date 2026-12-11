# comp3612-asg3

## Overview
This assignment creates an api for artists, galleries and paintings data.

## Built With

**Node.js** - for JS Runtime

**Express** - routing

**Render** - for deployment

## API EndPoints

| API Endpoint | Description |
|------------|---------------------------|
| /api/paintings | Returns JSON for all paintings |
| /api/painting/id | Returns JSON for the single painting whose id matches the provided id. |
| /api/painting/gallery/id | Returns JSON for the paintings whose gallery id matches the provided gallery id. |
| /api/painting/artist/id | Returns JSON for the paintings whose artist id matches the provided artist id. |
| /api/painting/year/min/max | Returns all paintings whose yearOfWork field is between the two supplied values.|
| /api/painting/title/text |  Returns JSON for the paintings whose title contains (somewhere) the provided text. This search should be case insensitive. |
| /api/painting/color/name | Returns JSON for the paintings that have a color that matches the provided hex value. Each painting has a dominantColors array with the six most common colors in the painting; each of these color values comes with a property named name that contains the name for that color. This should be case insensitive. |
| /api/artists | Returns JSON for all artists |
| /api/artists/country | Returns JSON for all artists from the specified country. This should be case insensitive. |
| /api/galleries | Returns JSON for all galleries |
| /api/galleries/country | Returns JSON for all galleries from the specified country. This should be case insensitive. |

## Text Links

- https://comp3612-asg3-roger.onrender.com/api/paintings
- https://comp3612-asg3-roger.onrender.com/api/painting/433
- https://comp3612-asg3-roger.onrender.com/api/painting/43374534856
- https://comp3612-asg3-roger.onrender.com/api/painting/gallery/7
- https://comp3612-asg3-roger.onrender.com/api/painting/gallery/43374534856
- https://comp3612-asg3-roger.onrender.com/api/painting/artist/106
- https://comp3612-asg3-roger.onrender.com/api/painting/artist/43374534856
- https://comp3612-asg3-roger.onrender.com/api/painting/year/1850/1900
- https://comp3612-asg3-roger.onrender.com/api/painting/year/2200/2400
- https://comp3612-asg3-roger.onrender.com/api/painting/title/self
- https://comp3612-asg3-roger.onrender.com/api/painting/title/dfjkghdfkgh
- https://comp3612-asg3-roger.onrender.com/api/painting/color/NAPA
- https://comp3612-asg3-roger.onrender.com/api/painting/color/coffee%20bean
- https://comp3612-asg3-roger.onrender.com/api/painting/color/kcvhvxchbkcj
- https://comp3612-asg3-roger.onrender.com/api/artists
- https://comp3612-asg3-roger.onrender.com/api/artists/Netherlands
- https://comp3612-asg3-roger.onrender.com/api/artists/sdfjjsdf
- https://comp3612-asg3-roger.onrender.com/api/galleries
- https://comp3612-asg3-roger.onrender.com/api/galleries/france
- https://comp3612-asg3-roger.onrender.com/api/galleries/kcvhvxchbkcj
