const envConfig = {
  development: {
    baseURL: import.meta.env.VITE_API_BASE_URL,
    mockURL: import.meta.env.VITE_MOCK_BASE_URL,
    isMock: import.meta.env.VITE_USE_MOCK === 'true',
  },
  production: {
    baseURL: import.meta.env.VITE_API_BASE_URL,
    mockURL: import.meta.env.VITE_MOCK_BASE_URL,
    isMock: import.meta.env.VITE_USE_MOCK === 'true',
  },
}

export const getEnvConfig = () => {
  const mode = import.meta.env.MODE
  return envConfig[mode] || envConfig.development
}

export const isMockMode = () => {
  return getEnvConfig().isMock
}

export const getBaseURL = () => {
  const config = getEnvConfig()
  return config.isMock ? config.mockURL : config.baseURL
}

export const getEnvInfo = () => {
  const config = getEnvConfig()
  return {
    mode: import.meta.env.MODE,
    baseURL: getBaseURL(),
    isMock: config.isMock,
    apiBaseURL: config.baseURL,
    mockBaseURL: config.mockURL,
  }
}

console.log('环境配置:', getEnvInfo())
