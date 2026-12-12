import { useEffect, useState } from 'react'

export type Repo = {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  fork: boolean
  archived: boolean
  topics?: string[]
  pushed_at: string
}

const CACHE_MINUTES = 30

/**
 * Trae tus repositorios públicos desde la API de GitHub.
 * Cada vez que crees o actualices un repo público, aparecerá aquí solo.
 */
export function useGithubRepos(user: string) {
  const [repos, setRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const key = `gh-repos-${user}`
    const cached = sessionStorage.getItem(key)
    if (cached) {
      const { at, data } = JSON.parse(cached) as { at: number; data: Repo[] }
      if (Date.now() - at < CACHE_MINUTES * 60_000) {
        setRepos(data)
        setLoading(false)
        return
      }
    }

    fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`)
      .then((r) => {
        if (!r.ok) throw new Error(`GitHub respondió ${r.status}`)
        return r.json() as Promise<Repo[]>
      })
      .then((data) => {
        setRepos(data)
        sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), data }))
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false))
  }, [user])

  return { repos, loading, error }
}
