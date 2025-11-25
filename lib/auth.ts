const TOKEN_NAME = 'oraan_token'

// Client-side token management
export const clientAuth = {
  setToken: (token: string) => {
    if (typeof window !== 'undefined') {
      document.cookie = `${TOKEN_NAME}=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`
    }
  },

  removeToken: () => {
    if (typeof window !== 'undefined') {
      document.cookie = `${TOKEN_NAME}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`
    }
  },

  getToken: (): string | null => {
    if (typeof window === 'undefined') return null
    const match = document.cookie.match(new RegExp('(^| )' + TOKEN_NAME + '=([^;]+)'))
    return match ? match[2] : null
  }
}

export { TOKEN_NAME }
