"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, Trophy, RotateCcw } from "lucide-react"

interface Question {
  id: number
  question: string
  options: string[]
  correct: number
  explanation: string
}

interface QuizComponentProps {
  onComplete: () => void
}

export function QuizComponent({ onComplete }: QuizComponentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [answers, setAnswers] = useState<number[]>([])
  const [quizCompleted, setQuizCompleted] = useState(false)

  const questions: Question[] = [
    {
      id: 1,
      question: "Who proposed the 'plum pudding' model of the atom?",
      options: ["Ernest Rutherford", "J.J. Thomson", "Niels Bohr", "John Dalton"],
      correct: 1,
      explanation:
        "J.J. Thomson proposed the plum pudding model in 1904, where electrons were embedded in a positively charged sphere.",
    },
    {
      id: 2,
      question: "What did Rutherford's gold foil experiment prove?",
      options: [
        "Atoms are indivisible",
        "Electrons orbit in fixed paths",
        "Atoms have a dense nucleus",
        "Atoms contain neutrons",
      ],
      correct: 2,
      explanation:
        "Rutherford's experiment showed that atoms have a small, dense nucleus at their center, disproving Thomson's model.",
    },
    {
      id: 3,
      question: "What is the maximum number of electrons in the 2p orbital?",
      options: ["2", "6", "8", "10"],
      correct: 1,
      explanation: "The 2p orbital can hold a maximum of 6 electrons (3 sub-orbitals × 2 electrons each).",
    },
    {
      id: 4,
      question: "Which scientist discovered the neutron?",
      options: ["James Chadwick", "Ernest Rutherford", "Niels Bohr", "Marie Curie"],
      correct: 0,
      explanation: "James Chadwick discovered the neutron in 1932, completing our understanding of atomic structure.",
    },
    {
      id: 5,
      question: "According to Hund's rule, electrons:",
      options: [
        "Fill orbitals in pairs first",
        "Fill orbitals singly before pairing",
        "Always have the same spin",
        "Avoid the nucleus",
      ],
      correct: 1,
      explanation:
        "Hund's rule states that electrons fill orbitals singly before pairing up, minimizing electron-electron repulsion.",
    },
  ]

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
  }

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return

    const newAnswers = [...answers, selectedAnswer]
    setAnswers(newAnswers)
    setShowResult(true)

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
        setShowResult(false)
      } else {
        setQuizCompleted(true)
        onComplete()
      }
    }, 2000)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setAnswers([])
    setQuizCompleted(false)
  }

  const calculateScore = () => {
    return answers.reduce((score, answer, index) => {
      return score + (answer === questions[index].correct ? 1 : 0)
    }, 0)
  }

  const getScoreMessage = (score: number) => {
    const percentage = (score / questions.length) * 100
    if (percentage >= 80) return "Excellent! You have a strong understanding of atomic structure."
    if (percentage >= 60) return "Good work! Review the concepts you missed."
    return "Keep studying! Atomic structure takes time to master."
  }

  if (quizCompleted) {
    const score = calculateScore()
    const percentage = (score / questions.length) * 100

    return (
      <div className="space-y-6">
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl font-serif">Quiz Complete!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <div className="text-4xl font-bold text-primary">
              {score}/{questions.length}
            </div>
            <Progress value={percentage} className="h-3" />
            <p className="text-lg font-medium">{Math.round(percentage)}% Correct</p>
            <p className="text-muted-foreground">{getScoreMessage(score)}</p>
            <Button onClick={resetQuiz} className="mt-4">
              <RotateCcw className="w-4 h-4 mr-2" />
              Retake Quiz
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-serif">Review Your Answers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {questions.map((question, index) => {
              const userAnswer = answers[index]
              const isCorrect = userAnswer === question.correct

              return (
                <div key={question.id} className="border rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500 mt-1" />
                    )}
                    <div className="flex-1">
                      <p className="font-medium mb-2">{question.question}</p>
                      <div className="space-y-1 text-sm">
                        <p>
                          <span className="text-muted-foreground">Your answer:</span>{" "}
                          <span className={isCorrect ? "text-green-600" : "text-red-600"}>
                            {question.options[userAnswer]}
                          </span>
                        </p>
                        {!isCorrect && (
                          <p>
                            <span className="text-muted-foreground">Correct answer:</span>{" "}
                            <span className="text-green-600">{question.options[question.correct]}</span>
                          </p>
                        )}
                        <p className="text-muted-foreground italic">{question.explanation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Badge variant="secondary">
          Question {currentQuestion + 1} of {questions.length}
        </Badge>
        <Progress value={progress} className="flex-1 mx-4 h-2" />
        <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">{currentQ.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentQ.options.map((option, index) => (
            <Button
              key={index}
              variant={selectedAnswer === index ? "default" : "outline"}
              className="w-full text-left justify-start h-auto p-4"
              onClick={() => handleAnswerSelect(index)}
              disabled={showResult}
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold">
                  {String.fromCharCode(65 + index)}
                </div>
                <span>{option}</span>
                {showResult && index === currentQ.correct && <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />}
                {showResult && index === selectedAnswer && index !== currentQ.correct && (
                  <XCircle className="w-5 h-5 text-red-500 ml-auto" />
                )}
              </div>
            </Button>
          ))}
        </CardContent>
      </Card>

      {showResult && (
        <Card className={`border-2 ${selectedAnswer === currentQ.correct ? "border-green-500" : "border-red-500"}`}>
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              {selectedAnswer === currentQ.correct ? (
                <CheckCircle className="w-6 h-6 text-green-500 mt-1" />
              ) : (
                <XCircle className="w-6 h-6 text-red-500 mt-1" />
              )}
              <div>
                <p className="font-medium mb-2">{selectedAnswer === currentQ.correct ? "Correct!" : "Incorrect"}</p>
                <p className="text-sm text-muted-foreground">{currentQ.explanation}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end">
        <Button onClick={handleNextQuestion} disabled={selectedAnswer === null || showResult}>
          {currentQuestion < questions.length - 1 ? "Next Question" : "Finish Quiz"}
        </Button>
      </div>
    </div>
  )
}
