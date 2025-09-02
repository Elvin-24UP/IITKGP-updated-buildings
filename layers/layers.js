ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([9716947.666654, 2547688.837536, 9722870.080723, 2551699.128389]);
var wms_layers = [];


        var lyr_EsriLightGray_0 = new ol.layer.Tile({
            'title': 'Esri Light Gray',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/arcgis/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_IITKGPBoundary_1 = new ol.format.GeoJSON();
var features_IITKGPBoundary_1 = format_IITKGPBoundary_1.readFeatures(json_IITKGPBoundary_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IITKGPBoundary_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IITKGPBoundary_1.addFeatures(features_IITKGPBoundary_1);
var lyr_IITKGPBoundary_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IITKGPBoundary_1, 
                style: style_IITKGPBoundary_1,
                popuplayertitle: 'IIT KGP Boundary',
                interactive: true,
                title: '<img src="styles/legend/IITKGPBoundary_1.png" /> IIT KGP Boundary'
            });
var format_IITKGPBuildings_2 = new ol.format.GeoJSON();
var features_IITKGPBuildings_2 = format_IITKGPBuildings_2.readFeatures(json_IITKGPBuildings_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IITKGPBuildings_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IITKGPBuildings_2.addFeatures(features_IITKGPBuildings_2);
var lyr_IITKGPBuildings_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IITKGPBuildings_2, 
                style: style_IITKGPBuildings_2,
                popuplayertitle: 'IIT KGP Buildings',
                interactive: true,
                title: '<img src="styles/legend/IITKGPBuildings_2.png" /> IIT KGP Buildings'
            });

lyr_EsriLightGray_0.setVisible(true);lyr_IITKGPBoundary_1.setVisible(true);lyr_IITKGPBuildings_2.setVisible(true);
var layersList = [lyr_EsriLightGray_0,lyr_IITKGPBoundary_1,lyr_IITKGPBuildings_2];
lyr_IITKGPBoundary_1.set('fieldAliases', {'id': 'id', 'Bound_Name': 'Bound_Name', });
lyr_IITKGPBuildings_2.set('fieldAliases', {'Name': 'Name', 'Build_ID': 'Build_ID', });
lyr_IITKGPBoundary_1.set('fieldImages', {'id': 'TextEdit', 'Bound_Name': 'TextEdit', });
lyr_IITKGPBuildings_2.set('fieldImages', {'Name': '', 'Build_ID': '', });
lyr_IITKGPBoundary_1.set('fieldLabels', {'id': 'no label', 'Bound_Name': 'inline label - visible with data', });
lyr_IITKGPBuildings_2.set('fieldLabels', {'Name': 'inline label - visible with data', 'Build_ID': 'no label', });
lyr_IITKGPBuildings_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});