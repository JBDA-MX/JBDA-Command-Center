// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// always-run-in-app: false;
// icon-color: deep-blue; icon-glyph: layer-group;

/**
 * JBDA Command Center · Clima + Movilidad CDMX + Telecom Dual-SIM
 * ---------------------------------------------------------------------------------
 * v1.7 TOP 1 Edition (Small 2x2, Medium 4x2, Large 4x4, Extra Large 4x6):
 * - Medium (4x2): Nueva arquitectura panorámica de 2 filas de tarjetas:
 *   * Fila superior (2 columnas equilibradas):
 *     - Izquierda: Clima completo (Temp, Sensación, Máx/Mín, UV, AQI y pronóstico +2H).
 *     - Derecha: Movilidad CDMX con ambos vehículos visibles (Placa, Verificación, Estado)
 *       + regla CAMe del día.
 *   * Fila inferior (ancho completo):
 *     - Tarjeta Datos Móviles Dual-SIM a todo lo ancho con L1, L2, cuota diaria (GB/d),
 *       total libre y barra de progreso degradada, más pie de ventana con Agenda y Sync.
 * - Large (4x4): Escala tipográfica aumentada (+1.2pt en títulos y filas), anillos de
 *   38pt y paddings calibrados para llenar el 100% del alto sin ningún espacio vacío.
 * - Extra Large (4x6) y Small (2x2): Conservan su estructura optimizada de borde a borde.
 */

// ======================================================
// 1. CONFIGURACIÓN GLOBAL, RUTAS Y CATÁLOGO DE TEMAS
// ======================================================

const APP_CONFIG = {
  appName: "JBDA Command Center",
  hubSettingsFile: "jbda_command_center_settings.json",
  weatherSettingsFile: "cli_weather_settings_v19.json",
  weatherCacheFile: "cli_weather_cache_v19.json",
  weatherNotifyFile: "cli_weather_notify_state_v19.json",
  telecomSettingsFile: "monitor_movil_mx_settings.json",
  telecomNotifyFile: "monitor_movil_mx_notify_state.json",
  keychainPrefix: "MON_MOVIL_MX_",
  vehSettingsFile: "monitor_vehicular_cdmx_settings.json",
  vehAutosFile: "monitor_vehicular_cdmx_autos.json",
  vehContFile: "monitor_vehicular_cdmx_contingencia.json",
  vehNotifyFile: "monitor_vehicular_cdmx_notify_state.json",
  refreshIntervalMinutes: 30,
  minAutoSyncMinutes: 10
};

const CARRIERS = {
  att: { id: "att", name: "AT&T", shortName: "AT&T", portalURL: "https://miattweb.att.com.mx/", brandColor: "#009FDB" },
  telcel: { id: "telcel", name: "Telcel", shortName: "Telcel", portalURL: "https://www.mitelcel.com/mitelcel/login", brandColor: "#38BDF8" }
};

const ESTADOS_CAME_MAP = {
  "CDMX": { isCame: true, shortName: "CDMX" },
  "Estado de México": { isCame: true, shortName: "EdoMéx" },
  "Morelos": { isCame: true, shortName: "Morelos" },
  "Hidalgo": { isCame: true, shortName: "Hidalgo" },
  "Puebla": { isCame: true, shortName: "Puebla" },
  "Tlaxcala": { isCame: true, shortName: "Tlaxcala" },
  "Querétaro": { isCame: true, shortName: "Querétaro" },
  "Otro estado (Foráneo)": { isCame: false, shortName: "Foráneo" }
};

const THEMES = {
  macos: {
    name: "macOS Sequoia Dark",
    isLight: false,
    bgStart: "#16171A", bgEnd: "#1E2024", titleBarBg: "#26282E",
    cardBg: "#FFFFFF", cardAlpha: 0.055, border: "#FFFFFF", borderAlpha: 0.10,
    primary: "#0A84FF", danger: "#FF453A", warning: "#FF9F0A", success: "#30D158",
    accent2: "#BF5AF2", cyan: "#64D2FF",
    gradStops: ["#30D158", "#0A84FF", "#FF9F0A", "#FF453A"],
    textMain: "#F5F5F7", textSub: "#98989E", textMuted: "#636366", trackBg: "#2C2E35"
  },
  oled: {
    name: "OLED Puro",
    isLight: false,
    bgStart: "#000000", bgEnd: "#07090D", titleBarBg: "#12151E",
    cardBg: "#FFFFFF", cardAlpha: 0.055, border: "#FFFFFF", borderAlpha: 0.10,
    primary: "#00B4F0", danger: "#FF453A", warning: "#FFD60A", success: "#30D158",
    accent2: "#64D2FF", cyan: "#64D2FF",
    gradStops: ["#30D158", "#00B4F0", "#FFD60A", "#FF453A"],
    textMain: "#FFFFFF", textSub: "#A0AAB5", textMuted: "#5E6875", trackBg: "#1A1D24"
  },
  midnight: {
    name: "Azul Ejecutivo",
    isLight: false,
    bgStart: "#0B1622", bgEnd: "#132336", titleBarBg: "#172A40",
    cardBg: "#FFFFFF", cardAlpha: 0.06, border: "#FFFFFF", borderAlpha: 0.11,
    primary: "#38BDF8", danger: "#EF4444", warning: "#FBBF24", success: "#34D399",
    accent2: "#A78BFA", cyan: "#7DD3FC",
    gradStops: ["#34D399", "#38BDF8", "#FBBF24", "#EF4444"],
    textMain: "#FFFFFF", textSub: "#9FB3C8", textMuted: "#6B8299", trackBg: "#1E3349"
  },
  light: {
    name: "macOS Claro",
    isLight: true,
    bgStart: "#F5F5F7", bgEnd: "#EAEAEF", titleBarBg: "#E2E2E8",
    cardBg: "#FFFFFF", cardAlpha: 0.85, border: "#000000", borderAlpha: 0.08,
    primary: "#007AFF", danger: "#FF3B30", warning: "#FF9500", success: "#28CD41",
    accent2: "#AF52DE", cyan: "#007AFF",
    gradStops: ["#28CD41", "#007AFF", "#FF9500", "#FF3B30"],
    textMain: "#1D1D1F", textSub: "#6E6E73", textMuted: "#86868B", trackBg: "#D8D8DF"
  },
  emerald: {
    name: "Midnight Emerald",
    isLight: false,
    bgStart: "#061612", bgEnd: "#0C2922", titleBarBg: "#11382F",
    cardBg: "#FFFFFF", cardAlpha: 0.06, border: "#FFFFFF", borderAlpha: 0.10,
    primary: "#10B981", danger: "#F43F5E", warning: "#F59E0B", success: "#34D399",
    accent2: "#38BDF8", cyan: "#6EE7B7",
    gradStops: ["#34D399", "#10B981", "#F59E0B", "#F43F5E"],
    textMain: "#FFFFFF", textSub: "#A7D7C5", textMuted: "#5C8F7D", trackBg: "#153D33"
  },
  indigo: {
    name: "macOS Indigo",
    isLight: false,
    bgStart: "#131226", bgEnd: "#1D1B38", titleBarBg: "#262347",
    cardBg: "#FFFFFF", cardAlpha: 0.06, border: "#FFFFFF", borderAlpha: 0.11,
    primary: "#818CF8", danger: "#FB7185", warning: "#FBBF24", success: "#34D399",
    accent2: "#C084FC", cyan: "#67E8F9",
    gradStops: ["#34D399", "#818CF8", "#FBBF24", "#FB7185"],
    textMain: "#F8FAFC", textSub: "#A5B4FC", textMuted: "#6366F1", trackBg: "#28254D"
  }
};

const fm = FileManager.local();
const docsDir = fm.documentsDirectory();
const SYMBOL_CACHE = new Map();
const PILL_BAR_CACHE = new Map();
const RING_CACHE = new Map();

function pDocs(name) { return fm.joinPath(docsDir, name); }

function readJSON(path, fallback) {
  try {
    if (fm.fileExists(path)) return JSON.parse(fm.readString(path));
  } catch (e) {}
  return fallback;
}

function writeJSON(path, obj) {
  try { fm.writeString(path, JSON.stringify(obj, null, 2)); } catch (e) {}
}

function sleep(sec) { return new Promise(r => Timer.schedule(sec, false, r)); }

function getLocalDateKey(d = new Date()) {
  const dt = d instanceof Date ? d : new Date(d);
  if (isNaN(dt.getTime())) return new Date().toISOString().slice(0, 10);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

function minutesSince(iso) {
  if (!iso) return 9999;
  const d = new Date(iso);
  return isNaN(d.getTime()) ? 9999 : Math.floor((Date.now() - d.getTime()) / 60000);
}

function formatTimeShort(iso) {
  if (!iso) return "--:--";
  const d = new Date(iso);
  return isNaN(d.getTime()) ? "--:--" : d.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit", hour12: false });
}

function formatCleanDate(d = new Date()) {
  const days = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const months = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]}`;
}

function getDayNameShort(dateStr) {
  const days = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  const [y, m, d] = dateStr.split("-").map(Number);
  return days[new Date(y, m - 1, d).getDay()];
}

function tabularFont(size, weight = "regular") {
  if (weight === "bold") return Font.boldSystemFont(size);
  if (weight === "semibold") return Font.semiboldSystemFont(size);
  if (weight === "medium") return Font.mediumSystemFont(size);
  return Font.monospacedDigitSystemFont ? Font.monospacedDigitSystemFont(size) : Font.systemFont(size);
}

function getResponsiveWidth() {
  let screenW = 393;
  try {
    const sz = Device.screenSize();
    if (sz && sz.width > 0) screenW = Math.min(sz.width, sz.height);
  } catch (e) {}
  if (screenW >= 428) return 364;
  if (screenW >= 390) return 338;
  return 318;
}

// ======================================================
// 2. GESTIÓN DE CONFIGURACIÓN UNIFICADA
// ======================================================

function loadAllSettings() {
  const hub = readJSON(pDocs(APP_CONFIG.hubSettingsFile), {});
  const wSet = readJSON(pDocs(APP_CONFIG.weatherSettingsFile), {});
  const tSet = readJSON(pDocs(APP_CONFIG.telecomSettingsFile), {});
  const vSet = readJSON(pDocs(APP_CONFIG.vehSettingsFile), {});

  const rawParam = (args.widgetParameter || "").trim().toLowerCase();
  let themeKey = hub.theme || wSet.theme || tSet.theme || vSet.theme || "macos";
  if (rawParam) {
    for (const part of rawParam.split(/[;,|]+/)) {
      const k = part.trim().replace(/^(tema|theme)=/, "");
      if (THEMES[k]) themeKey = k;
    }
  }
  if (!THEMES[themeKey]) themeKey = "macos";

  return {
    themeKey,
    theme: THEMES[themeKey],
    weather: {
      useGPS: wSet.useGPS !== false,
      manualCity: wSet.manualCity || "Ciudad de México",
      manualLat: Number.isFinite(Number(wSet.manualLat)) ? Number(wSet.manualLat) : 19.43,
      manualLon: Number.isFinite(Number(wSet.manualLon)) ? Number(wSet.manualLon) : -99.13,
      notificationsEnabled: wSet.notificationsEnabled !== false,
      dailyBriefingsEnabled: wSet.dailyBriefingsEnabled !== false
    },
    telecom: {
      lineCount: tSet.lineCount === 2 ? 2 : 1,
      carriers: tSet.carriers || { 1: "att", 2: "att" },
      aliases: tSet.aliases || { 1: "Personal", 2: "Trabajo" },
      notificationsEnabled: tSet.notificationsEnabled !== false
    },
    vehicular: {
      notificationsEnabled: vSet.notificationsEnabled !== false
    }
  };
}

function persistSettings(cfg) {
  writeJSON(pDocs(APP_CONFIG.hubSettingsFile), { theme: cfg.themeKey });
  writeJSON(pDocs(APP_CONFIG.weatherSettingsFile), { ...cfg.weather, theme: cfg.themeKey });
  const oldT = readJSON(pDocs(APP_CONFIG.telecomSettingsFile), {});
  writeJSON(pDocs(APP_CONFIG.telecomSettingsFile), { ...oldT, ...cfg.telecom, configured: true, theme: cfg.themeKey });
  writeJSON(pDocs(APP_CONFIG.vehSettingsFile), { ...cfg.vehicular, theme: cfg.themeKey, showWeather: true });
}

// ======================================================
// 3. MÓDULO A: CLIMA, AQI, FASE LUNAR, CALENDARIO Y BRIEFINGS
// ======================================================

function getMoonPhaseInfo(dateObj = new Date()) {
  const synodic = 29.53058867;
  const knownNew = new Date(Date.UTC(2000, 0, 6, 18, 14, 0));
  const phase = (((dateObj.getTime() - knownNew.getTime()) / 86400000) % synodic + synodic) % synodic;
  const age = phase / synodic;
  if (age < 0.0625 || age >= 0.9375) return { short: "Nueva", symbol: "moonphase.new.moon" };
  if (age < 0.1875) return { short: "Crec.", symbol: "moonphase.waxing.crescent" };
  if (age < 0.3125) return { short: "C.Crec", symbol: "moonphase.first.quarter" };
  if (age < 0.4375) return { short: "G.Crec", symbol: "moonphase.waxing.gibbous" };
  if (age < 0.5625) return { short: "Llena", symbol: "moonphase.full.moon" };
  if (age < 0.6875) return { short: "G.Meng", symbol: "moonphase.waning.gibbous" };
  if (age < 0.8125) return { short: "C.Meng", symbol: "moonphase.last.quarter" };
  return { short: "Meng.", symbol: "moonphase.waning.crescent" };
}

function getWeatherDesc(code) {
  if (code === 0) return "Despejado";
  if (code <= 3) return "Nublado";
  if (code <= 48) return "Niebla";
  if (code <= 67) return "Lluvia";
  if (code <= 77) return "Nieve";
  if (code <= 82) return "Chubascos";
  if (code >= 95) return "Tormenta";
  return "Variable";
}

function getWeatherSFSymbol(code, isDay = 1) {
  if (code === 0) return isDay ? "sun.max.fill" : "moon.stars.fill";
  if (code === 1 || code === 2) return isDay ? "cloud.sun.fill" : "cloud.moon.fill";
  if (code === 3) return "cloud.fill";
  if (code <= 48) return "cloud.fog.fill";
  if (code <= 67) return "cloud.rain.fill";
  if (code <= 77) return "snowflake";
  if (code <= 82) return "cloud.heavyrain.fill";
  if (code >= 95) return "cloud.bolt.rain.fill";
  return "cloud.fill";
}

function findCurrentHourlyIndex(times) {
  if (!Array.isArray(times) || times.length === 0) return 0;
  const now = new Date();
  const pad = n => String(n).padStart(2, "0");
  const prefix = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}`;
  const idx = times.findIndex(t => String(t).startsWith(prefix));
  return idx >= 0 ? idx : 0;
}

function buildSegmentSummary(w, dateKey, startHour, endHour) {
  if (!w || !w.hourly) return null;
  let temps = [], maxRain = 0, rainTime = "", maxUV = 0, repCode = 0;
  for (let i = 0; i < w.hourly.time.length; i++) {
    const tStr = w.hourly.time[i];
    if (!tStr.startsWith(dateKey)) continue;
    const h = Number(tStr.split("T")[1].split(":")[0]);
    if (h >= startHour && h <= endHour) {
      temps.push(w.hourly.temperature_2m[i]);
      const r = w.hourly.precipitation_probability[i] || 0;
      if (r > maxRain) { maxRain = r; rainTime = tStr.split("T")[1]; }
      const u = (w.hourly.uv_index && w.hourly.uv_index[i]) || 0;
      if (u > maxUV) maxUV = u;
      if (h === Math.floor((startHour + endHour) / 2)) repCode = (w.hourly.weather_code && w.hourly.weather_code[i]) || 0;
    }
  }
  if (temps.length === 0) return null;
  return {
    minT: Math.round(Math.min(...temps)),
    maxT: Math.round(Math.max(...temps)),
    maxRain,
    rainTime,
    maxUV: Math.round(maxUV),
    desc: getWeatherDesc(repCode),
    code: repCode
  };
}

function generateWeatherAdvice(data) {
  if (!data || !data.weather) return { level: "ok", short: "Sin telemetría", full: "Sin conexión meteorológica" };
  const w = data.weather;
  const curTemp = w.current.temperature_2m;
  const maxTemp = w.daily.temperature_2m_max[0];
  const minTemp = w.daily.temperature_2m_min[0];
  const wCode = w.current.weather_code;
  const baseIdx = findCurrentHourlyIndex(w.hourly.time);

  let next12Rain = 0, rainHour = "", maxUV = 0;
  for (let i = 0; i < 12; i++) {
    const idx = baseIdx + i;
    if (idx < w.hourly.precipitation_probability.length) {
      const p = w.hourly.precipitation_probability[idx] || 0;
      if (p > next12Rain) { next12Rain = p; rainHour = w.hourly.time[idx].split("T")[1]; }
      const u = (w.hourly.uv_index && w.hourly.uv_index[idx]) || 0;
      if (u > maxUV) maxUV = u;
    }
  }

  if (wCode >= 95) return { level: "danger", short: "Tormenta eléctrica activa", full: "Tormenta eléctrica activa · Evita zonas abiertas" };
  if (next12Rain >= 75) return { level: "danger", short: `Lluvia fuerte ${next12Rain}% (${rainHour})`, full: `Lluvia intensa ${next12Rain}% a las ${rainHour} · Lleva impermeable` };
  if (curTemp >= 34) return { level: "danger", short: `Calor extremo (${Math.round(curTemp)}°C)`, full: `Calor extremo (${Math.round(curTemp)}°C) · Hidrátate` };
  if (curTemp <= 7) return { level: "danger", short: `Frío intenso (${Math.round(curTemp)}°C)`, full: `Frío intenso (${Math.round(curTemp)}°C) · Usa abrigo térmico` };
  if (maxUV >= 10) return { level: "danger", short: `UV Extremo (${Math.round(maxUV)}) · Protégete`, full: `Radiación UV extrema (${Math.round(maxUV)}) · Protección solar` };
  if (data.aqi && data.aqi > 110) return { level: "warn", short: `Aire malo (AQI ${data.aqi})`, full: `Calidad del aire baja (AQI ${data.aqi}) · Modera exterior` };
  if (next12Rain >= 45) return { level: "warn", short: `Lluvia ${next12Rain}% cerca de ${rainHour}`, full: `Probabilidad de lluvia ${next12Rain}% (${rainHour}) · Paraguas` };
  if (maxUV >= 7) return { level: "warn", short: `UV alto (${Math.round(maxUV)}) · Usa bloqueador`, full: `Radiación UV alta (${Math.round(maxUV)}) · Usa bloqueador` };
  if ((maxTemp - minTemp) >= 12 && new Date().getHours() < 18) return { level: "warn", short: `Baja a ${Math.round(minTemp)}°C por la noche`, full: `Refrescará a ${Math.round(minTemp)}°C por la noche · Suéter` };
  return { level: "ok", short: "Condiciones estables y aire limpio", full: "Condiciones estables, cielo limpio y aire favorable" };
}

async function fetchWeatherModule(forceNetwork, wCfg) {
  const cPath = pDocs(APP_CONFIG.weatherCacheFile);
  const cached = readJSON(cPath, null);
  if (!forceNetwork && cached && minutesSince(cached.updatedAt) < APP_CONFIG.minAutoSyncMinutes) {
    return cached;
  }

  let lat = cached ? Number(cached.lat) : wCfg.manualLat;
  let lon = cached ? Number(cached.lon) : wCfg.manualLon;
  let city = cached ? cached.city : wCfg.manualCity;
  let country = cached ? cached.country : "MX";
  let gpsActiveOk = false;

  if (wCfg.useGPS) {
    try {
      Location.setAccuracyToThreeKilometers();
      const loc = await Location.current();
      const nLat = Number(loc.latitude.toFixed(2));
      const nLon = Number(loc.longitude.toFixed(2));
      const moved = !lat || Math.abs(lat - nLat) > 0.03 || Math.abs(lon - nLon) > 0.03;
      lat = nLat; lon = nLon;
      gpsActiveOk = true;
      if (moved || !city) {
        const geo = await Location.reverseGeocode(loc.latitude, loc.longitude).catch(() => null);
        if (geo && geo[0]) {
          city = geo[0].locality || geo[0].subAdministrativeArea || geo[0].administrativeArea || city;
          country = geo[0].isoCountryCode || country;
        }
      }
    } catch (e) {
      gpsActiveOk = false;
    }
  } else {
    lat = wCfg.manualLat; lon = wCfg.manualLon; city = wCfg.manualCity;
  }

  try {
    const wUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,surface_pressure,weather_code,wind_speed_10m,is_day&hourly=temperature_2m,precipitation_probability,uv_index,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=auto&forecast_days=4`;
    const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,pm2_5`;

    const wReq = new Request(wUrl); wReq.timeoutInterval = 7;
    const aReq = new Request(aqiUrl); aReq.timeoutInterval = 5;

    const [weather, aqiRes] = await Promise.all([wReq.loadJSON(), aReq.loadJSON().catch(() => null)]);
    const aqi = aqiRes?.current?.us_aqi !== undefined ? Math.round(aqiRes.current.us_aqi) : (cached?.aqi ?? null);
    const pm25 = aqiRes?.current?.pm2_5 !== undefined ? Math.round(aqiRes.current.pm2_5) : (cached?.pm25 ?? null);

    const payload = {
      lat, lon, city: city || "CDMX", country, aqi, pm25,
      gpsFallback: wCfg.useGPS && !gpsActiveOk,
      weather, updatedAt: new Date().toISOString()
    };
    writeJSON(cPath, payload);
    return payload;
  } catch (e) {
    return cached;
  }
}

async function getNextCalendarEvent() {
  try {
    const events = await CalendarEvent.today();
    const now = new Date();
    const up = events.filter(e => !e.isAllDay && e.endDate > now);
    if (up.length > 0) {
      const pad = n => String(n).padStart(2, "0");
      return `${pad(up[0].startDate.getHours())}:${pad(up[0].startDate.getMinutes())} ${up[0].title}`;
    }
    const allDay = events.filter(e => e.isAllDay);
    return allDay.length > 0 ? allDay[0].title : "Agenda libre hoy";
  } catch (e) {
    return "Agenda libre hoy";
  }
}

// ======================================================
// 4. MÓDULO B: MOVILIDAD CDMX / CAME Y VERIFICACIÓN
// ======================================================

function getDigitSchedule(digit) {
  const map = {
    5: { engomado: "Amarillo", hex: "#FACC15", dia: "Lunes",     diaShort: "Lun", diaNum: 1, m1: [1, 2],  m2: [7, 8],   b1Txt: "Ene-Feb", b2Txt: "Jul-Ago" },
    6: { engomado: "Amarillo", hex: "#FACC15", dia: "Lunes",     diaShort: "Lun", diaNum: 1, m1: [1, 2],  m2: [7, 8],   b1Txt: "Ene-Feb", b2Txt: "Jul-Ago" },
    7: { engomado: "Rosa",     hex: "#F472B6", dia: "Martes",    diaShort: "Mar", diaNum: 2, m1: [2, 3],  m2: [8, 9],   b1Txt: "Feb-Mar", b2Txt: "Ago-Sep" },
    8: { engomado: "Rosa",     hex: "#F472B6", dia: "Martes",    diaShort: "Mar", diaNum: 2, m1: [2, 3],  m2: [8, 9],   b1Txt: "Feb-Mar", b2Txt: "Ago-Sep" },
    3: { engomado: "Rojo",     hex: "#EF4444", dia: "Miércoles", diaShort: "Mié", diaNum: 3, m1: [3, 4],  m2: [9, 10],  b1Txt: "Mar-Abr", b2Txt: "Sep-Oct" },
    4: { engomado: "Rojo",     hex: "#EF4444", dia: "Miércoles", diaShort: "Mié", diaNum: 3, m1: [3, 4],  m2: [9, 10],  b1Txt: "Mar-Abr", b2Txt: "Sep-Oct" },
    1: { engomado: "Verde",    hex: "#22C55E", dia: "Jueves",    diaShort: "Jue", diaNum: 4, m1: [4, 5],  m2: [10, 11], b1Txt: "Abr-May", b2Txt: "Oct-Nov" },
    2: { engomado: "Verde",    hex: "#22C55E", dia: "Jueves",    diaShort: "Jue", diaNum: 4, m1: [4, 5],  m2: [10, 11], b1Txt: "Abr-May", b2Txt: "Oct-Nov" },
    9: { engomado: "Azul",     hex: "#3B82F6", dia: "Viernes",   diaShort: "Vie", diaNum: 5, m1: [5, 6],  m2: [11, 12], b1Txt: "May-Jun", b2Txt: "Nov-Dic" },
    0: { engomado: "Azul",     hex: "#3B82F6", dia: "Viernes",   diaShort: "Vie", diaNum: 5, m1: [5, 6],  m2: [11, 12], b1Txt: "May-Jun", b2Txt: "Nov-Dic" }
  };
  return map[digit] || map[0];
}

function getNthWeekdayOfMonth(y, mIdx, weekday, nth) {
  const first = new Date(y, mIdx, 1).getDay();
  return 1 + ((weekday - first + 7) % 7) + (nth - 1) * 7;
}

function getMexicanHolidayInfo(d) {
  const y = d.getFullYear(), m = d.getMonth(), day = d.getDate();
  if (m === 0 && day === 1) return { isHoliday: true, name: "Año Nuevo" };
  if (m === 4 && day === 1) return { isHoliday: true, name: "Día del Trabajo" };
  if (m === 8 && day === 16) return { isHoliday: true, name: "Independencia" };
  if (m === 11 && day === 25) return { isHoliday: true, name: "Navidad" };
  if (m === 1 && day === getNthWeekdayOfMonth(y, 1, 1, 1)) return { isHoliday: true, name: "Constitución" };
  if (m === 2 && day === getNthWeekdayOfMonth(y, 2, 1, 3)) return { isHoliday: true, name: "Natalicio B. Juárez" };
  if (m === 10 && day === getNthWeekdayOfMonth(y, 10, 1, 3)) return { isHoliday: true, name: "Revolución" };
  return { isHoliday: false, name: null };
}

function getCameRuleForDate(d = new Date()) {
  const hol = getMexicanHolidayInfo(d);
  if (hol.isHoliday) return { title: `Festivo · ${hol.name}`, short: `Festivo (${hol.name})`, tintHex: "#30D158" };
  const map = {
    0: { title: "Dom · Circulan todos", short: "Dom: Libre", tintHex: null },
    1: { title: "Lun · Engomado Amarillo", short: "Lun: Amarillo (5 y 6)", tintHex: "#FACC15" },
    2: { title: "Mar · Engomado Rosa", short: "Mar: Rosa (7 y 8)", tintHex: "#F472B6" },
    3: { title: "Mié · Engomado Rojo", short: "Mié: Rojo (3 y 4)", tintHex: "#EF4444" },
    4: { title: "Jue · Engomado Verde", short: "Jue: Verde (1 y 2)", tintHex: "#22C55E" },
    5: { title: "Vie · Engomado Azul", short: "Vie: Azul (9 y 0)", tintHex: "#3B82F6" },
    6: (() => {
      const sat = Math.ceil(d.getDate() / 7);
      if (sat === 5) return { title: "5º Sáb · H-1 circula", short: "5º Sáb: H-2 y For.", tintHex: null };
      return sat % 2 === 1
        ? { title: `${sat}º Sáb · H-1 impar`, short: `${sat}º Sáb: Impar`, tintHex: null }
        : { title: `${sat}º Sáb · H-1 par`, short: `${sat}º Sáb: Par`, tintHex: null };
    })()
  };
  return map[d.getDay()];
}

function evaluateVerification(vehicle, schedule, estadoMeta) {
  const holo = vehicle.holograma || "Sin holograma";
  if (vehicle.tipo === "Eléctrico (EV)" || holo === "Exento") {
    return { status: "green", colorHex: "#30D158", compactLabel: "Exento", shortLabel: "Exento de verificación", isDueNow: false };
  }
  if (holo === "00") {
    return { status: "green", colorHex: "#30D158", compactLabel: "Holograma 00", shortLabel: "Exento (Holograma 00)", isDueNow: false };
  }
  if (!estadoMeta.isCame && holo !== "0") {
    return { status: "neutral", colorHex: "#94A3B8", compactLabel: "Foráneo", shortLabel: "Calendario de su estado", isDueNow: false };
  }

  const now = new Date();
  const year = now.getFullYear(), month = now.getMonth() + 1, day = now.getDate();
  const isFirstHalf = month <= 6;
  const bim = isFirstHalf ? schedule.m1 : schedule.m2;
  const bimTxt = isFirstHalf ? schedule.b1Txt : schedule.b2Txt;
  const periodKey = `${year}-${isFirstHalf ? "1" : "2"}`;
  const isDone = vehicle.verifiedPeriod === periodKey;

  const daysTo = targetDate => Math.max(0, Math.round((targetDate - new Date(year, month - 1, day)) / 86400000));

  if (month < bim[0]) {
    const dLeft = daysTo(new Date(year, bim[1], 0));
    return { status: "green", colorHex: "#30D158", compactLabel: `Próx: ${bimTxt} (${dLeft}d)`, shortLabel: `Próx: ${bimTxt} · Faltan ${dLeft}d`, isDueNow: false };
  }

  if (month === bim[0] || month === bim[1]) {
    if (isDone) {
      const nextY = isFirstHalf ? year : year + 1;
      const nextBimTxt = isFirstHalf ? schedule.b2Txt : schedule.b1Txt;
      const nextMEnd = isFirstHalf ? schedule.m2[1] : schedule.m1[1];
      const dNext = daysTo(new Date(nextY, nextMEnd, 0));
      return { status: "green", colorHex: "#30D158", compactLabel: `Próx: ${nextBimTxt} (${dNext}d)`, shortLabel: `Verificado · Próx: ${nextBimTxt} (${dNext}d)`, isDueNow: false, verifiedCompleted: true };
    }
    const dLeft = daysTo(new Date(year, bim[1], 0));
    if (month === bim[1] && dLeft <= 10) {
      return { status: "red", colorHex: "#FF453A", compactLabel: `Cierra en ${dLeft}d`, shortLabel: `¡Cierra en ${dLeft}d! (${bimTxt})`, isDueNow: true, daysLeft: dLeft };
    }
    return { status: "yellow", colorHex: "#FF9F0A", compactLabel: `En tiempo (${dLeft}d)`, shortLabel: `En tiempo (${bimTxt}) · Quedan ${dLeft}d`, isDueNow: true, daysLeft: dLeft };
  }

  if (month > bim[1] && !isDone) {
    return { status: "red", colorHex: "#FF453A", compactLabel: `Pendiente (${bimTxt})`, shortLabel: `Pendiente / Vencida (${bimTxt})`, isDueNow: true, daysLeft: 0 };
  }

  const nextY = year + 1;
  const dNext = daysTo(new Date(nextY, schedule.m1[1], 0));
  return { status: "green", colorHex: "#30D158", compactLabel: `Próx: ${schedule.b1Txt} (${dNext}d)`, shortLabel: `Próx: ${schedule.b1Txt} ${nextY} · Faltan ${dNext}d`, isDueNow: false };
}

function evaluateVehicle(vehicle, contingency, refDate = new Date(), applyHourWindow = true) {
  const dow = refDate.getDay(), hour = refDate.getHours();
  const digits = String(vehicle.placa || "").replace(/\D/g, "");
  const digit = digits.length > 0 ? parseInt(digits.slice(-1), 10) : 0;
  const endingLabel = digits.length > 0 ? `•${digits.slice(-1)}` : "•?";
  const schedule = getDigitSchedule(digit);
  const isEven = digit % 2 === 0;
  const holo = vehicle.holograma || "Sin holograma";
  const estadoMeta = ESTADOS_CAME_MAP[vehicle.estado] || { isCame: false, shortName: "Foráneo" };
  const isExempt = vehicle.tipo === "Eléctrico (EV)" || holo === "Exento";
  const holiday = getMexicanHolidayInfo(refDate);

  let restrictedNormal = false, endHour = 22, ruleShort = "";
  if (isExempt) {
    ruleShort = "Exento de Hoy No Circula";
  } else if (holo === "00" || holo === "0") {
    ruleShort = `Solo Fase I descansa ${schedule.dia}`;
  } else if (!estadoMeta.isCame) {
    ruleShort = `L-V 5–11h, ${schedule.diaShort} y Sáb`;
    if (dow === schedule.diaNum || dow === 6) { restrictedNormal = true; endHour = 22; }
    else if (dow >= 1 && dow <= 5) { restrictedNormal = true; endHour = 11; }
  } else if (holo === "1") {
    const sab = isEven ? "2º/4º Sáb" : "1º/3º Sáb";
    ruleShort = `${schedule.diaShort} y ${sab} (5–22h)`;
    if (dow === schedule.diaNum) restrictedNormal = true;
    if (dow === 6) {
      const satOrd = Math.ceil(refDate.getDate() / 7);
      if ((isEven && (satOrd === 2 || satOrd === 4)) || (!isEven && (satOrd === 1 || satOrd === 3))) restrictedNormal = true;
    }
  } else {
    ruleShort = `${schedule.diaShort} y Sábados (5–22h)`;
    if (dow === schedule.diaNum || dow === 6) restrictedNormal = true;
  }

  if (holiday.isHoliday) restrictedNormal = false;

  let affectedCont = false;
  if (contingency && contingency.active && !isExempt) {
    if (holo === "00" || holo === "0") affectedCont = (dow === schedule.diaNum);
    else affectedCont = true;
    if (affectedCont) endHour = 22;
  }

  const dayRestricted = (contingency && contingency.active) ? affectedCont : restrictedNormal;
  const inHours = applyHourWindow ? (dayRestricted && hour >= 5 && hour < endHour) : dayRestricted;
  const circulates = !inHours;

  let pillText = "CIRCULA";
  if (!circulates && applyHourWindow) {
    const endTarget = new Date(refDate.getFullYear(), refDate.getMonth(), refDate.getDate(), endHour, 0, 0);
    const mins = Math.max(1, Math.ceil((endTarget - refDate) / 60000));
    const h = Math.floor(mins / 60), m = mins % 60;
    pillText = `NO CIRCULA · Libre ${h > 0 ? h + "h " : ""}${m}m`;
  } else if (!circulates) {
    pillText = "NO CIRCULA";
  } else if (dayRestricted) {
    pillText = "CIRCULA (LIBRE)";
  } else if (holiday.isHoliday && !(contingency && contingency.active)) {
    pillText = "CIRCULA · FESTIVO";
  }

  const verification = evaluateVerification(vehicle, schedule, estadoMeta);
  const priorityScore = !circulates ? 1 : (verification.status === "red" ? 2 : (verification.status === "yellow" ? 3 : 10));

  return {
    ...vehicle,
    apodo: vehicle.apodo || "Auto",
    placa: vehicle.placa || "",
    holograma: holo,
    estadoMeta,
    digit,
    endingLabel,
    schedule,
    ruleShort,
    dayRestricted,
    affectedCont,
    circulates,
    pillText,
    verification,
    priorityScore
  };
}

async function fetchContingencyModule(forceNetwork) {
  const cPath = pDocs(APP_CONFIG.vehContFile);
  const cached = readJSON(cPath, { active: false, phase: null, summary: "Sin contingencia", checkedAt: null });
  if (!forceNetwork && cached.checkedAt && minutesSince(cached.checkedAt) < APP_CONFIG.minAutoSyncMinutes) {
    return cached;
  }
  try {
    const req = new Request("https://www.gob.mx/comisionambiental");
    req.timeoutInterval = 6;
    req.headers = { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15" };
    const html = await req.loadString();
    const clean = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").toLowerCase().slice(0, 35000);

    const findPos = pats => pats.reduce((acc, p) => { const i = clean.indexOf(p); return (i !== -1 && (acc === -1 || i < acc)) ? i : acc; }, -1);
    const idxAct = findPos(["se activa la fase i", "se activa la fase ii", "se activa contingencia ambiental", "continúa la fase i", "continua la fase i", "se mantiene la fase i", "doble hoy no circula"]);
    const idxSus = findPos(["se suspende la contingencia", "suspensión de la contingencia", "suspension de la contingencia"]);

    const active = idxAct !== -1 && (idxSus === -1 || idxAct < idxSus);
    const phase = active ? (clean.includes("fase ii") ? "Fase II" : "Fase I") : null;
    const res = { active, phase, summary: active ? `Contingencia ${phase} ACTIVA` : "Sin contingencia", checkedAt: new Date().toISOString() };
    writeJSON(cPath, res);
    return res;
  } catch (e) {
    return cached;
  }
}

// ======================================================
// 5. MÓDULO C: TELECOM DUAL-SIM (CACHE-FIRST + WEBVIEW AISLADO)
// ======================================================

function getTelecomCachePath(idx) { return pDocs(`monitor_movil_mx_cache_line_${idx}.json`); }

function readTelecomLine(idx) {
  const d = readJSON(getTelecomCachePath(idx), null);
  return (d && Number.isFinite(Number(d.totalGB)) && Number.isFinite(Number(d.availableGB))) ? d : null;
}

function getLineCreds(idx) {
  const u = `${APP_CONFIG.keychainPrefix}L${idx}_USER`, p = `${APP_CONFIG.keychainPrefix}L${idx}_PASS`;
  return (Keychain.contains(u) && Keychain.contains(p)) ? { username: Keychain.get(u), password: Keychain.get(p) } : null;
}

function computeTelecomStats(data) {
  const daysLeft = data.daysLeft !== null && data.daysLeft !== undefined ? Math.max(1, Number(data.daysLeft)) : null;
  const avail = Number(data.availableGB) || 0;
  const used = Number(data.consumedGB) || 0;
  const total = Number(data.totalGB) || 1;
  const pctUsed = Math.min(100, Math.max(0, Number(data.percentUsed) || ((used / total) * 100)));
  const dailyQuota = daysLeft ? avail / daysLeft : null;
  const statusColor = pctUsed >= 85 ? "#FF453A" : (pctUsed >= 65 ? "#FF9F0A" : "#30D158");
  return { avail, used, total, pctUsed, daysLeft: data.daysLeft, dailyQuota, statusColor };
}

async function syncTelecomLines(onlyLine = null) {
  const cfg = loadAllSettings().telecom;
  const count = cfg.lineCount === 2 ? 2 : 1;
  const indices = onlyLine ? [onlyLine] : (count === 2 ? [1, 2] : [1]);
  const results = {};

  for (const idx of indices) {
    if (idx > count) continue;
    const creds = getLineCreds(idx);
    if (!creds) { results[idx] = { _error: "Sin credenciales" }; continue; }
    const carrierId = cfg.carriers[idx] || "att";
    const carrier = CARRIERS[carrierId] || CARRIERS.att;
    const alias = cfg.aliases[idx] || `Línea ${idx}`;

    try {
      const wv = new WebView();
      await wv.loadURL(carrier.portalURL);
      await sleep(1.0);

      if (count === 2) {
        await wv.evaluateJavaScript(`try{localStorage.clear();sessionStorage.clear();}catch(e){}`);
        await wv.loadURL(carrier.portalURL);
        await sleep(0.9);
      }

      const startLogin = Date.now();
      while (Date.now() - startLogin < 14000) {
        const hasForm = await wv.evaluateJavaScript(`(() => {
          const p = document.querySelector('input[type="password"]');
          return !!(p && p.offsetParent !== null);
        })();`);
        if (hasForm) break;
        await sleep(0.6);
      }

      const uJSON = JSON.stringify(creds.username), pJSON = JSON.stringify(creds.password);
      await wv.evaluateJavaScript(`(() => {
        const vis = el => el.offsetParent !== null;
        const inputs = Array.from(document.querySelectorAll("input")).filter(vis);
        const pass = inputs.find(el => el.type === "password");
        const user = inputs.find(el => el.type !== "password" && el.type !== "hidden" && el.type !== "submit");
        if (!user || !pass) return;
        const setV = (el, v) => {
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(el, v);
          el.dispatchEvent(new Event("input", { bubbles: true }));
          el.dispatchEvent(new Event("change", { bubbles: true }));
        };
        setV(user, ${uJSON}); setV(pass, ${pJSON});
        const btn = Array.from(document.querySelectorAll('button, input[type="submit"]')).filter(vis).find(b => /ingresar|iniciar|entrar|acceder|login/i.test(b.innerText || b.value || ""));
        if (btn) btn.click(); else if (pass.form) pass.form.submit();
      })();`);

      let rawText = "";
      const startDash = Date.now();
      while (Date.now() - startDash < 40000) {
        const snap = await wv.evaluateJavaScript(`(() => {
          const txt = document.body ? document.body.innerText : "";
          const norm = txt.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
          const ok = /[\d.,]+\s*(?:gb|mb)\s*(?:disponible|restante)/i.test(norm) || /has?\s+consumido\s+[\d.,]+\s*(?:gb|mb)/i.test(norm);
          return { ok, txt: txt.slice(0, 22000) };
        })();`);
        if (snap && snap.ok) { rawText = snap.txt; break; }
        await sleep(1.2);
      }

      if (!rawText) throw new Error(`Tiempo agotado en ${carrier.name}`);

      const toGB = (n, u) => (String(u).toUpperCase() === "MB" ? parseFloat(n.replace(",", ".")) / 1024 : parseFloat(n.replace(",", ".")));
      let consumedGB = null, totalGB = null, availableGB = null, daysLeft = null;

      const mCons = rawText.match(/has?\s+consumido\s+([\d.,]+)\s*(GB|MB)\s+de\s+([\d.,]+)\s*(GB|MB)/i);
      if (mCons) { consumedGB = toGB(mCons[1], mCons[2]); totalGB = toGB(mCons[3], mCons[4]); }
      const mAvail = rawText.match(/([\d.,]+)\s*(GB|MB)\s*(?:disponibles?|restantes?)/i) || rawText.match(/(?:disponibles?|restantes?)\s*:?\s*([\d.,]+)\s*(GB|MB)/i);
      if (mAvail) availableGB = toGB(mAvail[1], mAvail[2]);
      if (totalGB === null) {
        const mTot = rawText.match(/(?:total\s+saldo\s+internet|total|incluidos)\s*:?\s*([\d.,]+)\s*(GB|MB)/i);
        if (mTot) totalGB = toGB(mTot[1], mTot[2]);
      }
      if (availableGB === null && totalGB !== null && consumedGB !== null) availableGB = Math.max(0, totalGB - consumedGB);
      if (consumedGB === null && totalGB !== null && availableGB !== null) consumedGB = Math.max(0, totalGB - availableGB);
      if (totalGB === null && availableGB !== null && consumedGB !== null) totalGB = Number((availableGB + consumedGB).toFixed(2));

      const mDays = rawText.match(/(?:restan|quedan|faltan|corte|vigencia)\s*:?\s*(\d+)\s*d[ií]as?/i) || rawText.match(/(\d+)\s*d[ií]as?\s*(?:restantes|para|de)/i);
      if (mDays) daysLeft = parseInt(mDays[1], 10);

      if (!Number.isFinite(availableGB) || !Number.isFinite(totalGB) || totalGB <= 0) {
        throw new Error("No se pudieron leer los GB");
      }

      const payload = {
        success: true, carrier: carrierId, lineIndex: idx, alias, phoneNumber: creds.username,
        totalGB, consumedGB, availableGB,
        percentUsed: Math.min(100, Math.max(0, (consumedGB / totalGB) * 100)),
        daysLeft, updatedAt: new Date().toISOString()
      };
      writeJSON(getTelecomCachePath(idx), payload);
      results[idx] = payload;
    } catch (err) {
      results[idx] = { _error: err.message || String(err) };
    }
  }
  return results;
}

// ======================================================
// 6. MOTOR UNIFICADO DE NOTIFICACIONES Y BRIEFINGS (3 MÓDULOS)
// ======================================================

async function evaluateAllSmartNotifications(state) {
  const { cfg, weatherData, contingency, vehicles, line1, line2 } = state;
  const now = new Date();
  const todayKey = getLocalDateKey(now);

  if (weatherData && weatherData.weather) {
    const wNotifyPath = pDocs(APP_CONFIG.weatherNotifyFile);
    const wState = readJSON(wNotifyPath, {});
    let changed = false;

    for (const k of Object.keys(wState)) {
      if (!k.includes(todayKey)) { delete wState[k]; changed = true; }
    }

    if (cfg.weather.notificationsEnabled) {
      const advice = generateWeatherAdvice(weatherData);
      if (advice.level === "danger") {
        const dKey = `DANGER_${todayKey}_${advice.short}`;
        if (!wState[dKey]) {
          try {
            const n = new Notification();
            n.title = `🚨 Clima · ${weatherData.city}`;
            n.body = advice.full;
            n.sound = "default";
            await n.schedule();
            wState[dKey] = true; changed = true;
          } catch (e) {}
        }
      }
    }

    if (cfg.weather.dailyBriefingsEnabled) {
      const w = weatherData.weather;
      const briefings = [
        {
          id: "MORNING", hour: 7, minute: 30, range: [7, 12],
          buildText: seg => {
            const tip = seg.maxRain >= 45
              ? `Lluvia ${seg.maxRain}% cerca de ${seg.rainTime}, lleva paraguas.`
              : (seg.minT <= 13 ? "Mañana fresca, sal con chamarra ligera." : "Sin lluvia prevista en la mañana.");
            return {
              title: `🌅 Inicio del día · ${weatherData.city} (${seg.minT}°→${seg.maxT}°C)`,
              body: `${seg.desc}. Máxima ${Math.round(w.daily.temperature_2m_max[0])}°C. ${tip}`
            };
          }
        },
        {
          id: "NOON", hour: 13, minute: 0, range: [13, 19],
          buildText: seg => {
            const tip = seg.maxRain >= 40
              ? `Probabilidad de lluvia ${seg.maxRain}% a las ${seg.rainTime}.`
              : (seg.maxUV >= 7 ? `Índice UV alto (${seg.maxUV}), usa bloqueador.` : "Tarde estable y despejada.");
            return {
              title: `☀️ Tarde en ${weatherData.city} · ${seg.maxT}°C`,
              body: `Resto de la tarde entre ${seg.minT}° y ${seg.maxT}°C (${seg.desc}). ${tip}`
            };
          }
        },
        {
          id: "NIGHT", hour: 20, minute: 30, range: [20, 23],
          buildText: seg => {
            const tmrMin = w.daily.temperature_2m_min[1] !== undefined ? Math.round(w.daily.temperature_2m_min[1]) : seg.minT;
            const tip = seg.maxRain >= 40
              ? `Posible lluvia (${seg.maxRain}%) esta noche.`
              : `Madrugada fresca hasta ${tmrMin}°C.`;
            return {
              title: `🌙 Noche en ${weatherData.city} · ${seg.maxT}°→${seg.minT}°C`,
              body: `${seg.desc}, lluvia ${seg.maxRain}%. ${tip}`
            };
          }
        }
      ];

      for (const b of briefings) {
        const bKey = `BRIEFING_${b.id}_${todayKey}`;
        if (wState[bKey]) continue;
        const triggerDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), b.hour, b.minute, 0);
        if (triggerDate.getTime() > now.getTime() - 10 * 60000) {
          const seg = buildSegmentSummary(w, todayKey, b.range[0], b.range[1]);
          if (seg) {
            const copy = b.buildText(seg);
            try {
              if (typeof Notification.removePending === "function") await Notification.removePending([bKey]);
              const n = new Notification();
              n.identifier = bKey;
              n.title = copy.title;
              n.body = copy.body;
              n.sound = "default";
              if (triggerDate.getTime() > now.getTime()) n.setTriggerDate(triggerDate);
              await n.schedule();
              wState[bKey] = true; changed = true;
            } catch (e) {}
          }
        }
      }
    }

    if (changed) writeJSON(wNotifyPath, wState);
  }

  if (cfg.vehicular.notificationsEnabled && Array.isArray(vehicles) && vehicles.length > 0) {
    const vNotifyPath = pDocs(APP_CONFIG.vehNotifyFile);
    const vState = readJSON(vNotifyPath, {});
    let vChanged = false;
    const evalCars = vehicles.map(v => evaluateVehicle(v, contingency));

    if (contingency && contingency.active) {
      const affected = evalCars.filter(v => v.affectedCont);
      const cKey = `CONT_${todayKey}`;
      if (affected.length > 0 && !vState[cKey]) {
        try {
          const n = new Notification();
          n.title = `⚠️ Contingencia Ambiental ${contingency.phase || "Fase I"}`;
          n.body = `Hoy NO circulan (5–22h): ${affected.map(a => `${a.apodo} (${a.endingLabel})`).join(", ")}.`;
          n.sound = "default";
          await n.schedule();
          vState[cKey] = true; vChanged = true;
        } catch (e) {}
      }
    }

    for (const car of evalCars) {
      if (car.verification.isDueNow && car.verification.daysLeft !== undefined && car.verification.daysLeft <= 10) {
        const vk = `VERIF_${car.id || car.placa}_${todayKey}`;
        if (!vState[vk]) {
          try {
            const n = new Notification();
            n.title = `🚗 Verificación por vencer · ${car.apodo}`;
            n.body = `Quedan ${car.verification.daysLeft} día(s) para verificar (${car.endingLabel}).`;
            n.sound = "default";
            await n.schedule();
            vState[vk] = true; vChanged = true;
          } catch (e) {}
        }
      }
    }
    if (vChanged) writeJSON(vNotifyPath, vState);
  }

  if (cfg.telecom.notificationsEnabled) {
    const tNotifyPath = pDocs(APP_CONFIG.telecomNotifyFile);
    const tState = readJSON(tNotifyPath, {});
    let tChanged = false;
    for (const [idx, d] of [[1, line1], [2, line2]]) {
      if (!d) continue;
      const st = computeTelecomStats(d);
      const freePct = 100 - st.pctUsed;
      const tk = `L${idx}_${todayKey}`;
      if (tState[tk]) continue;
      if (freePct <= 15 || (st.daysLeft !== null && st.daysLeft <= 2 && freePct > 35)) {
        try {
          const n = new Notification();
          n.title = freePct <= 15 ? `⚠️ Datos bajos · ${d.alias || "Línea " + idx}` : `📊 Corte próximo · ${d.alias || "Línea " + idx}`;
          n.body = `Te quedan ${st.avail.toFixed(2)} GB (${Math.round(freePct)}%) · Corte en ${st.daysLeft ?? "--"} días.`;
          n.sound = "default";
          await n.schedule();
          tState[tk] = true; tChanged = true;
        } catch (e) {}
      }
    }
    if (tChanged) writeJSON(tNotifyPath, tState);
  }
}

// ======================================================
// 7. MOTOR VISUAL VENTANA macOS + APPLE HIG (TOP 1 EN S, M, L Y XL)
// ======================================================

function hexToRgb(hex) {
  const clean = (hex || "#0A84FF").replace("#", "");
  return {
    r: parseInt(clean.substring(0, 2), 16) || 0,
    g: parseInt(clean.substring(2, 4), 16) || 0,
    b: parseInt(clean.substring(4, 6), 16) || 0
  };
}

function rgbToHex(r, g, b) {
  const toHex = n => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function interpolateColors(hexA, hexB, t) {
  const a = hexToRgb(hexA), b = hexToRgb(hexB);
  const k = Math.max(0, Math.min(1, t));
  return rgbToHex(a.r + (b.r - a.r) * k, a.g + (b.g - a.g) * k, a.b + (b.b - a.b) * k);
}

function getGradientColor(ratio, theme) {
  const stops = theme.gradStops || ["#30D158", "#0A84FF", "#FF9F0A", "#FF453A"];
  const r = Math.max(0, Math.min(1, Number(ratio) || 0));
  if (r <= 0.45) return interpolateColors(stops[0], stops[1], r / 0.45);
  if (r <= 0.80) return interpolateColors(stops[1], stops[2], (r - 0.45) / 0.35);
  return interpolateColors(stops[2], stops[3], (r - 0.80) / 0.20);
}

function getCachedSymbol(name, size, weight = "semibold") {
  const key = `${name}_${size}_${weight}`;
  if (SYMBOL_CACHE.has(key)) return SYMBOL_CACHE.get(key);
  try {
    const sym = SFSymbol.named(name);
    if (!sym) return null;
    if (weight === "bold") sym.applyFont(Font.boldSystemFont(size));
    else if (weight === "semibold") sym.applyFont(Font.semiboldSystemFont(size));
    else sym.applyFont(Font.systemFont(size));
    const img = sym.image;
    SYMBOL_CACHE.set(key, img);
    return img;
  } catch (e) {
    return null;
  }
}

function addSymbol(stack, name, size, colorHex, weight = "semibold") {
  const img = getCachedSymbol(name, size, weight);
  if (!img) return null;
  const w = stack.addImage(img);
  w.imageSize = new Size(size, size);
  if (colorHex) w.tintColor = new Color(colorHex);
  return w;
}

function getCachedAccentPill(hex, w = 3.5, h = 36) {
  const key = `${hex}_${w}_${h}`;
  if (PILL_BAR_CACHE.has(key)) return PILL_BAR_CACHE.get(key);
  const ctx = new DrawContext();
  ctx.size = new Size(w * 2, h * 2);
  ctx.opaque = false;
  ctx.respectScreenScale = false;
  ctx.setFillColor(new Color(hex));
  const p = new Path();
  p.addRoundedRect(new Rect(0, 0, w * 2, h * 2), w, w);
  ctx.addPath(p);
  ctx.fillPath();
  const img = ctx.getImage();
  PILL_BAR_CACHE.set(key, img);
  return img;
}

function getCachedRingGauge(size, progress, theme, strokeWidth, topText, botText) {
  const pctKey = Math.round(Math.max(0, Math.min(1, progress)) * 100);
  const key = `${size}_${pctKey}_${theme.bgEnd}_${strokeWidth}_${topText}_${botText}`;
  if (RING_CACHE.has(key)) return RING_CACHE.get(key);

  const scale = 2;
  const s = size * scale;
  const sw = strokeWidth * scale;
  const ctx = new DrawContext();
  ctx.size = new Size(s, s);
  ctx.opaque = false;
  ctx.respectScreenScale = false;

  const center = new Point(s / 2, s / 2);
  const radius = (s - sw) / 2 - 2;

  const trackPath = new Path();
  for (let i = 0; i <= 36; i++) {
    const rad = ((-90 + i * 10) * Math.PI) / 180;
    const pt = new Point(center.x + radius * Math.cos(rad), center.y + radius * Math.sin(rad));
    if (i === 0) trackPath.move(pt); else trackPath.addLine(pt);
  }
  ctx.addPath(trackPath);
  ctx.setStrokeColor(new Color(theme.trackBg));
  ctx.setLineWidth(sw);
  ctx.strokePath();

  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped > 0.005) {
    const totalDeg = clamped * 360;
    const segments = Math.max(10, Math.round(clamped * 24));
    const degPerSeg = totalDeg / segments;

    const startRad = (-90 * Math.PI) / 180;
    ctx.setFillColor(new Color(getGradientColor(0, theme)));
    ctx.fillEllipse(new Rect(center.x + radius * Math.cos(startRad) - sw / 2, center.y + radius * Math.sin(startRad) - sw / 2, sw, sw));

    for (let i = 0; i < segments; i++) {
      const a0 = -90 + i * degPerSeg;
      const a1 = -90 + (i + 1) * degPerSeg + 0.6;
      const r0 = (a0 * Math.PI) / 180, r1 = (a1 * Math.PI) / 180;
      const p = new Path();
      p.move(new Point(center.x + radius * Math.cos(r0), center.y + radius * Math.sin(r0)));
      p.addLine(new Point(center.x + radius * Math.cos(r1), center.y + radius * Math.sin(r1)));
      ctx.addPath(p);
      ctx.setStrokeColor(new Color(getGradientColor(((i + 0.5) / segments) * clamped, theme)));
      ctx.setLineWidth(sw);
      ctx.strokePath();
    }

    const endRad = ((-90 + totalDeg) * Math.PI) / 180;
    ctx.setFillColor(new Color(getGradientColor(clamped, theme)));
    ctx.fillEllipse(new Rect(center.x + radius * Math.cos(endRad) - sw / 2, center.y + radius * Math.sin(endRad) - sw / 2, sw, sw));
  }

  if (topText) {
    const topFs = Math.round(size * (botText ? 0.25 : 0.29) * scale);
    ctx.setFont(Font.boldSystemFont(topFs));
    ctx.setTextColor(new Color(theme.textMain));
    ctx.setTextAlignedCenter();
    const yPos = botText ? s * 0.28 : (s - topFs * 1.15) / 2;
    ctx.drawTextInRect(topText, new Rect(0, yPos, s, topFs * 1.2));
  }

  if (botText) {
    const botFs = Math.round(size * 0.13 * scale);
    ctx.setFont(Font.semiboldSystemFont(botFs));
    ctx.setTextColor(new Color(theme.textSub));
    ctx.setTextAlignedCenter();
    ctx.drawTextInRect(botText, new Rect(0, s * 0.57, s, botFs * 1.3));
  }

  const img = ctx.getImage();
  RING_CACHE.set(key, img);
  return img;
}

function addNativeProgressBar(parent, ratio, width, height, trackHex, fillHex) {
  const r = Math.max(0, Math.min(1, Number(ratio) || 0));
  const track = parent.addStack();
  track.size = new Size(width, height);
  track.cornerRadius = height / 2;
  track.backgroundColor = new Color(trackHex);
  track.layoutHorizontally();

  const fillW = Math.round(width * r);
  if (fillW > 0) {
    const fill = track.addStack();
    fill.size = new Size(Math.max(height, fillW), height);
    fill.cornerRadius = height / 2;
    fill.backgroundColor = new Color(fillHex);
  }
  track.addSpacer();
  return track;
}

function createBentoCard(parent, theme, pad = [7, 9, 7, 9], radius = 10, tintHex = null) {
  const card = parent.addStack();
  card.layoutVertically();
  if (tintHex) {
    card.backgroundColor = new Color(tintHex, 0.13);
    card.borderColor = new Color(tintHex, 0.42);
    card.borderWidth = 0.8;
  } else {
    card.backgroundColor = new Color(theme.cardBg, theme.cardAlpha);
    card.borderColor = new Color(theme.border, theme.borderAlpha);
    card.borderWidth = 0.5;
  }
  card.cornerRadius = radius;
  card.setPadding(pad[0], pad[1], pad[2], pad[3]);
  return card;
}

function renderAppWindowFooter(parent, theme, leftLabel, updatedAt, compact = false) {
  const foot = parent.addStack();
  foot.centerAlignContent();
  const fs = compact ? 8.2 : 8.8;
  const fL = foot.addText(leftLabel);
  fL.font = tabularFont(fs, "medium");
  fL.textColor = new Color(theme.textMuted);
  fL.lineLimit = 1;
  foot.addSpacer();
  addSymbol(foot, "arrow.clockwise", fs, theme.primary, "semibold");
  foot.addSpacer(3);
  const fR = foot.addText(`Actualizado ${formatTimeShort(updatedAt)}`);
  fR.font = tabularFont(fs, "semibold");
  fR.textColor = new Color(theme.primary);
  fR.lineLimit = 1;
  return foot;
}

function createUnifiedWidget(state, options = {}) {
  const { cfg, weatherData, nextEvent, contingency, vehicles, line1, line2 } = state;
  const theme = cfg.theme;
  const widget = new ListWidget();
  widget.tintColor = new Color(theme.primary);

  const baseW = getResponsiveWidth();
  const encodedName = encodeURIComponent(Script.name());
  const paramSuffix = args.widgetParameter ? `&widgetParam=${encodeURIComponent(args.widgetParameter)}` : "";
  widget.url = `scriptable:///run?scriptName=${encodedName}&refresh=1${paramSuffix}`;
  widget.refreshAfterDate = new Date(Date.now() + (options.immediateRefresh ? 1000 : APP_CONFIG.refreshIntervalMinutes * 60000));

  const familyRaw = String(config.widgetFamily || "extraLarge").toLowerCase().replace(/[^a-z]/g, "");
  const isSmall = familyRaw === "small";
  const isMedium = familyRaw === "medium";
  const isLarge = familyRaw === "large";
  const isCircular = familyRaw.includes("circular");
  const isInline = familyRaw.includes("inline");
  const isRectangular = familyRaw.includes("rectangular");

  const w = weatherData?.weather;
  const todayKey = getLocalDateKey(new Date());
  const curTemp = w ? Math.round(w.current.temperature_2m) : null;
  const feelsTemp = w ? Math.round(w.current.apparent_temperature) : null;
  const minTemp = w ? Math.round(w.daily.temperature_2m_min[0]) : null;
  const maxTemp = w ? Math.round(w.daily.temperature_2m_max[0]) : null;
  const hum = w ? w.current.relative_humidity_2m : null;
  const wDesc = w ? getWeatherDesc(w.current.weather_code) : "Sin red";
  const wSym = w ? getWeatherSFSymbol(w.current.weather_code, w.current.is_day) : "cloud.sun.fill";
  const baseIdx = w ? findCurrentHourlyIndex(w.hourly.time) : 0;
  const uv = w ? Math.round((w.hourly.uv_index && w.hourly.uv_index[baseIdx]) || 0) : 0;
  const sunrise = w ? w.daily.sunrise[0].split("T")[1] : "--:--";
  const sunset = w ? w.daily.sunset[0].split("T")[1] : "--:--";
  const advice = generateWeatherAdvice(weatherData);

  const evalCars = (vehicles || []).map(v => evaluateVehicle(v, contingency)).sort((a, b) => a.priorityScore - b.priorityScore);
  const st1 = line1 ? computeTelecomStats(line1) : null;
  const st2 = line2 ? computeTelecomStats(line2) : null;

  const tomorrowDate = new Date(Date.now() + 86400000);
  const tomorrowRule = getCameRuleForDate(tomorrowDate);
  const tomorrowCars = (vehicles || []).map(v => evaluateVehicle(v, contingency, tomorrowDate, false));
  const blockedTomorrow = tomorrowCars.filter(c => c.dayRestricted);
  const tmrMax = (w && w.daily && w.daily.temperature_2m_max[1] !== undefined) ? Math.round(w.daily.temperature_2m_max[1]) : null;
  const tmrMin = (w && w.daily && w.daily.temperature_2m_min[1] !== undefined) ? Math.round(w.daily.temperature_2m_min[1]) : null;
  const tmrRain = (w && w.daily && w.daily.precipitation_probability_max[1] !== undefined) ? w.daily.precipitation_probability_max[1] : null;
  const tmrCode = (w && w.daily && w.daily.weather_code[1] !== undefined) ? w.daily.weather_code[1] : 1;

  if (isCircular) {
    widget.setPadding(2, 2, 2, 2);
    const t = widget.addText(curTemp !== null ? `${curTemp}°` : "--°");
    t.font = tabularFont(15, "bold"); t.centerAlignText();
    const s = widget.addText(contingency.active ? "FASE I" : "OK");
    s.font = Font.boldSystemFont(9); s.centerAlignText();
    return widget;
  }
  if (isInline) {
    const cStr = evalCars[0] ? `${evalCars[0].apodo} ${evalCars[0].circulates ? "OK" : "NO"}` : "CDMX";
    const gStr = st1 ? `${st1.avail.toFixed(1)}GB` : "";
    widget.addText(`${curTemp !== null ? curTemp + "°" : ""} · ${cStr}${gStr ? " · " + gStr : ""}`);
    return widget;
  }
  if (isRectangular) {
    widget.setPadding(3, 5, 3, 5);
    const l1 = widget.addText(`${weatherData?.city || "CDMX"} ${curTemp !== null ? curTemp + "°C" : ""} · ${contingency.active ? "FASE I" : "Sin conting."}`);
    l1.font = Font.boldSystemFont(9.5);
    const l2 = widget.addText(evalCars[0] ? `${evalCars[0].apodo} (${evalCars[0].endingLabel}): ${evalCars[0].pillText}` : advice.short);
    l2.font = Font.systemFont(9);
    return widget;
  }

  widget.setPadding(0, 0, 0, 0);
  const grad = new LinearGradient();
  grad.colors = [new Color(theme.bgStart), new Color(theme.bgEnd)];
  grad.locations = [0, 1];
  widget.backgroundGradient = grad;

  // ======================================================
  // BARRA DE TÍTULO macOS HOMOGÉNEA (VISIBLE EN TODOS LOS TAMAÑOS)
  // ======================================================
  const titleBar = widget.addStack();
  titleBar.centerAlignContent();
  titleBar.backgroundColor = new Color(theme.titleBarBg, theme.isLight ? 0.92 : 0.84);
  titleBar.setPadding(
    isSmall ? 4.5 : (isLarge ? 4.5 : (isMedium ? 4 : 5.5)),
    isSmall ? 9 : 11,
    isSmall ? 4.5 : (isLarge ? 4.5 : (isMedium ? 4 : 5.5)),
    isSmall ? 9 : 11
  );

  const dotSz = isSmall ? 6.5 : (isMedium ? 7 : (isLarge ? 7.5 : 8.5));
  ["#FF5F56", "#FFBD2E", "#27C93F"].forEach((col, i) => {
    const d = titleBar.addStack();
    d.size = new Size(dotSz, dotSz);
    d.cornerRadius = dotSz / 2;
    d.backgroundColor = new Color(col);
    if (i < 2) titleBar.addSpacer(isSmall ? 4 : 4.5);
  });

  titleBar.addSpacer(7);
  const winTitle = titleBar.addText(isSmall ? "JBDA Hub" : `Command Center · ${formatCleanDate()}`);
  winTitle.font = Font.semiboldSystemFont(isSmall ? 9.5 : (isMedium ? 9.8 : (isLarge ? 10.2 : 10.8)));
  winTitle.textColor = new Color(theme.textMain);
  winTitle.lineLimit = 1;
  winTitle.minimumScaleFactor = 0.8;

  titleBar.addSpacer();

  const contCol = contingency.active ? theme.danger : theme.success;
  const contPill = titleBar.addStack();
  contPill.centerAlignContent();
  contPill.backgroundColor = new Color(contCol, 0.18);
  contPill.borderColor = new Color(contCol, 0.48);
  contPill.borderWidth = 0.8;
  contPill.cornerRadius = 5.5;
  contPill.setPadding(1, 5.5, 1, 5.5);
  const contTxt = contPill.addText(contingency.active ? (contingency.phase || "FASE I") : (isSmall ? "OK" : "Sin conting."));
  contTxt.font = Font.boldSystemFont(isSmall ? 7.5 : 8);
  contTxt.textColor = new Color(contCol);

  const sep = widget.addStack();
  sep.size = new Size(0, 0.5);
  sep.backgroundColor = new Color(theme.border, theme.borderAlpha * 1.5);
  sep.addStack().addSpacer();

  // ======================================================
  // 1. VISTA SMALL (2x2)
  // ======================================================
  if (isSmall) {
    const body = widget.addStack();
    body.layoutVertically();
    body.setPadding(5, 7, 5, 7);

    const c1 = createBentoCard(body, theme, [4.5, 7, 4.5, 7], 8.5);
    const rW1 = c1.addStack(); rW1.centerAlignContent();
    addSymbol(rW1, wSym, 11.5, theme.warning);
    rW1.addSpacer(4);
    const tW1 = rW1.addText(curTemp !== null ? `${curTemp}°C · ${wDesc}` : "Clima N/D");
    tW1.font = tabularFont(10.5, "bold"); tW1.textColor = new Color(theme.warning); tW1.lineLimit = 1;
    rW1.addSpacer();

    c1.addSpacer(2);
    const rW2 = c1.addStack(); rW2.centerAlignContent();
    const tW2 = rW2.addText(minTemp !== null ? `Sens ${feelsTemp}° · ↑${maxTemp}° ↓${minTemp}°` : "--");
    tW2.font = tabularFont(8.2, "medium"); tW2.textColor = new Color(theme.textSub); tW2.lineLimit = 1;
    rW2.addSpacer();
    const tUV = rW2.addText(`UV ${uv}`);
    tUV.font = tabularFont(8, "bold"); tUV.textColor = new Color(theme.cyan);

    body.addSpacer(4);

    const car0 = evalCars[0];
    const c2 = createBentoCard(body, theme, [4.5, 7, 4.5, 7], 8.5, car0 && !car0.circulates ? theme.danger : null);
    const rC = c2.addStack(); rC.centerAlignContent();
    if (car0) {
      const pPill = rC.addImage(getCachedAccentPill(car0.schedule.hex, 3, 25));
      pPill.imageSize = new Size(3, 25);
      rC.addSpacer(5.5);
      const colC = rC.addStack(); colC.layoutVertically();
      const lC1 = colC.addStack(); lC1.centerAlignContent();
      const tC = lC1.addText(`${car0.apodo} (${car0.endingLabel})`);
      tC.font = Font.boldSystemFont(10); tC.textColor = new Color(theme.textMain); tC.lineLimit = 1;
      lC1.addSpacer();
      const sC = lC1.addText(car0.circulates ? "OK" : "NO");
      sC.font = Font.boldSystemFont(9.5); sC.textColor = new Color(car0.circulates ? theme.success : theme.danger);

      colC.addSpacer(1.5);
      const lC2 = colC.addStack(); lC2.centerAlignContent();
      const vDot = lC2.addText("● "); vDot.font = Font.boldSystemFont(7); vDot.textColor = new Color(car0.verification.colorHex);
      const vTxt = lC2.addText(car0.verification.compactLabel);
      vTxt.font = tabularFont(8, "medium"); vTxt.textColor = new Color(theme.textSub); vTxt.lineLimit = 1;
      lC2.addSpacer();
    } else {
      const tC = rC.addText("Sin vehículos"); tC.font = Font.systemFont(9.5); tC.textColor = new Color(theme.textSub);
    }

    body.addSpacer(4);

    const c3 = createBentoCard(body, theme, [4.5, 7, 4.5, 7], 8.5);
    const rT1 = c3.addStack(); rT1.centerAlignContent();
    addSymbol(rT1, "antenna.radiowaves.left.and.right", 9.5, theme.primary);
    rT1.addSpacer(4);
    const totAvail = (st1 ? st1.avail : 0) + (st2 ? st2.avail : 0);
    const tT1 = rT1.addText((st1 || st2) ? `${totAvail.toFixed(2)} GB libres` : "Datos N/D");
    tT1.font = tabularFont(10, "bold"); tT1.textColor = new Color(theme.primary); tT1.lineLimit = 1;
    rT1.addSpacer();

    if (st1) {
      c3.addSpacer(1.5);
      const rT2 = c3.addStack(); rT2.centerAlignContent();
      const subStr = (st2 && cfg.telecom.lineCount === 2)
        ? `L1: ${st1.avail.toFixed(1)}G · L2: ${st2.avail.toFixed(1)}G`
        : `Corte: ${st1.daysLeft ?? "--"}d · ${st1.dailyQuota ? st1.dailyQuota.toFixed(2) + "G/d" : ""}`;
      const tT2 = rT2.addText(subStr);
      tT2.font = tabularFont(8, "medium"); tT2.textColor = new Color(theme.textSub); tT2.lineLimit = 1;
      rT2.addSpacer();
    }

    body.addSpacer();
    renderAppWindowFooter(body, theme, formatCleanDate(), weatherData?.updatedAt, true);
    return widget;
  }

  // ======================================================
  // 2. VISTA MEDIUM (4x2): ALTURA SIMÉTRICA + DESGLOSE DE PLANES + CERO ESPACIOS VACÍOS
  // ======================================================
  if (isMedium) {
    const body = widget.addStack();
    body.layoutVertically();
    body.setPadding(5, 9, 5, 9);

    // FILA SUPERIOR: 2 Columnas de altura idéntica (4 líneas exactas en cada tarjeta)
    const topCols = body.addStack();
    topCols.layoutHorizontally();

    // Columna Izquierda: Clima (4 filas calibradas para igualar la altura de Vehículos)
    const bW = createBentoCard(topCols, theme, [5, 8, 5, 8], 9);
    const wH = bW.addStack(); wH.centerAlignContent();
    addSymbol(wH, wSym, 13, theme.warning);
    wH.addSpacer(4);
    const wT = wH.addText(curTemp !== null ? `${curTemp}°` : "--°");
    wT.font = tabularFont(13.5, "bold"); wT.textColor = new Color(theme.warning);
    wH.addSpacer(4);
    const wDescM = wH.addText(wDesc);
    wDescM.font = Font.semiboldSystemFont(8.5); wDescM.textColor = new Color(theme.textMain); wDescM.lineLimit = 1;
    wH.addSpacer();
    const wUV = wH.addText(weatherData?.aqi !== null ? `AQI ${weatherData.aqi}` : `UV ${uv}`);
    wUV.font = tabularFont(7.5, "bold"); wUV.textColor = new Color(theme.cyan);

    bW.addSpacer(2.5);
    const wLocRow = bW.addStack(); wLocRow.centerAlignContent();
    const wSub1 = wLocRow.addText(`${weatherData?.city || "CDMX"}`);
    wSub1.font = Font.boldSystemFont(8.6); wSub1.textColor = new Color(theme.success); wSub1.lineLimit = 1;
    wLocRow.addSpacer();
    const wMM = wLocRow.addText(minTemp !== null ? `↑${maxTemp}° ↓${minTemp}° · UV${uv}` : "");
    wMM.font = tabularFont(7.8); wMM.textColor = new Color(theme.textSub);

    bW.addSpacer(2.5);
    const wBotRow = bW.addStack(); wBotRow.centerAlignContent();
    if (w && baseIdx + 2 < w.hourly.time.length) {
      const hr2 = w.hourly.time[baseIdx + 2].split("T")[1];
      const ht2 = Math.round(w.hourly.temperature_2m[baseIdx + 2]);
      const hp2 = w.hourly.precipitation_probability[baseIdx + 2] || 0;
      const wNext = wBotRow.addText(`${hr2}: ${ht2}° (${hp2}% 💧)`);
      wNext.font = tabularFont(7.8, "semibold"); wNext.textColor = new Color(theme.cyan); wNext.lineLimit = 1;
    } else {
      const wNext = wBotRow.addText(`Sensación ${feelsTemp ?? "--"}° · Hum ${hum ?? "--"}%`);
      wNext.font = tabularFont(7.8); wNext.textColor = new Color(theme.textSub);
    }
    wBotRow.addSpacer();
    const advColM = advice.level === "danger" ? theme.danger : (advice.level === "warn" ? theme.warning : theme.success);
    const wAdvShort = wBotRow.addText(advice.short);
    wAdvShort.font = Font.semiboldSystemFont(7.5); wAdvShort.textColor = new Color(advColM); wAdvShort.lineLimit = 1;

    bW.addSpacer(2.5);
    const wAstroRow = bW.addStack(); wAstroRow.centerAlignContent();
    addSymbol(wAstroRow, "sunrise.fill", 8, theme.warning);
    wAstroRow.addSpacer(3);
    const wSunTxt = wAstroRow.addText(`↑${sunrise} ↓${sunset}`);
    wSunTxt.font = tabularFont(7.6, "medium"); wSunTxt.textColor = new Color(theme.textSub);
    wAstroRow.addSpacer();
    const moonM = getMoonPhaseInfo();
    addSymbol(wAstroRow, moonM.symbol, 7.8, theme.textMuted);
    wAstroRow.addSpacer(2.5);
    const wMoonTxt = wAstroRow.addText(moonM.short);
    wMoonTxt.font = Font.systemFont(7.6); wMoonTxt.textColor = new Color(theme.textMuted);

    topCols.addSpacer(5.5);

    // Columna Derecha: Movilidad CDMX (misma altura exacta que Clima)
    const cameToday = getCameRuleForDate(new Date());
    const bV = createBentoCard(topCols, theme, [5, 8, 5, 8], 9);
    const vHead = bV.addStack(); vHead.centerAlignContent();
    const vTitle = vHead.addText("MOVILIDAD");
    vTitle.font = Font.boldSystemFont(7.5); vTitle.textColor = new Color(theme.textMuted);
    vHead.addSpacer();
    const vCame = vHead.addText(cameToday.short);
    vCame.font = Font.boldSystemFont(7.5); vCame.textColor = new Color(cameToday.tintHex || theme.primary);

    bV.addSpacer(3);
    if (evalCars.length === 0) {
      const noC = bV.addText("Sin vehículos"); noC.font = Font.systemFont(8.5); noC.textColor = new Color(theme.textSub);
    } else {
      evalCars.slice(0, 2).forEach((car, idx) => {
        const cRow = bV.addStack(); cRow.centerAlignContent();
        const dot = cRow.addImage(getCachedAccentPill(car.schedule.hex, 2.5, 19));
        dot.imageSize = new Size(2.5, 19);
        cRow.addSpacer(4.5);

        const cCol = cRow.addStack(); cCol.layoutVertically();
        const r1 = cCol.addStack(); r1.centerAlignContent();
        const nm = r1.addText(`${car.apodo} (${car.endingLabel})`);
        nm.font = Font.boldSystemFont(8.8); nm.textColor = new Color(theme.textMain); nm.lineLimit = 1;
        r1.addSpacer();
        const st = r1.addText(car.circulates ? "CIRCULA" : "NO CIRC.");
        st.font = Font.boldSystemFont(7.5); st.textColor = new Color(car.circulates ? theme.success : theme.danger);

        cCol.addSpacer(1);
        const r2 = cCol.addStack(); r2.centerAlignContent();
        const vTxt = r2.addText(`${car.placa} · ${car.verification.compactLabel}`);
        vTxt.font = tabularFont(7.4, "medium"); vTxt.textColor = new Color(car.verification.colorHex); vTxt.lineLimit = 1;
        r2.addSpacer();

        if (idx === 0 && evalCars.length > 1) bV.addSpacer(3);
      });
    }

    body.addSpacer(5);

    // FILA INFERIOR PANORÁMICA: Desglose completo de Planes Dual-SIM a todo lo ancho
    const count = cfg.telecom.lineCount === 2 ? 2 : 1;
    const totAvailM = (st1 ? st1.avail : 0) + (st2 && count === 2 ? st2.avail : 0);
    const totUsedM = (st1 ? st1.used : 0) + (st2 && count === 2 ? st2.used : 0);
    const totBolsaM = (st1 ? st1.total : 0) + (st2 && count === 2 ? st2.total : 0);
    const totRatioM = totBolsaM > 0 ? Math.max(0, Math.min(1, totUsedM / totBolsaM)) : 0;
    const totColM = getGradientColor(totRatioM, theme);

    const bT = createBentoCard(body, theme, [5, 8.5, 5, 8.5], 9);
    bT.url = `scriptable:///run?scriptName=${encodedName}&sync=telecom${paramSuffix}`;

    const tHead = bT.addStack(); tHead.centerAlignContent();
    addSymbol(tHead, "antenna.radiowaves.left.and.right", 9, theme.primary);
    tHead.addSpacer(4);
    const tTitle = tHead.addText("DATOS MÓVILES · DUAL-SIM");
    tTitle.font = Font.boldSystemFont(7.4); tTitle.textColor = new Color(theme.textMuted);
    tHead.addSpacer();
    const tTot = tHead.addText(`Total libre: ${totAvailM.toFixed(2)} GB (${Math.round(100 - totRatioM * 100)}%)`);
    tTot.font = tabularFont(8, "bold"); tTot.textColor = new Color(totColM);

    bT.addSpacer(3);
    const linesRowM = bT.addStack(); linesRowM.centerAlignContent();

    const a1 = cfg.telecom.aliases[1] || "Línea 1";
    const c1Name = (CARRIERS[(line1 && line1.carrier) || cfg.telecom.carriers[1] || "att"] || CARRIERS.att).shortName;
    const l1Detail = st1
      ? `${a1} (${c1Name}): ${st1.avail.toFixed(1)}/${st1.total.toFixed(0)}G · ${st1.daysLeft ?? "--"}d (${st1.dailyQuota ? st1.dailyQuota.toFixed(2) + "G/d" : ""})`
      : `${a1}: Sin caché`;
    const tL1 = linesRowM.addText(l1Detail);
    tL1.font = tabularFont(7.8, "semibold"); tL1.textColor = new Color(st1 ? theme.textMain : theme.textSub); tL1.lineLimit = 1;
    tL1.minimumScaleFactor = 0.8;

    if (count === 2) {
      linesRowM.addSpacer();
      const a2 = cfg.telecom.aliases[2] || "Línea 2";
      const c2Name = (CARRIERS[(line2 && line2.carrier) || cfg.telecom.carriers[2] || "att"] || CARRIERS.att).shortName;
      const l2Detail = st2
        ? `${a2} (${c2Name}): ${st2.avail.toFixed(1)}/${st2.total.toFixed(0)}G · ${st2.daysLeft ?? "--"}d (${st2.dailyQuota ? st2.dailyQuota.toFixed(2) + "G/d" : ""})`
        : `${a2}: Sin caché`;
      const tL2 = linesRowM.addText(l2Detail);
      tL2.font = tabularFont(7.8, "semibold"); tL2.textColor = new Color(st2 ? theme.textMain : theme.textSub); tL2.lineLimit = 1;
      tL2.minimumScaleFactor = 0.8;
    }

    bT.addSpacer(3.5);
    addNativeProgressBar(bT, totRatioM, baseW - 36, 4.5, theme.trackBg, totColM);

    body.addSpacer();

    // Pie de ventana: Agenda + Estado + Sincronización
    const footBar = body.addStack(); footBar.centerAlignContent();
    addSymbol(footBar, "calendar", 8, theme.accent2);
    footBar.addSpacer(3.5);
    const cTxt = footBar.addText(nextEvent);
    cTxt.font = Font.semiboldSystemFont(7.8); cTxt.textColor = new Color(theme.textMain); cTxt.lineLimit = 1;
    footBar.addSpacer();
    addSymbol(footBar, "arrow.clockwise", 7.8, theme.primary, "semibold");
    footBar.addSpacer(2.5);
    const rSync = footBar.addText(`Actualizado ${formatTimeShort(weatherData?.updatedAt)}`);
    rSync.font = tabularFont(7.8, "semibold"); rSync.textColor = new Color(theme.primary);
    return widget;
  }

  // ======================================================
  // HELPERS MODULARES (LARGE 4x4 Y EXTRA LARGE 4x6 · ESCALA CALIBRADA)
  // ======================================================
  const renderWeatherModuleCard = (parent, hourlyCount, padV, isXLMode = false) => {
    const card = createBentoCard(parent, theme, [padV, 10, padV, 10], 10);
    const head = card.addStack(); head.centerAlignContent();
    addSymbol(head, "location.fill", isXLMode ? 8.5 : 8, theme.primary, "bold");
    head.addSpacer(4);
    const hL = head.addText(`CLIMA · ${(weatherData?.city || "CDMX").toUpperCase()}`);
    hL.font = Font.boldSystemFont(isXLMode ? 8.5 : 8.2); hL.textColor = new Color(theme.textMuted); hL.lineLimit = 1;
    head.addSpacer();
    const hR = head.addText(weatherData?.aqi !== null ? `Aire AQI ${weatherData.aqi} · UV ${uv}` : `Índice UV ${uv}`);
    hR.font = tabularFont(isXLMode ? 8.5 : 8.2, "semibold"); hR.textColor = new Color(theme.cyan);

    card.addSpacer(isXLMode ? 5 : 4.5);
    const hero = card.addStack(); hero.centerAlignContent();
    addSymbol(hero, wSym, isXLMode ? 28 : 23, theme.warning);
    hero.addSpacer(7.5);

    const hCol = hero.addStack(); hCol.layoutVertically();
    const rTemp = hCol.addStack(); rTemp.centerAlignContent();
    const tBig = rTemp.addText(curTemp !== null ? `${curTemp}°C · ${wDesc}` : "Sin datos");
    tBig.font = tabularFont(isXLMode ? 13.5 : 12.2, "bold"); tBig.textColor = new Color(theme.warning); tBig.lineLimit = 1;
    rTemp.addSpacer();
    const tSens = rTemp.addText(feelsTemp !== null ? `Sensación ${feelsTemp}°` : "");
    tSens.font = tabularFont(isXLMode ? 10 : 9.2); tSens.textColor = new Color(theme.textSub);

    const rSub = hCol.addStack(); rSub.centerAlignContent();
    const tMM = rSub.addText(minTemp !== null ? `Máx ${maxTemp}° · Mín ${minTemp}° · Hum ${hum}%` : "--");
    tMM.font = tabularFont(isXLMode ? 9 : 8.6); tMM.textColor = new Color(theme.textSub);
    rSub.addSpacer();
    const moon = getMoonPhaseInfo();
    addSymbol(rSub, moon.symbol, isXLMode ? 9.5 : 8.5, theme.textMuted);
    rSub.addSpacer(2.5);
    const tMoon = rSub.addText(moon.short);
    tMoon.font = Font.systemFont(isXLMode ? 9 : 8.4); tMoon.textColor = new Color(theme.textMuted);

    if (isXLMode && w) {
      card.addSpacer(6);
      const segRow = card.addStack();
      segRow.centerAlignContent();
      const segs = [
        { lbl: "Mañana", data: buildSegmentSummary(w, todayKey, 6, 12), isDay: 1 },
        { lbl: "Tarde", data: buildSegmentSummary(w, todayKey, 13, 18), isDay: 1 },
        { lbl: "Noche", data: buildSegmentSummary(w, todayKey, 19, 23), isDay: 0 }
      ];
      segs.forEach((sg, idx) => {
        const pill = createBentoCard(segRow, theme, [4, 6, 4, 6], 7);
        const r = pill.addStack(); r.centerAlignContent();
        addSymbol(r, sg.data ? getWeatherSFSymbol(sg.data.code, sg.isDay) : "clock.fill", 9, theme.cyan);
        r.addSpacer(3.5);
        const l1 = r.addText(sg.lbl); l1.font = Font.semiboldSystemFont(8); l1.textColor = new Color(theme.textMuted);
        r.addSpacer();
        const l2 = r.addText(sg.data ? `${sg.data.minT}°/${sg.data.maxT}°` : "--");
        l2.font = tabularFont(8.5, "bold"); l2.textColor = new Color(theme.textMain);
        if (idx < 2) segRow.addSpacer(5);
      });
    }

    if (w && hourlyCount > 0) {
      card.addSpacer(isXLMode ? 6 : 4.5);
      for (let i = 1; i <= hourlyCount; i++) {
        const idx = baseIdx + (i * 2);
        if (idx < w.hourly.time.length) {
          const hr = w.hourly.time[idx].split("T")[1];
          const ht = Math.round(w.hourly.temperature_2m[idx]);
          const hp = w.hourly.precipitation_probability[idx] || 0;
          const hc = (w.hourly.weather_code && w.hourly.weather_code[idx]) || 0;
          const row = card.addStack(); row.centerAlignContent();
          addSymbol(row, getWeatherSFSymbol(hc, 1), isXLMode ? 10 : 9.2, theme.cyan);
          row.addSpacer(5);
          const l1 = row.addText(hr); l1.font = tabularFont(isXLMode ? 9.5 : 8.8, "semibold"); l1.textColor = new Color(theme.cyan);
          row.addSpacer(6);
          const l2 = row.addText(`${String(ht).padStart(2, " ")}°C · ${getWeatherDesc(hc)}`);
          l2.font = tabularFont(isXLMode ? 9.2 : 8.6, "regular"); l2.textColor = new Color(theme.textMain);
          row.addSpacer();
          addSymbol(row, "drop.fill", isXLMode ? 8.5 : 8, hp >= 40 ? theme.primary : theme.textMuted);
          row.addSpacer(2.5);
          const l3 = row.addText(`${String(hp).padStart(2, " ")}%`); l3.font = tabularFont(isXLMode ? 9.5 : 8.8, "semibold"); l3.textColor = new Color(hp >= 40 ? theme.primary : theme.textMuted);
          if (i < hourlyCount) card.addSpacer(isXLMode ? 3.5 : 2.5);
        }
      }
    }

    if (isXLMode && w && w.daily && w.daily.time.length > 3) {
      card.addSpacer(6);
      const dRow = card.addStack(); dRow.centerAlignContent();
      for (let d = 1; d <= 3; d++) {
        const dBox = createBentoCard(dRow, theme, [4, 6, 4, 6], 7);
        const r = dBox.addStack(); r.centerAlignContent();
        addSymbol(r, getWeatherSFSymbol(w.daily.weather_code[d], 1), 9, theme.primary);
        r.addSpacer(3.5);
        const dn = r.addText(getDayNameShort(w.daily.time[d]));
        dn.font = Font.boldSystemFont(8); dn.textColor = new Color(theme.cyan);
        r.addSpacer();
        const dt = r.addText(`↓${Math.round(w.daily.temperature_2m_min[d])}° ↑${Math.round(w.daily.temperature_2m_max[d])}°`);
        dt.font = tabularFont(8.2, "semibold"); dt.textColor = new Color(theme.textMain);
        if (d < 3) dRow.addSpacer(5);
      }
    }

    card.addSpacer(isXLMode ? 6 : 4.5);
    const advCol = advice.level === "danger" ? theme.danger : (advice.level === "warn" ? theme.warning : theme.success);
    const advRow = card.addStack(); advRow.centerAlignContent();
    addSymbol(advRow, advice.level === "ok" ? "checkmark.circle.fill" : "exclamationmark.triangle.fill", isXLMode ? 9.5 : 8.8, advCol, "bold");
    advRow.addSpacer(4);
    const advTxt = advRow.addText(advice.short);
    advTxt.font = Font.semiboldSystemFont(isXLMode ? 9 : 8.5); advTxt.textColor = new Color(advCol); advTxt.lineLimit = 1;
    return card;
  };

  const renderVehiclesModuleCard = (parent, maxCars, padV, isXLMode = false) => {
    const cameToday = getCameRuleForDate(new Date());
    const card = createBentoCard(parent, theme, [padV, 10, padV, 10], 10);
    const head = card.addStack(); head.centerAlignContent();
    const hL = head.addText("MOVILIDAD CDMX / CAME");
    hL.font = Font.boldSystemFont(isXLMode ? 8.5 : 8.2); hL.textColor = new Color(theme.textMuted);
    head.addSpacer();
    const hR = head.addText(cameToday.title);
    hR.font = Font.boldSystemFont(isXLMode ? 8.5 : 8.2); hR.textColor = new Color(cameToday.tintHex || theme.primary);

    card.addSpacer(isXLMode ? 5 : 4.5);
    if (evalCars.length === 0) {
      const emp = card.addText("Sin vehículos registrados. Toca para agregar.");
      emp.font = Font.systemFont(9.5); emp.textColor = new Color(theme.textSub);
      return card;
    }

    const showList = evalCars.slice(0, maxCars);
    showList.forEach((car, i) => {
      const subBox = createBentoCard(card, theme, [isXLMode ? 5.5 : 3.2, 7.5, isXLMode ? 5.5 : 3.2, 7.5], 8, !car.circulates ? theme.danger : null);
      const row = subBox.addStack(); row.centerAlignContent();
      const pillH = isXLMode ? 36 : 25;
      const pill = row.addImage(getCachedAccentPill(car.schedule.hex, 3.5, pillH));
      pill.imageSize = new Size(3.5, pillH);
      row.addSpacer(6.5);

      const info = row.addStack(); info.layoutVertically();
      const topR = info.addStack(); topR.centerAlignContent();
      const nm = topR.addText(`${car.apodo} (${car.endingLabel})`);
      nm.font = Font.boldSystemFont(isXLMode ? 11 : 10.5); nm.textColor = new Color(theme.textMain); nm.lineLimit = 1;
      topR.addSpacer();
      const stCol = car.circulates ? theme.success : theme.danger;
      const stLbl = topR.addText(car.pillText);
      stLbl.font = Font.boldSystemFont(isXLMode ? 8.2 : 8); stLbl.textColor = new Color(stCol); stLbl.lineLimit = 1;

      if (isXLMode) {
        info.addSpacer(2);
        const midR = info.addStack(); midR.centerAlignContent();
        const rTxt = midR.addText(`${car.placa} · ${car.estadoMeta.shortName} · H-${car.holograma} · ${car.ruleShort}`);
        rTxt.font = Font.systemFont(8.5); rTxt.textColor = new Color(theme.textMuted); rTxt.lineLimit = 1;
        midR.addSpacer();
      }

      info.addSpacer(isXLMode ? 2 : 1.5);
      const botR = info.addStack(); botR.centerAlignContent();
      const vDot = botR.addText("● "); vDot.font = Font.boldSystemFont(7.5); vDot.textColor = new Color(car.verification.colorHex);
      const vLabel = isXLMode ? car.verification.shortLabel : `${car.placa} · H-${car.holograma} · ${car.verification.compactLabel}`;
      const vTxt = botR.addText(vLabel);
      vTxt.font = tabularFont(isXLMode ? 8.8 : 8.5, "medium"); vTxt.textColor = new Color(isXLMode ? car.verification.colorHex : theme.textSub); vTxt.lineLimit = 1;
      botR.addSpacer();

      if (i < showList.length - 1) card.addSpacer(isXLMode ? 4.5 : 3.5);
    });
    return card;
  };

  const renderTelecomRingsModuleCard = (parent, barW, padV, isXLMode = false) => {
    const card = createBentoCard(parent, theme, [padV, 10, padV, 10], 10);
    card.url = `scriptable:///run?scriptName=${encodedName}&sync=telecom${paramSuffix}`;

    const head = card.addStack(); head.centerAlignContent();
    const hL = head.addText("DATOS MÓVILES · DUAL-SIM");
    hL.font = Font.boldSystemFont(isXLMode ? 8.5 : 8.2); hL.textColor = new Color(theme.textMuted);
    head.addSpacer();
    const hR = head.addText("Toca para actualizar ↻");
    hR.font = Font.semiboldSystemFont(isXLMode ? 8.2 : 7.8); hR.textColor = new Color(theme.primary);

    card.addSpacer(isXLMode ? 5.5 : 4.5);

    const count = cfg.telecom.lineCount === 2 ? 2 : 1;
    const lines = count === 2 ? [{ idx: 1, d: line1, st: st1 }, { idx: 2, d: line2, st: st2 }] : [{ idx: 1, d: line1, st: st1 }];

    const colsRow = card.addStack();
    colsRow.centerAlignContent();

    lines.forEach((item, i) => {
      const alias = cfg.telecom.aliases[item.idx] || `Línea ${item.idx}`;
      const cId = (item.d && item.d.carrier) || cfg.telecom.carriers[item.idx] || "att";
      const cInfo = CARRIERS[cId] || CARRIERS.att;

      const box = createBentoCard(colsRow, theme, [isXLMode ? 6 : 3.2, 7.5, isXLMode ? 6 : 3.2, 7.5], 8.5, item.st && item.st.pctUsed >= 85 ? theme.danger : null);
      const rWrap = box.addStack(); rWrap.centerAlignContent();

      const pillH = isXLMode ? 48 : 29;
      const pill = rWrap.addImage(getCachedAccentPill(cInfo.brandColor, 3, pillH));
      pill.imageSize = new Size(3, pillH);
      rWrap.addSpacer(5.5);

      const ringDim = isXLMode ? 48 : 29;
      const ringStroke = isXLMode ? 5 : 4.2;
      const ratio = item.st ? item.st.pctUsed / 100 : 0;
      const ringTop = item.st ? (item.st.avail >= 100 ? item.st.avail.toFixed(0) : item.st.avail.toFixed(1)) : "--";
      const ringImg = getCachedRingGauge(ringDim, ratio, theme, ringStroke, ringTop, isXLMode ? "GB" : null);
      const rImgW = rWrap.addImage(ringImg);
      rImgW.imageSize = new Size(ringDim, ringDim);
      rWrap.addSpacer(6);

      const infoCol = rWrap.addStack(); infoCol.layoutVertically();
      const lTop = infoCol.addStack(); lTop.centerAlignContent();
      const nm = lTop.addText(alias);
      nm.font = Font.boldSystemFont(isXLMode ? 10.5 : 10); nm.textColor = new Color(theme.textMain); nm.lineLimit = 1;
      lTop.addSpacer(3);
      const cTag = lTop.addText(cInfo.shortName);
      cTag.font = Font.boldSystemFont(7.4); cTag.textColor = new Color(cInfo.brandColor);
      lTop.addSpacer();

      if (item.st) {
        infoCol.addSpacer(1.5);
        const lMid = infoCol.addText(`${item.st.used.toFixed(1)} / ${item.st.total.toFixed(1)} GB`);
        lMid.font = tabularFont(isXLMode ? 9 : 8.2, "semibold"); lMid.textColor = new Color(theme.textSub); lMid.lineLimit = 1;

        infoCol.addSpacer(1.5);
        const lBot = infoCol.addText(item.st.daysLeft !== null ? `${item.st.daysLeft}d · ${item.st.dailyQuota.toFixed(2)} G/d` : `${Math.round(item.st.pctUsed)}% usado`);
        lBot.font = tabularFont(isXLMode ? 8.5 : 8, "semibold"); lBot.textColor = new Color(theme.primary); lBot.lineLimit = 1;
      } else {
        infoCol.addSpacer(2);
        const noD = infoCol.addText("Sin caché");
        noD.font = Font.systemFont(8.5); noD.textColor = new Color(theme.textSub);
      }

      if (i < lines.length - 1) colsRow.addSpacer(6);
    });

    const totAvail = (st1 ? st1.avail : 0) + (st2 && count === 2 ? st2.avail : 0);
    const totUsed = (st1 ? st1.used : 0) + (st2 && count === 2 ? st2.used : 0);
    const totBolsa = (st1 ? st1.total : 0) + (st2 && count === 2 ? st2.total : 0);
    const totRatio = totBolsa > 0 ? Math.max(0, Math.min(1, totUsed / totBolsa)) : 0;
    const totColor = getGradientColor(totRatio, theme);

    card.addSpacer(isXLMode ? 6 : 4.5);
    const totalBox = createBentoCard(card, theme, [isXLMode ? 5.5 : 3.2, 8.5, isXLMode ? 5.5 : 4.5, 8.5], 8);
    const tRow = totalBox.addStack(); tRow.centerAlignContent();
    const tLeft = tRow.addText(`Total libre: ${totAvail.toFixed(2)} GB`);
    tLeft.font = tabularFont(isXLMode ? 9.5 : 8.8, "bold"); tLeft.textColor = new Color(totColor);
    tRow.addSpacer();
    const tRight = tRow.addText(`Gastado: ${totUsed.toFixed(2)} / ${totBolsa.toFixed(2)} GB (${Math.round(totRatio * 100)}%)`);
    tRight.font = tabularFont(isXLMode ? 8.8 : 8, "semibold"); tRight.textColor = new Color(theme.textSub);

    totalBox.addSpacer(isXLMode ? 3.5 : 2.5);
    addNativeProgressBar(totalBox, totRatio, barW, isXLMode ? 5 : 4, theme.trackBg, totColor);

    return card;
  };

  // ======================================================
  // 3. VISTA LARGE (4x4): TIPOGRAFÍA AMPLIADA + CERO ESPACIOS VACÍOS
  // ======================================================
  if (isLarge) {
    const body = widget.addStack();
    body.layoutVertically();
    body.setPadding(3.5, 9.5, 3.5, 9.5);

    renderWeatherModuleCard(body, 1, 3.2, false);
    body.addSpacer(3);
    renderVehiclesModuleCard(body, 2, 3.2, false);
    body.addSpacer(3);
    renderTelecomRingsModuleCard(body, baseW - 56, 3.2, false);
    body.addSpacer(3);

    const nextBox = createBentoCard(body, theme, [3.2, 9.5, 3.2, 9.5], 8.5);
    const nTop = nextBox.addStack(); nTop.centerAlignContent();
    addSymbol(nTop, "calendar", 9, theme.accent2);
    nTop.addSpacer(4.5);
    const nCal = nTop.addText(nextEvent);
    nCal.font = Font.semiboldSystemFont(8.8); nCal.textColor = new Color(theme.textMain); nCal.lineLimit = 1;
    nTop.addSpacer();
    addSymbol(nTop, "sunrise.fill", 8.5, theme.warning);
    nTop.addSpacer(3);
    const nSun = nTop.addText(`↑${sunrise} ↓${sunset}`);
    nSun.font = tabularFont(8.4); nSun.textColor = new Color(theme.cyan);

    nextBox.addSpacer(2.5);
    const nBot = nextBox.addStack(); nBot.centerAlignContent();
    const tmrStatus = blockedTomorrow.length === 0
      ? `Mañana (${tomorrowRule.short}): Circulan todos`
      : `Mañana descansa: ${blockedTomorrow.map(c => c.apodo).join(", ")}`;
    const nCar = nBot.addText(tmrStatus);
    nCar.font = Font.semiboldSystemFont(8.4);
    nCar.textColor = new Color(blockedTomorrow.length === 0 ? theme.success : theme.warning);
    nCar.lineLimit = 1;
    nBot.addSpacer();
    if (tmrMax !== null) {
      addSymbol(nBot, getWeatherSFSymbol(tmrCode, 1), 8.5, theme.primary);
      nBot.addSpacer(3);
      const nW = nBot.addText(`Mañ: ${tmrMax}°/${tmrMin}° (${tmrRain}%)`);
      nW.font = tabularFont(8.2, "medium"); nW.textColor = new Color(theme.textSub);
    }

    body.addSpacer();
    renderAppWindowFooter(body, theme, "Command Center · Resumen diario", weatherData?.updatedAt, true);
    return widget;
  }

  // ======================================================
  // 4. VISTA EXTRA LARGE (4x6): RELLENO COMPLETO DE BORDE A BORDE
  // ======================================================
  const xlBody = widget.addStack();
  xlBody.layoutVertically();
  xlBody.setPadding(8, 11, 7, 11);

  renderWeatherModuleCard(xlBody, 4, 7.5, true);
  xlBody.addSpacer(7);
  renderVehiclesModuleCard(xlBody, 3, 7.5, true);
  xlBody.addSpacer(7);
  renderTelecomRingsModuleCard(xlBody, baseW - 58, 7.5, true);
  xlBody.addSpacer(7);

  const astroCalCard = createBentoCard(xlBody, theme, [6.5, 10, 6.5, 10], 10);
  const rCal = astroCalCard.addStack(); rCal.centerAlignContent();
  addSymbol(rCal, "calendar", 10, theme.accent2);
  rCal.addSpacer(5);
  const tCal = rCal.addText(nextEvent);
  tCal.font = Font.semiboldSystemFont(9.5); tCal.textColor = new Color(theme.textMain); tCal.lineLimit = 1;
  rCal.addSpacer();
  addSymbol(rCal, "sunrise.fill", 9.5, theme.warning);
  rCal.addSpacer(4);
  const tSun = rCal.addText(`Sol ↑${sunrise}  ↓${sunset}`);
  tSun.font = tabularFont(9, "medium"); tSun.textColor = new Color(theme.cyan);

  xlBody.addSpacer();
  renderAppWindowFooter(xlBody, theme, "Command Center · Clima, Movilidad y Datos", weatherData?.updatedAt, false);

  return widget;
}

// ======================================================
// 8. PANEL DE CONTROL APPLE HIG COMPLETO CON PREVIEW EN VIVO
// ======================================================

function buildControlPanelHTML(stateJSON) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<style>
  :root {
    --bg: #F2F2F7; --card: #FFFFFF; --text: #000000; --sec: #8E8E93;
    --sep: rgba(60,60,67,0.14); --blue: #007AFF; --green: #34C759; --red: #FF3B30; --orange: #FF9500; --purple: #AF52DE;
    --seg: rgba(118,118,128,0.12); --thumb: #FFFFFF; --inp: rgba(118,118,128,0.08);
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #000000; --card: #1C1C1E; --text: #FFFFFF; --sec: #8E8E93;
      --sep: rgba(84,84,88,0.36); --blue: #0A84FF; --green: #30D158; --red: #FF453A; --orange: #FF9F0A; --purple: #BF5AF2;
      --seg: rgba(118,118,128,0.24); --thumb: #3A3A3C; --inp: rgba(118,118,128,0.18);
    }
  }
  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; font-family: -apple-system, BlinkMacSystemFont, sans-serif; }
  body { margin: 0; background: var(--bg); color: var(--text); padding-bottom: calc(82px + env(safe-area-inset-bottom)); }
  .nav { position: sticky; top: 0; z-index: 20; background: var(--bg); border-bottom: 0.5px solid var(--sep); padding: calc(10px + env(safe-area-inset-top)) 16px 10px; display: flex; justify-content: space-between; align-items: center; }
  .nav-btn { color: var(--blue); background: none; border: none; font-size: 16px; font-weight: 600; cursor: pointer; }
  .title { font-size: 26px; font-weight: 700; padding: 12px 18px 2px; margin: 0; }
  .sub { font-size: 13px; color: var(--sec); padding: 0 18px 10px; margin: 0; }
  .sec-hdr { font-size: 12px; font-weight: 600; color: var(--sec); text-transform: uppercase; padding: 14px 20px 6px; }
  .card { margin: 0 16px 12px; background: var(--card); border-radius: 14px; overflow: hidden; }
  .row { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-bottom: 0.5px solid var(--sep); }
  .row:last-child { border-bottom: none; }
  .inp, .sel { width: 100%; background: var(--inp); border: none; border-radius: 10px; padding: 10px 12px; font-size: 15px; color: var(--text); outline: none; margin-top: 5px; }
  .fld { padding: 10px 16px; border-bottom: 0.5px solid var(--sep); }
  .fld:last-child { border-bottom: none; }
  .lbl { font-size: 12px; font-weight: 600; color: var(--sec); }
  .btn { margin: 10px 16px; width: calc(100% - 32px); background: var(--blue); color: #FFF; border: none; border-radius: 12px; padding: 13px; font-size: 15px; font-weight: 600; cursor: pointer; }
  .btn.green { background: var(--green); }
  .tabs { position: fixed; bottom: 0; left: 0; right: 0; background: var(--card); border-top: 0.5px solid var(--sep); display: flex; padding: 8px 0 calc(8px + env(safe-area-inset-bottom)); z-index: 30; }
  .tab { flex: 1; background: none; border: none; color: var(--sec); font-size: 11px; font-weight: 600; display: flex; flex-direction: column; align-items: center; gap: 3px; cursor: pointer; }
  .tab.active { color: var(--blue); }
  .view { display: none; }
  .view.active { display: block; }
  .toast { position: fixed; top: 16px; left: 50%; transform: translate(-50%, -150%); background: var(--card); border: 0.5px solid var(--sep); padding: 9px 18px; border-radius: 99px; font-size: 13px; font-weight: 600; box-shadow: 0 6px 20px rgba(0,0,0,0.25); transition: transform 0.3s ease; z-index: 99; }
  .toast.show { transform: translate(-50%, 0); }

  .ios-sw { position: relative; width: 48px; height: 28px; background: var(--seg); border-radius: 99px; transition: background 0.25s; cursor: pointer; flex-shrink: 0; }
  .ios-sw.on { background: var(--green); }
  .ios-sw::after { content: ""; position: absolute; top: 2px; left: 2px; width: 24px; height: 24px; border-radius: 50%; background: #FFF; box-shadow: 0 2px 4px rgba(0,0,0,0.2); transition: transform 0.25s; }
  .ios-sw.on::after { transform: translateX(20px); }

  .stage { margin: 8px 16px 12px; border-radius: 20px; padding: 16px 12px; background: radial-gradient(circle at 20% 20%, #1D4ED8 0%, #0F172A 80%); box-shadow: 0 8px 22px rgba(0,0,0,0.22); }
  .seg-bar { display: flex; background: var(--seg); border-radius: 9px; padding: 2px; margin: 0 16px 10px; }
  .seg-b { flex: 1; border: none; background: transparent; color: var(--text); font-size: 12px; font-weight: 600; padding: 6px; border-radius: 7px; cursor: pointer; }
  .seg-b.active { background: var(--thumb); box-shadow: 0 1px 3px rgba(0,0,0,0.15); }
  .theme-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 9px; margin: 0 16px 14px; }
  .t-tile { background: var(--card); border-radius: 13px; padding: 10px 12px; border: 2px solid transparent; cursor: pointer; display: flex; align-items: center; justify-content: space-between; }
  .t-tile.selected { border-color: var(--blue); }
  .t-dot { width: 22px; height: 22px; border-radius: 7px; border: 1px solid rgba(128,128,128,0.3); }
</style>
</head>
<body>
<div id="toast" class="toast">Listo</div>
<div class="nav">
  <span style="font-weight:700; font-size:15px;">JBDA Command Center</span>
  <button class="nav-btn" onclick="send('close')">Listo</button>
</div>

<!-- TAB 1: ESTUDIO VISUAL -->
<div id="v-home" class="view active">
  <h1 class="title">Estudio Visual</h1>
  <p class="sub">Ventana macOS · Previsualización en vivo por tamaño y tema</p>

  <div class="seg-bar">
    <button id="sz-small" class="seg-b" onclick="setPrevSize('small')">Small</button>
    <button id="sz-medium" class="seg-b active" onclick="setPrevSize('medium')">Medium</button>
    <button id="sz-large" class="seg-b" onclick="setPrevSize('large')">Large</button>
    <button id="sz-xl" class="seg-b" onclick="setPrevSize('xl')">XL</button>
  </div>

  <div class="stage">
    <div id="preview-mount" style="display:flex; justify-content:center;"></div>
  </div>

  <button class="btn green" onclick="syncAll()">↻ Sincronizar Clima, CAMe y Líneas</button>

  <div class="sec-hdr">Paleta de Ventana (Toca para previsualizar)</div>
  <div id="theme-grid" class="theme-grid"></div>
</div>

<!-- TAB 2: CLIMA, GPS Y BRIEFINGS -->
<div id="v-weather" class="view">
  <h1 class="title">Clima y Briefings</h1>
  <p class="sub">GPS automático + 3 reportes diarios (07:30, 13:00, 20:30)</p>

  <div class="card" id="weather-status-card"></div>

  <div class="sec-hdr">Ubicación</div>
  <div class="card">
    <div class="row">
      <div><strong>Ubicación automática (GPS)</strong><div style="font-size:12px;color:var(--sec);">Detecta tu municipio o alcaldía</div></div>
      <div id="sw-gps" class="ios-sw on" onclick="toggleBool('weather', 'useGPS', this)"></div>
    </div>
    <div id="city-box" class="fld" style="display:none;">
      <div class="lbl">Ciudad manual</div>
      <input id="inp-city" class="inp" type="text" placeholder="Ej. Guadalajara, Monterrey, CDMX">
      <button class="btn" style="margin:10px 0 0; width:100%;" onclick="saveCity()">Buscar Ciudad</button>
    </div>
  </div>

  <div class="sec-hdr">Alertas y Notificaciones</div>
  <div class="card">
    <div class="row">
      <div><strong>Briefings diarios (3 al día)</strong><div style="font-size:12px;color:var(--sec);">Mañana (07:30), Tarde (13:00) y Noche (20:30)</div></div>
      <div id="sw-briefings" class="ios-sw on" onclick="toggleBool('weather', 'dailyBriefingsEnabled', this)"></div>
    </div>
    <div class="row">
      <div><strong>Alertas climáticas críticas</strong><div style="font-size:12px;color:var(--sec);">Tormentas, UV extremo o lluvia ≥75%</div></div>
      <div id="sw-wnotif" class="ios-sw on" onclick="toggleBool('weather', 'notificationsEnabled', this)"></div>
    </div>
  </div>
</div>

<!-- TAB 3: VEHÍCULOS Y VERIFICACIÓN -->
<div id="v-cars" class="view">
  <h1 class="title">Movilidad CDMX</h1>
  <p class="sub">Hoy No Circula, Contingencia CAMe y Verificación</p>

  <div class="card">
    <div class="row">
      <div><strong>Alertas CAMe y Verificación</strong><div style="font-size:12px;color:var(--sec);">Notifica contingencia o cierre en ≤10 días</div></div>
      <div id="sw-vnotif" class="ios-sw on" onclick="toggleBool('vehicular', 'notificationsEnabled', this)"></div>
    </div>
  </div>

  <div class="sec-hdr">Mis Vehículos</div>
  <div id="cars-list"></div>

  <div class="sec-hdr" id="car-form-title">Registrar Vehículo</div>
  <div class="card">
    <div class="fld"><div class="lbl">Apodo</div><input id="c-apodo" class="inp" placeholder="Ej. Camioneta"></div>
    <div class="fld"><div class="lbl">Placa</div><input id="c-placa" class="inp" placeholder="Ej. PYV433D" style="text-transform:uppercase;"></div>
    <div class="fld"><div class="lbl">Motorización</div>
      <select id="c-tipo" class="sel"><option>Gasolina / Diésel</option><option>Híbrido (HEV / PHEV)</option><option>Eléctrico (EV)</option></select>
    </div>
    <div class="fld"><div class="lbl">Estado</div>
      <select id="c-estado" class="sel">
        <option>CDMX</option><option>Estado de México</option><option>Morelos</option><option>Hidalgo</option><option>Puebla</option><option>Tlaxcala</option><option>Querétaro</option><option>Otro estado (Foráneo)</option>
      </select>
    </div>
    <div class="fld"><div class="lbl">Holograma</div>
      <select id="c-holo" class="sel"><option>00</option><option selected>0</option><option>1</option><option>2</option><option>Exento</option></select>
    </div>
  </div>
  <button class="btn" id="btn-save-car" onclick="saveCar()">+ Guardar Vehículo</button>
</div>

<!-- TAB 4: TELECOM DUAL-SIM -->
<div id="v-telecom" class="view">
  <h1 class="title">Líneas Móviles</h1>
  <p class="sub">Credenciales cifradas en Keychain de iOS</p>

  <div class="card">
    <div class="row">
      <div><strong>Alertas de saldo bajo</strong><div style="font-size:12px;color:var(--sec);">Avisa con ≤15% libre o ≤2 días al corte</div></div>
      <div id="sw-tnotif" class="ios-sw on" onclick="toggleBool('telecom', 'notificationsEnabled', this)"></div>
    </div>
  </div>

  <div class="card">
    <div class="fld"><div class="lbl">Cantidad de líneas</div>
      <select id="t-count" class="sel" onchange="toggleL2()"><option value="1">1 Línea</option><option value="2">2 Líneas (Dual-SIM)</option></select>
    </div>
    <div class="fld"><div class="lbl">Línea 1 · Operador y Etiqueta</div>
      <select id="t-c1" class="sel"><option value="att">AT&T México</option><option value="telcel">Telcel</option></select>
      <input id="t-a1" class="inp" placeholder="Etiqueta (Ej. Personal)">
      <input id="t-u1" class="inp" type="tel" placeholder="Número a 10 dígitos">
      <input id="t-p1" class="inp" type="password" placeholder="Contraseña portal">
    </div>
    <div id="l2-box" class="fld" style="display:none;"><div class="lbl">Línea 2 · Operador y Etiqueta</div>
      <select id="t-c2" class="sel"><option value="att">AT&T México</option><option value="telcel">Telcel</option></select>
      <input id="t-a2" class="inp" placeholder="Etiqueta (Ej. Trabajo)">
      <input id="t-u2" class="inp" type="tel" placeholder="Número a 10 dígitos">
      <input id="t-p2" class="inp" type="password" placeholder="Contraseña portal">
    </div>
  </div>
  <button class="btn" onclick="saveTelecom()">Guardar y Sincronizar Líneas</button>
</div>

<div class="tabs">
  <button class="tab active" onclick="switchTab('home', this)"><span>🎨</span>Estudio</button>
  <button class="tab" onclick="switchTab('weather', this)"><span>🌤️</span>Clima</button>
  <button class="tab" onclick="switchTab('cars', this)"><span>🚗</span>Autos</button>
  <button class="tab" onclick="switchTab('telecom', this)"><span>📶</span>Datos</button>
</div>

<script>
  let S = ${stateJSON};
  let prevSize = "medium";
  let editCarIdx = -1;

  function send(action, data = {}) { window.location.href = "jbda://hub?data=" + encodeURIComponent(JSON.stringify({ action, ...data })); }
  function toast(m) { const t = document.getElementById("toast"); t.textContent = m; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2200); }

  function switchTab(id, el) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
    document.getElementById("v-" + id).classList.add("active");
    el.classList.add("active");
  }

  function setPrevSize(sz) {
    prevSize = sz;
    ["small", "medium", "large", "xl"].forEach(k => document.getElementById("sz-" + k).classList.toggle("active", k === sz));
    renderPreview();
  }

  function selectTheme(k) {
    S.cfg.themeKey = k;
    send("saveGeneral", { themeKey: k });
    render();
    toast("Tema: " + S.themes[k].name);
  }

  function toggleBool(mod, key, el) {
    const next = !S.cfg[mod][key];
    S.cfg[mod][key] = next;
    el.classList.toggle("on", next);
    if (mod === "weather" && key === "useGPS") {
      document.getElementById("city-box").style.display = next ? "none" : "block";
    }
    send("saveToggle", { mod, key, value: next });
    toast("Ajuste guardado");
  }

  function renderPreview() {
    const t = S.themes[S.cfg.themeKey] || S.themes.macos;
    const temp = S.weatherTemp !== null ? S.weatherTemp : 20;
    const city = S.weatherCity || "CDMX";
    const c0 = S.evalCars[0] || { apodo: "Camioneta", endingLabel: "•2", circulates: true, schedule: { hex: "#22C55E" }, verification: { compactLabel: "Próx: Abr-May", colorHex: "#30D158" } };
    const c1 = S.evalCars[1] || { apodo: "Cisne", endingLabel: "•3", circulates: true, schedule: { hex: "#EF4444" }, verification: { compactLabel: "Próx: Mar-Abr", colorHex: "#30D158" } };
    const l1 = S.line1 || { availableGB: 1.9, consumedGB: 3.1, totalGB: 5.0, daysLeft: 22 };
    const l2 = S.line2 || { availableGB: 3.6, consumedGB: 0.4, totalGB: 4.0, daysLeft: 26 };
    const totAvail = (l1.availableGB + (S.cfg.telecom.lineCount === 2 ? l2.availableGB : 0)).toFixed(2);
    const p1 = Math.round((l1.consumedGB / l1.totalGB) * 100);
    const p2 = Math.round((l2.consumedGB / l2.totalGB) * 100);

    const macBar = \`
      <div style="background:\${t.titleBarBg}; padding:5px 10px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.1);">
        <div style="display:flex; gap:4.5px;">
          <i style="width:7px;height:7px;border-radius:50%;background:#FF5F56;display:block;"></i>
          <i style="width:7px;height:7px;border-radius:50%;background:#FFBD2E;display:block;"></i>
          <i style="width:7px;height:7px;border-radius:50%;background:#27C93F;display:block;"></i>
        </div>
        <span style="font-size:9.5px; font-weight:600; color:\${t.textMain};">Command Center</span>
        <span style="font-size:7.5px; font-weight:800; color:\${t.success}; background:\${t.success}25; padding:1px 5px; border-radius:4px;">Sin conting.</span>
      </div>\`;

    const mount = document.getElementById("preview-mount");
    if (prevSize === "small") {
      mount.innerHTML = \`
        <div style="width:168px; height:168px; border-radius:20px; overflow:hidden; background:linear-gradient(180deg,\${t.bgStart},\${t.bgEnd}); border:1px solid rgba(255,255,255,0.15); display:flex; flex-direction:column;">
          \${macBar}
          <div style="padding:6px; flex:1; display:flex; flex-direction:column; justify-content:space-between;">
            <div style="background:rgba(255,255,255,0.06); border-radius:8px; padding:5px 7px; font-size:9.5px; color:\${t.warning}; font-weight:700;">☀ \${temp}°C · Despejado</div>
            <div style="background:rgba(255,255,255,0.06); border-radius:8px; padding:5px 7px; font-size:9.5px; color:\${t.textMain}; font-weight:700; display:flex; justify-content:space-between;"><span>\${c0.apodo}</span><span style="color:\${t.success};">OK</span></div>
            <div style="background:rgba(255,255,255,0.06); border-radius:8px; padding:5px 7px; font-size:9.5px; color:\${t.primary}; font-weight:700;">📶 \${totAvail} GB libres</div>
          </div>
        </div>\`;
      return;
    }

    if (prevSize === "medium") {
      mount.innerHTML = \`
        <div style="width:100%; max-width:335px; border-radius:20px; overflow:hidden; background:linear-gradient(180deg,\${t.bgStart},\${t.bgEnd}); border:1px solid rgba(255,255,255,0.15);">
          \${macBar}
          <div style="padding:7px 9px; display:flex; flex-direction:column; gap:5px;">
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:5px; font-size:8.5px;">
              <div style="background:rgba(255,255,255,0.06); border-radius:8px; padding:6px;">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <strong style="color:\${t.warning}; font-size:12px;">☀ \${temp}° Despejado</strong>
                  <span style="color:\${t.cyan}; font-weight:700; font-size:7.5px;">AQI 91</span>
                </div>
                <div style="color:\${t.success}; font-weight:700; margin-top:2px;">\${city}</div>
                <div style="color:\${t.cyan}; margin-top:2px;">17:00: 19° (0% 💧)</div>
              </div>
              <div style="background:rgba(255,255,255,0.06); border-radius:8px; padding:6px; display:flex; flex-direction:column; gap:3px;">
                <div style="display:flex; justify-content:space-between;">
                  <strong style="color:\${t.textMain};">\${c0.apodo} (\${c0.endingLabel})</strong>
                  <span style="color:\${t.success}; font-weight:800;">CIRCULA</span>
                </div>
                <div style="display:flex; justify-content:space-between;">
                  <strong style="color:\${t.textMain};">\${c1.apodo} (\${c1.endingLabel})</strong>
                  <span style="color:\${t.success}; font-weight:800;">CIRCULA</span>
                </div>
              </div>
            </div>
            <div style="background:rgba(255,255,255,0.06); border-radius:8px; padding:5px 8px; font-size:8px;">
              <div style="display:flex; justify-content:space-between; margin-bottom:3px;">
                <strong style="color:\${t.success};">L1: \${l1.availableGB.toFixed(1)}G (\${l1.daysLeft}d) · L2: \${l2.availableGB.toFixed(1)}G (\${l2.daysLeft}d)</strong>
                <strong style="color:\${t.primary};">Libre: \${totAvail} GB</strong>
              </div>
              <div style="height:4px; background:\${t.trackBg}; border-radius:99px; overflow:hidden;"><div style="width:39%; height:100%; background:\${t.primary};"></div></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:8px; color:\${t.textSub};">
              <span>📅 Agenda libre hoy</span>
              <span style="color:\${t.primary}; font-weight:600;">↻ 15:04</span>
            </div>
          </div>
        </div>\`;
      return;
    }

    mount.innerHTML = \`
      <div style="width:100%; max-width:335px; border-radius:20px; overflow:hidden; background:linear-gradient(180deg,\${t.bgStart},\${t.bgEnd}); border:1px solid rgba(255,255,255,0.15);">
        \${macBar}
        <div style="padding:8px 10px; display:flex; flex-direction:column; gap:6px; font-size:8.5px;">
          <div style="background:rgba(255,255,255,0.06); border-radius:9px; padding:7px 9px;">
            <div style="color:\${t.textMuted}; font-weight:700; font-size:7.5px;">📍 CLIMA · \${city.toUpperCase()}</div>
            <div style="color:\${t.warning}; font-size:12px; font-weight:800; margin-top:2px;">☀ \${temp}°C · Despejado</div>
          </div>
          <div style="background:rgba(255,255,255,0.06); border-radius:9px; padding:7px 9px; display:flex; justify-content:space-between; align-items:center;">
            <strong style="color:\${t.textMain};">\${c0.apodo} (\${c0.endingLabel})</strong>
            <span style="color:\${t.success}; font-weight:800;">CIRCULA</span>
          </div>
          <div style="background:rgba(255,255,255,0.06); border-radius:9px; padding:7px 9px;">
            <div style="display:flex; gap:8px; align-items:center; margin-bottom:6px;">
              <div style="flex:1; display:flex; align-items:center; gap:7px; background:rgba(255,255,255,0.04); padding:5px; border-radius:7px;">
                <div style="width:32px;height:32px;border-radius:50%;background:conic-gradient(\${t.gradStops[0]} 0%, \${t.primary} \${p1}%, \${t.trackBg} \${p1}% 100%);display:flex;align-items:center;justify-content:center;">
                  <div style="width:23px;height:23px;border-radius:50%;background:\${t.bgEnd};display:flex;align-items:center;justify-content:center;color:\${t.textMain};font-weight:800;font-size:8px;">\${l1.availableGB.toFixed(1)}</div>
                </div>
                <div><strong style="color:\${t.textMain};">Línea 1</strong><div style="color:\${t.textSub};font-size:7.5px;">Corte \${l1.daysLeft}d</div></div>
              </div>
              <div style="flex:1; display:flex; align-items:center; gap:7px; background:rgba(255,255,255,0.04); padding:5px; border-radius:7px;">
                <div style="width:32px;height:32px;border-radius:50%;background:conic-gradient(\${t.gradStops[0]} 0%, \${t.primary} \${p2}%, \${t.trackBg} \${p2}% 100%);display:flex;align-items:center;justify-content:center;">
                  <div style="width:23px;height:23px;border-radius:50%;background:\${t.bgEnd};display:flex;align-items:center;justify-content:center;color:\${t.textMain};font-weight:800;font-size:8px;">\${l2.availableGB.toFixed(1)}</div>
                </div>
                <div><strong style="color:\${t.textMain};">Línea 2</strong><div style="color:\${t.textSub};font-size:7.5px;">Corte \${l2.daysLeft}d</div></div>
              </div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:8px; margin-bottom:3px;">
              <strong style="color:\${t.success};">Total libre: \${totAvail} GB</strong>
              <span style="color:\${t.textSub};">Datos consolidados</span>
            </div>
            <div style="height:4px; background:\${t.trackBg}; border-radius:99px; overflow:hidden;"><div style="width:39%; height:100%; background:\${t.primary};"></div></div>
          </div>
          <div style="display:flex; justify-content:space-between; font-size:8px; color:\${t.textMuted};">
            <span>Command Center · Resumen</span>
            <span style="color:\${t.primary}; font-weight:600;">↻ Actualizado 15:04</span>
          </div>
        </div>
      </div>\`;
  }

  function render() {
    const tg = document.getElementById("theme-grid");
    tg.innerHTML = Object.keys(S.themes).map(k => {
      const th = S.themes[k];
      const sel = k === S.cfg.themeKey ? " selected" : "";
      return \`<div class="t-tile\${sel}" onclick="selectTheme('\${k}')">
        <span style="font-size:12.5px; font-weight:600;">\${th.name}</span>
        <span class="t-dot" style="background:linear-gradient(135deg,\${th.bgStart},\${th.primary});"></span>
      </div>\`;
    }).join("");

    renderPreview();

    const useGPS = S.cfg.weather.useGPS !== false;
    document.getElementById("sw-gps").classList.toggle("on", useGPS);
    document.getElementById("city-box").style.display = useGPS ? "none" : "block";
    document.getElementById("inp-city").value = S.cfg.weather.manualCity || "";
    document.getElementById("sw-briefings").classList.toggle("on", S.cfg.weather.dailyBriefingsEnabled !== false);
    document.getElementById("sw-wnotif").classList.toggle("on", S.cfg.weather.notificationsEnabled !== false);

    const wCard = document.getElementById("weather-status-card");
    const gpsTxt = useGPS ? (S.gpsFallback ? "⚠️ GPS sin señal (usando respaldo)" : "📍 GPS Activo") : "🏙️ Ciudad Fija";
    wCard.innerHTML = \`
      <div class="row"><strong>Ubicación actual</strong><span>\${S.weatherCity} (\${gpsTxt})</span></div>
      <div class="row"><strong>Temperatura</strong><span>\${S.weatherTemp !== null ? S.weatherTemp + "°C" : "--"}</span></div>
    \`;

    document.getElementById("sw-vnotif").classList.toggle("on", S.cfg.vehicular.notificationsEnabled !== false);
    const cl = document.getElementById("cars-list");
    cl.innerHTML = S.evalCars.map((v, i) => \`
      <div class="card">
        <div class="row">
          <div>
            <strong>\${v.apodo} (\${v.endingLabel})</strong>
            <div style="font-size:12px;color:var(--sec);">\${v.placa} · \${v.estado} · H-\${v.holograma}</div>
            <div style="font-size:11.5px;color:\${v.verification.colorHex};font-weight:600;margin-top:2px;">● \${v.verification.shortLabel}</div>
          </div>
          <div style="display:flex; flex-direction:column; gap:6px; align-items:flex-end;">
            <button style="background:none;border:none;color:var(--blue);font-weight:600;font-size:13px;" onclick="editCar(\${i})">Editar</button>
            <button style="background:none;border:none;color:var(--green);font-weight:600;font-size:12px;" onclick="verifyCar(\${i})">✓ Verificado</button>
            <button style="background:none;border:none;color:var(--red);font-weight:600;font-size:12px;" onclick="delCar(\${i})">Eliminar</button>
          </div>
        </div>
      </div>\`).join("");

    document.getElementById("sw-tnotif").classList.toggle("on", S.cfg.telecom.notificationsEnabled !== false);
    document.getElementById("t-count").value = String(S.cfg.telecom.lineCount || 1);
    document.getElementById("t-c1").value = S.cfg.telecom.carriers[1] || "att";
    document.getElementById("t-a1").value = S.cfg.telecom.aliases[1] || "Personal";
    document.getElementById("t-u1").value = S.creds[1]?.username || "";
    document.getElementById("t-p1").value = S.creds[1]?.password || "";
    document.getElementById("t-c2").value = S.cfg.telecom.carriers[2] || "att";
    document.getElementById("t-a2").value = S.cfg.telecom.aliases[2] || "Trabajo";
    document.getElementById("t-u2").value = S.creds[2]?.username || "";
    document.getElementById("t-p2").value = S.creds[2]?.password || "";
    toggleL2();
  }

  function onUpdated(newS, msg) { S = newS; render(); if (msg) toast(msg); }
  function syncAll() { toast("Sincronizando..."); send("syncAll"); }
  function saveCity() { const c = document.getElementById("inp-city").value.trim(); if (c) { toast("Buscando ciudad..."); send("saveCity", { city: c }); } }

  function editCar(idx) {
    const v = S.vehicles[idx];
    if (!v) return;
    editCarIdx = idx;
    document.getElementById("car-form-title").textContent = "Editando: " + v.apodo;
    document.getElementById("btn-save-car").textContent = "Guardar Cambios";
    document.getElementById("c-apodo").value = v.apodo || "";
    document.getElementById("c-placa").value = v.placa || "";
    document.getElementById("c-tipo").value = v.tipo || "Gasolina / Diésel";
    document.getElementById("c-estado").value = v.estado || "CDMX";
    document.getElementById("c-holo").value = v.holograma || "0";
  }

  function saveCar() {
    const apodo = document.getElementById("c-apodo").value.trim();
    const placa = document.getElementById("c-placa").value.trim().toUpperCase();
    if (!apodo || !placa) return toast("Completa apodo y placa");
    send("saveCar", {
      editIdx: editCarIdx,
      vehicle: {
        apodo, placa,
        tipo: document.getElementById("c-tipo").value,
        estado: document.getElementById("c-estado").value,
        holograma: document.getElementById("c-holo").value
      }
    });
    editCarIdx = -1;
    document.getElementById("car-form-title").textContent = "Registrar Vehículo";
    document.getElementById("btn-save-car").textContent = "+ Guardar Vehículo";
    document.getElementById("c-apodo").value = ""; document.getElementById("c-placa").value = "";
  }

  function verifyCar(idx) { send("verifyCar", { idx }); }
  function delCar(idx) { send("delCar", { idx }); }
  function toggleL2() { document.getElementById("l2-box").style.display = document.getElementById("t-count").value === "2" ? "block" : "none"; }
  function saveTelecom() {
    toast("Guardando y sincronizando...");
    send("saveTelecom", {
      lineCount: Number(document.getElementById("t-count").value),
      c1: document.getElementById("t-c1").value, a1: document.getElementById("t-a1").value, u1: document.getElementById("t-u1").value, p1: document.getElementById("t-p1").value,
      c2: document.getElementById("t-c2").value, a2: document.getElementById("t-a2").value, u2: document.getElementById("t-u2").value, p2: document.getElementById("t-p2").value
    });
  }
  render();
</script>
</body>
</html>`;
}

async function gatherFullState(forceNetwork = false) {
  const cfg = loadAllSettings();
  const [weatherData, nextEvent, contingency] = await Promise.all([
    fetchWeatherModule(forceNetwork, cfg.weather),
    getNextCalendarEvent(),
    fetchContingencyModule(forceNetwork)
  ]);
  const vehicles = readJSON(pDocs(APP_CONFIG.vehAutosFile), []);
  const line1 = readTelecomLine(1);
  const line2 = readTelecomLine(2);
  return { cfg, weatherData, nextEvent, contingency, vehicles, line1, line2 };
}

function buildUIState(full) {
  const evalCars = (full.vehicles || []).map(v => evaluateVehicle(v, full.contingency));
  return {
    cfg: full.cfg,
    themes: THEMES,
    weatherTemp: full.weatherData?.weather ? Math.round(full.weatherData.weather.current.temperature_2m) : null,
    weatherCity: full.weatherData?.city || "CDMX",
    gpsFallback: Boolean(full.weatherData?.gpsFallback),
    contingency: full.contingency,
    vehicles: full.vehicles,
    evalCars,
    line1: full.line1,
    line2: full.line2,
    creds: { 1: getLineCreds(1), 2: getLineCreds(2) }
  };
}

async function openControlPanel() {
  const wv = new WebView();
  const full = await gatherFullState(false);
  await evaluateAllSmartNotifications(full);
  await wv.loadHTML(buildControlPanelHTML(JSON.stringify(buildUIState(full))));

  wv.shouldAllowRequest = req => {
    const url = req.url || "";
    if (!url.startsWith("jbda://hub")) return true;
    try {
      const msg = JSON.parse(decodeURIComponent(url.split("data=")[1] || "{}"));
      if (msg.action === "close") {
        (async () => {
          const st = await gatherFullState(false);
          Script.setWidget(createUnifiedWidget(st, { immediateRefresh: true }));
          if (typeof App !== "undefined" && App.close) App.close();
        })();
        return false;
      }
      if (msg.action === "saveGeneral") {
        const cfg = loadAllSettings();
        cfg.themeKey = msg.themeKey; cfg.theme = THEMES[msg.themeKey] || THEMES.macos;
        persistSettings(cfg);
        return false;
      }
      if (msg.action === "saveToggle") {
        (async () => {
          const cfg = loadAllSettings();
          if (cfg[msg.mod]) cfg[msg.mod][msg.key] = msg.value;
          persistSettings(cfg);
          const st = await gatherFullState(msg.key === "useGPS" && msg.value === true);
          await evaluateAllSmartNotifications(st);
          await wv.evaluateJavaScript(`onUpdated(${JSON.stringify(buildUIState(st))}, "Actualizado")`);
        })();
        return false;
      }
      if (msg.action === "saveCity") {
        (async () => {
          const q = encodeURIComponent(msg.city);
          const r = await new Request(`https://geocoding-api.open-meteo.com/v1/search?name=${q}&count=1&language=es&format=json`).loadJSON().catch(() => null);
          const cfg = loadAllSettings();
          if (r?.results?.[0]) {
            cfg.weather.manualCity = r.results[0].name;
            cfg.weather.manualLat = Number(r.results[0].latitude.toFixed(2));
            cfg.weather.manualLon = Number(r.results[0].longitude.toFixed(2));
            cfg.weather.useGPS = false;
            persistSettings(cfg);
          }
          const st = await gatherFullState(true);
          await evaluateAllSmartNotifications(st);
          await wv.evaluateJavaScript(`onUpdated(${JSON.stringify(buildUIState(st))}, "Ciudad fijada: ${cfg.weather.manualCity}")`);
        })();
        return false;
      }
      if (msg.action === "saveCar") {
        (async () => {
          const list = readJSON(pDocs(APP_CONFIG.vehAutosFile), []);
          if (msg.editIdx >= 0 && list[msg.editIdx]) {
            list[msg.editIdx] = { ...list[msg.editIdx], ...msg.vehicle };
          } else {
            list.push({ id: `${Date.now()}`, ...msg.vehicle });
          }
          writeJSON(pDocs(APP_CONFIG.vehAutosFile), list);
          const st = await gatherFullState(false);
          await wv.evaluateJavaScript(`onUpdated(${JSON.stringify(buildUIState(st))}, "Vehículo guardado")`);
        })();
        return false;
      }
      if (msg.action === "verifyCar") {
        (async () => {
          const list = readJSON(pDocs(APP_CONFIG.vehAutosFile), []);
          if (list[msg.idx]) {
            const now = new Date();
            list[msg.idx].verifiedPeriod = `${now.getFullYear()}-${(now.getMonth() + 1) <= 6 ? "1" : "2"}`;
            writeJSON(pDocs(APP_CONFIG.vehAutosFile), list);
          }
          const st = await gatherFullState(false);
          await wv.evaluateJavaScript(`onUpdated(${JSON.stringify(buildUIState(st))}, "Verificación registrada")`);
        })();
        return false;
      }
      if (msg.action === "delCar") {
        (async () => {
          const list = readJSON(pDocs(APP_CONFIG.vehAutosFile), []);
          list.splice(msg.idx, 1);
          writeJSON(pDocs(APP_CONFIG.vehAutosFile), list);
          const st = await gatherFullState(false);
          await wv.evaluateJavaScript(`onUpdated(${JSON.stringify(buildUIState(st))}, "Vehículo eliminado")`);
        })();
        return false;
      }
      if (msg.action === "saveTelecom") {
        (async () => {
          const cfg = loadAllSettings();
          cfg.telecom.lineCount = msg.lineCount;
          cfg.telecom.carriers[1] = msg.c1; cfg.telecom.aliases[1] = msg.a1 || "Personal";
          if (msg.u1 && msg.p1) {
            Keychain.set(`${APP_CONFIG.keychainPrefix}L1_USER`, msg.u1);
            Keychain.set(`${APP_CONFIG.keychainPrefix}L1_PASS`, msg.p1);
          }
          if (msg.lineCount === 2) {
            cfg.telecom.carriers[2] = msg.c2; cfg.telecom.aliases[2] = msg.a2 || "Trabajo";
            if (msg.u2 && msg.p2) {
              Keychain.set(`${APP_CONFIG.keychainPrefix}L2_USER`, msg.u2);
              Keychain.set(`${APP_CONFIG.keychainPrefix}L2_PASS`, msg.p2);
            }
          }
          persistSettings(cfg);
          await syncTelecomLines();
          const st = await gatherFullState(false);
          await evaluateAllSmartNotifications(st);
          await wv.evaluateJavaScript(`onUpdated(${JSON.stringify(buildUIState(st))}, "Líneas sincronizadas")`);
        })();
        return false;
      }
      if (msg.action === "syncAll") {
        (async () => {
          await syncTelecomLines();
          const st = await gatherFullState(true);
          await evaluateAllSmartNotifications(st);
          await wv.evaluateJavaScript(`onUpdated(${JSON.stringify(buildUIState(st))}, "Todo actualizado")`);
        })();
        return false;
      }
    } catch (e) {}
    return false;
  };

  await wv.present(false);
  const finalState = await gatherFullState(false);
  Script.setWidget(createUnifiedWidget(finalState, { immediateRefresh: true }));
}

// ======================================================
// 9. PUNTO DE ENTRADA PRINCIPAL
// ======================================================

async function main() {
  if (config.runsInWidget) {
    const state = await gatherFullState(false);
    await evaluateAllSmartNotifications(state);
    Script.setWidget(createUnifiedWidget(state));
    Script.complete();
    return;
  }

  const qp = args.queryParameters || {};
  if (qp.action === "check") {
    const state = await gatherFullState(true);
    const evalCars = (state.vehicles || []).map(v => evaluateVehicle(v, state.contingency));
    const carLines = evalCars.map(c => `${c.apodo} (${c.endingLabel}): ${c.pillText}`);
    const wLine = state.weatherData?.weather ? `${state.weatherData.city}: ${Math.round(state.weatherData.weather.current.temperature_2m)}°C` : "";
    const summary = [state.contingency.summary, wLine, ...carLines].filter(Boolean).join("\n");
    if (typeof Script.setShortcutOutput === "function") Script.setShortcutOutput(summary);
    const n = new Notification();
    n.title = APP_CONFIG.appName;
    n.body = summary;
    await n.schedule();
    Script.complete();
    return;
  }

  if (qp.sync === "telecom") {
    await syncTelecomLines();
    const state = await gatherFullState(false);
    await evaluateAllSmartNotifications(state);
    Script.setWidget(createUnifiedWidget(state, { immediateRefresh: true }));
    Script.complete();
    if (typeof App !== "undefined" && App.close) App.close();
    return;
  }

  if (qp.refresh === "1") {
    const state = await gatherFullState(true);
    await evaluateAllSmartNotifications(state);
    Script.setWidget(createUnifiedWidget(state, { immediateRefresh: true }));
    Script.complete();
    if (typeof App !== "undefined" && App.close) App.close();
    return;
  }

  await openControlPanel();
  Script.complete();
}

await main();
