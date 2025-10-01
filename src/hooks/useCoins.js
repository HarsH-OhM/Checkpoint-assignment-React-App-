import { useState, useEffect } from 'react'

const COINGECKO_URL = 'https://api.coingecko.com/api/v3/coins/markets'

export default function useCoins({ vs_currency = 'usd', per_page = 50, page_number = 1 } = {}) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    let mounted = true;
    setLoading(true)
    setError(null)
    setTimeout(() => {
        fetch(
    `${COINGECKO_URL}?vs_currency=${vs_currency}&order=market_cap_desc&per_page=${per_page}&page=${page_number}&sparkline=false`)
      .then(res => {
        if (!res.ok) throw new Error(`API error ${res.status}`)

        const total = res.headers.get("total");
        if (total) {
          setTotalCount(Number(total));
        }

        return res.json()
      })
      .then(json =>  setData(json))
      .catch(err => setError(err))
      .finally(() => setLoading(false))
    }, 2000)

    return () => mounted = false; 
  }, [vs_currency, per_page, page_number])

  return { data, loading, error, totalCount }
}
