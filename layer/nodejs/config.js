const { SSMClient, GetParameterCommand } = require('@aws-sdk/client-ssm');

const ssmClient = new SSMClient();

const DEFAULT_PREFIX = process.env.SSM_PREFIX || '/testus';
const CACHE_TTL_MS = Number(process.env.SSM_CACHE_TTL_MS || 60000); // default 60s

// Simple in-memory cache: key -> { value, expiresAt }
const cache = new Map();

async function getConfig(prefix, paramName) {
  const cleanPrefix = String(prefix || '').replace(/\/+$/, '');
  const cleanName = String(paramName || '').replace(/^\/+/, '');
  const fullName = `${cleanPrefix}/${cleanName}`;

  const command = new GetParameterCommand({
    Name: fullName,
    WithDecryption: true,
  });

  const response = await ssmClient.send(command);
  const value = response.Parameter && response.Parameter.Value ? response.Parameter.Value : null;

  return {
    name: fullName,
    value,
  };
}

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
  getConfig,
  getParam,
};

