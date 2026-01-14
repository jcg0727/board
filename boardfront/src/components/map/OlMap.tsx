import { useEffect, useRef } from "react";
import "ol/ol.css";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import { GeoJSON } from "ol/format";
import { Fill, Stroke, Style } from "ol/style";

function OlMap() {
    const mapRef = useRef<Map | null>(null);
    const layerRef = useRef<VectorLayer | null>(null);

    useEffect(() => {
        const map = new Map({
            target: 'map',
            layers: [
                new TileLayer({
                    source: new OSM(),
                }),
            ],
            view: new View({
                center: fromLonLat([126.9780, 37.5665]),
                zoom: 6,
            }),
        });

        mapRef.current = map;

        return () => map.setTarget(undefined);
    }, []);

    const handleLoadLayer = (type: 'sido' | 'sgg' | 'emd') => {
        if (layerRef.current && mapRef.current) {
            mapRef.current.removeLayer(layerRef.current);
            layerRef.current = null;
            return;
        }

        let geoJsonUrl;

        switch (type){
            case "sido":
                geoJsonUrl = '/vworld-api/req/data?key=B557AA09-0EFD-3548-A942-DD86D5AEE7DB&request=GetFeature&size=1000&geomFilter=box(124.6097176785672787,33.1123557596338074,131.8727831482821955,38.6137093025759413)&data=LT_C_ADSIDO_INFO&domain=localhost';
                break;
            case "sgg":
                geoJsonUrl = '/vworld-api/req/data?key=B557AA09-0EFD-3548-A942-DD86D5AEE7DB&request=GetFeature&size=1000&geomFilter=box(124.6097176785672787,33.1123557596338074,131.8727831482821955,38.6137093025759413)&data=LT_C_ADSIGG_INFO&domain=localhost';
                break;
            case "emd":
                geoJsonUrl = '/vworld-api/req/data?key=B557AA09-0EFD-3548-A942-DD86D5AEE7DB&request=GetFeature&size=1000&geomFilter=box(124.6097176785672787,33.1123557596338074,131.8727831482821955,38.6137093025759413)&data=LT_C_ADEMD_INFO&domain=localhost';
                break;
        }

        fetch(geoJsonUrl!)
            .then(res => res.json())
            .then(data => {
                const featureCollection = data?.response?.result?.featureCollection;

                if (!featureCollection || featureCollection.type !== 'FeatureCollection') {
                    console.error('GeoJSON 형식이 올바르지 않습니다.', featureCollection);
                    return;
                }

                const vectorLayer = new VectorLayer({
                    source: new VectorSource({
                        features: new GeoJSON().readFeatures(featureCollection, {
                            featureProjection: 'EPSG:3857'
                        })
                    }),
                    style: new Style({
                        stroke: new Stroke({
                            color: 'blue',
                            width: 2
                        }),
                        fill: new Fill({
                            color: 'rgba(0, 0, 255, 0.1)'
                        })
                    })
                });

                layerRef.current = vectorLayer;
                mapRef.current?.addLayer(vectorLayer);
            })
            .catch(error => console.error('시도 레이어 로드 실패:', error));
    };

    return (
        <>
            <div id="map" style={{width: "100%", height: "700px"}}></div>
            <div className="inline-flex rounded-md shadow-xs mt-4" role="group">
                <button onClick={() => handleLoadLayer('sido')}
                        type="button"
                        className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-s-lg hover:bg-gray-100 hover:text-blue-700">
                    시도
                </button>
                <button type="button"
                        onClick={() => handleLoadLayer('sgg')}
                        className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100 hover:text-blue-700">
                    시군구
                </button>
                <button type="button"
                        onClick={() => handleLoadLayer('emd')}
                        className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-e-lg hover:bg-gray-100 hover:text-blue-700">
                    읍면동
                </button>
            </div>
        </>
    );
}

export default OlMap;
