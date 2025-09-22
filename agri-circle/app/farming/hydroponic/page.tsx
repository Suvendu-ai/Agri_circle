"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Sprout,
  Zap,
  Thermometer,
  Beaker,
  Settings,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"

export default function HydroponicFarmingPage() {
  const advantages = [
    "Faster plant growth and higher yields",
    "Uses 90% less water than traditional farming",
    "No soil-borne diseases or pests",
    "Year-round production capability",
    "Precise control over nutrients and pH",
    "Space-efficient vertical growing systems",
  ]

  const systems = [
    {
      name: "Deep Water Culture (DWC)",
      description: "Roots suspended in nutrient-rich water with air stones for oxygenation",
      difficulty: "Beginner",
      cost: "Low",
      bestFor: "Leafy greens, herbs",
    },
    {
      name: "Nutrient Film Technique (NFT)",
      description: "Thin film of nutrients flows past roots in sloped channels",
      difficulty: "Intermediate",
      cost: "Medium",
      bestFor: "Lettuce, spinach, herbs",
    },
    {
      name: "Ebb and Flow",
      description: "Growing medium flooded with nutrients then drained periodically",
      difficulty: "Intermediate",
      cost: "Medium",
      bestFor: "Tomatoes, peppers, cucumbers",
    },
    {
      name: "Drip System",
      description: "Nutrients delivered directly to plant roots via drip emitters",
      difficulty: "Advanced",
      cost: "High",
      bestFor: "Large plants, fruit trees",
    },
  ]

  const essentialEquipment = [
    { item: "Growing Medium", description: "Rockwool, perlite, or coconut coir", price: "₹500-2000" },
    { item: "Nutrient Solution", description: "Balanced hydroponic fertilizers", price: "₹1000-3000" },
    { item: "pH Testing Kit", description: "Digital pH meter or test strips", price: "₹500-2000" },
    { item: "Air Pump & Stones", description: "For oxygenating nutrient solution", price: "₹800-2500" },
    { item: "Grow Lights", description: "LED or fluorescent lighting system", price: "₹3000-15000" },
    { item: "Water Pump", description: "For circulating nutrient solution", price: "₹1500-5000" },
  ]

  const nutrients = [
    { element: "Nitrogen (N)", function: "Leaf and stem growth", deficiency: "Yellow leaves, stunted growth" },
    { element: "Phosphorus (P)", function: "Root development, flowering", deficiency: "Purple leaves, poor flowering" },
    {
      element: "Potassium (K)",
      function: "Overall plant health, disease resistance",
      deficiency: "Brown leaf edges, weak stems",
    },
    { element: "Calcium (Ca)", function: "Cell wall strength", deficiency: "Blossom end rot, tip burn" },
    { element: "Magnesium (Mg)", function: "Chlorophyll production", deficiency: "Yellowing between leaf veins" },
  ]

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-blue-500/20 rounded-2xl flex items-center justify-center">
              <Sprout className="w-10 h-10 text-blue-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Hydroponic Farming</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto">
            Soil-less cultivation using nutrient-rich water solutions for optimal plant growth
          </p>
          <Badge className="mt-4 bg-blue-500/20 text-blue-400 border-blue-500/30">Water Efficient</Badge>
        </div>

        {/* Advantages */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <span>Advantages of Hydroponic Farming</span>
            </CardTitle>
            <CardDescription>Why hydroponic systems are revolutionizing agriculture</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {advantages.map((advantage, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{advantage}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Hydroponic Systems */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Hydroponic Systems</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {systems.map((system, index) => (
              <Card key={index} className="hover:scale-105 transition-transform duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{system.name}</CardTitle>
                    <div className="flex space-x-2">
                      <Badge variant="outline" className="text-xs">
                        {system.difficulty}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {system.cost}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{system.description}</p>
                  <div className="text-sm">
                    <span className="font-medium">Best for: </span>
                    <span className="text-primary">{system.bestFor}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Essential Equipment */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Settings className="w-6 h-6 text-blue-400" />
              <span>Essential Equipment & Costs</span>
            </CardTitle>
            <CardDescription>Basic equipment needed to start hydroponic farming</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {essentialEquipment.map((equipment, index) => (
                <div key={index} className="p-4 border border-border rounded-lg">
                  <h3 className="font-semibold mb-2">{equipment.item}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{equipment.description}</p>
                  <div className="text-sm font-medium text-primary">{equipment.price}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Nutrient Management */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Beaker className="w-6 h-6 text-purple-400" />
              <span>Essential Nutrients</span>
            </CardTitle>
            <CardDescription>Key nutrients and their functions in hydroponic systems</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4">Nutrient</th>
                    <th className="text-left py-3 px-4">Function</th>
                    <th className="text-left py-3 px-4">Deficiency Symptoms</th>
                  </tr>
                </thead>
                <tbody>
                  {nutrients.map((nutrient, index) => (
                    <tr key={index} className="border-b border-border/50">
                      <td className="py-3 px-4 font-medium">{nutrient.element}</td>
                      <td className="py-3 px-4 text-muted-foreground">{nutrient.function}</td>
                      <td className="py-3 px-4 text-sm">{nutrient.deficiency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Key Parameters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Beaker className="w-6 h-6 text-blue-400" />
              </div>
              <CardTitle>pH Levels</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">5.5 - 6.5</div>
              <p className="text-sm text-muted-foreground">Optimal pH range for most hydroponic crops</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Thermometer className="w-6 h-6 text-green-400" />
              </div>
              <CardTitle>Temperature</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">18-24°C</div>
              <p className="text-sm text-muted-foreground">Ideal water temperature for nutrient uptake</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-yellow-400" />
              </div>
              <CardTitle>EC Levels</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">1.2-2.0</div>
              <p className="text-sm text-muted-foreground">Electrical conductivity for nutrient concentration</p>
            </CardContent>
          </Card>
        </div>

        {/* Common Issues */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-yellow-400" />
                <span>Common Issues</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Algae growth in nutrient solution</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">pH fluctuations affecting nutrient uptake</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Root rot due to poor oxygenation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Nutrient deficiencies or toxicities</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Prevention Tips</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Use opaque containers to prevent light exposure</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Monitor and adjust pH daily</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Ensure adequate air circulation and oxygenation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-sm">Regular testing and nutrient solution changes</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/farming/hydroponic/setup-guide">
                Setup Guide <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://www.hydroponics.net/" target="_blank" rel="noopener noreferrer">
                Hydroponic Resources <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Ready to start? Check our{" "}
            <Link href="/suppliers" className="text-primary hover:underline">
              equipment suppliers
            </Link>{" "}
            or{" "}
            <Link href="/training" className="text-primary hover:underline">
              training programs
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
