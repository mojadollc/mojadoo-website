"use client"

import { useEffect, useState, useRef } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Activity, Server, RefreshCw, Clock, Wifi, Lock, Eye, EyeOff } from "lucide-react"

const STATUS_PIN = "M0jad0@888!"
const SESSION_KEY = "status_unlocked"

const services = [
  // Mojadoo
  {
    group: "MOJADOO",
    color: "from-blue-600 to-blue-800",
    items: [
      { name: "Mojadoo Website", domain: "mojadoo.com", url: "https://mojadoo.com", port: 3008, pm2: "mojadoo-website" },
    ],
  },
  // Payroo Ecosystem
  {
    group: "PAYROO",
    color: "from-violet-600 to-violet-800",
    items: [
      { name: "Payroo Landing", domain: "payroo.xyz", url: "https://payroo.xyz", port: null, pm2: "static" },
      { name: "Aurex", domain: "aurex.payroo.xyz", url: "https://aurex.payroo.xyz", port: 3009, pm2: "aurex" },
      { name: "DashPOS", domain: "dashpos.payroo.xyz", url: "https://dashpos.payroo.xyz", port: 3001, pm2: "dashpos" },
      { name: "POS", domain: "pos.payroo.xyz", url: "https://pos.payroo.xyz", port: 3001, pm2: "dashpos" },
      { name: "Telecentrix", domain: "telecntrx.payroo.xyz", url: "https://telecntrx.payroo.xyz", port: 3004, pm2: "telecentrix" },
    ],
  },
  // Beegoo Ecosystem
  {
    group: "BEEGOO",
    color: "from-emerald-600 to-emerald-800",
    items: [
      { name: "Slot Player", domain: "play.beegoo.app", url: "https://play.beegoo.app", port: 3006, pm2: "slotpol-player" },
      { name: "Slot Admin", domain: "slotadmojado.beegoo.app", url: "https://slotadmojado.beegoo.app", port: 3007, pm2: "slotpol-admin" },
      { name: "Slot Backend", domain: "slot.beegoo.app", url: "https://slot.beegoo.app", port: 8080, pm2: "docker" },
      { name: "BlockCoin", domain: "blockcoin.beegoo.app", url: "https://blockcoin.beegoo.app", port: 3005, pm2: "BlockCoin-web" },
      { name: "BlockCoin API", domain: "blockcoin.beegoo.app/api", url: "https://blockcoin.beegoo.app/api", port: 4000, pm2: "BlockCoin-api" },
      { name: "AI Beegoo", domain: "ai.beegoo.app", url: "https://ai.beegoo.app", port: 3002, pm2: "ai-beegoo" },
      { name: "BYS", domain: "bys.beegoo.app", url: "https://bys.beegoo.app", port: null, pm2: "docker" },
      { name: "V0 Beegoo", domain: "v0.beegoo.app", url: "https://v0.beegoo.app", port: 8000, pm2: "docker" },
    ],
  },
  // Other
  {
    group: "OTHER",
    color: "from-orange-600 to-orange-800",
    items: [
      { name: "CashIn Tap", domain: "cashin-tap.com", url: "https://cashin-tap.com", port: 3000, pm2: "cashin-tap" },
      { name: "Gruwcer", domain: "gruwcer.com", url: "https://gruwcer.com", port: 3003, pm2: "gruwcer" },
    ],
  },
]

type StatusType = "checking" | "online" | "offline"

interface ServiceStatus {
  status: StatusType
  latency: number | null
  checkedAt: Date | null
}

async function checkUrl(url: string): Promise<{ status: StatusType; latency: number | null }> {
  const start = Date.now()
  try {
    const res = await fetch(`/api/status/check?url=${encodeURIComponent(url)}`, { cache: "no-store" })
    const data = await res.json()
    const latency = Date.now() - start
    return { status: data.ok ? "online" : "offline", latency }
  } catch {
    return { status: "offline", latency: null }
  }
}

function PinGate({ onUnlock }: { onUnlock: () => void }) {
  const [pin, setPin] = useState("")
  const [error, setError] = useState(false)
  const [show, setShow] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => { inputRef.current?.focus() }, [])

  const submit = () => {
    if (pin === STATUS_PIN) {
      sessionStorage.setItem(SESSION_KEY, "1")
      onUnlock()
    } else {
      setError(true)
      setPin("")
      setTimeout(() => setError(false), 1500)
    }
  }

  return (
    <div className="min-h-screen bg-[#030d1a] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#fbbf24]/10 flex items-center justify-center mx-auto mb-6">
            <Lock className="w-7 h-7 text-[#fbbf24]" />
          </div>
          <h1 className="text-xl font-bold text-white mb-1">Status Dashboard</h1>
          <p className="text-sm text-slate-500 mb-8">Enter PIN to access</p>

          <div className="relative mb-4">
            <input
              ref={inputRef}
              type={show ? "text" : "password"}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder="Enter PIN"
              className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-white text-center text-lg tracking-widest outline-none transition-all ${
                error ? "border-red-500 animate-pulse" : "border-white/10 focus:border-[#fbbf24]/50"
              }`}
            />
            <button
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition"
            >
              {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {error && <p className="text-red-400 text-xs mb-4">Incorrect PIN. Try again.</p>}

          <button
            onClick={submit}
            className="w-full bg-[#fbbf24] hover:bg-yellow-400 text-[#030d1a] font-bold py-3 rounded-xl transition"
          >
            Unlock
          </button>
        </div>
      </div>
    </div>
  )
}

function Dashboard() {
  const [statuses, setStatuses] = useState<Record<string, ServiceStatus>>({})
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  const allItems = services.flatMap((g) => g.items)

  const checkAll = async () => {
    setRefreshing(true)
    const init: Record<string, ServiceStatus> = {}
    allItems.forEach((s) => { init[s.domain] = { status: "checking", latency: null, checkedAt: null } })
    setStatuses(init)

    await Promise.all(
      allItems.map(async (s) => {
        const result = await checkUrl(s.url)
        setStatuses((prev) => ({
          ...prev,
          [s.domain]: { ...result, checkedAt: new Date() },
        }))
      })
    )
    setLastRefresh(new Date())
    setRefreshing(false)
  }

  useEffect(() => { checkAll() }, [])

  const totalOnline = Object.values(statuses).filter((s) => s.status === "online").length
  const totalOffline = Object.values(statuses).filter((s) => s.status === "offline").length
  const totalChecking = Object.values(statuses).filter((s) => s.status === "checking").length
  const total = allItems.length
  const uptimePct = total > 0 && totalChecking === 0 ? Math.round((totalOnline / total) * 100) : null

  return (
    <div className="min-h-screen bg-[#030d1a] text-white">
      <Navigation />

      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <Activity className="w-6 h-6 text-[#fbbf24]" />
            <Badge className="bg-[#fbbf24]/10 text-[#fbbf24] border-[#fbbf24]/20">Live Status</Badge>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-extrabold mb-2">System Status</h1>
              <p className="text-slate-400 text-sm">Real-time health of all MOJADOO services, domains & subdomains</p>
            </div>
            <button
              onClick={checkAll}
              disabled={refreshing}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition text-sm disabled:opacity-50 self-start sm:self-auto"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
              {refreshing ? "Checking..." : "Refresh"}
            </button>
          </div>
        </div>

        {/* Summary bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {[
            { label: "Total Services", value: total, color: "text-white" },
            { label: "Online", value: totalOnline, color: "text-emerald-400" },
            { label: "Offline", value: totalOffline, color: "text-red-400" },
            { label: "Uptime", value: uptimePct !== null ? `${uptimePct}%` : "—", color: uptimePct === 100 ? "text-emerald-400" : "text-yellow-400" },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white/[0.03] border border-white/10 rounded-xl p-5 text-center">
              <p className={`text-3xl font-extrabold ${color} mb-1`}>{value}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </div>
          ))}
        </div>

        {/* Groups */}
        <div className="space-y-10">
          {services.map((group) => (
            <div key={group.group}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-2 h-6 rounded-full bg-gradient-to-b ${group.color}`} />
                <h2 className="text-sm font-bold tracking-widest text-slate-400 uppercase">{group.group}</h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {group.items.map((service) => {
                  const s = statuses[service.domain]
                  const status = s?.status ?? "checking"
                  const latency = s?.latency

                  return (
                    <div
                      key={service.domain}
                      className="bg-white/[0.03] border border-white/10 rounded-xl p-4 hover:border-white/20 transition-all"
                    >
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="min-w-0">
                          <p className="font-semibold text-sm truncate">{service.name}</p>
                          <a
                            href={service.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-slate-500 hover:text-[#fbbf24] transition-colors truncate block"
                          >
                            {service.domain}
                          </a>
                        </div>
                        <StatusDot status={status} />
                      </div>

                      <div className="flex items-center gap-3 flex-wrap">
                        {service.port && (
                          <span className="flex items-center gap-1 text-xs text-slate-500 bg-white/5 rounded-md px-2 py-0.5">
                            <Server className="w-3 h-3" /> :{service.port}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-xs text-slate-500 bg-white/5 rounded-md px-2 py-0.5">
                          <Wifi className="w-3 h-3" /> {service.pm2}
                        </span>
                        {latency && status === "online" && (
                          <span className="flex items-center gap-1 text-xs text-emerald-500 bg-emerald-500/10 rounded-md px-2 py-0.5">
                            <Clock className="w-3 h-3" /> {latency}ms
                          </span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Last checked */}
        {lastRefresh && (
          <p className="text-center text-xs text-slate-600 mt-12">
            Last checked: {lastRefresh.toLocaleTimeString()}
          </p>
        )}
      </div>

      <Footer />
    </div>
  )
}

export default function StatusPage() {
  const [unlocked, setUnlocked] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === "1") setUnlocked(true)
  }, [])

  if (!unlocked) return <PinGate onUnlock={() => setUnlocked(true)} />
  return <Dashboard />
}

function StatusDot({ status }: { status: StatusType }) {
  if (status === "checking") {
    return (
      <span className="flex items-center gap-1.5 text-xs text-slate-400 shrink-0">
        <span className="w-2 h-2 rounded-full bg-slate-500 animate-pulse" />
        Checking
      </span>
    )
  }
  if (status === "online") {
    return (
      <span className="flex items-center gap-1.5 text-xs text-emerald-400 shrink-0">
        <span className="relative flex w-2 h-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full w-2 h-2 bg-emerald-400" />
        </span>
        Online
      </span>
    )
  }
  return (
    <span className="flex items-center gap-1.5 text-xs text-red-400 shrink-0">
      <span className="w-2 h-2 rounded-full bg-red-500" />
      Offline
    </span>
  )
}
