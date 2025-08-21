"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, User, Calendar, Lightbulb } from "lucide-react"

interface TimelineEvent {
  year: number
  scientist: string
  discovery: string
  description: string
  impact: string
  image?: string
}

export function AtomicTimeline() {
  const [currentEventIndex, setCurrentEventIndex] = useState(0)

  const timelineEvents: TimelineEvent[] = [
    {
      year: 1803,
      scientist: "John Dalton",
      discovery: "Atomic Theory",
      description:
        "Proposed that all matter is composed of indivisible atoms. Each element consists of identical atoms with specific weights.",
      impact: "Laid the foundation for modern chemistry and atomic theory.",
    },
    {
      year: 1897,
      scientist: "J.J. Thomson",
      discovery: "Discovery of Electron",
      description:
        "Using cathode ray tubes, Thomson discovered electrons and proposed the 'plum pudding' model of the atom.",
      impact: "First subatomic particle discovered, revolutionizing atomic structure understanding.",
    },
    {
      year: 1909,
      scientist: "Ernest Rutherford",
      discovery: "Gold Foil Experiment",
      description:
        "Bombarded gold foil with alpha particles, discovering that atoms have a dense nucleus at their center.",
      impact: "Disproved Thomson's model and established the nuclear model of the atom.",
    },
    {
      year: 1913,
      scientist: "Niels Bohr",
      discovery: "Bohr Model",
      description:
        "Proposed that electrons orbit the nucleus in fixed energy levels or shells, explaining atomic spectra.",
      impact: "Explained hydrogen spectrum and introduced quantum concepts to atomic structure.",
    },
    {
      year: 1919,
      scientist: "Ernest Rutherford",
      discovery: "Discovery of Proton",
      description:
        "Identified the proton as a positively charged particle in the atomic nucleus through nuclear reactions.",
      impact: "Completed understanding of atomic composition with electrons and protons.",
    },
    {
      year: 1926,
      scientist: "Erwin Schrödinger",
      discovery: "Wave Equation",
      description:
        "Developed quantum mechanical model describing electrons as wave functions rather than particles in fixed orbits.",
      impact: "Modern quantum mechanical model of the atom, basis for current understanding.",
    },
    {
      year: 1932,
      scientist: "James Chadwick",
      discovery: "Discovery of Neutron",
      description:
        "Discovered the neutron, a neutral particle in the nucleus, completing the picture of atomic structure.",
      impact: "Explained atomic mass discrepancies and completed the standard model of atomic particles.",
    },
  ]

  const currentEvent = timelineEvents[currentEventIndex]

  const nextEvent = () => {
    setCurrentEventIndex((prev) => (prev + 1) % timelineEvents.length)
  }

  const prevEvent = () => {
    setCurrentEventIndex((prev) => (prev - 1 + timelineEvents.length) % timelineEvents.length)
  }

  return (
    <div className="space-y-6">
      {/* Timeline Navigation */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={prevEvent} disabled={currentEventIndex === 0}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            <div className="flex items-center space-x-2">
              {timelineEvents.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentEventIndex ? "bg-primary" : "bg-muted"
                  }`}
                  onClick={() => setCurrentEventIndex(index)}
                />
              ))}
            </div>

            <Button variant="outline" onClick={nextEvent} disabled={currentEventIndex === timelineEvents.length - 1}>
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Current Event Display */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-serif">{currentEvent.discovery}</CardTitle>
              <div className="flex items-center gap-4 mt-2">
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {currentEvent.year}
                </Badge>
                <Badge variant="outline" className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {currentEvent.scientist}
                </Badge>
              </div>
            </div>
            <div className="text-4xl font-bold text-primary/20">
              {currentEventIndex + 1}/{timelineEvents.length}
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold font-serif mb-2 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-primary" />
                  Discovery
                </h3>
                <p className="text-muted-foreground">{currentEvent.description}</p>
              </div>

              <div>
                <h3 className="font-semibold font-serif mb-2">Impact on Science</h3>
                <p className="text-muted-foreground">{currentEvent.impact}</p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-6 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-12 h-12 text-primary" />
                </div>
                <h4 className="font-semibold font-serif text-lg">{currentEvent.scientist}</h4>
                <p className="text-sm text-muted-foreground">Scientist & Researcher</p>
                <p className="text-xs text-muted-foreground mt-1">{currentEvent.year}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Complete Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border"></div>
            <div className="space-y-6">
              {timelineEvents.map((event, index) => (
                <div
                  key={index}
                  className={`relative flex items-start space-x-4 cursor-pointer transition-all ${
                    index === currentEventIndex ? "bg-primary/5 rounded-lg p-3 -m-3" : ""
                  }`}
                  onClick={() => setCurrentEventIndex(index)}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                      index === currentEventIndex
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {event.year.toString().slice(-2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold font-serif">{event.discovery}</h4>
                      <Badge variant="outline" className="text-xs">
                        {event.year}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{event.scientist}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
