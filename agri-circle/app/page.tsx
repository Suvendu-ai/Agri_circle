"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Cloud,
  Leaf,
  Shield,
  Banknote,
  Sprout,
  Wheat,
  TreePine,
  Flower,
  Carrot,
  ArrowRight,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const farmingTypes = [
    {
      title: "Organic Farming",
      description: "Sustainable farming without synthetic chemicals",
      icon: Leaf,
      href: "/farming/organic",
      color: "text-blue-300",
    },
    {
      title: "Hydroponic Farming",
      description: "Soil-less cultivation using nutrient solutions",
      icon: Sprout,
      href: "/farming/hydroponic",
      color: "text-blue-300",
    },
    {
      title: "Precision Agriculture",
      description: "Technology-driven farming optimization",
      icon: Shield,
      href: "/farming/precision",
      color: "text-purple-300",
    },
    {
      title: "Crop Rotation",
      description: "Systematic planting of different crops",
      icon: Wheat,
      href: "/farming/rotation",
      color: "text-yellow-300",
    },
    {
      title: "Vertical Farming",
      description: "Multi-layer indoor farming systems",
      icon: TreePine,
      href: "/farming/vertical",
      color: "text-cyan-300",
    },
    {
      title: "Permaculture",
      description: "Sustainable agricultural ecosystems",
      icon: Flower,
      href: "/farming/permaculture",
      color: "text-pink-300",
    },
  ]

  const seasonalCrops = [
    {
      season: "Spring",
      crops: ["Tomatoes", "Peppers", "Lettuce"],
      icon: Flower,
      color: "bg-blue-400/20 border-blue-400/40",
    },
    {
      season: "Summer",
      crops: ["Corn", "Beans", "Squash"],
      icon: Wheat,
      color: "bg-yellow-400/20 border-yellow-400/40",
    },
    {
      season: "Monsoon",
      crops: ["Rice", "Sugarcane", "Cotton"],
      icon: Cloud,
      color: "bg-blue-400/20 border-blue-400/40",
    },
    {
      season: "Winter",
      crops: ["Wheat", "Mustard", "Peas"],
      icon: Carrot,
      color: "bg-orange-400/20 border-orange-400/40",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 md:py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-balance mb-6">
              Welcome to <span className="text-primary">Agri Circle</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground text-balance mb-8">
              Your comprehensive farming companion providing weather forecasts, crop disease detection, government
              schemes, and expert agricultural guidance.
            </p>

            {/* Quick Access Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12">
              <Card className="cursor-pointer">
                <CardHeader className="text-center p-4 sm:p-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/30 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Cloud className="w-5 h-5 sm:w-6 sm:h-6 text-blue-200" />
                  </div>
                  <CardTitle className="text-base sm:text-lg">Weather Forecast</CardTitle>
                  <CardDescription className="text-sm">
                    Get accurate weather predictions for better farming decisions
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 pt-0">
                  <Button asChild className="w-full text-sm">
                    <Link href="/weather">
                      Check Weather <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="cursor-pointer">
                <CardHeader className="text-center p-4 sm:p-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/30 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Banknote className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-200" />
                  </div>
                  <CardTitle className="text-base sm:text-lg">Government Schemes</CardTitle>
                  <CardDescription className="text-sm">
                    Explore loans, insurance, and subsidies available for farmers
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 pt-0">
                  <Button asChild variant="outline" className="w-full bg-transparent text-sm">
                    <Link href="/schemes">
                      View Schemes <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="cursor-pointer sm:col-span-2 lg:col-span-1">
                <CardHeader className="text-center p-4 sm:p-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-destructive/30 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-red-200" />
                  </div>
                  <CardTitle className="text-base sm:text-lg">Crop Diseases</CardTitle>
                  <CardDescription className="text-sm">
                    Identify and treat crop diseases with expert guidance
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-4 sm:p-6 pt-0">
                  <Button asChild variant="outline" className="w-full bg-transparent text-sm">
                    <Link href="/diseases">
                      Learn More <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Farming Types Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-balance mb-4">
              Explore Different Farming Methods
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Discover various agricultural techniques and find the best approach for your farming needs
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {farmingTypes.map((type, index) => {
              const IconComponent = type.icon
              return (
                <Card key={index} className="cursor-pointer">
                  <CardHeader className="p-4 sm:p-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/30 rounded-lg flex items-center justify-center">
                        <IconComponent className={`w-4 h-4 sm:w-5 sm:h-5 ${type.color}`} />
                      </div>
                      <CardTitle className="text-base sm:text-lg font-semibold">{type.title}</CardTitle>
                    </div>
                    <CardDescription className="mt-2 text-sm">{type.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-4 sm:p-6 pt-0">
                    <Button asChild variant="ghost" className="w-full justify-between text-sm">
                      <Link href={type.href}>
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Seasonal Crops Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-balance mb-4">Seasonal Crop Guide</h2>
            <p className="text-base sm:text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Choose the right crops for each season to maximize your harvest
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {seasonalCrops.map((season, index) => {
              const IconComponent = season.icon
              return (
                <Card key={index} className={`cursor-pointer ${season.color} border-2`}>
                  <CardHeader className="text-center p-4 sm:p-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-background/30 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-foreground/80" />
                    </div>
                    <CardTitle className="text-base sm:text-lg font-semibold">{season.season}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 sm:p-6 pt-0">
                    <ul className="space-y-2">
                      {season.crops.map((crop, cropIndex) => (
                        <li key={cropIndex} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-primary/60 rounded-full" />
                          <span className="text-sm">{crop}</span>
                        </li>
                      ))}
                    </ul>
                    <Button asChild variant="ghost" className="w-full mt-4 text-sm">
                      <Link href={`/crops/${season.season.toLowerCase()}`}>View All Crops</Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* External Resources Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 bg-muted/30">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-balance mb-4">Need More Information?</h2>
          <p className="text-base sm:text-lg text-muted-foreground text-balance mb-6 sm:mb-8 max-w-2xl mx-auto">
            We connect you with trusted agricultural resources and expert guidance when you need additional support
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md sm:max-w-none mx-auto">
            <Button asChild size="lg" className="text-sm">
              <a href="https://agricoop.nic.in/" target="_blank" rel="noopener noreferrer">
                Ministry of Agriculture <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-sm bg-transparent">
              <a href="https://farmer.gov.in/" target="_blank" rel="noopener noreferrer">
                Farmer Portal <ExternalLink className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
