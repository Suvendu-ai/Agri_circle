"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Cpu,
  Satellite,
  BarChart3,
  Smartphone,
  Bone as Drone,
  MapPin,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"

export default function PrecisionAgriculturePage() {
  const technologies = [
    {
      name: "GPS & GNSS",
      description: "Precise field mapping and navigation for machinery",
      icon: Satellite,
      benefits: ["Accurate field boundaries", "Reduced overlap", "Improved efficiency"],
      cost: "₹50,000 - ₹2,00,000",
    },
    {
      name: "Drones & UAVs",
      description: "Aerial monitoring and crop health assessment",
      icon: Drone,
      benefits: ["Crop health monitoring", "Pest detection", "Yield estimation"],
      cost: "₹1,00,000 - ₹5,00,000",
    },
    {
      name: "IoT Sensors",
      description: "Real-time monitoring of soil and environmental conditions",
      icon: Cpu,
      benefits: ["Soil moisture tracking", "Weather monitoring", "Automated irrigation"],
      cost: "₹10,000 - ₹50,000",
    },
    {
      name: "Variable Rate Technology",
      description: "Precise application of inputs based on field variability",
      icon: BarChart3,
      benefits: ["Optimized input use", "Reduced costs", "Environmental protection"],
      cost: "₹2,00,000 - ₹10,00,000",
    },
  ]

  const applications = [
    {
      area: "Soil Management",
      description: "Soil testing, mapping, and variable rate fertilization",
      technologies: ["Soil sensors", "GPS mapping", "Variable rate spreaders"],
      benefits: "30-50% reduction in fertilizer costs",
    },
    {
      area: "Crop Monitoring",
      description: "Real-time crop health and growth monitoring",
      technologies: ["Drones", "Satellite imagery", "NDVI sensors"],
      benefits: "Early disease detection, 15-25% yield increase",
    },
    {
      area: "Water Management",
      description: "Precision irrigation based on soil moisture and weather",
      technologies: ["Soil moisture sensors", "Weather stations", "Automated irrigation"],
      benefits: "40-60% water savings",
    },
    {
      area: "Pest & Disease Control",
      description: "Targeted application of pesticides and fungicides",
      technologies: ["Image recognition", "AI analytics", "Precision sprayers"],
      benefits: "50-70% reduction in chemical use",
    },
  ]

  const implementationSteps = [
    {
      phase: "Assessment",
      duration: "2-4 weeks",
      activities: ["Field mapping", "Soil testing", "Current practice analysis", "Technology needs assessment"],
    },
    {
      phase: "Planning",
      duration: "2-3 weeks",
      activities: ["Technology selection", "Budget planning", "Training requirements", "Implementation timeline"],
    },
    {
      phase: "Installation",
      duration: "4-6 weeks",
      activities: ["Equipment procurement", "System installation", "Calibration", "Initial testing"],
    },
    {
      phase: "Training",
      duration: "2-3 weeks",
      activities: ["Operator training", "Data interpretation", "Maintenance procedures", "Troubleshooting"],
    },
    {
      phase: "Optimization",
      duration: "Ongoing",
      activities: ["Data analysis", "System refinement", "Performance monitoring", "Continuous improvement"],
    },
  ]

  const roiMetrics = [
    { metric: "Input Cost Reduction", value: "20-40%", description: "Savings on fertilizers, pesticides, and water" },
    { metric: "Yield Increase", value: "10-30%", description: "Improved crop productivity through optimization" },
    { metric: "Labor Efficiency", value: "25-50%", description: "Reduced manual labor and operational time" },
    { metric: "Payback Period", value: "2-4 years", description: "Time to recover initial investment" },
  ]

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-purple-500/20 rounded-2xl flex items-center justify-center">
              <Cpu className="w-10 h-10 text-purple-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Precision Agriculture</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Technology-driven farming that optimizes inputs and maximizes yields through data-driven decisions
          </p>
          <Badge className="mt-4 bg-purple-500/20 text-purple-400 border-purple-500/30">Data-Driven</Badge>
        </div>

        {/* Key Technologies */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Key Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {technologies.map((tech, index) => {
              const IconComponent = tech.icon
              return (
                <Card key={index} className="hover:scale-105 transition-transform duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{tech.name}</CardTitle>
                        <Badge variant="outline" className="text-xs mt-1">
                          {tech.cost}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">{tech.description}</p>
                    <div className="space-y-1">
                      {tech.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center space-x-2">
                          <CheckCircle className="w-3 h-3 text-green-400" />
                          <span className="text-xs">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Applications */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Precision Agriculture Applications</CardTitle>
            <CardDescription>How precision technology is applied across different farming areas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {applications.map((app, index) => (
                <div key={index} className="p-4 border border-border rounded-lg">
                  <h3 className="font-semibold mb-2">{app.area}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{app.description}</p>
                  <div className="mb-3">
                    <div className="text-xs font-medium mb-1">Technologies:</div>
                    <div className="flex flex-wrap gap-1">
                      {app.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="text-sm font-medium text-green-400">{app.benefits}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Implementation Roadmap */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Implementation Roadmap</CardTitle>
            <CardDescription>Step-by-step approach to adopting precision agriculture</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {implementationSteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{step.phase}</h3>
                      <Badge variant="outline" className="text-xs">
                        {step.duration}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {step.activities.map((activity, activityIndex) => (
                        <div key={activityIndex} className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                          {activity}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* ROI Metrics */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Return on Investment</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roiMetrics.map((metric, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-6 h-6 text-green-400" />
                  </div>
                  <CardTitle className="text-lg">{metric.metric}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary mb-2">{metric.value}</div>
                  <p className="text-sm text-muted-foreground">{metric.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Getting Started */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Getting Started with Precision Agriculture</CardTitle>
            <CardDescription>Essential steps for farmers new to precision technology</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="font-semibold mb-2">Start Small</h3>
                <p className="text-sm text-muted-foreground">
                  Begin with basic GPS guidance and soil testing on a small area before expanding
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="font-semibold mb-2">Learn Technology</h3>
                <p className="text-sm text-muted-foreground">
                  Invest time in training and understanding how to interpret and use the data effectively
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-semibold mb-2">Measure Results</h3>
                <p className="text-sm text-muted-foreground">
                  Track performance metrics and ROI to justify further investment in precision technology
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/farming/precision/calculator">
                ROI Calculator <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://www.precisionag.com/" target="_blank" rel="noopener noreferrer">
                Precision Ag Resources <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Need consultation?{" "}
            <Link href="/experts" className="text-primary hover:underline">
              Connect with precision agriculture experts
            </Link>{" "}
            or{" "}
            <Link href="/demo" className="text-primary hover:underline">
              request a technology demo
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
