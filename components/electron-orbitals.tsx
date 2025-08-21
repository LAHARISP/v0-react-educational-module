"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Pause, RotateCcw } from "lucide-react"

interface Orbital {
  name: string
  type: "s" | "p" | "d" | "f"
  maxElectrons: number
  electrons: number
  energy: number
}

interface Element {
  number: number
  symbol: string
  name: string
  electronConfig: string
}

export function ElectronOrbitals() {
  const [selectedElement, setSelectedElement] = useState(6) // Carbon
  const [isAnimating, setIsAnimating] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [orbitals, setOrbitals] = useState<Orbital[]>([])

  const elements: Element[] = [
    { number: 1, symbol: "H", name: "Hydrogen", electronConfig: "1s¹" },
    { number: 2, symbol: "He", name: "Helium", electronConfig: "1s²" },
    { number: 3, symbol: "Li", name: "Lithium", electronConfig: "1s² 2s¹" },
    { number: 4, symbol: "Be", name: "Beryllium", electronConfig: "1s² 2s²" },
    { number: 5, symbol: "B", name: "Boron", electronConfig: "1s² 2s² 2p¹" },
    { number: 6, symbol: "C", name: "Carbon", electronConfig: "1s² 2s² 2p²" },
    { number: 7, symbol: "N", name: "Nitrogen", electronConfig: "1s² 2s² 2p³" },
    { number: 8, symbol: "O", name: "Oxygen", electronConfig: "1s² 2s² 2p⁴" },
    { number: 9, symbol: "F", name: "Fluorine", electronConfig: "1s² 2s² 2p⁵" },
    { number: 10, symbol: "Ne", name: "Neon", electronConfig: "1s² 2s² 2p⁶" },
    { number: 11, symbol: "Na", name: "Sodium", electronConfig: "[Ne] 3s¹" },
    { number: 12, symbol: "Mg", name: "Magnesium", electronConfig: "[Ne] 3s²" },
    { number: 13, symbol: "Al", name: "Aluminum", electronConfig: "[Ne] 3s² 3p¹" },
    { number: 14, symbol: "Si", name: "Silicon", electronConfig: "[Ne] 3s² 3p²" },
    { number: 15, symbol: "P", name: "Phosphorus", electronConfig: "[Ne] 3s² 3p³" },
    { number: 16, symbol: "S", name: "Sulfur", electronConfig: "[Ne] 3s² 3p⁴" },
    { number: 17, symbol: "Cl", name: "Chlorine", electronConfig: "[Ne] 3s² 3p⁵" },
    { number: 18, symbol: "Ar", name: "Argon", electronConfig: "[Ne] 3s² 3p⁶" },
  ]

  const orbitalOrder = [
    { name: "1s", type: "s" as const, maxElectrons: 2, energy: 1 },
    { name: "2s", type: "s" as const, maxElectrons: 2, energy: 2 },
    { name: "2p", type: "p" as const, maxElectrons: 6, energy: 3 },
    { name: "3s", type: "s" as const, maxElectrons: 2, energy: 4 },
    { name: "3p", type: "p" as const, maxElectrons: 6, energy: 5 },
    { name: "4s", type: "s" as const, maxElectrons: 2, energy: 6 },
    { name: "3d", type: "d" as const, maxElectrons: 10, energy: 7 },
    { name: "4p", type: "p" as const, maxElectrons: 6, energy: 8 },
  ]

  useEffect(() => {
    generateElectronConfiguration()
  }, [selectedElement])

  useEffect(() => {
    if (!isAnimating) return

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= selectedElement - 1) {
          setIsAnimating(false)
          return prev
        }
        return prev + 1
      })
    }, 800)

    return () => clearInterval(interval)
  }, [isAnimating, selectedElement])

  const generateElectronConfiguration = () => {
    const newOrbitals: Orbital[] = orbitalOrder.map((orbital) => ({
      ...orbital,
      electrons: 0,
    }))

    let remainingElectrons = selectedElement
    let orbitalIndex = 0

    while (remainingElectrons > 0 && orbitalIndex < newOrbitals.length) {
      const orbital = newOrbitals[orbitalIndex]
      const electronsToAdd = Math.min(remainingElectrons, orbital.maxElectrons)
      orbital.electrons = electronsToAdd
      remainingElectrons -= electronsToAdd
      orbitalIndex++
    }

    setOrbitals(newOrbitals)
    setCurrentStep(selectedElement)
  }

  const getAnimatedElectrons = (orbitalIndex: number, maxElectrons: number) => {
    if (!isAnimating) return orbitals[orbitalIndex]?.electrons || 0

    let electronCount = 0
    let remainingElectrons = Math.min(currentStep + 1, selectedElement)

    for (let i = 0; i <= orbitalIndex && remainingElectrons > 0; i++) {
      if (i === orbitalIndex) {
        electronCount = Math.min(remainingElectrons, maxElectrons)
      } else {
        remainingElectrons -= Math.min(remainingElectrons, orbitalOrder[i].maxElectrons)
      }
    }

    return electronCount
  }

  const renderOrbitalDiagram = (orbital: Orbital, index: number) => {
    const animatedElectrons = getAnimatedElectrons(index, orbital.maxElectrons)

    if (orbital.type === "s") {
      return (
        <div className="flex flex-col items-center space-y-2">
          <div className="text-sm font-medium">{orbital.name}</div>
          <div className="relative w-16 h-16 border-2 border-primary rounded-full flex items-center justify-center bg-primary/5">
            {Array.from({ length: animatedElectrons }).map((_, i) => (
              <div
                key={i}
                className={`absolute w-3 h-3 rounded-full transition-all duration-500 ${
                  i % 2 === 0 ? "bg-blue-500" : "bg-red-500"
                }`}
                style={{
                  transform: `rotate(${i * 180}deg) translateY(-20px)`,
                }}
              />
            ))}
          </div>
          <div className="text-xs text-muted-foreground">
            {animatedElectrons}/{orbital.maxElectrons}
          </div>
        </div>
      )
    }

    if (orbital.type === "p") {
      return (
        <div className="flex flex-col items-center space-y-2">
          <div className="text-sm font-medium">{orbital.name}</div>
          <div className="flex space-x-2">
            {Array.from({ length: 3 }).map((_, subOrbital) => (
              <div
                key={subOrbital}
                className="relative w-12 h-16 border-2 border-primary rounded-full bg-primary/5 flex items-center justify-center"
                style={{ transform: `rotate(${subOrbital * 60}deg)` }}
              >
                {Array.from({ length: Math.min(2, Math.max(0, animatedElectrons - subOrbital * 2)) }).map((_, i) => (
                  <div
                    key={i}
                    className={`absolute w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                      i % 2 === 0 ? "bg-blue-500" : "bg-red-500"
                    }`}
                    style={{
                      transform: `rotate(${i * 180}deg) translateY(-15px)`,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="text-xs text-muted-foreground">
            {animatedElectrons}/{orbital.maxElectrons}
          </div>
        </div>
      )
    }

    if (orbital.type === "d") {
      return (
        <div className="flex flex-col items-center space-y-2">
          <div className="text-sm font-medium">{orbital.name}</div>
          <div className="grid grid-cols-3 gap-1">
            {Array.from({ length: 5 }).map((_, subOrbital) => (
              <div
                key={subOrbital}
                className="relative w-10 h-12 border-2 border-primary rounded-full bg-primary/5 flex items-center justify-center"
              >
                {Array.from({ length: Math.min(2, Math.max(0, animatedElectrons - subOrbital * 2)) }).map((_, i) => (
                  <div
                    key={i}
                    className={`absolute w-2 h-2 rounded-full transition-all duration-500 ${
                      i % 2 === 0 ? "bg-blue-500" : "bg-red-500"
                    }`}
                    style={{
                      transform: `rotate(${i * 180}deg) translateY(-12px)`,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="text-xs text-muted-foreground">
            {animatedElectrons}/{orbital.maxElectrons}
          </div>
        </div>
      )
    }

    return null
  }

  const renderElectronBoxes = (orbital: Orbital, index: number) => {
    const animatedElectrons = getAnimatedElectrons(index, orbital.maxElectrons)
    const boxes = orbital.type === "s" ? 1 : orbital.type === "p" ? 3 : orbital.type === "d" ? 5 : 7

    return (
      <div className="flex flex-col items-center space-y-2">
        <div className="text-sm font-medium">{orbital.name}</div>
        <div className="flex space-x-1">
          {Array.from({ length: boxes }).map((_, boxIndex) => {
            const electronsInBox = Math.min(2, Math.max(0, animatedElectrons - boxIndex * 2))
            return (
              <div
                key={boxIndex}
                className="w-12 h-16 border-2 border-primary rounded bg-card flex flex-col justify-end items-center p-1"
              >
                {electronsInBox >= 1 && (
                  <div className="w-3 h-8 bg-blue-500 rounded-sm mb-1 flex items-center justify-center">
                    <span className="text-white text-xs">↑</span>
                  </div>
                )}
                {electronsInBox >= 2 && (
                  <div className="w-3 h-8 bg-red-500 rounded-sm flex items-center justify-center">
                    <span className="text-white text-xs">↓</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
        <div className="text-xs text-muted-foreground">
          {animatedElectrons}/{orbital.maxElectrons}
        </div>
      </div>
    )
  }

  const currentElement = elements.find((el) => el.number === selectedElement)

  return (
    <div className="space-y-6">
      {/* Element Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Select Element</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-6 gap-2 mb-4">
            {elements.slice(0, 18).map((element) => (
              <Button
                key={element.number}
                variant={selectedElement === element.number ? "default" : "outline"}
                className="h-auto p-2 text-xs"
                onClick={() => setSelectedElement(element.number)}
              >
                <div className="text-center">
                  <div className="font-bold">{element.symbol}</div>
                  <div className="text-xs opacity-70">{element.number}</div>
                </div>
              </Button>
            ))}
          </div>

          {currentElement && (
            <div className="text-center space-y-2">
              <h3 className="text-xl font-semibold font-serif">{currentElement.name}</h3>
              <Badge variant="secondary" className="text-sm">
                Atomic Number: {currentElement.number}
              </Badge>
              <p className="text-sm text-muted-foreground">
                Electron Configuration: <span className="font-mono">{currentElement.electronConfig}</span>
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Animation Controls */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-center space-x-4">
            <Button
              variant="outline"
              onClick={() => {
                setCurrentStep(0)
                setIsAnimating(false)
              }}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
            <Button onClick={() => setIsAnimating(!isAnimating)} disabled={currentStep >= selectedElement}>
              {isAnimating ? (
                <>
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Animate Filling
                </>
              )}
            </Button>
            <div className="text-sm text-muted-foreground">
              Step: {Math.min(currentStep + 1, selectedElement)} / {selectedElement}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Visualization Tabs */}
      <Tabs defaultValue="orbitals" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="orbitals">3D Orbitals</TabsTrigger>
          <TabsTrigger value="boxes">Electron Boxes</TabsTrigger>
        </TabsList>

        <TabsContent value="orbitals">
          <Card>
            <CardHeader>
              <CardTitle className="font-serif">Orbital Shapes & Electron Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {orbitals
                  .filter((orbital) => orbital.electrons > 0 || isAnimating)
                  .map((orbital, index) => (
                    <div key={orbital.name} className="text-center">
                      {renderOrbitalDiagram(orbital, index)}
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="boxes">
          <Card>
            <CardHeader>
              <CardTitle className="font-serif">Electron Box Notation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {orbitals
                  .filter((orbital) => orbital.electrons > 0 || isAnimating)
                  .map((orbital, index) => (
                    <div key={orbital.name} className="text-center">
                      {renderElectronBoxes(orbital, index)}
                    </div>
                  ))}
              </div>

              <div className="mt-6 p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">Hund's Rule & Pauli Exclusion Principle</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Electrons fill orbitals singly before pairing up</li>
                  <li>• Maximum of 2 electrons per orbital with opposite spins</li>
                  <li>• Blue arrows (↑) represent spin up, Red arrows (↓) represent spin down</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Energy Level Diagram */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Energy Level Diagram</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative h-64 bg-gradient-to-t from-primary/5 to-transparent rounded-lg p-4">
            {orbitals
              .filter((orbital) => orbital.electrons > 0)
              .map((orbital, index) => (
                <div
                  key={orbital.name}
                  className="absolute left-4 right-4 h-2 bg-primary rounded flex items-center justify-between px-2"
                  style={{
                    bottom: `${(orbital.energy - 1) * 30 + 20}px`,
                  }}
                >
                  <span className="text-xs font-medium text-primary-foreground">{orbital.name}</span>
                  <span className="text-xs text-primary-foreground">{orbital.electrons}e⁻</span>
                </div>
              ))}
            <div className="absolute left-0 bottom-0 top-0 w-px bg-border"></div>
            <div className="absolute left-0 bottom-4 text-xs text-muted-foreground transform -rotate-90 origin-left">
              Energy →
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
