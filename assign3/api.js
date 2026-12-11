const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();

const provider = require('./scripts/data-provider.js')
const artists = provider.artists_data
const galleries = provider.galleries_data
const paintings = provider.paintings

const router = require('./scripts/api-router.js')
router.handleAllArtists(artists,app)

let port = 8080;
app.listen(port, () => {
    console.log("Server running at port = " + port)
})