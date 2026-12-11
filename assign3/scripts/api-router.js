const provider = require('./data-provider.js')
const artists = provider.artists_data
const galleries = provider.galleries_data
const paintings = provider.paintings_data

const jsonMessage = (msg) => {
    return {message:msg}
}

const handleAllArtists = (artists,app) => {
    app.get('/api/artists', (req,resp) => {resp.json(artists)
    })
}

const handleArtistCountry = (artists,app) => {
    app.get('/api/artists/:country', (req,resp) => {
        const country = req.params.country.toLowerCase();

        const matches = artists.filter(a => country ===
            a.Nationality.toLowerCase());

        if(matches.length > 0)
        {
            resp.json(matches);
        }
        else{
            resp.json(jsonMessage(`No artist for ${country} found`));
        }
    })
}

const handleAllGalleries = (galleries,app) => {
    app.get('/api/galleries', (req,resp) => {resp.json(galleries)})
}

const handleGalleriesCountry = (galleries,app) => {
    app.get('/api/galleries/:country', (req,resp) => {
        const country = req.params.country.toLowerCase();

        const matches = galleries.filter(g => country ===
            g.GalleryCountry.toLowerCase());

            if(matches.length >0 )
            {
                resp.json(matches);
            }
            else{
                resp.json(jsonMessage(`No gallery for ${country} found`));
            }
    })

}

const handleAllPaintings = (paintings,app) => {
    app.get('/api/paintings', (req,resp) => {
        resp.json(paintings)
    })
}

const handlePaintingsId = (paintings,app) => {
    app.get('/api/painting/:id' ,(req,resp) =>
    {
        const id = req.params.id

        const matches = paintings.filter(p => id == p.paintingID)

        if(matches.length >0){
            resp.json(matches)
        }
        else{
            resp.json(jsonMessage(`Painting Id ${id} not found`));
        }
    })
}
const handlePaintingsGalleryID = (paintings, app) => {
    app.get('/api/painting/gallery/:id', (req,resp) => {
        const id = req.params.id

        const matches = paintings.filter(p => id == p.gallery.galleryID)

        if(matches.length > 0)
        {
            resp.json(matches)
        }
        else{
            resp.json(jsonMessage(`Painting gallery Id ${id} not found`));
        }
    })
}

const handlePaintingsArtistID = (paintings, app) => {
    app.get('/api/painting/artist/:id', (req,resp) => {
        const id = req.params.id

        const matches = paintings.filter(p => id == p.artist.artistID)

        if(matches.length > 0)
        {
            resp.json(matches)
        }
        else{
            resp.json(jsonMessage(`Painting Artist Id ${id} not found`));
        }
    })
}

const handlePaintingsYear = (paintings,app) => {
    app.get('/api/painting/year/:min/:max', (req,resp) =>
    {
        const min = req.params.min
        const max = req.params.max

        const matches = paintings.filter(p => p.yearOfWork >= min && p.yearOfWork <= max)

        if(matches.length > 0)
        {
            resp.json(matches)
        }
        else{
            resp.json(jsonMessage(`No paintings between ${min} and ${max} found`));
        }
    })
}

const handlePaintingsTitle = (paintings,app) => {
    app.get('/api/painting/title/:text', (req,resp) => {

        const text = req.params.text.toLowerCase();

        const matches = paintings.filter( p =>
            p.title.toLowerCase().includes(text) );
    
            
            if (matches.length > 0) {
                resp.json(matches);
            } else {
                resp.json(jsonMessage(
                `No painting matches found for ${text}`));
            }

    })
}

const handlePaintingsColor = (paintings,app) => {
    app.get('/api/painting/color/:name', (req,resp) =>
    {
        const color_name = req.params.name.toLowerCase()

        const matches = []

        for(painting of paintings)
        {
            for(color of painting.details.annotation.dominantColors)
            {
                if(color.name.toLowerCase() == color_name)
                {
                    matches.push(painting)
                }
            }
        }

        if (matches.length > 0) {
            resp.json(matches);
        } else {
            resp.json(jsonMessage(
            `No painting color matches found for ${color_name}`));
        }

    })
}

module.exports = {
    handleAllArtists,
    handleArtistCountry,
    handleAllGalleries,
    handleGalleriesCountry, 
    handleAllPaintings,
    handlePaintingsId,
    handlePaintingsGalleryID,
    handlePaintingsArtistID,
    handlePaintingsYear,
    handlePaintingsTitle,
    handlePaintingsColor

}
