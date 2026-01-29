"use client"

import { useState, useEffect, useCallback } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Search, RefreshCw, TrendingUp, TrendingDown } from "lucide-react"

interface ChartDataPoint {
  time: string
  price: number
  timestamp: number
}

interface CryptoMarketData {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  price_change_percentage_24h: number
  high_24h: number
  low_24h: number
  total_volume: number
}

interface HistoricalData {
  prices: [number, number][]
}

const CRYPTO_LIST = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin", color: "#f7931a" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum", color: "#627eea" },
  { id: "tether", symbol: "USDT", name: "Tether", color: "#26a17b" },
  { id: "binancecoin", symbol: "BNB", name: "BNB", color: "#f3ba2f" },
  { id: "ripple", symbol: "XRP", name: "XRP", color: "#00aae4" },
  { id: "solana", symbol: "SOL", name: "Solana", color: "#14f195" },
  { id: "cardano", symbol: "ADA", name: "Cardano", color: "#0033ad" },
  { id: "dogecoin", symbol: "DOGE", name: "Dogecoin", color: "#c1a633" },
  { id: "polkadot", symbol: "DOT", name: "Polkadot", color: "#e6007a" },
  { id: "polygon", symbol: "MATIC", name: "Polygon", color: "#8247e5" },
  { id: "litecoin", symbol: "LTC", name: "Litecoin", color: "#345d9d" },
  { id: "chainlink", symbol: "LINK", name: "Chainlink", color: "#2e5266" },
  { id: "avalanche-2", symbol: "AVAX", name: "Avalanche", color: "#e84142" },
  { id: "uniswap", symbol: "UNI", name: "Uniswap", color: "#ff007a" },
  { id: "stellar", symbol: "XLM", name: "Stellar", color: "#14b6e7" },
  { id: "cosmos", symbol: "ATOM", name: "Cosmos", color: "#2e3148" },
  { id: "monero", symbol: "XMR", name: "Monero", color: "#ff6600" },
  { id: "ethereum-classic", symbol: "ETC", name: "Ethereum Classic", color: "#328332" },
  { id: "bitcoin-cash", symbol: "BCH", name: "Bitcoin Cash", color: "#0ac18e" },
  { id: "tron", symbol: "TRX", name: "TRON", color: "#eb0029" },
  { id: "near", symbol: "NEAR", name: "NEAR Protocol", color: "#00c08b" },
  { id: "algorand", symbol: "ALGO", name: "Algorand", color: "#000000" },
  { id: "vechain", symbol: "VET", name: "VeChain", color: "#15bdff" },
  { id: "fantom", symbol: "FTM", name: "Fantom", color: "#1969ff" },
  { id: "shiba-inu", symbol: "SHIB", name: "Shiba Inu", color: "#ffa409" },
]

const COINGECKO_API = "https://api.coingecko.com/api/v3"

type TimeRange = "1" | "7" | "30" | "365"

export default function CryptoChartAdvanced() {
  const [selectedCrypto, setSelectedCrypto] = useState("bitcoin")
  const [timeRange, setTimeRange] = useState<TimeRange>("7")
  const [chartData, setChartData] = useState<ChartDataPoint[]>([])
  const [marketData, setMarketData] = useState<CryptoMarketData[]>([])
  const [loading, setLoading] = useState(true)
  const [chartLoading, setChartLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [showCryptoGrid, setShowCryptoGrid] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [error, setError] = useState<string | null>(null)

  const selectedCryptoInfo = CRYPTO_LIST.find(c => c.id === selectedCrypto)
  const currentCryptoMarket = marketData.find(c => c.id === selectedCrypto)

  // Fetch market data for all cryptos
  const fetchMarketData = useCallback(async () => {
    try {
      const ids = CRYPTO_LIST.map(c => c.id).join(",")
      const response = await fetch(
        `${COINGECKO_API}/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=24h`
      )

      if (!response.ok) throw new Error(`API error: ${response.status}`)

      const data: CryptoMarketData[] = await response.json()
      setMarketData(data)
      setLastUpdated(new Date())
      setError(null)
    } catch (err) {
      console.error("Error fetching market data:", err)
      setError("Failed to fetch market data")
    } finally {
      setLoading(false)
    }
  }, [])

  // Fetch historical chart data
  const fetchChartData = useCallback(async () => {
    setChartLoading(true)
    try {
      const response = await fetch(
        `${COINGECKO_API}/coins/${selectedCrypto}/market_chart?vs_currency=usd&days=${timeRange}`
      )

      if (!response.ok) throw new Error(`API error: ${response.status}`)

      const data: HistoricalData = await response.json()

      // Transform data for chart
      const transformed: ChartDataPoint[] = data.prices.map(([timestamp, price]) => {
        const date = new Date(timestamp)
        let timeLabel: string

        if (parseInt(timeRange) <= 1) {
          timeLabel = date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
        } else if (parseInt(timeRange) <= 7) {
          timeLabel = date.toLocaleDateString("en-US", { weekday: "short", hour: "2-digit" })
        } else {
          timeLabel = date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
        }

        return { time: timeLabel, price, timestamp }
      })

      // Reduce data points for smoother display
      const step = Math.max(1, Math.floor(transformed.length / 60))
      const reduced = transformed.filter((_, index) => index % step === 0)
      setChartData(reduced)
    } catch (err) {
      console.error("Error fetching chart data:", err)
      setChartData([])
    } finally {
      setChartLoading(false)
    }
  }, [selectedCrypto, timeRange])

  // Initial fetch and auto-refresh
  useEffect(() => {
    fetchMarketData()
    const interval = setInterval(fetchMarketData, 60000) // Refresh every 60 seconds
    return () => clearInterval(interval)
  }, [fetchMarketData])

  // Fetch chart data when crypto or time range changes
  useEffect(() => {
    fetchChartData()
  }, [fetchChartData])

  const filteredCryptos = CRYPTO_LIST.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const formatPrice = (price: number) => {
    if (price === 0) return "$0.00"
    if (price >= 1000) return `$${price.toLocaleString("en-US", { maximumFractionDigits: 0 })}`
    if (price >= 1) return `$${price.toFixed(2)}`
    return `$${price.toFixed(6)}`
  }

  const formatLargeNumber = (num: number) => {
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`
    return `$${num.toLocaleString()}`
  }

  const formatPercent = (value: number) => {
    const sign = value >= 0 ? "+" : ""
    return `${sign}${value.toFixed(2)}%`
  }

  const getPriceChangeColor = (change: number) => {
    if (change > 0) return "text-green-500"
    if (change < 0) return "text-red-500"
    return "text-gray-500"
  }

  return (
    <Card className="bg-card border-border p-6 w-full animate-fadeIn">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              Live Crypto Markets
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
            </h2>
            <p className="text-xs text-muted-foreground mt-1">
              Real-time data from CoinGecko API • Last update: {lastUpdated?.toLocaleTimeString() || "Loading..."}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              fetchMarketData()
              fetchChartData()
            }}
            disabled={loading || chartLoading}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${(loading || chartLoading) ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {/* Search and Crypto Selector */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search cryptocurrency..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent transition-all"
            />
          </div>

          <Button
            variant="outline"
            onClick={() => setShowCryptoGrid(!showCryptoGrid)}
            className="w-full justify-between"
          >
            <span className="flex items-center gap-2">
              {selectedCryptoInfo && (
                <>
                  <span className="font-bold" style={{ color: selectedCryptoInfo.color }}>
                    {selectedCryptoInfo.symbol}
                  </span>
                  <span>{selectedCryptoInfo.name}</span>
                  {currentCryptoMarket && (
                    <span className={`text-sm ${getPriceChangeColor(currentCryptoMarket.price_change_percentage_24h)}`}>
                      {formatPercent(currentCryptoMarket.price_change_percentage_24h)}
                    </span>
                  )}
                </>
              )}
            </span>
            <span>{showCryptoGrid ? "▼" : "▶"}</span>
          </Button>

          {showCryptoGrid && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 max-h-64 overflow-y-auto pr-2 pb-2 animate-slideDown">
              {filteredCryptos.map((crypto) => {
                const marketInfo = marketData.find(m => m.id === crypto.id)
                return (
                  <button
                    key={crypto.id}
                    onClick={() => {
                      setSelectedCrypto(crypto.id)
                      setShowCryptoGrid(false)
                    }}
                    className={`p-3 rounded-lg text-left transition-all duration-200 ${
                      selectedCrypto === crypto.id
                        ? "bg-accent text-accent-foreground border-2 border-accent scale-105"
                        : "bg-secondary border border-border hover:border-accent hover:scale-102"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm" style={{ color: crypto.color }}>
                        {crypto.symbol}
                      </span>
                      {marketInfo && (
                        <span className={`text-xs ${getPriceChangeColor(marketInfo.price_change_percentage_24h)}`}>
                          {marketInfo.price_change_percentage_24h >= 0 ? "↗" : "↘"}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{crypto.name}</p>
                    {marketInfo && (
                      <p className="text-xs font-semibold mt-1">{formatPrice(marketInfo.current_price)}</p>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Selected Crypto Card */}
        <div className="bg-gradient-to-br from-secondary to-secondary/50 rounded-lg p-6 border border-border">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {currentCryptoMarket?.image && (
                  <img src={currentCryptoMarket.image} alt={selectedCryptoInfo?.name} className="w-8 h-8 rounded-full" />
                )}
                <p className="text-sm text-muted-foreground">{selectedCryptoInfo?.name}</p>
              </div>
              <p className="text-4xl font-bold">
                {currentCryptoMarket ? formatPrice(currentCryptoMarket.current_price) : "Loading..."}
              </p>
              {currentCryptoMarket && (
                <div className="flex items-center gap-2 mt-2">
                  {currentCryptoMarket.price_change_percentage_24h >= 0 ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                  <span className={`text-sm font-semibold ${getPriceChangeColor(currentCryptoMarket.price_change_percentage_24h)}`}>
                    {formatPercent(currentCryptoMarket.price_change_percentage_24h)}
                  </span>
                  <span className="text-xs text-muted-foreground">24h</span>
                </div>
              )}
            </div>

            {/* Time Range Buttons */}
            <div className="flex gap-2">
              {([
                { value: "1", label: "24H" },
                { value: "7", label: "7D" },
                { value: "30", label: "30D" },
                { value: "365", label: "1Y" }
              ] as const).map((range) => (
                <Button
                  key={range.value}
                  size="sm"
                  onClick={() => setTimeRange(range.value)}
                  className={`transition-all ${
                    timeRange === range.value
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary border border-border text-muted-foreground hover:border-accent"
                  }`}
                >
                  {range.label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Price Chart */}
        <div className="bg-secondary rounded-lg p-4 border border-border min-h-96">
          {chartLoading ? (
            <div className="h-full flex items-center justify-center min-h-[350px]">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
                <p className="text-muted-foreground text-sm">Loading live chart data...</p>
              </div>
            </div>
          ) : chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={selectedCryptoInfo?.color || "#00d4ff"} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={selectedCryptoInfo?.color || "#00d4ff"} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  dataKey="time"
                  stroke="rgba(255,255,255,0.5)"
                  style={{ fontSize: "11px" }}
                  tick={{ fill: "rgba(255,255,255,0.6)" }}
                  interval="preserveStartEnd"
                />
                <YAxis
                  stroke="rgba(255,255,255,0.5)"
                  style={{ fontSize: "11px" }}
                  tick={{ fill: "rgba(255,255,255,0.6)" }}
                  domain={["auto", "auto"]}
                  tickFormatter={(value) => formatPrice(value)}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(0,0,0,0.9)",
                    border: `1px solid ${selectedCryptoInfo?.color || "#00d4ff"}`,
                    borderRadius: "8px",
                    padding: "10px"
                  }}
                  formatter={(value: number) => [formatPrice(value), "Price"]}
                  labelStyle={{ color: selectedCryptoInfo?.color || "#00d4ff" }}
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  stroke={selectedCryptoInfo?.color || "#00d4ff"}
                  fill="url(#colorPrice)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center min-h-[350px]">
              <p className="text-muted-foreground">No chart data available</p>
            </div>
          )}
        </div>

        {/* Market Stats */}
        {currentCryptoMarket && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-secondary rounded-lg p-4 border border-border text-center">
              <p className="text-xs text-muted-foreground mb-2">24h High</p>
              <p className="text-lg font-bold text-green-500">{formatPrice(currentCryptoMarket.high_24h)}</p>
            </div>
            <div className="bg-secondary rounded-lg p-4 border border-border text-center">
              <p className="text-xs text-muted-foreground mb-2">24h Low</p>
              <p className="text-lg font-bold text-red-500">{formatPrice(currentCryptoMarket.low_24h)}</p>
            </div>
            <div className="bg-secondary rounded-lg p-4 border border-border text-center">
              <p className="text-xs text-muted-foreground mb-2">Market Cap</p>
              <p className="text-lg font-bold text-accent">{formatLargeNumber(currentCryptoMarket.market_cap)}</p>
            </div>
            <div className="bg-secondary rounded-lg p-4 border border-border text-center">
              <p className="text-xs text-muted-foreground mb-2">24h Volume</p>
              <p className="text-lg font-bold text-blue-400">{formatLargeNumber(currentCryptoMarket.total_volume)}</p>
            </div>
          </div>
        )}

        {/* Live Data Indicator */}
        <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4 flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <p className="text-sm text-green-400">
            Live data from CoinGecko • Prices update every 60 seconds • All chart data is real historical data
          </p>
        </div>
      </div>
    </Card>
  )
}
