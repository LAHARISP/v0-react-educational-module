"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { AtomicModel } from "@/components/atomic-model"
import { ElectronOrbitals } from "@/components/electron-orbitals"
import { AtomicTimeline } from "@/components/atomic-timeline"
import { InteractiveExperiments } from "@/components/interactive-experiments"
import { QuizComponent } from "@/components/quiz-component"
import { Atom, Zap, Clock, FlaskConical, BookOpen, CheckCircle, Trophy, Target } from "lucide-react"

export default function AtomicStructureModule() {
  const [currentSection, setCurrentSection] = useState("overview")
  const [completedSections, setCompletedSections] = useState<string[]>([])
  const [showHints, setShowHints] = useState(true)

  const sections = [
    { id: "overview", name: "Overview", icon: BookOpen, description: "Introduction to atomic structure" },
    { id: "models", name: "Atomic Models", icon: Atom, description: "Historical atomic models" },
    { id: "electrons", name: "Electron Config", icon: Zap, description: "Electron arrangements" },
    { id: "timeline", name: "Discovery Timeline", icon: Clock, description: "Scientific discoveries" },
    { id: "experiments", name: "Experiments", icon: FlaskConical, description: "Interactive simulations" },
    { id: "quiz", name: "Assessment", icon: Trophy, description: "Test your knowledge" },
  ]

  const markSectionComplete = (sectionId: string) => {
    if (!completedSections.includes(sectionId)) {
      setCompletedSections([...completedSections, sectionId])
    }
  }

  const progressPercentage = (completedSections.length / sections.length) * 100

  useEffect(() => {
    if (currentSection !== "overview" && currentSection !== "quiz") {
      const timer = setTimeout(() => {
        markSectionComplete(currentSection)
      }, 30000) // Mark complete after 30 seconds

      return () => clearTimeout(timer)
    }
  }, [currentSection])

  const getNextSection = () => {
    const currentIndex = sections.findIndex((s) => s.id === currentSection)
    return currentIndex < sections.length - 1 ? sections[currentIndex + 1] : null
  }

  const getPreviousSection = () => {
    const currentIndex = sections.findIndex((s) => s.id === currentSection)
    return currentIndex > 0 ? sections[currentIndex - 1] : null
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Atom className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold font-serif text-foreground">Atomic Structure Explorer</h1>
                <p className="text-sm text-muted-foreground">Interactive Learning for Class 10</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="px-3 py-1">
                <BookOpen className="w-4 h-4 mr-1" />
                Physics Module
              </Badge>
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">{Math.round(progressPercentage)}% Complete</span>
              </div>
            </div>
          </div>
          <div className="mt-3">
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg font-serif">Learning Path</CardTitle>
                <CardDescription>Explore atomic structure step by step</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {sections.map((section) => {
                  const isCompleted = completedSections.includes(section.id)
                  const isCurrent = currentSection === section.id
                  const Icon = section.icon

                  return (
                    <Button
                      key={section.id}
                      variant={isCurrent ? "default" : "ghost"}
                      className="w-full justify-start h-auto p-3"
                      onClick={() => setCurrentSection(section.id)}
                    >
                      <div className="flex items-center gap-3 w-full">
                        <div className="relative">
                          <Icon className="w-4 h-4" />
                          {isCompleted && <CheckCircle className="w-3 h-3 text-green-500 absolute -top-1 -right-1" />}
                        </div>
                        <div className="flex-1 text-left">
                          <div className="font-medium">{section.name}</div>
                          <div className="text-xs text-muted-foreground">{section.description}</div>
                        </div>
                      </div>
                    </Button>
                  )
                })}
              </CardContent>
            </Card>

            {showHints && (
              <Card className="mt-4">
                <CardHeader>
                  <CardTitle className="text-sm font-serif flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary" />
                    Learning Tips
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  {currentSection === "overview" && (
                    <p className="text-muted-foreground">
                      Start your journey by understanding the basic concepts. Take your time to read through each
                      section.
                    </p>
                  )}
                  {currentSection === "models" && (
                    <p className="text-muted-foreground">
                      Try different elements and observe how the atomic models change. Pay attention to the evolution of
                      scientific understanding.
                    </p>
                  )}
                  {currentSection === "electrons" && (
                    <p className="text-muted-foreground">
                      Watch the animation to see how electrons fill orbitals. Notice the patterns in electron
                      configuration.
                    </p>
                  )}
                  {currentSection === "timeline" && (
                    <p className="text-muted-foreground">
                      Each discovery built upon previous work. Notice how experiments led to new theories.
                    </p>
                  )}
                  {currentSection === "experiments" && (
                    <p className="text-muted-foreground">
                      Adjust the parameters and observe the results. These experiments were crucial in understanding
                      atomic structure.
                    </p>
                  )}
                  {currentSection === "quiz" && (
                    <p className="text-muted-foreground">
                      Test your understanding! Don't worry if you get some wrong - learning is a process.
                    </p>
                  )}
                  <Button variant="ghost" size="sm" className="text-xs" onClick={() => setShowHints(false)}>
                    Hide Tips
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="outline"
                onClick={() => {
                  const prev = getPreviousSection()
                  if (prev) setCurrentSection(prev.id)
                }}
                disabled={!getPreviousSection()}
              >
                ← Previous
              </Button>

              <div className="text-center">
                <h2 className="text-xl font-serif text-primary">
                  {sections.find((s) => s.id === currentSection)?.name}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {sections.find((s) => s.id === currentSection)?.description}
                </p>
              </div>

              <Button
                variant="outline"
                onClick={() => {
                  const next = getNextSection()
                  if (next) setCurrentSection(next.id)
                }}
                disabled={!getNextSection()}
              >
                Next →
              </Button>
            </div>

            {currentSection === "overview" && (
              <div className="space-y-6">
                <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
                  <CardHeader>
                    <CardTitle className="text-3xl font-serif text-primary">Welcome to Atomic Structure</CardTitle>
                    <CardDescription className="text-lg">
                      Discover the fascinating world of atoms through interactive simulations and engaging
                      visualizations.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h3 className="text-xl font-semibold font-serif">What You'll Learn</h3>
                        <ul className="space-y-3 text-muted-foreground">
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                              <strong>Structure of atoms</strong> and subatomic particles
                            </div>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                              <strong>Evolution of atomic models</strong> through history
                            </div>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                              <strong>Electron configuration</strong> and orbital theory
                            </div>
                          </li>
                          <li className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                            <div>
                              <strong>Key experiments</strong> that shaped our understanding
                            </div>
                          </li>
                        </ul>
                        <Button
                          className="mt-4"
                          onClick={() => {
                            setCurrentSection("models")
                            markSectionComplete("overview")
                          }}
                        >
                          Start Learning →
                        </Button>
                      </div>
                      <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-6 flex items-center justify-center">
                        <div className="text-center">
                          <Atom className="w-16 h-16 text-primary mx-auto mb-4 animate-spin" />
                          <p className="text-sm text-muted-foreground">Interactive 3D atomic models await!</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-3 gap-4">
                  {sections.slice(1, 4).map((section) => {
                    const Icon = section.icon
                    const isCompleted = completedSections.includes(section.id)

                    return (
                      <Card
                        key={section.id}
                        className="hover:shadow-lg transition-all duration-300 cursor-pointer group hover:scale-105"
                        onClick={() => setCurrentSection(section.id)}
                      >
                        <CardContent className="p-6 text-center">
                          <div className="relative">
                            <Icon className="w-12 h-12 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                            {isCompleted && <CheckCircle className="w-5 h-5 text-green-500 absolute -top-1 -right-1" />}
                          </div>
                          <h3 className="font-semibold font-serif mb-2">{section.name}</h3>
                          <p className="text-sm text-muted-foreground">{section.description}</p>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>
            )}

            {currentSection === "models" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-serif text-primary">Interactive Atomic Models</CardTitle>
                  <CardDescription>
                    Explore how our understanding of atomic structure evolved through different models.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <AtomicModel />
                </CardContent>
              </Card>
            )}

            {currentSection === "electrons" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-serif text-primary">Electron Configuration</CardTitle>
                  <CardDescription>
                    Understand how electrons are arranged in atoms and visualize orbital shapes.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ElectronOrbitals />
                </CardContent>
              </Card>
            )}

            {currentSection === "timeline" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-serif text-primary">Discovery Timeline</CardTitle>
                  <CardDescription>
                    Journey through the key discoveries that shaped our understanding of atomic structure.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <AtomicTimeline />
                </CardContent>
              </Card>
            )}

            {currentSection === "experiments" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-serif text-primary">Interactive Experiments</CardTitle>
                  <CardDescription>
                    Conduct virtual experiments to understand fundamental atomic principles.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <InteractiveExperiments />
                </CardContent>
              </Card>
            )}

            {currentSection === "quiz" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl font-serif text-primary">Knowledge Assessment</CardTitle>
                  <CardDescription>Test your understanding of atomic structure concepts.</CardDescription>
                </CardHeader>
                <CardContent>
                  <QuizComponent onComplete={() => markSectionComplete("quiz")} />
                </CardContent>
              </Card>
            )}

            <div className="flex items-center justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={() => {
                  const prev = getPreviousSection()
                  if (prev) setCurrentSection(prev.id)
                }}
                disabled={!getPreviousSection()}
              >
                ← {getPreviousSection()?.name}
              </Button>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Section {sections.findIndex((s) => s.id === currentSection) + 1} of {sections.length}
                </p>
              </div>

              <Button
                onClick={() => {
                  const next = getNextSection()
                  if (next) setCurrentSection(next.id)
                }}
                disabled={!getNextSection()}
              >
                {getNextSection()?.name} →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
