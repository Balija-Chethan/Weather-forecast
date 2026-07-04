/* 
  CHOTA Forecasting - Main Application Orchestrator
  Coordinates API fetching, canvas animations, charts, maps, user interaction,
  voice command, PDF extraction, PWA install prompts, translations, and theme switching.
*/

const CHOTA_App = {
  currentData: null,
  effectsEngine: null,
  activeLanguage: 'en',
  favorites: [],
  deferredPrompt: null,

  // Translation Dictionaries
  translations: {
    en: {
      tagline: "Your Village. Your Weather. Anytime.",
      searchPlaceholder: "Search any location...",
      navHome: "Home",
      navForecast: "Forecast",
      navMaps: "Maps",
      navRadar: "Radar",
      navAirQuality: "Air Quality",
      navAbout: "About",
      navContact: "Contact",
      hourlyForecast: "Hourly Forecast",
      weeklyForecast: "7-Day Detailed Forecast",
      highlightsTitle: "Today's Highlights",
      aqiTitle: "Air Quality Index (AQI)",
      aqiGood: "Good",
      aqiModerate: "Moderate",
      aqiUnhealthySensitive: "Unhealthy for Sensitive Groups",
      aqiUnhealthy: "Unhealthy",
      aqiVeryUnhealthy: "Very Unhealthy",
      aqiHazardous: "Hazardous",
      feelsLike: "Feels Like",
      humidity: "Humidity",
      wind: "Wind Speed",
      uvIndex: "UV Index",
      visibility: "Visibility",
      pressure: "Barometric Pressure",
      cloudCover: "Cloud Cover",
      rainChance: "Rain Probability",
      moonPhase: "Moon Phase",
      aboutTitle: "About Angallu Village & Madanapalle",
      contactTitle: "Get in Touch",
      downloadReport: "Download PDF Report",
      installApp: "Install App",
      autoRefresh: "Auto-refreshing in 60s...",
      favoritesTitle: "Favorite Locations",
      noFavs: "No favorites saved yet.",
      addFav: "Add to Favorites",
      rmFav: "Remove Favorite"
    },
    te: {
      tagline: "మీ గ్రామం. మీ వాతావరణం. ఎప్పుడైనా.",
      searchPlaceholder: "ఏ ప్రదేశాన్ని అయినా వెతకండి...",
      navHome: "హోమ్",
      navForecast: "వాతావరణ సూచన",
      navMaps: "మ్యాప్స్",
      navRadar: "రాడార్",
      navAirQuality: "గాలి నాణ్యత",
      navAbout: "గురించి",
      navContact: "సంప్రదించండి",
      hourlyForecast: "గంటల వారీ అంచనా",
      weeklyForecast: "7 రోజుల వివరణాత్మక అంచనా",
      highlightsTitle: "ఈరోజు విశేషాలు",
      aqiTitle: "వాయు నాణ్యత సూచిక (AQI)",
      aqiGood: "మంచిది",
      aqiModerate: "మధ్యస్థం",
      aqiUnhealthySensitive: "సున్నిత సమూహాలకు అనారోగ్యం",
      aqiUnhealthy: "అనారోగ్యకరం",
      aqiVeryUnhealthy: "అత్యంత అనారోగ్యకరం",
      aqiHazardous: "ప్రమాదకరం",
      feelsLike: "అనిపించే ఉష్ణోగ్రత",
      humidity: "తేమ",
      wind: "గాలి వేగం",
      uvIndex: "యూవీ ఇండెక్స్",
      visibility: "దృశ్యమానత",
      pressure: "వాయు పీడనం",
      cloudCover: "మేఘావృతం",
      rainChance: "వర్షం పడే అవకాశం",
      moonPhase: "చంద్రుని దశ",
      aboutTitle: "అంగళ్లు గ్రామం & మదనపల్లె గురించి",
      contactTitle: "మమ్మల్ని సంప్రదించండి",
      downloadReport: "పిడిఎఫ్ రిపోర్ట్ డౌన్‌లోడ్",
      installApp: "యాప్ ఇన్‌స్టాల్ చేయండి",
      autoRefresh: "60 సెకన్లలో ఆటో-రిఫ్రెష్...",
      favoritesTitle: "ఇష్టమైన ప్రదేశాలు",
      noFavs: "ఇంకా ఏవీ ఇష్టమైన ప్రదేశాలుగా సేవ్ చేయలేదు.",
      addFav: "ఇష్టమైన వాటిలో చేర్చు",
      rmFav: "ఇష్టమైన వాటి నుండి తీసివేయి"
    },
    hi: {
      tagline: "आपका गाँव। आपका मौसम। हर समय।",
      searchPlaceholder: "किसी भी स्थान को खोजें...",
      navHome: "होम",
      navForecast: "पूर्वानुमान",
      navMaps: "मानचित्र",
      navRadar: "रडार",
      navAirQuality: "वायु गुणवत्ता",
      navAbout: "हमारे बारे में",
      navContact: "संपर्क करें",
      hourlyForecast: "घंटेवार पूर्वानुमान",
      weeklyForecast: "7-दिवसीय विस्तृत पूर्वानुमान",
      highlightsTitle: "आज की मुख्य विशेषताएं",
      aqiTitle: "वायु गुणवत्ता सूचकांक (AQI)",
      aqiGood: "अच्छा",
      aqiModerate: "मध्यम",
      aqiUnhealthySensitive: "संवेदनशील समूहों के लिए अस्वस्थ",
      aqiUnhealthy: "अस्वस्थ",
      aqiVeryUnhealthy: "बहुत अस्वस्थ",
      aqiHazardous: "खतरनाक",
      feelsLike: "महसूस होने वाला तापमान",
      humidity: "आर्द्रता",
      wind: "हवा की गति",
      uvIndex: "यूवी सूचकांक",
      visibility: "दृश्यता",
      pressure: "वायुमंडलीय दबाव",
      cloudCover: "बादलों का आवरण",
      rainChance: "बारिश की संभावना",
      moonPhase: "चंद्र कला",
      aboutTitle: "अंगल्लू गाँव और मदनपल्ले के बारे में",
      contactTitle: "संपर्क करें",
      downloadReport: "पीडीएफ रिपोर्ट डाउनलोड करें",
      installApp: "ऐप इंस्टॉल करें",
      autoRefresh: "60 सेकंड में स्वतः रीफ्रेश...",
      favoritesTitle: "पसंदीदा स्थान",
      noFavs: "अभी तक कोई पसंदीदा स्थान सहेजा नहीं गया।",
      addFav: "पसंदीदा में जोड़ें",
      rmFav: "पसंदीदा से हटाएं"
    }
  },

  init: function() {
    console.log('[CHOTA] App initializing...');

    // Load Local Storage Configuration (Theme & Favorites)
    this.loadFavorites();
    this.initTheme();

    // Bind Canvas Animator
    this.effectsEngine = new WeatherEffectsEngine('weather-canvas');

    // Register User UI Actions
    this.registerEventListeners();

    // Initialize clock
    this.startDigitalClock();

    // Load default weather (Angallu)
    this.loadWeather("Angallu, Madanapalle");

    // Start auto-refresh timer (every 60 seconds)
    setInterval(() => {
      if (this.currentData) {
        const query = `${this.currentData.location.name}, ${this.currentData.location.region}`;
        console.log(`[CHOTA] Auto-refreshing weather for: ${query}`);
        this.loadWeather(query, true); // Silent refresh
      }
    }, 60000);

    // Setup PWA install prompts
    this.setupPwaInstallation();
  },

  registerEventListeners: function() {
    // Search Submit Form
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = searchInput.value.trim();
        if (query) {
          this.loadWeather(query);
          this.closeHamburgerMenu();
        }
      });
    }

    // Geolocation trigger
    const geoBtn = document.getElementById('geolocation-btn');
    if (geoBtn) {
      geoBtn.addEventListener('click', () => {
        this.fetchUserLocation();
      });
    }

    // Voice search speech recognition
    const voiceBtn = document.getElementById('voice-search-btn');
    if (voiceBtn) {
      voiceBtn.addEventListener('click', () => {
        this.startVoiceRecognition();
      });
    }

    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle-btn');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        this.toggleTheme();
      });
    }

    // Languages Switcher
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
      langSelect.addEventListener('change', (e) => {
        this.setLanguage(e.target.value);
      });
    }

    // Favorites Drawer Toggle
    const favToggle = document.getElementById('fav-drawer-toggle');
    const drawer = document.getElementById('favorites-drawer');
    const drawerClose = document.getElementById('drawer-close-btn');

    if (favToggle && drawer) {
      favToggle.addEventListener('click', () => {
        drawer.classList.toggle('open');
        this.renderFavoritesDrawerList();
      });
    }
    if (drawerClose && drawer) {
      drawerClose.addEventListener('click', () => {
        drawer.classList.remove('open');
      });
    }

    // Toggle current city as Favorite
    const favCurrentBtn = document.getElementById('fav-current-toggle');
    if (favCurrentBtn) {
      favCurrentBtn.addEventListener('click', () => {
        this.toggleCurrentCityFavorite();
      });
    }

    // Share Options Popover
    const shareBtn = document.getElementById('share-btn');
    const sharePopover = document.getElementById('share-popover');
    if (shareBtn && sharePopover) {
      shareBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sharePopover.classList.toggle('show');
      });
      document.addEventListener('click', () => {
        sharePopover.classList.remove('show');
      });
    }

    // Download PDF report
    const pdfBtn = document.getElementById('download-pdf-btn');
    if (pdfBtn) {
      pdfBtn.addEventListener('click', () => {
        this.downloadPDFReport();
      });
    }

    // Mobile Hamburger
    const hamburger = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    if (hamburger && navMenu) {
      hamburger.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        // Add minimal layout shift
        navMenu.classList.toggle('mobile-open');
      });
    }

    // Interactive Map Control Layers
    const mapButtons = document.querySelectorAll('.map-btn');
    mapButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        mapButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        CHOTA_Map.setLayer(e.target.dataset.layer);
      });
    });

    // Chart toggle trends
    const chartButtons = document.querySelectorAll('.chart-btn');
    chartButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        chartButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        CHOTA_Charts.draw(e.target.dataset.chart);
      });
    });

    // Close alert banner
    const alertClose = document.getElementById('alert-close-btn');
    if (alertClose) {
      alertClose.addEventListener('click', () => {
        document.getElementById('alert-banner').style.display = 'none';
      });
    }

    // Cursor Glow tracking
    const cursorGlow = document.getElementById('cursor-glow');
    document.addEventListener('mousemove', (e) => {
      if (cursorGlow) {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
      }
    });
  },

  closeHamburgerMenu: function() {
    const navMenu = document.getElementById('nav-menu');
    if (navMenu && window.innerWidth <= 768) {
      navMenu.style.display = 'none';
    }
  },

  /**
   * Load weather details from API and update UI components
   */
  loadWeather: async function(query, silent = false) {
    if (!silent) this.showLoading(true);

    try {
      const data = await CHOTA_API.fetchWeather(query);
      this.currentData = data;

      // Update UI panels
      this.updateHeroDashboard(data);
      this.updateWeatherHighlights(data);
      this.updateHourlyForecast(data.forecast.forecastday[0].hour);
      this.updateWeeklyForecast(data.forecast.forecastday);
      this.updateAirQuality(data.current.air_quality);
      this.updateWeatherAlerts(data.alerts);
      this.updateAboutSection(data);
 
      // Refresh Map coordinates
      CHOTA_Map.updateLocation(data.location.lat, data.location.lon, data.location.name);
 
      // Refresh Charts
      CHOTA_Charts.init(data.forecast.forecastday[0].hour, data.forecast.forecastday, !document.body.classList.contains('light-mode'));
 
      // Check Favorite button status
      this.updateFavoriteButtonStatus();

    } catch (e) {
      console.error('[CHOTA] Failed displaying weather content', e);
    } finally {
      if (!silent) this.showLoading(false);
    }
  },

  showLoading: function(show) {
    const loader = document.getElementById('loading-overlay');
    if (loader) {
      if (show) loader.classList.add('active');
      else loader.classList.remove('active');
    }
  },

  /**
   * Dynamic Hero Updates
   */
  updateHeroDashboard: function(data) {
    const loc = data.location;
    const cur = data.current;

    document.getElementById('location-name').innerText = loc.name;
    document.getElementById('location-region').innerText = `${loc.region}, ${loc.country}`;
    document.getElementById('temp-huge').innerText = Math.round(cur.temp_c);
    document.getElementById('condition-text').innerText = cur.condition.text;
    document.getElementById('feels-like-val').innerText = Math.round(cur.feelslike_c);
    document.getElementById('last-updated-time').innerText = cur.last_updated;

    // Trigger Canvas background & effect shifts
    const weatherCond = cur.condition.text;
    this.effectsEngine.setEffect(weatherCond, cur.is_day === 1);

    // Apply custom body style weather class
    this.updateBackgroundThemeClass(weatherCond, cur.is_day === 1);

    // Insert premium SVG or dynamic weather icon mapping
    const iconContainer = document.getElementById('weather-icon-container');
    if (iconContainer) {
      iconContainer.innerHTML = this.getPremiumWeatherIconHTML(cur.condition.code, cur.is_day === 1);
    }

    // Astro data
    const astro = data.forecast.forecastday[0].astro;
    document.getElementById('val-sunrise').innerText = astro.sunrise;
    document.getElementById('val-sunset').innerText = astro.sunset;
    document.getElementById('val-moonrise').innerText = astro.moonrise;
    document.getElementById('val-moonset').innerText = astro.moonset;
  },

  updateBackgroundThemeClass: function(conditionText, isDay) {
    const body = document.body;
    body.className = body.className.replace(/\bweather-\S+/g, ''); // Clear existing weather classes
    
    let suffix = 'sunny';
    const norm = conditionText.toLowerCase();

    if (norm.includes('sunny') || norm.includes('clear')) {
      suffix = isDay ? 'sunny' : 'night';
    } else if (norm.includes('rain') || norm.includes('drizzle') || norm.includes('shower')) {
      suffix = 'rainy';
    } else if (norm.includes('thunder') || norm.includes('storm')) {
      suffix = 'thunderstorm';
    } else if (norm.includes('cloud') || norm.includes('overcast') || norm.includes('mist')) {
      suffix = 'cloudy';
    } else if (norm.includes('fog') || norm.includes('haze') || norm.includes('dust')) {
      suffix = 'fog';
    } else if (norm.includes('snow') || norm.includes('ice') || norm.includes('sleet') || norm.includes('blizzard')) {
      suffix = 'snow';
    }

    body.classList.add(`weather-${suffix}`);
  },

  /**
   * Generates custom SVGs reflecting modern weather aesthetics
   */
  getPremiumWeatherIconHTML: function(code, isDay) {
    // Basic code mappings (can represent WeatherAPI codes)
    // Sunny/Clear
    if (code === 1000) {
      return isDay 
        ? `<i class="fa-solid fa-sun logo-icon" style="color: #fbbf24; font-size: 5rem; animation: fa-spin 20s linear infinite;"></i>`
        : `<i class="fa-solid fa-moon logo-icon" style="color: #cbd5e1; font-size: 4.5rem; filter: drop-shadow(0 0 15px rgba(203,213,225,0.4))"></i>`;
    }
    // Cloudy
    if ([1003, 1006, 1009].includes(code)) {
      return `<i class="fa-solid fa-cloud logo-icon" style="color: #94a3b8; font-size: 5rem; animation: float 4s ease-in-out infinite;"></i>`;
    }
    // Rainy
    if ([1063, 1180, 1183, 1186, 1189, 1192, 1195, 1240, 1243].includes(code)) {
      return `<i class="fa-solid fa-cloud-showers-heavy logo-icon" style="color: #60a5fa; font-size: 5rem; animation: float 4s ease-in-out infinite;"></i>`;
    }
    // Thunderstorm
    if ([1087, 1273, 1276, 1279, 1282].includes(code)) {
      return `<i class="fa-solid fa-cloud-bolt logo-icon" style="color: #c084fc; font-size: 5rem; animation: pulse 1s infinite alternate;"></i>`;
    }
    // Fog/Haze
    if ([1030, 1135, 1147].includes(code)) {
      return `<i class="fa-solid fa-smog logo-icon" style="color: #cbd5e1; font-size: 4.5rem;"></i>`;
    }
    // Snow
    if ([1066, 1114, 1210, 1213, 1216, 1219, 1222, 1225, 1258].includes(code)) {
      return `<i class="fa-solid fa-snowflake logo-icon" style="color: #93c5fd; font-size: 4.5rem; animation: spin 8s linear infinite;"></i>`;
    }
    // Fallback cloudy
    return `<i class="fa-solid fa-cloud-sun logo-icon" style="color: #fbbf24; font-size: 5rem;"></i>`;
  },

  /**
   * Highlights Statistics Grid Updates
   */
  updateWeatherHighlights: function(data) {
    const cur = data.current;
    const fday = data.forecast.forecastday[0];

    document.getElementById('val-humidity').innerText = `${cur.humidity}%`;
    document.getElementById('val-wind').innerText = `${cur.wind_kph} km/h (${cur.wind_dir})`;
    document.getElementById('val-uv').innerText = cur.uv;
    document.getElementById('val-visibility').innerText = `${cur.vis_km} km`;
    document.getElementById('val-pressure').innerText = `${cur.pressure_mb} mb`;
    document.getElementById('val-cloud').innerText = `${cur.cloud}%`;
    document.getElementById('val-feels').innerText = `${Math.round(cur.feelslike_c)}°C`;
    document.getElementById('val-pop').innerText = `${fday.day.daily_chance_of_rain}%`;
    document.getElementById('val-moon').innerText = fday.astro.moon_phase;
  },

  /**
   * Hourly Forecast Horizontally Scrollable Cards
   */
  updateHourlyForecast: function(hours) {
    const container = document.getElementById('hourly-scroll-container');
    if (!container) return;

    container.innerHTML = '';
    
    // Render next 24 hours
    hours.forEach(h => {
      const card = document.createElement('div');
      card.className = 'glass-card hourly-card';
      
      const timeVal = h.time.split(' ')[1];
      const hoursStr = timeVal.split(':')[0] + ':00';

      const iconHTML = this.getHourlySmallIcon(h.condition.code, h.is_day === 1);

      card.innerHTML = `
        <span class="hourly-time">${hoursStr}</span>
        <div class="hourly-icon">${iconHTML}</div>
        <span class="hourly-temp">${Math.round(h.temp_c)}°</span>
        <span class="hourly-pop"><i class="fa-solid fa-droplet"></i> ${h.chance_of_rain}%</span>
      `;
      container.appendChild(card);
    });
  },

  getHourlySmallIcon: function(code, isDay) {
    if (code === 1000) {
      return isDay 
        ? `<i class="fa-solid fa-sun" style="color: #fbbf24; font-size: 1.8rem;"></i>`
        : `<i class="fa-solid fa-moon" style="color: #cbd5e1; font-size: 1.8rem;"></i>`;
    }
    if ([1003, 1006, 1009].includes(code)) {
      return `<i class="fa-solid fa-cloud" style="color: #94a3b8; font-size: 1.8rem;"></i>`;
    }
    if ([1063, 1180, 1183, 1186, 1189, 1192, 1195].includes(code)) {
      return `<i class="fa-solid fa-cloud-rain" style="color: #60a5fa; font-size: 1.8rem;"></i>`;
    }
    if ([1087, 1276].includes(code)) {
      return `<i class="fa-solid fa-cloud-bolt" style="color: #c084fc; font-size: 1.8rem;"></i>`;
    }
    return `<i class="fa-solid fa-cloud-sun" style="color: #f59e0b; font-size: 1.8rem;"></i>`;
  },

  /**
   * Weekly 7-Day cards
   */
  updateWeeklyForecast: function(days) {
    const grid = document.getElementById('weekly-forecast-grid');
    if (!grid) return;

    grid.innerHTML = '';

    days.forEach((dayData, idx) => {
      const row = document.createElement('div');
      row.className = 'glass-card weekly-row';

      const dateObj = new Date(dayData.date);
      let dayName = dateObj.toLocaleDateString(this.activeLanguage, { weekday: 'long' });
      if (idx === 0) dayName = this.activeLanguage === 'en' ? 'Today' : (this.activeLanguage === 'hi' ? 'आज' : 'ఈరోజు');

      const iconHTML = this.getHourlySmallIcon(dayData.day.condition.code, 1);

      row.innerHTML = `
        <span class="weekly-day">${dayName}</span>
        <div class="weekly-cond">
          ${iconHTML}
          <span class="weekly-cond-text">${dayData.day.condition.text}</span>
        </div>
        <div class="weekly-temp-bar">
          <span class="weekly-temp-min">${Math.round(dayData.day.mintemp_c)}°</span>
          <span class="weekly-temp-max">${Math.round(dayData.day.maxtemp_c)}°</span>
        </div>
        <span class="weekly-pop"><i class="fa-solid fa-droplet"></i> ${dayData.day.daily_chance_of_rain}%</span>
        <span class="weekly-wind"><i class="fa-solid fa-wind"></i> ${Math.round(dayData.day.maxwind_kph)} km/h</span>
      `;
      grid.appendChild(row);
    });
  },

  /**
   * Air Quality Updates
   */
  updateAirQuality: function(aqi) {
    if (!aqi) return;

    const pm2_5 = aqi.pm2_5;
    const pm10 = aqi.pm10;
    const co = aqi.co;
    const no2 = aqi.no2;
    const so2 = aqi.so2;
    const o3 = aqi.o3;

    // US-EPA Index mapping
    const epa = aqi["us-epa-index"] || 1;
    let label = "Good";
    let color = "#10b981"; // success
    let advice = "Air quality is satisfactory, and air pollution poses little or no risk.";

    if (epa === 2) {
      label = "Moderate";
      color = "#f59e0b"; // warning
      advice = "Air quality is acceptable. However, there may be a risk for some people, particularly those who are unusually sensitive to air pollution.";
    } else if (epa === 3) {
      label = "Unhealthy for Sensitive Groups";
      color = "#ef4444"; // danger
      advice = "Members of sensitive groups may experience health effects. The general public is less likely to be affected.";
    } else if (epa >= 4) {
      label = "Unhealthy";
      color = "#b91c1c"; // extreme danger
      advice = "Some members of the general public may experience health effects; members of sensitive groups may experience more serious health effects.";
    }

    document.getElementById('aqi-value').innerText = Math.round(pm2_5 * 4.2); // Simulated overall AQI score
    
    const labelElem = document.getElementById('aqi-label');
    labelElem.innerText = label;
    labelElem.style.color = color;

    document.getElementById('aqi-recommendation').innerText = advice;

    // Draw circular gauge conic gradient
    const gauge = document.getElementById('aqi-gauge');
    if (gauge) {
      const percentage = Math.min((pm2_5 / 75) * 100, 100);
      gauge.style.background = `conic-gradient(${color} 0% ${percentage}%, rgba(255,255,255,0.05) ${percentage}% 100%)`;
    }

    document.getElementById('val-pm25').innerText = pm2_5;
    document.getElementById('val-pm10').innerText = pm10;
    document.getElementById('val-co').innerText = Math.round(co);
    document.getElementById('val-no2').innerText = no2;
    document.getElementById('val-so2').innerText = so2;
    document.getElementById('val-o3').innerText = o3;
  },

  /**
   * Display dynamic emergency weather warning banner
   */
  updateWeatherAlerts: function(alerts) {
    const banner = document.getElementById('alert-banner');
    const text = document.getElementById('alert-text');
    
    if (alerts && alerts.alert && alerts.alert.length > 0) {
      const alertItem = alerts.alert[0];
      text.innerText = `⚠️ ALERT: ${alertItem.event} - ${alertItem.desc} (Expires: ${alertItem.expires})`;
      banner.style.display = 'flex';
    } else {
      banner.style.display = 'none';
    }
  },

  /**
   * Updates About Section dynamically based on searched city location and coordinates
   */
  updateAboutSection: function(data) {
    const loc = data.location;
    const isLocal = ["angallu", "madanapalle", "annamayya", "andhra"].some(w => loc.name.toLowerCase().includes(w) || loc.region.toLowerCase().includes(w));
    
    const titleElem = document.querySelector('[data-lang-key="aboutTitle"]');
    const textTitle = document.querySelector('.about-text h3');
    const textContainer = document.querySelector('.about-text');
    const statsList = document.querySelector('.climate-stats-list');
    const imageTitle = document.querySelector('.about-overlay h4');
    const imageDesc = document.querySelector('.about-overlay p');
    const imageElem = document.querySelector('.about-img');

    if (!textContainer || !statsList) return;

    let displayTitle = "";
    let displaySubtitle = "";

    if (isLocal) {
      if (this.activeLanguage === 'te') {
        displayTitle = "అంగళ్లు గ్రామం & మదనపల్లె గురించి";
        displaySubtitle = "భౌగోళిక స్థానం & వాతావరణం వివరణ";
      } else if (this.activeLanguage === 'hi') {
        displayTitle = "अंगल्लू गाँव और मदनपल्ले के बारे में";
        displaySubtitle = "भौगोलिक स्थिति और जलवायु अवलोकन";
      } else {
        displayTitle = "About Angallu Village & Madanapalle";
        displaySubtitle = "Geographic Location & Microclimate Overview";
      }

      if (titleElem) titleElem.innerText = displayTitle;
      if (textTitle) textTitle.innerText = displaySubtitle;
      
      const pElements = textContainer.querySelectorAll('p');
      if (pElements.length >= 2) {
        if (this.activeLanguage === 'te') {
          pElements[0].innerText = "అంగళ్లు ఆంధ్రప్రదేశ్ లోని అన్నమయ్య జిల్లా మదనపల్లె మండలానికి చెందిన ఒక ప్రముఖ విద్యా మరియు వ్యవసాయ కేంద్రం. సముద్ర మట్టానికి సుమారు 695 మీటర్ల ఎత్తులో ఉండటం వల్ల పరిసర రాయలసీమ మైదానాల కంటే ఇక్కడ వాతావరణం చాలా ఆహ్లాదకరంగా ఉంటుంది.";
          pElements[1].innerText = "ఈ గ్రామం తూర్పు కనుమల సమీపంలో ఉండటం వల్ల ఉష్ణమండల పొడి మరియు తడి మైక్రోక్లైమేట్ ఉంటుంది. వేసవిలో కొండల నుండి వీచే గాలుల వల్ల రాత్రి వేళల్లో చల్లదనం లభిస్తుంది. ఇక్కడి రైతులు ముఖ్యంగా టమోటా మరియు వేరుశనగ పంటల కోసం వర్షాలపై ఆధారపడతారు.";
        } else if (this.activeLanguage === 'hi') {
          pElements[0].innerText = "अंगल्लू आंध्र प्रदेश के अन्नमय्या जिले में मदनपल्ले के पास स्थित एक प्रमुख शैक्षिक और कृषि गाँव है। यह समुद्र तल से लगभग 695 मीटर (2,280 फीट) की ऊंचाई पर स्थित है, जिसके कारण यहाँ का मौसम आसपास के रायलसीमा के मैदानी इलाकों की तुलना में काफी सुखद है।";
          pElements[1].innerText = "यह गाँव पूर्वी घाट के पास बसा है, जिससे यहाँ उष्णकटिबंधीय नम और शुष्क जलवायु देखने को मिलती है। गर्मियों में पहाड़ों से चलने वाली ठंडी हवाओं के कारण रातें आरामदायक होती हैं। यहाँ की कृषि मुख्य रूप से टमाटर और मूंगफली की खेती के लिए मॉनसून पर निर्भर है।";
        } else {
          pElements[0].innerText = "Angallu is a prominent educational and agricultural village located near Madanapalle (approx. 10 km) in the Annamayya District of Andhra Pradesh, India. Sitting at an altitude of approximately 695 meters (2,280 ft) above sea level, it enjoys a relatively moderate climate compared to the scorching arid Rayalaseema plains.";
          pElements[1].innerText = "The village is nestled near the Eastern Ghats, producing a tropical wet-and-dry microclimate. In summer (March to May), the warm dry climate is mitigated by strong nocturnal winds blowing from the surrounding mountains, while winters are exceptionally cool and pleasant.";
        }
      }
      
      statsList.innerHTML = `
        <div class="climate-stat-box">
          <span class="climate-stat-num">38°C / 14°C</span>
          <span class="climate-stat-lbl">${this.activeLanguage === 'te' ? 'వేసవి గరిష్ఠ / శీతాకాల కనిష్ఠ' : (this.activeLanguage === 'hi' ? 'ग्रीष्मकालीन अधिकतम / शीतकालीन न्यूनतम' : 'Avg Summer Max / Winter Min')}</span>
        </div>
        <div class="climate-stat-box">
          <span class="climate-stat-num">745 mm</span>
          <span class="climate-stat-lbl">${this.activeLanguage === 'te' ? 'సగటు వార్షిక వర్షపాతం' : (this.activeLanguage === 'hi' ? 'औसत वार्षिक वर्षा' : 'Average Annual Precipitation')}</span>
        </div>
        <div class="climate-stat-box">
          <span class="climate-stat-num">SW & NE</span>
          <span class="climate-stat-lbl">${this.activeLanguage === 'te' ? 'వర్షాలు అందించే రుతుపవనాలు' : (this.activeLanguage === 'hi' ? 'वर्षा प्रदान करने वाले मानसून' : 'Monsoons Providing Rainfall')}</span>
        </div>
        <div class="climate-stat-box">
          <span class="climate-stat-num">Horsley Hills</span>
          <span class="climate-stat-lbl">${this.activeLanguage === 'te' ? 'ఆంధ్రా ఊటీ సమీపంలో' : (this.activeLanguage === 'hi' ? 'आंध्र के ऊटी के करीब' : 'Near Ooty of Andhra Pradesh')}</span>
        </div>
      `;
      
      if (imageTitle) imageTitle.innerText = this.activeLanguage === 'te' ? "వ్యవసాయ కేంద్రం" : (this.activeLanguage === 'hi' ? "कृषि केंद्र" : "Agricultural Core");
      if (imageDesc) imageDesc.innerText = this.activeLanguage === 'te' ? "ఈ ప్రాంతం టమోటా మరియు వేరుశనగ సాగుకు ప్రపంచవ్యాప్తంగా గుర్తింపు పొందింది." : (this.activeLanguage === 'hi' ? "टमाटर और मूंगफली की खेती के लिए यह क्षेत्र विश्व स्तर पर प्रसिद्ध है।" : "The region is globally recognized for tomato cultivation and groundnut agriculture, highly dependent on precise monsoon forecasts.");
      if (imageElem) imageElem.src = "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=800&q=80";

    } else {
      // Dynamic details for global cities
      const name = loc.name;
      const country = loc.country;
      const lat = parseFloat(loc.lat);
      const lon = parseFloat(loc.lon);
      
      let climateType = "Temperate Continental";
      let avgTemp = "22°C / 2°C";
      let precipitation = "1050 mm";
      let seasons = "Four Distinct Seasons";
      let localFeature = "Jet Streams & Fronts";
      let description1 = "";
      let description2 = "";
      let bgImg = "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80";

      const latAbs = Math.abs(lat);
      if (latAbs < 15) {
        climateType = "Tropical Rainy / Monsoon";
        avgTemp = "32°C / 22°C";
        precipitation = "1800 mm";
        seasons = "Wet & Dry Monsoons";
        localFeature = "Equatorial Convergence";
        
        if (this.activeLanguage === 'te') {
          description1 = `${name} నగరం ${country} లోని ఉష్ణమండల భూమధ్యరేఖ ప్రాంతంలో ఉంది. ఇక్కడ సంవత్సరం పొడవునా అధిక ఉష్ణోగ్రతలు మరియు భారీ వర్షపాతాలు ఉంటాయి.`;
          description2 = "ఇక్కడి వాతావరణం సముద్ర గాలులు మరియు రుతుపవనాల కదలికల ద్వారా నియంత్రించబడుతుంది. తద్వారా తరచుగా ఉష్ణమండల తుఫానులు సంభవిస్తుంటాయి.";
        } else if (this.activeLanguage === 'hi') {
          description1 = `${name} शहर ${country} के उष्णकटिबंधीय भूमध्यरेखीय क्षेत्र में स्थित है। यहाँ पूरे वर्ष उच्च तापमान और भारी मानसूनी वर्षा होती है।`;
          description2 = "यहाँ की वायुमंडलीय गतिशीलता व्यापारिक हवाओं और समुद्री आर्द्रता से प्रभावित होती है, जिससे उष्णकटिबंधीय वर्षा की संभावना बनी रहती है।";
        } else {
          description1 = `${name} is located in the tropical equatorial zone of ${country}. It experiences high average temperatures year-round with rich monsoonal precipitation cycles. The atmospheric dynamics here are governed by trade winds and solar convection.`;
          description2 = "The atmospheric patterns lead to sudden tropical showers and microclimatic humidity spikes. The local ecology and metropolitan infrastructure are heavily adapted to monsoon drainages and warm tropical marine boundaries.";
        }
        bgImg = "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80";
      } else if (latAbs < 30) {
        climateType = "Subtropical / Dry Steppe";
        avgTemp = "28°C / 12°C";
        precipitation = "600 mm";
        seasons = "Hot Summer & Cool Winter";
        localFeature = "Dry Trade Winds";

        if (this.activeLanguage === 'te') {
          description1 = `${name} నగరం ${country} లోని ఉపఉష్ణమండల మండలంలో ఉంది. ఇక్కడి వాతావరణం వేడి వేసవి మరియు ఆహ్లాదకరమైన శీతాకాలాలతో కూడి ఉంటుంది.`;
          description2 = "సముద్ర ప్రవాహాలు మరియు పర్వత శ్రేణులు ఇక్కడి మైక్రోక్లైమేట్ పై తీవ్ర ప్రభావాన్ని చూపిస్తాయి. వ్యవసాయం ప్రధానంగా స్థానిక వర్షాలపై ఆధారపడుతుంది.";
        } else if (this.activeLanguage === 'hi') {
          description1 = `${name} शहर ${country} के उपोष्णकटिबंधीय बेल्ट में स्थित है। यहाँ का मौसम गर्म ग्रीष्मकाल और सुखद सर्दियों के चक्र को दर्शाता है।`;
          description2 = "समुद्री हवाएं और स्थानीय उच्च दबाव प्रणालियाँ यहाँ की जलवायु को नियंत्रित करती हैं, जिससे ग्रीष्मकाल में शुष्क हवाएं चलती हैं।";
        } else {
          description1 = `${name} is situated in the subtropical belt of ${country}. The geographic elevation and proximity to oceanic channels play a key role in seasonal heat pressure systems and desert storm cycles.`;
          description2 = "Winters are generally pleasant with clear atmospheric windows, while summer averages experience high pressure ridges leading to dry hot waves. Local water and agriculture networks are heavily reliant on monsoonal corridors.";
        }
        bgImg = "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80";
      } else if (latAbs < 48) {
        climateType = "Temperate Maritime / Continental";
        avgTemp = "22°C / 2°C";
        precipitation = "1050 mm";
        seasons = "Four Well-Defined Seasons";
        localFeature = "Westerly Jet Streams";

        if (this.activeLanguage === 'te') {
          description1 = `${name} నగరం ${country} లోని సమశీతోష్ణ మండలంలో ఉంది. ఇది నాలుగు విభిన్న శీతోష్ణస్థితి రుతువులను కలిగి ఉంటుంది.`;
          description2 = "ఇక్కడ వాతావరణం పశ్చిమ గాలులు మరియు ధ్రువ వాయువ్య ద్రవ్యరాశుల మార్పిడి ద్వారా నిరంతరం మారుతూ ఉంటుంది.";
        } else if (this.activeLanguage === 'hi') {
          description1 = `${name} शहर ${country} के शीतोष्ण क्षेत्र में बसा है। यहाँ का मौसम वर्ष के चार स्पष्ट ऋतु चक्रों (ग्रीष्म, शरद, शीत, वसंत) को प्रदर्शित करता है।`;
          description2 = "पछुआ हवाएं और ध्रुवीय हवा प्रणालियां यहाँ के साप्ताहिक मौसम परिवर्तनों के पीछे मुख्य चालक दल हैं।";
        } else {
          description1 = `${name} is nestled in the mid-latitude temperate zone of ${country}. Its climate is shaped by prevailing westerlies and shifting polar/tropical air masses, producing dynamic weekly weather transitions.`;
          description2 = "The local weather characteristics are heavily influenced by surrounding topographic ridges, oceanic currents, and urban heat island effects, creating frequent seasonal shifts from snow to autumn foliage.";
        }
        bgImg = "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80";
      } else {
        climateType = "Subarctic / Polar Tundra";
        avgTemp = "10°C / -12°C";
        precipitation = "450 mm";
        seasons = "Short Summer & Long Freeze";
        localFeature = "Polar Vortex Influence";

        if (this.activeLanguage === 'te') {
          description1 = `${name} నగరం ${country} యొక్క ఉత్తర ధ్రువ మండలంలో ఉంది. ఇక్కడ శీతాకాలం సుదీర్ఘంగా మరియు అత్యంత శీతలంగా ఉంటుంది.`;
          description2 = "ఘనీభవించే ఉష్ణోగ్రతలు మరియు భారీ మంచు తుఫానులు ఇక్కడి సాధారణ వాతావరణ లక్షణాలు. వేసవి చాలా తక్కువ సమయం ఉంటుంది.";
        } else if (this.activeLanguage === 'hi') {
          description1 = `${name} शहर ${country} के ध्रुवीय क्षेत्र में स्थित है। यहाँ की जलवायु में बहुत लंबी जमा देने वाली सर्दियाँ और बेहद छोटा ग्रीष्मकाल शामिल हैं।`;
          description2 = "ध्रुवीय हवाएं और बर्फीली परिस्थितियां यहाँ की सामान्य जीवन शैली को व्यापक रूप से प्रभावित करती हैं।";
        } else {
          description1 = `${name} is located in the northern high latitudes of ${country}. Its subpolar climate features long cold winters, freezing snow caps, and quick cool summers driven by polar cell air dynamics.`;
          description2 = "Atmospheric clarity is high due to dry arctic air, but thermal radiation leads to freezing conditions. Infrastructure and municipal services are designed to manage severe blizzard periods and wind chills.";
        }
        bgImg = "https://images.unsplash.com/photo-1485594050903-8e8ee7b071a8?auto=format&fit=crop&w=800&q=80";
      }

      if (this.activeLanguage === 'te') {
        displayTitle = `${name} గురించి`;
        displaySubtitle = `${name} యొక్క భౌగోళిక స్థానం & వాతావరణం`;
      } else if (this.activeLanguage === 'hi') {
        displayTitle = `${name} के बारे में`;
        displaySubtitle = `${name} की भौगोलिक स्थिति और जलवायु`;
      } else {
        displayTitle = `About ${name}`;
        displaySubtitle = `Geographical Location & Climate of ${name}`;
      }

      if (titleElem) titleElem.innerText = displayTitle;
      if (textTitle) textTitle.innerText = displaySubtitle;

      const pElements = textContainer.querySelectorAll('p');
      if (pElements.length >= 2) {
        pElements[0].innerText = description1;
        pElements[1].innerText = description2;
      }

      statsList.innerHTML = `
        <div class="climate-stat-box">
          <span class="climate-stat-num">${avgTemp}</span>
          <span class="climate-stat-lbl">${this.activeLanguage === 'te' ? 'సగటు ఉష్ణోగ్రత పరిధి' : (this.activeLanguage === 'hi' ? 'औसत तापमान सीमा' : 'Estimated Climate Range')}</span>
        </div>
        <div class="climate-stat-box">
          <span class="climate-stat-num">${precipitation}</span>
          <span class="climate-stat-lbl">${this.activeLanguage === 'te' ? 'సగటు వార్షిక వర్షపాతం' : (this.activeLanguage === 'hi' ? 'औसत वार्षिक वर्षा' : 'Average Annual Precipitation')}</span>
        </div>
        <div class="climate-stat-box">
          <span class="climate-stat-num">${climateType}</span>
          <span class="climate-stat-lbl">${this.activeLanguage === 'te' ? 'వాతావరణ వర్గీకరణ' : (this.activeLanguage === 'hi' ? 'जलवायु वर्गीकरण' : 'Climate Classification')}</span>
        </div>
        <div class="climate-stat-box">
          <span class="climate-stat-num">${localFeature}</span>
          <span class="climate-stat-lbl">${this.activeLanguage === 'te' ? 'వాతావరణ కారకం' : (this.activeLanguage === 'hi' ? 'जलवायु नियामक' : 'Primary Climate Driver')}</span>
        </div>
      `;

      if (imageTitle) imageTitle.innerText = `${name} Geography`;
      if (imageDesc) imageDesc.innerText = `Coordinates: ${lat.toFixed(2)}°N, ${lon.toFixed(2)}°E | Country: ${country}`;
      if (imageElem) imageElem.src = bgImg;
    }
  },

  /**
   * Theme toggles & persistence
   */
  initTheme: function() {
    const savedTheme = localStorage.getItem('chota-theme');
    if (savedTheme === 'light') {
      document.body.classList.add('light-mode');
      this.updateThemeButtonIcon(true);
    } else {
      document.body.classList.remove('light-mode');
      this.updateThemeButtonIcon(false);
    }
  },

  toggleTheme: function() {
    const isLight = document.body.classList.toggle('light-mode');
    localStorage.setItem('chota-theme', isLight ? 'light' : 'dark');
    this.updateThemeButtonIcon(isLight);

    // Update charts basemaps
    CHOTA_Charts.updateTheme(!isLight);
    CHOTA_Map.toggleTheme();
  },

  updateThemeButtonIcon: function(isLight) {
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.innerHTML = isLight 
        ? `<i class="fa-solid fa-moon"></i>` 
        : `<i class="fa-solid fa-sun"></i>`;
    }
  },

  /**
   * Web Speech Recognition API Voice search
   */
  startVoiceRecognition: function() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice search is not supported in this browser. Please use Chrome/Edge.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = this.activeLanguage === 'te' ? 'te-IN' : (this.activeLanguage === 'hi' ? 'hi-IN' : 'en-US');
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    const micBtn = document.getElementById('voice-search-btn');
    micBtn.innerHTML = `<i class="fa-solid fa-circle-dot" style="color: #ef4444; animation: pulse 1s infinite;"></i>`;

    recognition.start();

    recognition.onresult = (e) => {
      const voiceResult = e.results[0][0].transcript;
      console.log(`[Voice Search] Heard query: "${voiceResult}"`);
      document.getElementById('search-input').value = voiceResult;
      this.loadWeather(voiceResult);
    };

    recognition.onspeechend = () => {
      recognition.stop();
      micBtn.innerHTML = `<i class="fa-solid fa-microphone"></i>`;
    };

    recognition.onerror = () => {
      micBtn.innerHTML = `<i class="fa-solid fa-microphone"></i>`;
    };
  },

  /**
   * PDF Report Downloader
   */
  downloadPDFReport: function() {
    const element = document.getElementById('weather-report-capture');
    if (!element) return;

    const isDark = !document.body.classList.contains('light-mode');
    
    // Temporarily optimize styles for pdf rendering (ensuring good contrast on white sheets)
    const options = {
      margin: 10,
      filename: `CHOTA-Forecast-${this.currentData.location.name}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true,
        backgroundColor: isDark ? '#020617' : '#ffffff' 
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Trigger html2pdf execution
    html2pdf().set(options).from(element).save();
  },

  /**
   * Favorites drawer integrations
   */
  loadFavorites: function() {
    const favs = localStorage.getItem('chota-favorites');
    if (favs) {
      this.favorites = JSON.parse(favs);
    } else {
      // Default placeholder favorite
      this.favorites = ["Madanapalle", "Tirupati"];
    }
  },

  toggleCurrentCityFavorite: function() {
    if (!this.currentData) return;
    const name = this.currentData.location.name;
    const idx = this.favorites.indexOf(name);

    if (idx === -1) {
      this.favorites.push(name);
    } else {
      this.favorites.splice(idx, 1);
    }

    localStorage.setItem('chota-favorites', JSON.stringify(this.favorites));
    this.updateFavoriteButtonStatus();
    this.renderFavoritesDrawerList();
  },

  updateFavoriteButtonStatus: function() {
    const favBtn = document.getElementById('fav-current-toggle');
    if (!favBtn || !this.currentData) return;

    const isFav = this.favorites.includes(this.currentData.location.name);
    if (isFav) {
      favBtn.classList.add('active');
      favBtn.querySelector('i').className = 'fa-solid fa-heart';
    } else {
      favBtn.classList.remove('active');
      favBtn.querySelector('i').className = 'fa-regular fa-heart';
    }
  },

  renderFavoritesDrawerList: function() {
    const container = document.getElementById('favorites-list');
    if (!container) return;

    if (this.favorites.length === 0) {
      container.innerHTML = `<li style="text-align:center; padding:2rem; color:var(--text-muted);">${this.translations[this.activeLanguage].noFavs}</li>`;
      return;
    }

    container.innerHTML = '';
    this.favorites.forEach(city => {
      const li = document.createElement('li');
      li.className = 'favorite-item';
      
      li.innerHTML = `
        <span class="fav-city">${city}</span>
        <div style="display:flex; align-items:center; gap:0.8rem;">
          <button class="delete-fav" data-city="${city}"><i class="fa-solid fa-trash-can"></i></button>
        </div>
      `;

      li.addEventListener('click', (e) => {
        // Prevent trigger if clicking the delete icon
        if (e.target.closest('.delete-fav')) {
          e.stopPropagation();
          const targetCity = e.target.closest('.delete-fav').dataset.city;
          this.favorites = this.favorites.filter(c => c !== targetCity);
          localStorage.setItem('chota-favorites', JSON.stringify(this.favorites));
          this.renderFavoritesDrawerList();
          this.updateFavoriteButtonStatus();
          return;
        }
        this.loadWeather(city);
        document.getElementById('favorites-drawer').classList.remove('open');
      });

      container.appendChild(li);
    });
  },

  /**
   * Browser Geolocation Fetcher
   */
  fetchUserLocation: function() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          console.log(`[Geolocation] GPS coordinates acquired: ${lat}, ${lon}`);
          this.loadWeather(`${lat},${lon}`);
        },
        (err) => {
          console.warn('[Geolocation] Denied or error. Falling back to default Angallu.', err);
          this.loadWeather("Angallu, Madanapalle");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  },

  /**
   * Multilingual translation parser
   */
  setLanguage: function(lang) {
    this.activeLanguage = lang;
    const t = this.translations[lang];

    // Main text replacements
    document.getElementById('brand-tagline').innerText = t.tagline;
    document.getElementById('search-input').placeholder = t.searchPlaceholder;
    
    // Navigation labels
    document.querySelector('[data-lang-key="navHome"]').innerText = t.navHome;
    document.querySelector('[data-lang-key="navForecast"]').innerText = t.navForecast;
    document.querySelector('[data-lang-key="navMaps"]').innerText = t.navMaps;
    document.querySelector('[data-lang-key="navRadar"]').innerText = t.navRadar;
    document.querySelector('[data-lang-key="navAirQuality"]').innerText = t.navAirQuality;
    document.querySelector('[data-lang-key="navAbout"]').innerText = t.navAbout;
    document.querySelector('[data-lang-key="navContact"]').innerText = t.navContact;
    
    // Headers
    document.querySelector('[data-lang-key="hourlyForecast"]').innerText = t.hourlyForecast;
    document.querySelector('[data-lang-key="weeklyForecast"]').innerText = t.weeklyForecast;
    document.querySelector('[data-lang-key="highlightsTitle"]').innerText = t.highlightsTitle;
    document.querySelector('[data-lang-key="aqiTitle"]').innerText = t.aqiTitle;
    document.querySelector('[data-lang-key="aboutTitle"]').innerText = t.aboutTitle;
    document.querySelector('[data-lang-key="contactTitle"]').innerText = t.contactTitle;
    document.querySelector('[data-lang-key="downloadReport"]').innerText = t.downloadReport;
    document.querySelector('[data-lang-key="favTitle"]').innerText = t.favoritesTitle;

    // Refresh display
    if (this.currentData) {
      this.updateWeeklyForecast(this.currentData.forecast.forecastday);
      this.updateAirQuality(this.currentData.current.air_quality);
      this.updateAboutSection(this.currentData);
    }
  },

  startDigitalClock: function() {
    const clock = document.getElementById('digital-clock');
    const dateStr = document.getElementById('date-string');
    
    const update = () => {
      const now = new Date();
      clock.innerText = now.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
      dateStr.innerText = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    };

    update();
    setInterval(update, 1000);
  },

  /**
   * PWA Setup & prompts handling
   */
  setupPwaInstallation: function() {
    const installBanner = document.getElementById('pwa-banner');
    const installBtn = document.getElementById('pwa-btn-install');
    const closeBtn = document.getElementById('pwa-btn-close');

    window.addEventListener('beforeinstallprompt', (e) => {
      // Prevent browser default prompt
      e.preventDefault();
      this.deferredPrompt = e;
      
      // Show custom overlay banner
      if (installBanner) {
        installBanner.classList.add('show');
      }
    });

    if (installBtn) {
      installBtn.addEventListener('click', () => {
        if (this.deferredPrompt) {
          this.deferredPrompt.prompt();
          this.deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
              console.log('[PWA] User accepted installation prompt');
            }
            this.deferredPrompt = null;
            if (installBanner) installBanner.classList.remove('show');
          });
        }
      });
    }

    if (closeBtn && installBanner) {
      closeBtn.addEventListener('click', () => {
        installBanner.classList.remove('show');
      });
    }
  }
};

// Window Load Orchestration
window.addEventListener('load', () => {
  CHOTA_App.init();

  // Register PWA service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('[PWA] Service Worker Registered Successfully', reg.scope))
      .catch(err => console.warn('[PWA] Service Worker registration failed', err));
  }
});
