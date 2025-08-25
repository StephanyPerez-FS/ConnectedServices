"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.geocodeAddress = exports.getWeather = void 0;
const v2_1 = require("firebase-functions/v2");
const https_1 = require("firebase-functions/v2/https");
const functions = __importStar(require("firebase-functions")); // for functions.config()
const admin = __importStar(require("firebase-admin"));
const axios_1 = __importDefault(require("axios"));
admin.initializeApp();
// ✅ v2 global options — note `memory` is a string like "256MiB"
(0, v2_1.setGlobalOptions)({
    region: "us-central1",
    timeoutSeconds: 30,
    memory: "256MiB",
});
exports.getWeather = (0, https_1.onCall)(async (req) => {
    if (!req.auth)
        throw new https_1.HttpsError("unauthenticated", "Auth required");
    const { latitude, longitude, units = "metric" } = req.data || {};
    if (typeof latitude !== "number" || typeof longitude !== "number") {
        throw new https_1.HttpsError("invalid-argument", "lat/lon required");
    }
    const apiKey = functions.config().openweather.api_key;
    const { data } = await axios_1.default.get("https://api.openweathermap.org/data/2.5/weather", { params: { lat: latitude, lon: longitude, appid: apiKey, units } });
    return {
        location: {
            name: data.name,
            country: data.sys?.country,
            coordinates: { latitude: data.coord?.lat, longitude: data.coord?.lon },
        },
        current: {
            temperature: Math.round(data.main?.temp),
            feelsLike: Math.round(data.main?.feels_like),
            humidity: data.main?.humidity,
            pressure: data.main?.pressure,
            description: data.weather?.[0]?.description,
            icon: data.weather?.[0]?.icon,
            windSpeed: data.wind?.speed ?? 0,
            windDirection: data.wind?.deg ?? 0,
            visibility: data.visibility ?? 0,
        },
        timestamp: Date.now(),
    };
});
exports.geocodeAddress = (0, https_1.onCall)(async (req) => {
    if (!req.auth)
        throw new https_1.HttpsError("unauthenticated", "Auth required");
    const address = req.data?.address;
    if (!address)
        throw new https_1.HttpsError("invalid-argument", "address required");
    const key = functions.config().mapbox.api_key;
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json`;
    const { data } = await axios_1.default.get(url, {
        params: { access_token: key, limit: 5, types: "address,poi,place" },
    });
    return {
        locations: data.features.map((f) => ({
            address: f.place_name,
            coordinates: { latitude: f.center[1], longitude: f.center[0] },
        })),
    };
});
