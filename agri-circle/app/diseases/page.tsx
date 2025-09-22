"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Shield,
  Upload,
  Camera,
  Search,
  AlertTriangle,
  CheckCircle,
  Leaf,
  Bug,
  Droplets,
  ExternalLink,
  ArrowRight,
} from "lucide-react"

// Mock disease data
const commonDiseases = [
  {
    id: 1,
    name: "Late Blight",
    crop: "Tomato",
    severity: "High",
    symptoms: ["Dark spots on leaves", "White fungal growth", "Fruit rot"],
    causes: ["High humidity", "Cool temperatures", "Poor air circulation"],
    treatment: ["Copper-based fungicides", "Remove infected plants", "Improve ventilation"],
    prevention: ["Resistant varieties", "Proper spacing", "Avoid overhead watering"],
    image: "/tomato-late-blight-disease.jpg",
  },
  {
    id: 2,
    name: "Powdery Mildew",
    crop: "Wheat",
    severity: "Medium",
    symptoms: ["White powdery coating", "Yellowing leaves", "Stunted growth"],
    causes: ["High humidity", "Poor air circulation", "Dense planting"],
    treatment: ["Sulfur-based fungicides", "Neem oil spray", "Baking soda solution"],
    prevention: ["Proper spacing", "Good ventilation", "Resistant varieties"],
    image: "/wheat-powdery-mildew-disease.jpg",
  },
  {
    id: 3,
    name: "Bacterial Wilt",
    crop: "Brinjal",
    severity: "High",
    symptoms: ["Wilting of leaves", "Yellowing", "Plant death"],
    causes: ["Soil-borne bacteria", "Infected seeds", "Contaminated tools"],
    treatment: ["Remove infected plants", "Soil solarization", "Copper sprays"],
    prevention: ["Crop rotation", "Clean tools", "Resistant varieties"],
    image: "/brinjal-bacterial-wilt-disease.jpg",
  },
  {
    id: 4,
    name: "Leaf Spot",
    crop: "Rice",
    severity: "Medium",
    symptoms: ["Brown spots on leaves", "Yellowing", "Premature leaf drop"],
    causes: ["Fungal infection", "High moisture", "Poor drainage"],
    treatment: ["Fungicide spray", "Remove infected debris", "Improve drainage"],
    prevention: ["Proper water management", "Balanced fertilization", "Clean cultivation"],
    image: "/rice-leaf-spot-disease.jpg",
  },
]

const diseaseCategories = [
  { name: "Fungal Diseases", count: 45, icon: Leaf, color: "text-green-400" },
  { name: "Bacterial Diseases", count: 23, icon: Bug, color: "text-red-400" },
  { name: "Viral Diseases", count: 18, icon: Shield, color: "text-blue-400" },
  { name: "Nutrient Deficiencies", count: 12, icon: Droplets, color: "text-yellow-400" },
]

const getSeverityColor = (severity: string) => {
  switch (severity.toLowerCase()) {
    case "high":
      return "bg-red-500/20 text-red-400 border-red-500/30"
    case "medium":
      return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
    case "low":
      return "bg-green-500/20 text-green-400 border-green-500/30"
    default:
      return "bg-gray-500/20 text-gray-400 border-gray-500/30"
  }
}

export default function DiseasesPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string>("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<any>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCrop, setSelectedCrop] = useState("all")
  const [filteredDiseases, setFilteredDiseases] = useState(commonDiseases)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    }
  }

  const analyzeImage = async () => {
    if (!selectedFile) return

    setIsAnalyzing(true)
    // Simulate AI analysis
    setTimeout(() => {
      setAnalysisResult({
        disease: "Late Blight",
        confidence: 87,
        crop: "Tomato",
        severity: "High",
        recommendations: [
          "Apply copper-based fungicide immediately",
          "Remove and destroy infected plant parts",
          "Improve air circulation around plants",
          "Avoid overhead watering",
        ],
      })
      setIsAnalyzing(false)
    }, 3000)
  }

  const handleSearch = () => {
    let filtered = commonDiseases
    if (searchTerm) {
      filtered = filtered.filter(
        (disease) =>
          disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          disease.symptoms.some((symptom) => symptom.toLowerCase().includes(searchTerm.toLowerCase())),
      )
    }
    if (selectedCrop !== "all") {
      filtered = filtered.filter((disease) => disease.crop.toLowerCase() === selectedCrop.toLowerCase())
    }
    setFilteredDiseases(filtered)
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-red-500/20 rounded-2xl flex items-center justify-center">
              <Shield className="w-10 h-10 text-red-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Crop Disease Detection</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Identify crop diseases early and get expert treatment recommendations to protect your harvest
          </p>
        </div>

        {/* Disease Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {diseaseCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card key={index} className="hover:scale-105 transition-transform duration-300 cursor-pointer">
                <CardContent className="pt-6 text-center">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <IconComponent className={`w-6 h-6 ${category.color}`} />
                  </div>
                  <div className="font-semibold text-sm mb-1">{category.name}</div>
                  <div className="text-2xl font-bold text-primary">{category.count}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Tabs defaultValue="detect" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="detect">AI Detection</TabsTrigger>
            <TabsTrigger value="browse">Browse Diseases</TabsTrigger>
            <TabsTrigger value="symptoms">Symptom Checker</TabsTrigger>
          </TabsList>

          {/* AI Detection Tab */}
          <TabsContent value="detect" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Upload Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Camera className="w-5 h-5" />
                    <span>Upload Plant Image</span>
                  </CardTitle>
                  <CardDescription>Take a clear photo of the affected plant part for AI analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    {previewUrl ? (
                      <div className="space-y-4">
                        <img
                          src={previewUrl || "/placeholder.svg"}
                          alt="Preview"
                          className="max-w-full h-48 object-cover mx-auto rounded"
                        />
                        <Button onClick={() => setPreviewUrl("")} variant="outline" size="sm">
                          Remove Image
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Upload className="w-12 h-12 text-muted-foreground mx-auto" />
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">
                            Drag and drop an image here, or click to select
                          </p>
                          <Label htmlFor="file-upload" className="cursor-pointer">
                            <Button variant="outline" size="sm" asChild>
                              <span>Choose File</span>
                            </Button>
                          </Label>
                          <Input
                            id="file-upload"
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <Button onClick={analyzeImage} disabled={!selectedFile || isAnalyzing} className="w-full">
                    {isAnalyzing ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                        <span>Analyzing...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Shield className="w-4 h-4" />
                        <span>Analyze Image</span>
                      </div>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Results Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Analysis Results</CardTitle>
                  <CardDescription>AI-powered disease identification and recommendations</CardDescription>
                </CardHeader>
                <CardContent>
                  {analysisResult ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">{analysisResult.disease}</h3>
                        <Badge className={getSeverityColor(analysisResult.severity)}>{analysisResult.severity}</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <span className="font-medium">Crop:</span> {analysisResult.crop}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <span className="font-medium">Confidence:</span> {analysisResult.confidence}%
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-500"
                          style={{ width: `${analysisResult.confidence}%` }}
                        />
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Recommended Actions:</h4>
                        <ul className="space-y-2">
                          {analysisResult.recommendations.map((rec: string, index: number) => (
                            <li key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Upload an image to get started with AI disease detection</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Browse Diseases Tab */}
          <TabsContent value="browse" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <Label htmlFor="search">Search Diseases</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="search"
                        placeholder="Search by disease name or symptoms..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="md:w-48">
                    <Label htmlFor="crop-filter">Filter by Crop</Label>
                    <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                      <SelectTrigger>
                        <SelectValue placeholder="All crops" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All crops</SelectItem>
                        <SelectItem value="tomato">Tomato</SelectItem>
                        <SelectItem value="wheat">Wheat</SelectItem>
                        <SelectItem value="rice">Rice</SelectItem>
                        <SelectItem value="brinjal">Brinjal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-end">
                    <Button onClick={handleSearch}>
                      <Search className="w-4 h-4 mr-2" />
                      Search
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Disease Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredDiseases.map((disease) => (
                <Card key={disease.id} className="hover:scale-105 transition-transform duration-300">
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <img
                      src={disease.image || "/placeholder.svg"}
                      alt={disease.name}
                      className="w-full h-full object-cover"
                    />
                    <Badge className={`absolute top-2 right-2 ${getSeverityColor(disease.severity)}`}>
                      {disease.severity}
                    </Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{disease.name}</CardTitle>
                      <Badge variant="outline">{disease.crop}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2 flex items-center">
                        <AlertTriangle className="w-4 h-4 mr-2 text-yellow-400" />
                        Symptoms
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {disease.symptoms.slice(0, 3).map((symptom, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <div className="w-1 h-1 bg-primary rounded-full" />
                            <span>{symptom}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button variant="outline" className="w-full bg-transparent">
                      View Details <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Symptom Checker Tab */}
          <TabsContent value="symptoms" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Symptom-Based Disease Identification</CardTitle>
                <CardDescription>Answer a few questions to identify potential diseases</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label>What crop are you growing?</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select crop" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tomato">Tomato</SelectItem>
                        <SelectItem value="wheat">Wheat</SelectItem>
                        <SelectItem value="rice">Rice</SelectItem>
                        <SelectItem value="brinjal">Brinjal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Which part is affected?</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select plant part" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="leaves">Leaves</SelectItem>
                        <SelectItem value="stem">Stem</SelectItem>
                        <SelectItem value="fruit">Fruit</SelectItem>
                        <SelectItem value="roots">Roots</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>What symptoms do you observe?</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                    {["Yellowing", "Brown spots", "White coating", "Wilting", "Holes in leaves", "Stunted growth"].map(
                      (symptom) => (
                        <label key={symptom} className="flex items-center space-x-2 cursor-pointer">
                          <input type="checkbox" className="rounded" />
                          <span className="text-sm">{symptom}</span>
                        </label>
                      ),
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label>Weather conditions recently?</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select weather" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hot-dry">Hot and dry</SelectItem>
                        <SelectItem value="cool-wet">Cool and wet</SelectItem>
                        <SelectItem value="humid">High humidity</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>How quickly did symptoms appear?</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sudden">Suddenly (1-2 days)</SelectItem>
                        <SelectItem value="gradual">Gradually (1 week)</SelectItem>
                        <SelectItem value="slow">Slowly (2+ weeks)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button className="w-full">
                  Identify Disease <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Emergency Contact */}
        <Card className="mt-8 border-destructive/50 bg-destructive/10">
          <CardContent className="pt-6">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-destructive mt-0.5" />
              <div>
                <h3 className="font-semibold text-destructive mb-2">Need Immediate Help?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  If you're dealing with a severe disease outbreak, contact our agricultural experts immediately.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button size="sm">
                    Call Expert Helpline <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <a href="https://farmer.gov.in/" target="_blank" rel="noopener noreferrer">
                      Government Resources <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
