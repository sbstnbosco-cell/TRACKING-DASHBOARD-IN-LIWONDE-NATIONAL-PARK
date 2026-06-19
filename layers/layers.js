var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_LiwondeNationalParkWildlife_1 = new ol.format.GeoJSON();
var features_LiwondeNationalParkWildlife_1 = format_LiwondeNationalParkWildlife_1.readFeatures(json_LiwondeNationalParkWildlife_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LiwondeNationalParkWildlife_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LiwondeNationalParkWildlife_1.addFeatures(features_LiwondeNationalParkWildlife_1);
var lyr_LiwondeNationalParkWildlife_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LiwondeNationalParkWildlife_1, 
                style: style_LiwondeNationalParkWildlife_1,
                popuplayertitle: 'Liwonde National Park Wildlife',
                interactive: true,
    title: 'Liwonde National Park Wildlife<br />\
    <img src="styles/legend/LiwondeNationalParkWildlife_1_0.png" /> Elephant<br />\
    <img src="styles/legend/LiwondeNationalParkWildlife_1_1.png" /> Giraffe<br />\
    <img src="styles/legend/LiwondeNationalParkWildlife_1_2.png" /> Hippo<br />\
    <img src="styles/legend/LiwondeNationalParkWildlife_1_3.png" /> Lion<br />' });
var format_Movementofanimals_2 = new ol.format.GeoJSON();
var features_Movementofanimals_2 = format_Movementofanimals_2.readFeatures(json_Movementofanimals_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Movementofanimals_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Movementofanimals_2.addFeatures(features_Movementofanimals_2);
var lyr_Movementofanimals_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Movementofanimals_2, 
                style: style_Movementofanimals_2,
                popuplayertitle: 'Movement of animals',
                interactive: true,
    title: 'Movement of animals<br />\
    <img src="styles/legend/Movementofanimals_2_0.png" /> Elephant<br />\
    <img src="styles/legend/Movementofanimals_2_1.png" /> Giraffe<br />\
    <img src="styles/legend/Movementofanimals_2_2.png" /> Hippo<br />\
    <img src="styles/legend/Movementofanimals_2_3.png" /> Lion<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_LiwondeNationalParkWildlife_1.setVisible(true);lyr_Movementofanimals_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_LiwondeNationalParkWildlife_1,lyr_Movementofanimals_2];
lyr_LiwondeNationalParkWildlife_1.set('fieldAliases', {'ID': 'ID', 'Species': 'Species', 'DateTime': 'DateTime', 'Longitude': 'Longitude', 'Latitude': 'Latitude', });
lyr_Movementofanimals_2.set('fieldAliases', {'Species': 'Species', 'begin': 'begin', 'end': 'end', });
lyr_LiwondeNationalParkWildlife_1.set('fieldImages', {'ID': 'TextEdit', 'Species': 'TextEdit', 'DateTime': 'DateTime', 'Longitude': 'TextEdit', 'Latitude': 'TextEdit', });
lyr_Movementofanimals_2.set('fieldImages', {'Species': 'TextEdit', 'begin': 'DateTime', 'end': 'DateTime', });
lyr_LiwondeNationalParkWildlife_1.set('fieldLabels', {'ID': 'no label', 'Species': 'inline label - always visible', 'DateTime': 'no label', 'Longitude': 'no label', 'Latitude': 'no label', });
lyr_Movementofanimals_2.set('fieldLabels', {'Species': 'inline label - always visible', 'begin': 'inline label - always visible', 'end': 'no label', });
lyr_Movementofanimals_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});