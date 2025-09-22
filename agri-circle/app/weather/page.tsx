"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  Wind,
  Droplets,
  Eye,
  Gauge,
  MapPin,
  Search,
  AlertTriangle,
  Leaf,
  Sprout,
  Calendar,
} from "lucide-react"

// Mock weather data - in a real app, this would come from a weather API
const mockWeatherData = {
  current: {
    location: "Delhi, India",
    temperature: 28,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    pressure: 1013,
    visibility: 10,
    uvIndex: 6,
    feelsLike: 32,
  },
  forecast: [
    {
      day: "Today",
      date: "Dec 22",
      high: 30,
      low: 18,
      condition: "Partly Cloudy",
      icon: "partly-cloudy",
      precipitation: 10,
      windSpeed: 12,
    },
    {
      day: "Tomorrow",
      date: "Dec 23",
      high: 32,
      low: 20,
      condition: "Sunny",
      icon: "sunny",
      precipitation: 0,
      windSpeed: 8,
    },
    {
      day: "Wednesday",
      date: "Dec 24",
      high: 29,
      low: 17,
      condition: "Light Rain",
      icon: "rainy",
      precipitation: 70,
      windSpeed: 15,
    },
    {
      day: "Thursday",
      date: "Dec 25",
      high: 26,
      low: 16,
      condition: "Cloudy",
      icon: "cloudy",
      precipitation: 20,
      windSpeed: 10,
    },
    {
      day: "Friday",
      date: "Dec 26",
      high: 31,
      low: 19,
      condition: "Sunny",
      icon: "sunny",
      precipitation: 5,
      windSpeed: 9,
    },
  ],
  alerts: [
    {
      type: "warning",
      title: "Heavy Rain Expected",
      description: "Heavy rainfall expected on Dec 24. Consider postponing outdoor farming activities.",
      severity: "moderate",
    },
  ],
  farmingInsights: [
    {
      title: "Irrigation Recommendation",
      description: "Light rain expected tomorrow. Reduce irrigation by 30% to prevent waterlogging.",
      icon: Droplets,
      type: "water",
    },
    {
      title: "Planting Conditions",
      description: "Current soil temperature ideal for winter crop planting. Good time for wheat sowing.",
      icon: Sprout,
      type: "planting",
    },
    {
      title: "Pest Alert",
      description: "High humidity may increase pest activity. Monitor crops closely for next 3 days.",
      icon: AlertTriangle,
      type: "pest",
    },
  ],
}

const getWeatherIcon = (condition: string) => {
  switch (condition.toLowerCase()) {
    case "sunny":
      return <Sun className="w-8 h-8 text-yellow-400" />
    case "partly-cloudy":
      return <Cloud className="w-8 h-8 text-gray-400" />
    case "cloudy":
      return <Cloud className="w-8 h-8 text-gray-500" />
    case "rainy":
    case "light rain":
      return <CloudRain className="w-8 h-8 text-blue-400" />
    case "snow":
      return <CloudSnow className="w-8 h-8 text-blue-200" />
    default:
      return <Sun className="w-8 h-8 text-yellow-400" />
  }
}

const getConditionColor = (condition: string) => {
  switch (condition.toLowerCase()) {
    case "sunny":
      return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
    case "partly-cloudy":
      return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    case "cloudy":
      return "bg-gray-600/20 text-gray-300 border-gray-600/30"
    case "rainy":
    case "light rain":
      return "bg-blue-500/20 text-blue-400 border-blue-500/30"
    default:
      return "bg-primary/20 text-primary border-primary/30"
  }
}

export default function WeatherPage() {
  const [location, setLocation] = useState("Delhi, India")
  const [searchLocation, setSearchLocation] = useState("")
  const [weatherData, setWeatherData] = useState(mockWeatherData)
  const [isLoading, setIsLoading] = useState(false)

  const handleLocationSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchLocation.trim()) return

    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLocation(searchLocation)
      setSearchLocation("")
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Weather Forecast</h1>
          <p className="text-muted-foreground text-lg">
            Get accurate weather predictions to make informed farming decisions
          </p>
        </div>

        {/* Location Search */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <form onSubmit={handleLocationSearch} className="flex gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Enter city or location..."
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="pl-10 bg-background"
                />
              </div>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Weather Alerts */}
        {weatherData.alerts.length > 0 && (
          <div className="mb-8">
            {weatherData.alerts.map((alert, index) => (
              <Card key={index} className="border-destructive/50 bg-destructive/10">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-destructive mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-destructive">{alert.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Current Weather */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">{weatherData.current.location}</CardTitle>
                  <CardDescription>Current Weather Conditions</CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold">{weatherData.current.temperature}°C</div>
                  <div className="text-sm text-muted-foreground">Feels like {weatherData.current.feelsLike}°C</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4 mb-6">
                {getWeatherIcon(weatherData.current.condition)}
                <div>
                  <div className="font-medium">{weatherData.current.condition}</div>
                  <Badge className={getConditionColor(weatherData.current.condition)}>
                    {weatherData.current.condition}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center space-x-2">
                  <Droplets className="w-4 h-4 text-blue-400" />
                  <div>
                    <div className="text-sm text-muted-foreground">Humidity</div>
                    <div className="font-medium">{weatherData.current.humidity}%</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Wind className="w-4 h-4 text-gray-400" />
                  <div>
                    <div className="text-sm text-muted-foreground">Wind</div>
                    <div className="font-medium">{weatherData.current.windSpeed} km/h</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Gauge className="w-4 h-4 text-green-400" />
                  <div>
                    <div className="text-sm text-muted-foreground">Pressure</div>
                    <div className="font-medium">{weatherData.current.pressure} hPa</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Eye className="w-4 h-4 text-purple-400" />
                  <div>
                    <div className="text-sm text-muted-foreground">Visibility</div>
                    <div className="font-medium">{weatherData.current.visibility} km</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Farming Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Leaf className="w-5 h-5 text-primary" />
                <span>Farming Insights</span>
              </CardTitle>
              <CardDescription>Weather-based recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {weatherData.farmingInsights.map((insight, index) => {
                  const IconComponent = insight.icon
                  return (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-sm">{insight.title}</div>
                        <div className="text-xs text-muted-foreground mt-1">{insight.description}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 5-Day Forecast */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>5-Day Forecast</span>
            </CardTitle>
            <CardDescription>Extended weather outlook for farming planning</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {weatherData.forecast.map((day, index) => (
                <Card key={index} className="bg-muted/30">
                  <CardContent className="pt-4">
                    <div className="text-center">
                      <div className="font-medium">{day.day}</div>
                      <div className="text-sm text-muted-foreground mb-3">{day.date}</div>
                      <div className="flex justify-center mb-3">{getWeatherIcon(day.condition)}</div>
                      <div className="text-sm font-medium mb-2">{day.condition}</div>
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{day.high}°</span>
                        <span className="text-muted-foreground">{day.low}°</span>
                      </div>
                      <div className="mt-3 space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="flex items-center">
                            <CloudRain className="w-3 h-3 mr-1" />
                            Rain
                          </span>
                          <span>{day.precipitation}%</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="flex items-center">
                            <Wind className="w-3 h-3 mr-1" />
                            Wind
                          </span>
                          <span>{day.windSpeed} km/h</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Additional Weather Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Best Farming Activities</CardTitle>
              <CardDescription>Recommended activities based on current weather</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-sm">Ideal for harvesting - Low humidity, good visibility</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                  <span className="text-sm">Moderate for planting - Check soil moisture levels</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <span className="text-sm">Avoid spraying - High wind speed expected</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Soil Conditions</CardTitle>
              <CardDescription>Estimated soil conditions based on weather</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Soil Moisture</span>
                    <span>65%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: "65%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Soil Temperature</span>
                    <span>22°C</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: "70%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Evaporation Rate</span>
                    <span>Medium</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: "50%" }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
