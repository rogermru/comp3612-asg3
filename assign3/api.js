const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();

const provider = require('./scripts/data-provider.js')
const artists = provider.artists_data
const galleries = provider.galleries_data
const paintings = provider.paintings_data

const router = require('./scripts/api-router.js')
router.handleAllArtists(artists,app)
router.handleArtistCountry(artists,app)
router.handleAllGalleries(galleries,app)
router.handleGalleriesCountry(galleries,app)
router.handleAllPaintings(paintings,app)
router.handlePaintingsId(paintings,app)
router.handlePaintingsGalleryID(paintings,app)
router.handlePaintingsArtistID(paintings,app)
router.handlePaintingsYear(paintings,app)
router.handlePaintingsTitle(paintings,app)
router.handlePaintingsColor(paintings,app)


let port = process.env.PORT || 10000;
app.listen(port, () => {
    console.log("Server running at port = " + port)
})
