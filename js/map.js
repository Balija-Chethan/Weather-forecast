/* 
  CHOTA Forecasting - Map Integration Module
  Initializes Leaflet.js, loads OpenStreetMap tiles, places markers for default/searched locations,
  and fetches real-time radar overlays from RainViewer.
*/

const CHOTA_Map = {
  map: null,
  marker: null,
  radarLayer: null,
  activeLayerName: 'radar',
  lat: 13.626,
  lon: 78.438,
  cityName: 'Angallu',

  init: function(lat, lon, cityName) {
    this.lat = lat || 13.626;
    this.lon = lon || 78.438;
    this.cityName = cityName || 'Angallu';

    this.createMap();
  },

  createMap: function() {
    const container = document.getElementById('leaflet-weather-map');
    if (!container) return;

    // Reset container if map already exists
    if (this.map) {
      this.map.remove();
      this.map = null;
    }

    // Initialize map
    this.map = L.map('leaflet-weather-map', {
      center: [this.lat, this.lon],
      zoom: 11,
      zoomControl: true,
      attributionControl: false
    });

    // Basemaps: Dark / Light themes
    const isDark = document.body.classList.contains('light-mode') === false;
    const tileUrl = isDark 
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png' 
      : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

    L.tileLayer(tileUrl, {
      maxZoom: 19
    }).addTo(this.map);

    // Place Marker
    this.placeLocationMarker();

    // Load dynamic radar overlay
    this.loadRadarOverlay();
  },

  updateLocation: function(lat, lon, cityName) {
    this.lat = lat;
    this.lon = lon;
    this.cityName = cityName;

    if (this.map) {
      this.map.setView([lat, lon], 11);
      this.placeLocationMarker();
    } else {
      this.createMap();
    }
  },

  placeLocationMarker: function() {
    if (this.marker) {
      this.map.removeLayer(this.marker);
    }

    // Create glowing neon marker icon
    const customIcon = L.divIcon({
      className: 'neon-map-marker',
      html: `<div style="
        width: 16px; 
        height: 16px; 
        background: #38bdf8; 
        border: 3px solid #ffffff; 
        border-radius: 50%;
        box-shadow: 0 0 10px #38bdf8, 0 0 20px #38bdf8;
      "></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    this.marker = L.marker([this.lat, this.lon], { icon: customIcon })
      .addTo(this.map)
      .bindPopup(`<strong style="font-family: 'Poppins';">${this.cityName}</strong><br/>CHOTA Forecast Core`)
      .openPopup();
  },

  /**
   * Fetches latest frame time from RainViewer API and mounts Leaflet TileLayer
   */
  loadRadarOverlay: async function() {
    if (this.radarLayer && this.map) {
      this.map.removeLayer(this.radarLayer);
    }

    try {
      const response = await fetch('https://api.rainviewer.com/public/weather-maps.json');
      if (!response.ok) throw new Error();
      const data = await response.json();
      
      if (data.radar && data.radar.past && data.radar.past.length > 0) {
        // Get the latest radar frame timestamp
        const latestTime = data.radar.past[data.radar.past.length - 1].time;
        
        // RainViewer standard Leaflet layer url
        const radarUrl = `https://tilecache.rainviewer.com/v2/radar/${latestTime}/256/{z}/{x}/{y}/2/1_1.png`;

        this.radarLayer = L.tileLayer(radarUrl, {
          opacity: 0.65,
          zIndex: 100
        });

        if (this.activeLayerName === 'radar') {
          this.radarLayer.addTo(this.map);
        }
      }
    } catch (e) {
      console.warn('[Map Layer] RainViewer radar overlay loading failed. Relying on default map tiles.', e);
    }
  },

  setLayer: function(layerName) {
    this.activeLayerName = layerName;
    
    if (layerName === 'radar' && this.radarLayer) {
      this.radarLayer.addTo(this.map);
    } else if (this.radarLayer) {
      this.map.removeLayer(this.radarLayer);
    }
  },

  toggleTheme: function() {
    // Re-create basemap layer when light/dark theme switches
    this.createMap();
  }
};
