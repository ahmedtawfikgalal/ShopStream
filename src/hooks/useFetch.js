import { useEffect, useState } from 'react'

// fetcher must be defined outside the component
export function useFetch(fetcher, arg) {
  const [result, setResult] = useState(null)

  useEffect(() => {
    let active = true

    fetcher(arg)
      .then((data) => {
        if (active) setResult({ fetcher, arg, data, error: null })
      })
      .catch((error) => {
        if (active) setResult({ fetcher, arg, data: null, error })
      })

    return () => {
      active = false
    }
  }, [fetcher, arg])

  const loading = !result || result.fetcher !== fetcher || result.arg !== arg

  return {
    loading,
    data: loading ? null : result.data,
    error: loading ? null : result.error,
  }
}