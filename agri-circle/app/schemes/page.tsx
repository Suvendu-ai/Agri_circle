"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Banknote,
  Shield,
  Tractor,
  Droplets,
  Search,
  ExternalLink,
  ArrowRight,
  CheckCircle,
  Clock,
  Phone,
  FileText,
  Calculator,
} from "lucide-react"

// Mock government schemes data
const schemes = [
  {
    id: 1,
    name: "PM-KISAN",
    fullName: "Pradhan Mantri Kisan Samman Nidhi",
    category: "Direct Benefit",
    amount: "₹6,000 per year",
    description: "Direct income support to small and marginal farmers",
    eligibility: ["Small and marginal farmers", "Land holding up to 2 hectares", "Valid Aadhaar card"],
    benefits: ["₹2,000 per installment", "3 installments per year", "Direct bank transfer"],
    documents: ["Aadhaar card", "Bank account details", "Land ownership documents"],
    applicationProcess: "Online through PM-KISAN portal or CSC centers",
    status: "Active",
    lastDate: "Ongoing",
    website: "https://pmkisan.gov.in/",
  },
  {
    id: 2,
    name: "PMFBY",
    fullName: "Pradhan Mantri Fasal Bima Yojana",
    category: "Insurance",
    amount: "Up to ₹2 lakh coverage",
    description: "Crop insurance scheme to protect farmers against crop losses",
    eligibility: ["All farmers", "Sharecroppers and tenant farmers", "Notified crops only"],
    benefits: ["Premium subsidy up to 90%", "Coverage for natural calamities", "Quick claim settlement"],
    documents: ["Aadhaar card", "Bank account", "Land records", "Sowing certificate"],
    applicationProcess: "Through banks, CSCs, or insurance companies",
    status: "Active",
    lastDate: "Varies by crop season",
    website: "https://pmfby.gov.in/",
  },
  {
    id: 3,
    name: "KCC",
    fullName: "Kisan Credit Card",
    category: "Credit",
    amount: "Up to ₹3 lakh at 4% interest",
    description: "Credit facility for farmers to meet agricultural expenses",
    eligibility: ["All farmers", "Tenant farmers", "Oral lessees", "SHG members"],
    benefits: ["Low interest rate (4%)", "Flexible repayment", "Insurance coverage", "ATM facility"],
    documents: ["Application form", "Identity proof", "Address proof", "Land documents"],
    applicationProcess: "Apply at nearest bank branch",
    status: "Active",
    lastDate: "Ongoing",
    website: "https://www.nabard.org/",
  },
  {
    id: 4,
    name: "PMKSY",
    fullName: "Pradhan Mantri Krishi Sinchayee Yojana",
    category: "Infrastructure",
    amount: "90% subsidy on drip/sprinkler systems",
    description: "Irrigation scheme to improve water use efficiency",
    eligibility: ["All categories of farmers", "Minimum 0.5 hectare land", "Water source availability"],
    benefits: ["90% subsidy for small farmers", "75% for others", "Water conservation", "Increased productivity"],
    documents: ["Land documents", "Water source proof", "Bank account", "Aadhaar card"],
    applicationProcess: "Through state agriculture departments",
    status: "Active",
    lastDate: "March 31, 2024",
    website: "https://pmksy.gov.in/",
  },
  {
    id: 5,
    name: "SMAM",
    fullName: "Sub-Mission on Agricultural Mechanization",
    category: "Machinery",
    amount: "40-50% subsidy on farm equipment",
    description: "Financial assistance for purchasing agricultural machinery",
    eligibility: ["Individual farmers", "FPOs", "Cooperative societies", "Custom hiring centers"],
    benefits: ["40% subsidy for general farmers", "50% for SC/ST/Women", "Custom hiring centers support"],
    documents: ["Application form", "Quotations", "Bank account", "Category certificate if applicable"],
    applicationProcess: "Through state agriculture departments or DBT portal",
    status: "Active",
    lastDate: "Ongoing",
    website: "https://agrimachinery.nic.in/",
  },
  {
    id: 6,
    name: "PKVY",
    fullName: "Paramparagat Krishi Vikas Yojana",
    category: "Organic Farming",
    amount: "₹50,000 per hectare for 3 years",
    description: "Promotion of organic farming practices",
    eligibility: ["Farmers in clusters of 50 hectares", "Organic farming commitment", "Group formation"],
    benefits: ["₹31,000 for organic inputs", "₹8,800 for certification", "₹10,200 for marketing"],
    documents: ["Group formation certificate", "Land documents", "Organic farming plan"],
    applicationProcess: "Through state organic farming agencies",
    status: "Active",
    lastDate: "Ongoing",
    website: "https://pgsindia-ncof.gov.in/",
  },
]

const categories = [
  { name: "All Schemes", value: "all", count: schemes.length, icon: FileText },
  { name: "Direct Benefit", value: "Direct Benefit", count: 1, icon: Banknote },
  { name: "Insurance", value: "Insurance", count: 1, icon: Shield },
  { name: "Credit", value: "Credit", count: 1, icon: Calculator },
  { name: "Infrastructure", value: "Infrastructure", count: 1, icon: Droplets },
  { name: "Machinery", value: "Machinery", count: 1, icon: Tractor },
  { name: "Organic Farming", value: "Organic Farming", count: 1, icon: CheckCircle },
]

const getCategoryColor = (category: string) => {
  switch (category) {
    case "Direct Benefit":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30"
    case "Insurance":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30"
    case "Credit":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30"
    case "Infrastructure":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30"
    case "Machinery":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30"
    case "Organic Farming":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30"
    default:
      return "bg-gray-500/20 text-gray-400 border-gray-500/30"
  }
}

export default function SchemesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedState, setSelectedState] = useState("all")
  const [filteredSchemes, setFilteredSchemes] = useState(schemes)

  const handleFilter = () => {
    let filtered = schemes

    if (searchTerm) {
      filtered = filtered.filter(
        (scheme) =>
          scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          scheme.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          scheme.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter((scheme) => scheme.category === selectedCategory)
    }

    setFilteredSchemes(filtered)
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-blue-500/20 rounded-2xl flex items-center justify-center">
              <Banknote className="w-10 h-10 text-blue-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Government Schemes</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Explore loans, insurance, subsidies, and other government benefits available for farmers
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary mb-1">50+</div>
              <div className="text-sm text-muted-foreground">Active Schemes</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary mb-1">₹2.8L Cr</div>
              <div className="text-sm text-muted-foreground">Budget Allocated</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary mb-1">12 Cr+</div>
              <div className="text-sm text-muted-foreground">Beneficiaries</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">Support Available</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="browse" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="browse">Browse Schemes</TabsTrigger>
            <TabsTrigger value="eligibility">Eligibility Checker</TabsTrigger>
            <TabsTrigger value="application">Application Status</TabsTrigger>
          </TabsList>

          {/* Browse Schemes Tab */}
          <TabsContent value="browse" className="space-y-6">
            {/* Categories */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
              {categories.map((category, index) => {
                const IconComponent = category.icon
                return (
                  <Card
                    key={index}
                    className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                      selectedCategory === category.value ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedCategory(category.value)}
                  >
                    <CardContent className="pt-4 text-center">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <IconComponent className="w-4 h-4 text-primary" />
                      </div>
                      <div className="font-medium text-xs mb-1">{category.name}</div>
                      <div className="text-lg font-bold text-primary">{category.count}</div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Search and Filter */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search schemes by name or description..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="md:w-48">
                    <Select value={selectedState} onValueChange={setSelectedState}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select State" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All States</SelectItem>
                        <SelectItem value="delhi">Delhi</SelectItem>
                        <SelectItem value="punjab">Punjab</SelectItem>
                        <SelectItem value="haryana">Haryana</SelectItem>
                        <SelectItem value="up">Uttar Pradesh</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleFilter}>
                    <Search className="w-4 h-4 mr-2" />
                    Search
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Schemes Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredSchemes.map((scheme) => (
                <Card key={scheme.id} className="hover:scale-105 transition-transform duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg mb-1">{scheme.name}</CardTitle>
                        <CardDescription className="text-sm">{scheme.fullName}</CardDescription>
                      </div>
                      <Badge className={getCategoryColor(scheme.category)}>{scheme.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">{scheme.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <span className="font-medium">Amount: </span>
                        <span className="text-primary font-semibold">{scheme.amount}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {scheme.status}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="text-sm">
                        <span className="font-medium">Key Benefits:</span>
                      </div>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {scheme.benefits.slice(0, 3).map((benefit, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>Last Date: {scheme.lastDate}</span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1">
                        View Details <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                      <Button size="sm" variant="outline" asChild>
                        <a href={scheme.website} target="_blank" rel="noopener noreferrer">
                          Apply <ExternalLink className="w-3 h-3 ml-1" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Eligibility Checker Tab */}
          <TabsContent value="eligibility" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Check Your Eligibility</CardTitle>
                <CardDescription>Answer a few questions to find schemes you're eligible for</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Farm Size</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select farm size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="marginal">Marginal (&lt; 1 hectare)</SelectItem>
                        <SelectItem value="small">Small (1-2 hectares)</SelectItem>
                        <SelectItem value="medium">Medium (2-10 hectares)</SelectItem>
                        <SelectItem value="large">Large (&gt; 10 hectares)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Category</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General</SelectItem>
                        <SelectItem value="sc">SC</SelectItem>
                        <SelectItem value="st">ST</SelectItem>
                        <SelectItem value="obc">OBC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">State</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="delhi">Delhi</SelectItem>
                        <SelectItem value="punjab">Punjab</SelectItem>
                        <SelectItem value="haryana">Haryana</SelectItem>
                        <SelectItem value="up">Uttar Pradesh</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Annual Income</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select income range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="below-2">Below ₹2 lakh</SelectItem>
                        <SelectItem value="2-5">₹2-5 lakh</SelectItem>
                        <SelectItem value="5-10">₹5-10 lakh</SelectItem>
                        <SelectItem value="above-10">Above ₹10 lakh</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">What are you looking for?</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {["Credit/Loans", "Insurance", "Subsidies", "Equipment", "Training", "Marketing"].map((option) => (
                      <label key={option} className="flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button className="w-full">
                  Check Eligibility <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Application Status Tab */}
          <TabsContent value="application" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Track Application Status</CardTitle>
                <CardDescription>Check the status of your scheme applications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Scheme Name</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select scheme" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pmkisan">PM-KISAN</SelectItem>
                        <SelectItem value="pmfby">PMFBY</SelectItem>
                        <SelectItem value="kcc">Kisan Credit Card</SelectItem>
                        <SelectItem value="pmksy">PMKSY</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Application Number</label>
                    <Input placeholder="Enter application number" />
                  </div>
                </div>

                <div className="text-center">
                  <Button>
                    Track Status <Search className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                {/* Sample Status Display */}
                <Card className="bg-muted/30">
                  <CardContent className="pt-6">
                    <div className="text-center mb-4">
                      <h3 className="font-semibold">Application Status</h3>
                      <p className="text-sm text-muted-foreground">PM-KISAN - Application #PMK2024001234</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <div>
                          <div className="font-medium text-sm">Application Submitted</div>
                          <div className="text-xs text-muted-foreground">Jan 15, 2024</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <div>
                          <div className="font-medium text-sm">Document Verification</div>
                          <div className="text-xs text-muted-foreground">Jan 20, 2024</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Clock className="w-5 h-5 text-yellow-400" />
                        <div>
                          <div className="font-medium text-sm">Processing</div>
                          <div className="text-xs text-muted-foreground">In progress</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Help Section */}
        <Card className="mt-8 bg-primary/10 border-primary/20">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <h3 className="text-lg font-semibold">Need Help with Applications?</h3>
              <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                Our support team is available to help you with scheme applications, eligibility queries, and document
                requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button>
                  <Phone className="w-4 h-4 mr-2" />
                  Call Helpline: 1800-180-1551
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://farmer.gov.in/" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Farmer Portal
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
