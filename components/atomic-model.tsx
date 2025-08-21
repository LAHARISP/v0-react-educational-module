"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Particle {
  id: string
  type: "proton" | "neutron" | "electron"
  x: number
  y: number
  angle?: number
  radius?: number
}

export function AtomicModel() {
  const [selectedModel, setSelectedModel] = useState("rutherford")
  const [atomicNumber, setAtomicNumber] = useState([6]) // Carbon by default
  const [isAnimating, setIsAnimating] = useState(true)
  const [particles, setParticles] = useState<Particle[]>([])

  const models = {
    thomson: {
      name: "Thomson's Plum Pudding Model",
      year: 1904,
      description: "Electrons embedded in a positively charged sphere, like plums in a pudding.",
    },
    rutherford: {
      name: "Rutherford's Nuclear Model",
      year: 1911,
      description: "Dense nucleus at center with electrons orbiting around it.",
    },
    bohr: {
      name: "Bohr's Atomic Model",
      year: 1913,
      description: "Electrons orbit in fixed energy levels around the nucleus.",
    },
    quantum: {
      name: "Quantum Mechanical Model",
      year: 1926,
      description: "Electrons exist in probability clouds called orbitals.",
    },
  }

  useEffect(() => {
    generateParticles()
  }, [atomicNumber, selectedModel])

  useEffect(() => {
    if (!isAnimating) return

    const interval = setInterval(() => {
      setParticles((prev) =>
        prev.map((particle) => {
          if (particle.type === "electron" && particle.radius && particle.angle !== undefined) {
            return {
              ...particle,
              angle: (particle.angle + 0.02) % (2 * Math.PI),
              x: 200 + particle.radius * Math.cos(particle.angle + 0.02),
              y: 200 + particle.radius * Math.sin(particle.angle + 0.02),
            }
          }
          return particle
        }),
      )
    }, 50)

    return () => clearInterval(interval)
  }, [isAnimating])

  const generateParticles = () => {
    const protons = atomicNumber[0]
    const neutrons = atomicNumber[0] // Simplified - same as protons
    const electrons = atomicNumber[0]

    const newParticles: Particle[] = []

    // Generate nucleus particles
    for (let i = 0; i < protons; i++) {
      newParticles.push({
        id: `proton-${i}`,
        type: "proton",
        x: 190 + (Math.random() - 0.5) * 20,
        y: 190 + (Math.random() - 0.5) * 20,
      })
    }

    for (let i = 0; i < neutrons; i++) {
      newParticles.push({
        id: `neutron-${i}`,
        type: "neutron",
        x: 190 + (Math.random() - 0.5) * 20,
        y: 190 + (Math.random() - 0.5) * 20,
      })
    }

    // Generate electrons based on model
    if (selectedModel === "thomson") {
      // Electrons scattered throughout
      for (let i = 0; i < electrons; i++) {
        const angle = (i / electrons) * 2 * Math.PI
        const radius = 60 + Math.random() * 40
        newParticles.push({
          id: `electron-${i}`,
          type: "electron",
          x: 200 + radius * Math.cos(angle),
          y: 200 + radius * Math.sin(angle),
        })
      }
    } else {
      // Orbital electrons
      const shells = Math.ceil(electrons / 8)
      let electronIndex = 0

      for (let shell = 0; shell < shells; shell++) {
        const shellRadius = 60 + shell * 40
        const electronsInShell = Math.min(8, electrons - electronIndex)

        for (let i = 0; i < electronsInShell; i++) {
          const angle = (i / electronsInShell) * 2 * Math.PI
          newParticles.push({
            id: `electron-${electronIndex}`,
            type: "electron",
            x: 200 + shellRadius * Math.cos(angle),
            y: 200 + shellRadius * Math.sin(angle),
            angle: angle,
            radius: shellRadius,
          })
          electronIndex++
        }
      }
    }

    setParticles(newParticles)
  }

  const getParticleColor = (type: string) => {
    switch (type) {
      case "proton":
        return "#ef4444" // red
      case "neutron":
        return "#6b7280" // gray
      case "electron":
        return "#3b82f6" // blue
      default:
        return "#000000"
    }
  }

  const elements = [
    { number: 1, symbol: "H", name: "Hydrogen" },
    { number: 6, symbol: "C", name: "Carbon" },
    { number: 8, symbol: "O", name: "Oxygen" },
    { number: 11, symbol: "Na", name: "Sodium" },
    { number: 17, symbol: "Cl", name: "Chlorine" },
  ]

  return (
    <div className="space-y-6">
      {/* Model Selection */}
      <Tabs value={selectedModel} onValueChange={setSelectedModel}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="thomson">Thomson</TabsTrigger>
          <TabsTrigger value="rutherford">Rutherford</TabsTrigger>
          <TabsTrigger value="bohr">Bohr</TabsTrigger>
          <TabsTrigger value="quantum">Quantum</TabsTrigger>
        </TabsList>

        {Object.entries(models).map(([key, model]) => (
          <TabsContent key={key} value={key}>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold font-serif">{model.name}</h3>
                  <Badge variant="outline">{model.year}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{model.description}</p>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Visualization */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold font-serif">Atomic Visualization</h3>
              <Button variant="outline" size="sm" onClick={() => setIsAnimating(!isAnimating)}>
                {isAnimating ? "Pause" : "Play"}
              </Button>
            </div>

            <div className="relative">
              <svg width="400" height="400" className="border rounded-lg bg-card">
                {/* Orbital rings for non-Thomson models */}
                {selectedModel !== "thomson" && (
                  <>
                    <circle cx="200" cy="200" r="60" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                    <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                    <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                  </>
                )}

                {/* Nucleus background for non-Thomson models */}
                {selectedModel !== "thomson" && <circle cx="200" cy="200" r="15" fill="currentColor" opacity="0.1" />}

                {/* Particles */}
                {particles.map((particle) => (
                  <circle
                    key={particle.id}
                    cx={particle.x}
                    cy={particle.y}
                    r={particle.type === "electron" ? 4 : 6}
                    fill={getParticleColor(particle.type)}
                    className="transition-all duration-100"
                  />
                ))}
              </svg>
            </div>

            {/* Legend */}
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                <span className="text-sm">Proton (+)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-500 rounded-full"></div>
                <span className="text-sm">Neutron (0)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                <span className="text-sm">Electron (-)</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Controls */}
        <div className="space-y-4">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold font-serif mb-4">Element Selection</h3>
              <div className="grid grid-cols-2 gap-2">
                {elements.map((element) => (
                  <Button
                    key={element.number}
                    variant={atomicNumber[0] === element.number ? "default" : "outline"}
                    className="h-auto p-3"
                    onClick={() => setAtomicNumber([element.number])}
                  >
                    <div className="text-center">
                      <div className="text-lg font-bold">{element.symbol}</div>
                      <div className="text-xs">{element.name}</div>
                      <div className="text-xs opacity-70">Z = {element.number}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold font-serif mb-4">Custom Atomic Number</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Atomic Number: {atomicNumber[0]}</label>
                  <Slider
                    value={atomicNumber}
                    onValueChange={setAtomicNumber}
                    max={20}
                    min={1}
                    step={1}
                    className="mt-2"
                  />
                </div>
                <div className="text-sm text-muted-foreground">
                  <p>Protons: {atomicNumber[0]}</p>
                  <p>Neutrons: {atomicNumber[0]}</p>
                  <p>Electrons: {atomicNumber[0]}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
