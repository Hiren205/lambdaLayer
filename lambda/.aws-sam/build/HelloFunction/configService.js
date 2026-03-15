const { getConfig } = require('/opt/nodejs/config');

const DEFAULT_PREFIX = process.env.SSM_PREFIX || '/testus';
const CACHE_TTL_MS = Number(process.env.SSM_CACHE_TTL_MS || 60000); // default 60s

// Simple in-memory cache: key -> { value, expiresAt }
const cache = new Map();

async function getParam(paramName, prefix = DEFAULT_PREFIX) {
  const key = `${prefix}:${paramName}`;
  const now = Date.now();
  const cached = cache.get(key);

  if (cached && cached.expiresAt > now) {
    return cached.value;
  }

  const { value } = await getConfig(prefix, paramName);
  cache.set(key, { value, expiresAt: now + CACHE_TTL_MS });
  return value;
}

module.exports = {
  getParam,
};

