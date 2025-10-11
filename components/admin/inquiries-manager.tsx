"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Eye, Mail, Phone, Search, Filter } from "lucide-react"

export function InquiriesManager() {
  const [filter, setFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedInquiry, setSelectedInquiry] = useState<any>(null)

  const inquiries = [
    {
      id: "1",
      name: "John Smith",
      email: "john@example.com",
      phone: "+63 9616175660",
      company: "Tech Corp",
      service: "cybersecurity",
      serviceType: "Vulnerability Assessment",
      status: "pending",
      priority: "high",
      submittedDate: "2024-01-20",
      message:
        "We need a comprehensive security audit for our web applications. We have 5 applications that need to be tested.",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      email: "sarah@company.com",
      phone: "+1 (555) 987-6543",
      company: "StartupXYZ",
      service: "hosting",
      serviceType: "VPS Hosting",
      status: "in-progress",
      priority: "medium",
      submittedDate: "2024-01-19",
      message: "Looking for VPS hosting solution for our growing application. Need scalable resources.",
    },
    {
      id: "3",
      name: "Mike Wilson",
      email: "mike@startup.io",
      phone: "+1 (555) 456-7890",
      company: "Innovation Labs",
      service: "domains",
      serviceType: "Domain Registration",
      status: "completed",
      priority: "low",
      submittedDate: "2024-01-18",
      message: "Need to register multiple domains for our new product launch.",
    },
    {
      id: "4",
      name: "Lisa Brown",
      email: "lisa@business.com",
      phone: "+1 (555) 321-0987",
      company: "Business Solutions",
      service: "cybersecurity",
      serviceType: "Security Training",
      status: "pending",
      priority: "medium",
      submittedDate: "2024-01-17",
      message: "We need security awareness training for our 50+ employees.",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      case "in-progress":
        return <Badge className="bg-blue-500 text-white">In Progress</Badge>
      case "completed":
        return <Badge className="bg-green-500 text-white">Completed</Badge>
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">High</Badge>
      case "medium":
        return <Badge className="bg-yellow-500 text-white">Medium</Badge>
      case "low":
        return <Badge variant="outline">Low</Badge>
      default:
        return <Badge variant="outline">{priority}</Badge>
    }
  }

  const filteredInquiries = inquiries.filter((inquiry) => {
    const matchesFilter = filter === "all" || inquiry.status === filter
    const matchesSearch =
      inquiry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inquiry.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inquiry.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inquiry.service.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Inquiries Management</h1>
        <p className="text-muted-foreground">Manage customer inquiries and service requests.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">Total Inquiries</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-yellow-600">34</div>
            <p className="text-xs text-muted-foreground">Pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-blue-600">28</div>
            <p className="text-xs text-muted-foreground">In Progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-green-600">27</div>
            <p className="text-xs text-muted-foreground">Completed</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search inquiries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Inquiries Table */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Inquiries ({filteredInquiries.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInquiries.map((inquiry) => (
                <TableRow key={inquiry.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <p className="font-medium">{inquiry.name}</p>
                      <p className="text-sm text-muted-foreground">{inquiry.email}</p>
                      <p className="text-sm text-muted-foreground">{inquiry.company}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge variant="outline">{inquiry.service}</Badge>
                      <p className="text-sm text-muted-foreground">{inquiry.serviceType}</p>
                    </div>
                  </TableCell>
                  <TableCell>{getPriorityBadge(inquiry.priority)}</TableCell>
                  <TableCell>{getStatusBadge(inquiry.status)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(inquiry.submittedDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedInquiry(inquiry)}>
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Inquiry Details</DialogTitle>
                            <DialogDescription>Review and manage customer inquiry</DialogDescription>
                          </DialogHeader>
                          {selectedInquiry && (
                            <div className="space-y-6">
                              <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <p className="text-sm font-medium">Customer Information</p>
                                  <div className="space-y-1">
                                    <p className="text-sm">{selectedInquiry.name}</p>
                                    <p className="text-sm text-muted-foreground">{selectedInquiry.email}</p>
                                    <p className="text-sm text-muted-foreground">{selectedInquiry.phone}</p>
                                    <p className="text-sm text-muted-foreground">{selectedInquiry.company}</p>
                                  </div>
                                </div>
                                <div className="space-y-2">
                                  <p className="text-sm font-medium">Service Details</p>
                                  <div className="space-y-1">
                                    <Badge variant="outline">{selectedInquiry.service}</Badge>
                                    <p className="text-sm">{selectedInquiry.serviceType}</p>
                                    <div className="flex space-x-2">
                                      {getPriorityBadge(selectedInquiry.priority)}
                                      {getStatusBadge(selectedInquiry.status)}
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <p className="text-sm font-medium">Message</p>
                                <p className="text-sm text-muted-foreground bg-muted p-3 rounded">
                                  {selectedInquiry.message}
                                </p>
                              </div>
                              <div className="space-y-2">
                                <p className="text-sm font-medium">Response</p>
                                <Textarea placeholder="Type your response..." rows={4} />
                              </div>
                              <div className="flex space-x-2">
                                <Button>Send Response</Button>
                                <Button variant="outline">Mark as In Progress</Button>
                                <Button variant="outline">Mark as Completed</Button>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      <Button variant="outline" size="sm">
                        <Mail className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Phone className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
