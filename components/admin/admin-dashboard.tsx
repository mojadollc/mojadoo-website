"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
// Firebase integration - database operations removed for now
import { Users, MessageSquare, LinkIcon, TrendingUp, AlertCircle, CheckCircle, Clock } from "lucide-react"

interface DashboardStats {
  totalInquiries: number
  activeLinks: number
  pendingInquiries: number
  approvedLinks: number
}

interface Inquiry {
  id: string
  name: string
  email: string
  service_type: string
  status: string
  created_at: string
}

interface Link {
  id: string
  title: string
  category: string
  status: string
  created_by: string
  created_at: string
}

export function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalInquiries: 0,
    activeLinks: 0,
    pendingInquiries: 0,
    approvedLinks: 0,
  })
  const [recentInquiries, setRecentInquiries] = useState<Inquiry[]>([])
  const [recentLinks, setRecentLinks] = useState<Link[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data for now - replace with Firebase integration
    setRecentInquiries([])
    setRecentLinks([])
    setStats({
      totalInquiries: 0,
      activeLinks: 0,
      pendingInquiries: 0,
      approvedLinks: 0,
    })
    setLoading(false)
  }, [])

  const dashboardStats = [
    {
      title: "Total Inquiries",
      value: stats.totalInquiries.toString(),
      change: "+12%",
      changeType: "positive" as const,
      icon: MessageSquare,
    },
    {
      title: "Active Links",
      value: stats.activeLinks.toString(),
      change: "+5%",
      changeType: "positive" as const,
      icon: LinkIcon,
    },
    {
      title: "Pending Inquiries",
      value: stats.pendingInquiries.toString(),
      change: "+23%",
      changeType: "positive" as const,
      icon: AlertCircle,
    },
    {
      title: "Approved Links",
      value: stats.approvedLinks.toString(),
      change: "+8%",
      changeType: "positive" as const,
      icon: CheckCircle,
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
      case "pending":
        return (
          <Badge variant="secondary">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        )
      case "completed":
      case "active":
        return (
          <Badge className="bg-green-500 text-white">
            <CheckCircle className="w-3 h-3 mr-1" />
            Active
          </Badge>
        )
      case "in-progress":
        return (
          <Badge variant="outline">
            <AlertCircle className="w-3 h-3 mr-1" />
            In Progress
          </Badge>
        )
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-48 mb-2"></div>
          <div className="h-4 bg-muted rounded w-96"></div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="animate-pulse space-y-2">
                  <div className="h-4 bg-muted rounded w-24"></div>
                  <div className="h-8 bg-muted rounded w-16"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with MOJADOO.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={stat.changeType === "positive" ? "text-green-600" : "text-red-600"}>
                  {stat.change}
                </span>{" "}
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Recent Inquiries */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Inquiries</CardTitle>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentInquiries.length > 0 ? (
                recentInquiries.map((inquiry) => (
                  <div key={inquiry.id} className="flex items-center justify-between space-x-4">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">{inquiry.name}</p>
                      <p className="text-sm text-muted-foreground">{inquiry.email}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{inquiry.service_type}</Badge>
                      {getStatusBadge(inquiry.status)}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No recent inquiries</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Link Submissions */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Link Submissions</CardTitle>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentLinks.length > 0 ? (
                recentLinks.map((link) => (
                  <div key={link.id} className="flex items-center justify-between space-x-4">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">{link.title}</p>
                      <p className="text-sm text-muted-foreground">Category: {link.category}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{link.category}</Badge>
                      {getStatusBadge(link.status)}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No recent links</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button className="h-20 flex-col space-y-2">
              <MessageSquare className="w-6 h-6" />
              <span>Review Inquiries</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent">
              <LinkIcon className="w-6 h-6" />
              <span>Manage Links</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent">
              <Users className="w-6 h-6" />
              <span>User Management</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col space-y-2 bg-transparent">
              <TrendingUp className="w-6 h-6" />
              <span>View Analytics</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <div>
                <p className="text-sm font-medium">Website</p>
                <p className="text-xs text-muted-foreground">All systems operational</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <div>
                <p className="text-sm font-medium">API Services</p>
                <p className="text-xs text-muted-foreground">Running smoothly</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-yellow-500 rounded-full" />
              <div>
                <p className="text-sm font-medium">Email Service</p>
                <p className="text-xs text-muted-foreground">Minor delays</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
