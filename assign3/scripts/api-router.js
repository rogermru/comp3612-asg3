const provider = require('./data-provider.js')
const artists = provider.artists_data
const galleries = provider.galleries_data
const paintings = provider.paintings

const jsonMessage = (msg) => {
    return {message:msg}
}

const handleAllArtists = (artists,app) => {
    app.get('/api/artists', (req,resp) => {resp.json(artists)
    })
}

module.exports = {
    handleAllArtists
}