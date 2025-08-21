"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Play, Pause, RotateCcw, Zap, Target, Atom } from "lucide-react"

interface AlphaParticle {
  id: string
  x: number
  y: number
  vx: number
  vy: number
  deflected: boolean
  path: { x: number; y: number }[]
}

export function InteractiveExperiments() {
  const [currentExperiment, setCurrentExperiment] = useState("rutherford")
  const [isRunning, setIsRunning] = useState(false)
  const [particles, setParticles] = useState<AlphaParticle[]>([])
  const [particleCount, setParticleCount] = useState([50])
  const [nucleusSize, setNucleusSize] = useState([10])
  const [deflectionCount, setDeflectionCount] = useState(0)
  const [totalParticles, setTotalParticles] = useState(0)

  // Cathode Ray Tube experiment state
  const [voltage, setVoltage] = useState([1000])
  const [magneticField, setMagneticField] = useState([0])
  const [electronBeam, setElectronBeam] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 200,
    active: false,
  })

  // Photoelectric Effect state
  const [lightFrequency, setLightFrequency] = useState([5])
  const [lightIntensity, setLightIntensity] = useState([50])
  const [ejectedElectrons, setEjectedElectrons] = useState(0)

  useEffect(() => {
    if (currentExperiment === "rutherford" && isRunning) {
      const interval = setInterval(() => {
        generateAlphaParticles()
      }, 200)
      return () => clearInterval(interval)
    }
  }, [isRunning, currentExperiment, particleCount, nucleusSize])

  useEffect(() => {
    if (currentExperiment === "cathode" && isRunning) {
      const interval = setInterval(() => {
        updateElectronBeam()
      }, 50)
      return () => clearInterval(interval)
    }
  }, [isRunning, currentExperiment, voltage, magneticField])

  const generateAlphaParticles = () => {
    const newParticles: AlphaParticle[] = []
    const particlesToGenerate = Math.min(5, particleCount[0])

    for (let i = 0; i < particlesToGenerate; i++) {
      const particle: AlphaParticle = {
        id: `particle-${Date.now()}-${i}`,
        x: 50,
        y: 150 + (Math.random() - 0.5) * 200,
        vx: 2,
        vy: 0,
        deflected: false,
        path: [],
      }
      newParticles.push(particle)
    }

    setParticles((prev) => [...prev.slice(-20), ...newParticles])
    setTotalParticles((prev) => prev + particlesToGenerate)
  }

  const updateElectronBeam = () => {
    setElectronBeam((prev) => {
      const electricDeflection = (voltage[0] / 1000) * 0.5
      const magneticDeflection = magneticField[0] * 0.1

      let newY = 200 - electricDeflection + magneticDeflection
      newY = Math.max(50, Math.min(350, newY))

      return {
        x: prev.x < 350 ? prev.x + 2 : 50,
        y: newY,
        active: true,
      }
    })
  }

  const simulateParticleMovement = () => {
    setParticles(
      (prevParticles) =>
        prevParticles
          .map((particle) => {
            const nucleusX = 300
            const nucleusY = 200
            const distance = Math.sqrt((particle.x - nucleusX) ** 2 + (particle.y - nucleusY) ** 2)

            // Add current position to path
            const newPath = [...particle.path, { x: particle.x, y: particle.y }].slice(-20)

            // Check for collision/deflection
            if (distance < nucleusSize[0] + 10 && !particle.deflected) {
              const angle = Math.atan2(particle.y - nucleusY, particle.x - nucleusX)
              const deflectionStrength = nucleusSize[0] / 5

              return {
                ...particle,
                vx: Math.cos(angle) * deflectionStrength,
                vy: Math.sin(angle) * deflectionStrength,
                deflected: true,
                path: newPath,
              }
            }

            // Normal movement
            const newX = particle.x + particle.vx
            const newY = particle.y + particle.vy

            // Remove particles that go off screen
            if (newX > 500 || newX < 0 || newY > 400 || newY < 0) {
              if (particle.deflected) {
                setDeflectionCount((prev) => prev + 1)
              }
              return null
            }

            return {
              ...particle,
              x: newX,
              y: newY,
              path: newPath,
            }
          })
          .filter(Boolean) as AlphaParticle[],
    )
  }

  useEffect(() => {
    if (currentExperiment === "rutherford" && isRunning) {
      const interval = setInterval(simulateParticleMovement, 50)
      return () => clearInterval(interval)
    }
  }, [isRunning, currentExperiment, nucleusSize])

  const resetExperiment = () => {
    setIsRunning(false)
    setParticles([])
    setDeflectionCount(0)
    setTotalParticles(0)
    setEjectedElectrons(0)
    setElectronBeam({ x: 50, y: 200, active: false })
  }

  const calculatePhotoelectricEffect = () => {
    const workFunction = 4.2 // eV for typical metal
    const photonEnergy = lightFrequency[0] * 0.4 // Simplified calculation
    const threshold = photonEnergy > workFunction

    if (threshold) {
      const electronsPerSecond = Math.floor((lightIntensity[0] / 100) * 10)
      setEjectedElectrons(electronsPerSecond)
    } else {
      setEjectedElectrons(0)
    }
  }

  useEffect(() => {
    if (currentExperiment === "photoelectric") {
      calculatePhotoelectricEffect()
    }
  }, [lightFrequency, lightIntensity, currentExperiment])

  return (
    <div className="space-y-6">
      {/* Experiment Selection */}
      <Tabs value={currentExperiment} onValueChange={setCurrentExperiment}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="rutherford">Gold Foil</TabsTrigger>
          <TabsTrigger value="cathode">Cathode Ray</TabsTrigger>
          <TabsTrigger value="photoelectric">Photoelectric</TabsTrigger>
        </TabsList>

        {/* Rutherford Gold Foil Experiment */}
        <TabsContent value="rutherford">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Rutherford's Gold Foil Experiment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative bg-card border rounded-lg" style={{ height: "400px" }}>
                  <svg width="100%" height="100%" className="absolute inset-0">
                    {/* Gold foil */}
                    <rect x="280" y="0" width="40" height="400" fill="gold" opacity="0.3" />
                    <text x="300" y="20" textAnchor="middle" className="text-xs fill-current">
                      Gold Foil
                    </text>

                    {/* Nucleus */}
                    <circle cx="300" cy="200" r={nucleusSize[0]} fill="red" opacity="0.8" className="animate-pulse" />

                    {/* Alpha particles */}
                    {particles.map((particle) => (
                      <g key={particle.id}>
                        {/* Particle path */}
                        <polyline
                          points={particle.path.map((p) => `${p.x},${p.y}`).join(" ")}
                          fill="none"
                          stroke="blue"
                          strokeWidth="1"
                          opacity="0.5"
                        />
                        {/* Particle */}
                        <circle
                          cx={particle.x}
                          cy={particle.y}
                          r="3"
                          fill={particle.deflected ? "orange" : "blue"}
                          className="transition-colors"
                        />
                      </g>
                    ))}

                    {/* Alpha source */}
                    <rect x="20" y="180" width="40" height="40" fill="gray" rx="5" />
                    <text x="40" y="175" textAnchor="middle" className="text-xs fill-current">
                      α Source
                    </text>

                    {/* Detector screen */}
                    <rect x="450" y="0" width="20" height="400" fill="green" opacity="0.3" />
                    <text x="460" y="20" textAnchor="middle" className="text-xs fill-current">
                      Detector
                    </text>
                  </svg>
                </div>

                <div className="flex items-center justify-center gap-4 mt-4">
                  <Button onClick={() => setIsRunning(!isRunning)} variant={isRunning ? "destructive" : "default"}>
                    {isRunning ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Stop
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Start
                      </>
                    )}
                  </Button>
                  <Button variant="outline" onClick={resetExperiment}>
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">Experiment Controls</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Particle Rate: {particleCount[0]}</label>
                    <Slider
                      value={particleCount}
                      onValueChange={setParticleCount}
                      max={100}
                      min={10}
                      step={10}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Nucleus Size: {nucleusSize[0]}</label>
                    <Slider
                      value={nucleusSize}
                      onValueChange={setNucleusSize}
                      max={20}
                      min={5}
                      step={1}
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Total Particles:</span>
                      <Badge variant="secondary">{totalParticles}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Deflected:</span>
                      <Badge variant="destructive">{deflectionCount}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Deflection Rate:</span>
                      <Badge variant="outline">
                        {totalParticles > 0 ? ((deflectionCount / totalParticles) * 100).toFixed(1) : 0}%
                      </Badge>
                    </div>
                    <Progress
                      value={totalParticles > 0 ? (deflectionCount / totalParticles) * 100 : 0}
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">Key Observations</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Most particles pass through undeflected</li>
                    <li>• Few particles are deflected at large angles</li>
                    <li>• Very few particles bounce back</li>
                    <li>• Proves atoms have dense, small nuclei</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Cathode Ray Tube Experiment */}
        <TabsContent value="cathode">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Cathode Ray Tube Experiment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative bg-card border rounded-lg" style={{ height: "400px" }}>
                  <svg width="100%" height="100%" className="absolute inset-0">
                    {/* Cathode ray tube outline */}
                    <rect x="50" y="150" width="300" height="100" fill="none" stroke="currentColor" strokeWidth="2" />

                    {/* Cathode */}
                    <rect x="60" y="180" width="10" height="40" fill="gray" />
                    <text x="65" y="175" textAnchor="middle" className="text-xs fill-current">
                      Cathode (-)
                    </text>

                    {/* Anode */}
                    <rect x="320" y="180" width="10" height="40" fill="gray" />
                    <text x="325" y="175" textAnchor="middle" className="text-xs fill-current">
                      Anode (+)
                    </text>

                    {/* Electric plates */}
                    <rect x="150" y="130" width="100" height="10" fill="red" opacity="0.7" />
                    <rect x="150" y="260" width="100" height="10" fill="blue" opacity="0.7" />
                    <text x="200" y="125" textAnchor="middle" className="text-xs fill-current">
                      + Plate
                    </text>
                    <text x="200" y="285" textAnchor="middle" className="text-xs fill-current">
                      - Plate
                    </text>

                    {/* Magnetic field coils */}
                    {magneticField[0] > 0 && (
                      <>
                        <rect x="180" y="100" width="40" height="20" fill="green" opacity="0.5" />
                        <rect x="180" y="280" width="40" height="20" fill="green" opacity="0.5" />
                        <text x="200" y="95" textAnchor="middle" className="text-xs fill-current">
                          N
                        </text>
                        <text x="200" y="315" textAnchor="middle" className="text-xs fill-current">
                          S
                        </text>
                      </>
                    )}

                    {/* Electron beam */}
                    {electronBeam.active && (
                      <circle cx={electronBeam.x} cy={electronBeam.y} r="3" fill="yellow" className="animate-pulse" />
                    )}

                    {/* Screen */}
                    <rect x="370" y="150" width="20" height="100" fill="lightgreen" opacity="0.7" />
                    <circle cx="380" cy={electronBeam.y} r="5" fill="yellow" opacity="0.8" />
                  </svg>
                </div>

                <div className="flex items-center justify-center gap-4 mt-4">
                  <Button onClick={() => setIsRunning(!isRunning)} variant={isRunning ? "destructive" : "default"}>
                    {isRunning ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Stop
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Start
                      </>
                    )}
                  </Button>
                  <Button variant="outline" onClick={resetExperiment}>
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">Experiment Controls</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Voltage: {voltage[0]}V</label>
                    <Slider value={voltage} onValueChange={setVoltage} max={2000} min={0} step={100} className="mt-2" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Magnetic Field: {magneticField[0]}T</label>
                    <Slider
                      value={magneticField}
                      onValueChange={setMagneticField}
                      max={10}
                      min={0}
                      step={1}
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">Thomson's Discoveries</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Cathode rays are deflected by electric fields</li>
                    <li>• Cathode rays are deflected by magnetic fields</li>
                    <li>• Rays consist of negatively charged particles</li>
                    <li>• These particles are much lighter than atoms</li>
                    <li>• Led to discovery of the electron</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Photoelectric Effect */}
        <TabsContent value="photoelectric">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif flex items-center gap-2">
                  <Atom className="w-5 h-5 text-primary" />
                  Photoelectric Effect
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative bg-card border rounded-lg" style={{ height: "400px" }}>
                  <svg width="100%" height="100%" className="absolute inset-0">
                    {/* Metal surface */}
                    <rect x="200" y="200" width="100" height="100" fill="silver" opacity="0.7" />
                    <text x="250" y="190" textAnchor="middle" className="text-xs fill-current">
                      Metal Surface
                    </text>

                    {/* Light source */}
                    <circle cx="100" cy="150" r="20" fill="yellow" opacity="0.8" />
                    <text x="100" y="120" textAnchor="middle" className="text-xs fill-current">
                      Light Source
                    </text>

                    {/* Light rays */}
                    {Array.from({ length: 5 }).map((_, i) => (
                      <line
                        key={i}
                        x1="120"
                        y1={140 + i * 10}
                        x2="200"
                        y2={190 + i * 10}
                        stroke="yellow"
                        strokeWidth="2"
                        opacity="0.6"
                        className="animate-pulse"
                      />
                    ))}

                    {/* Ejected electrons */}
                    {Array.from({ length: ejectedElectrons }).map((_, i) => (
                      <circle
                        key={i}
                        cx={300 + (i % 3) * 20}
                        cy={180 + Math.floor(i / 3) * 15}
                        r="3"
                        fill="blue"
                        className="animate-bounce"
                      />
                    ))}

                    {/* Collector */}
                    <rect x="380" y="150" width="20" height="150" fill="gray" />
                    <text x="390" y="140" textAnchor="middle" className="text-xs fill-current">
                      Collector
                    </text>
                  </svg>
                </div>

                <div className="mt-4 text-center">
                  <Badge variant={ejectedElectrons > 0 ? "default" : "secondary"} className="text-lg px-4 py-2">
                    {ejectedElectrons} electrons/sec
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">Light Properties</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Frequency: {lightFrequency[0]} × 10¹⁴ Hz</label>
                    <Slider
                      value={lightFrequency}
                      onValueChange={setLightFrequency}
                      max={10}
                      min={1}
                      step={0.5}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Intensity: {lightIntensity[0]}%</label>
                    <Slider
                      value={lightIntensity}
                      onValueChange={setLightIntensity}
                      max={100}
                      min={10}
                      step={10}
                      className="mt-2"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Photon Energy:</span>
                      <Badge variant="secondary">{(lightFrequency[0] * 0.4).toFixed(1)} eV</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Work Function:</span>
                      <Badge variant="outline">4.2 eV</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Threshold Met:</span>
                      <Badge variant={ejectedElectrons > 0 ? "default" : "destructive"}>
                        {ejectedElectrons > 0 ? "Yes" : "No"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2">Key Insights</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Electron emission depends on frequency, not intensity</li>
                    <li>• Below threshold frequency, no electrons are emitted</li>
                    <li>• Intensity affects number of electrons, not their energy</li>
                    <li>• Supports quantum nature of light</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
