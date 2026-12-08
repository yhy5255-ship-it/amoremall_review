"use strict";
/*
  Shared Gemini client factory - every api/*.js file that calls Gemini uses this,
  so the auth/endpoint config lives in exactly one place.

  As of 2026-12, calls go through Wisebirds' internal AX gateway
  (https://ax-api.wisebirds.ai/api) instead of hitting Google's API directly -
  same request/response shape, since @google/genai's httpOptions.baseUrl exists
  for exactly this (pointing the SDK at a Gemini-API-compatible proxy without
  changing any call-site code) - just a different base URL + API key
  (AX_API_KEY, not GEMINI_API_KEY).
*/
const { GoogleGenAI } = require("@google/genai");

const AX_BASE_URL = "https://ax-api.wisebirds.ai/api";

function hasGenAIKey() {
  return !!process.env.AX_API_KEY;
}

function createGenAI() {
  return new GoogleGenAI({
    apiKey: process.env.AX_API_KEY,
    httpOptions: { baseUrl: AX_BASE_URL },
  });
}

module.exports = { hasGenAIKey, createGenAI };
