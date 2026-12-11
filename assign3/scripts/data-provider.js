const path = require("path");
const fs = require("fs");

const artists_file = 'artists.json';
const galleries_file = 'galleries.json';
const paintings_file = 'paintings-nested.json';

const artists_jsonPath = path.join(__dirname, "../data", artists_file);
const galleries_jsonPath = path.join(__dirname, "../data", galleries_file);
const paintings_jsonPath = path.join(__dirname, "../data", paintings_file);

const artists_jsonData = fs.readFileSync(artists_jsonPath, 'utf8');
const galleries_jsonData = fs.readFileSync(galleries_jsonPath, 'utf8');
const paintings_jsonData = fs.readFileSync(paintings_jsonPath_jsonPath, 'utf8');

const artists = JSON.parse(artists_jsonData);
const galleries = JSON.parse(galleries_jsonData);
const paintings = JSON.parse(paintings_jsonData);


module.exports = {
    artists_filename = artists_file;
    galleries_filename = galleries_file;
    paintings_filename = paintings;
    
    artists_data = artists;
    galleries_data = galleries;
    paintings_data = paintings;

}