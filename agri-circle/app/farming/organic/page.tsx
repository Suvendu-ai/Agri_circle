"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Leaf, Sprout, Shield, Droplets, Bug, ArrowRight, CheckCircle, AlertCircle, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function OrganicFarmingPage() {
  const benefits = [
    "Environmentally sustainable and eco-friendly",
    "Produces healthier crops without harmful chemicals",
    "Improves soil health and fertility naturally",
    "Reduces water pollution and contamination",
    "Supports biodiversity and beneficial insects",
    "Commands premium prices in the market",
  ]

  const principles = [
    {
      title: "Soil Health Management",
      description: "Focus on building healthy soil through composting, crop rotation, and organic matter",
      icon: Sprout,
      color: "text-green-400",
    },
    {
      title: "Natural Pest Control",
      description: "Use beneficial insects, companion planting, and organic pesticides",
      icon: Bug,
      color: "text-blue-400",
    },
    {
      title: "Water Conservation",
      description: "Implement efficient irrigation and water management practices",
      icon: Droplets,
      color: "text-cyan-400",
    },
    {
      title: "Biodiversity Protection",
      description: "Maintain diverse ecosystems and protect natural habitats",
      icon: Shield,
      color: "text-purple-400",
    },
  ]

  const steps = [
    {
      step: 1,
      title: "Soil Testing & Preparation",
      description:
        "Test soil pH, nutrients, and organic matter content. Prepare beds with compost and organic amendments.",
      duration: "2-4 weeks",
    },
    {
      step: 2,
      title: "Seed Selection",
      description: "Choose certified organic, non-GMO seeds suitable for your climate and soil conditions.",
      duration: "1 week",
    },
    {
      step: 3,
      title: "Planting & Spacing",
      description: "Plant according to organic spacing guidelines to promote healthy growth and air circulation.",
      duration: "1-2 weeks",
    },
    {
      step: 4,
      title: "Organic Fertilization",
      description: "Apply organic fertilizers like compost, manure, and bio-fertilizers at appropriate intervals.",
      duration: "Ongoing",
    },
    {
      step: 5,
      title: "Natural Pest Management",
      description:
        "Monitor for pests and diseases. Use organic methods like neem oil, beneficial insects, and companion planting.",
      duration: "Ongoing",
    },
    {
      step: 6,
      title: "Harvesting",
      description: "Harvest at optimal maturity for best quality and nutritional value.",
      duration: "Seasonal",
    },
  ]

  const organicInputs = [
    { name: "Compost", purpose: "Soil enrichment", application: "2-3 tons per acre" },
    { name: "Vermicompost", purpose: "Nutrient supply", application: "1-2 tons per acre" },
    { name: "Neem Oil", purpose: "Pest control", application: "2-3 ml per liter water" },
    { name: "Bio-fertilizers", purpose: "Nitrogen fixation", application: "As per manufacturer guidelines" },
    { name: "Green Manure", purpose: "Soil improvement", application: "Grow and incorporate before flowering" },
  ]

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-500/20 rounded-2xl flex items-center justify-center">
              <Leaf className="w-10 h-10 text-green-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Organic Farming</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Sustainable agriculture without synthetic chemicals, promoting soil health and environmental conservation
          </p>
          <Badge className="mt-4 bg-green-500/20 text-green-400 border-green-500/30">Environmentally Friendly</Badge>
        </div>

        {/* Benefits Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span>Benefits of Organic Farming</span>
            </CardTitle>
            <CardDescription>Why choose organic farming for your agricultural needs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Core Principles */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Core Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((principle, index) => {
              const IconComponent = principle.icon
              return (
                <Card key={index} className="hover:scale-105 transition-transform duration-300">
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className={`w-6 h-6 ${principle.color}`} />
                    </div>
                    <CardTitle className="text-lg">{principle.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground text-center">{principle.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Step-by-Step Guide */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Step-by-Step Implementation Guide</CardTitle>
            <CardDescription>Follow these steps to start your organic farming journey</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
                    {step.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{step.title}</h3>
                      <Badge variant="outline" className="text-xs">
                        {step.duration}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Organic Inputs */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Essential Organic Inputs</CardTitle>
            <CardDescription>Key materials and their applications in organic farming</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4">Input</th>
                    <th className="text-left py-3 px-4">Purpose</th>
                    <th className="text-left py-3 px-4">Application Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {organicInputs.map((input, index) => (
                    <tr key={index} className="border-b border-border/50">
                      <td className="py-3 px-4 font-medium">{input.name}</td>
                      <td className="py-3 px-4 text-muted-foreground">{input.purpose}</td>
                      <td className="py-3 px-4 text-sm">{input.application}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Challenges & Solutions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-yellow-400" />
                <span>Common Challenges</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Higher initial investment and certification costs</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Lower yields in the initial transition period</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Limited availability of organic inputs</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Need for specialized knowledge and training</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Solutions & Tips</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Start with small plots and gradually expand</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Join farmer groups for bulk purchasing of inputs</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Attend training programs and workshops</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Focus on direct marketing for better prices</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/farming/organic/certification">
                Get Certification Guide <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a
                href="https://www.apeda.gov.in/apedawebsite/organic/Organic_Products.htm"
                target="_blank"
                rel="noopener noreferrer"
              >
                APEDA Organic Portal <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Need more information? Visit our{" "}
            <Link href="/resources" className="text-primary hover:underline">
              resource center
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-primary hover:underline">
              contact our experts
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
