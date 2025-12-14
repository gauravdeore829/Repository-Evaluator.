"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Loader2, Github, Star, Copy, Check, ArrowRight, Moon, Sun } from "lucide-react"

export default function RepositoryAnalyzer() {
  const [repoUrl, setRepoUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [loadingStep, setLoadingStep] = useState("")
  const [analyzedRepo, setAnalyzedRepo] = useState("")
  const [copiedRoadmap, setCopiedRoadmap] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const isDark = savedTheme === "dark" || (!savedTheme && prefersDark)
    setIsDarkMode(isDark)
    if (isDark) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleDarkMode = () => {
    const newMode = !isDarkMode
    setIsDarkMode(newMode)
    if (newMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  const dummyData = {
    score: 88,
    rating: "Advanced Developer",
    summary:
      "Your repository demonstrates strong software engineering practices with comprehensive documentation and active maintenance. The codebase follows modern best practices with clear structure and organization. Test coverage is good, and the project shows consistent commit history indicating regular development activity.",
    roadmap: [
      {
        title: "Add automated CI/CD pipeline using GitHub Actions for continuous integration",
        description:
          "Setting up continuous integration and deployment will automate testing and deployment processes, ensuring code quality and faster release cycles.",
        steps: [
          "Create a .github/workflows directory in your repository root",
          "Add a workflow YAML file (e.g., ci.yml) with build and test jobs",
          "Configure automated testing to run on every pull request and push to main branch",
          "Set up deployment scripts for staging and production environments",
          "Add status badges to your README to show build status",
        ],
        priority: "High",
        impact: "Reduces manual testing time by 70% and catches bugs early",
      },
      {
        title: "Implement comprehensive unit tests to increase code coverage above 90%",
        description:
          "Comprehensive test coverage ensures code reliability, prevents regressions, and makes refactoring safer. Well-tested code is easier to maintain and scale.",
        steps: [
          "Install testing frameworks (Jest, pytest, or equivalent for your language)",
          "Write unit tests for all critical business logic and utility functions",
          "Add integration tests for API endpoints and database operations",
          "Set up code coverage reporting tools (Codecov, Coveralls)",
          "Establish a minimum coverage threshold in your CI pipeline (e.g., 90%)",
          "Document testing guidelines in CONTRIBUTING.md",
        ],
        priority: "High",
        impact: "Prevents 85% of common bugs and improves code confidence",
      },
      {
        title: "Create a CONTRIBUTING.md file to guide new contributors",
        description:
          "Clear contribution guidelines lower the barrier to entry for new contributors, standardize code quality, and create a welcoming community around your project.",
        steps: [
          "Document code style guidelines and formatting rules (use Prettier/ESLint configs)",
          "Explain your branching strategy (Git Flow, GitHub Flow, etc.)",
          "Provide step-by-step instructions for setting up the development environment",
          "Define the pull request process and review criteria",
          "Include examples of good first issues and how to claim them",
          "Add a Code of Conduct to ensure respectful collaboration",
        ],
        priority: "Medium",
        impact: "Increases contributor retention by 50% and improves PR quality",
      },
      {
        title: "Set up dependency scanning and security vulnerability alerts",
        description:
          "Automated security scanning helps identify and fix vulnerabilities in dependencies before they become critical issues, protecting your users and reputation.",
        steps: [
          "Enable GitHub Dependabot alerts in your repository settings",
          "Configure automated security updates for dependencies",
          "Set up Snyk or WhiteSource for advanced vulnerability scanning",
          "Create a security policy (SECURITY.md) with disclosure guidelines",
          "Schedule regular dependency audits (weekly or monthly)",
          "Establish a process for triaging and addressing security alerts within 48 hours",
        ],
        priority: "High",
        impact: "Prevents security breaches and builds user trust",
      },
      {
        title: "Add code quality badges to README for better visibility",
        description:
          "Visual indicators of project health help potential users and contributors quickly assess code quality, test coverage, and project activity at a glance.",
        steps: [
          "Add build status badge from CI/CD pipeline (GitHub Actions, Travis CI)",
          "Include code coverage badge from coverage service (Codecov, Coveralls)",
          "Add code quality badge from analysis tools (CodeClimate, Codacy)",
          "Include version badge from package registry (npm, PyPI, Maven)",
          "Add license badge to clearly communicate usage rights",
          "Place all badges prominently at the top of README.md",
        ],
        priority: "Low",
        impact: "Increases project credibility and attracts quality contributors",
      },
      {
        title: "Implement semantic versioning and create release notes",
        description:
          "Proper versioning and release documentation help users understand what changed, plan upgrades, and troubleshoot compatibility issues effectively.",
        steps: [
          "Adopt semantic versioning format (MAJOR.MINOR.PATCH - e.g., 2.1.0)",
          "Create a CHANGELOG.md file documenting all notable changes",
          "Use conventional commits (feat:, fix:, breaking:) for clear history",
          "Automate version bumping and changelog generation with tools like semantic-release",
          "Tag releases in Git with descriptive messages and migration guides",
          "Publish detailed release notes on GitHub Releases with upgrade instructions",
        ],
        priority: "Medium",
        impact: "Reduces support requests by 40% and improves user experience",
      },
    ],
  }

  const qualityMetrics = [
    { name: "Code Quality & Readability", type: "progress", value: 75, color: "bg-blue-600" },
    { name: "Project Structure & Organization", type: "stars", value: 4, maxStars: 5 },
    { name: "Documentation & Clarity", type: "badge", value: "Excellent", color: "bg-green-600" },
    { name: "Test Coverage & Maintainability", type: "badge", value: "Tests Present", color: "bg-green-600" },
    { name: "Commit Consistency & Git Best Practices", type: "progress", value: 82, color: "bg-purple-600" },
  ]

  const loadingSteps = [
    "Fetching commits...",
    "Calculating complexity...",
    "Analyzing structure...",
    "Generating insights...",
  ]

  const handleAnalyze = () => {
    setLoading(true)
    setLoadingProgress(0)

    const repoName = repoUrl.split("github.com/")[1] || repoUrl
    setAnalyzedRepo(repoName)

    let stepIndex = 0
    setLoadingStep(loadingSteps[0])

    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        const newProgress = prev + 5

        if (newProgress >= 25 && stepIndex === 0) {
          stepIndex = 1
          setLoadingStep(loadingSteps[1])
        } else if (newProgress >= 50 && stepIndex === 1) {
          stepIndex = 2
          setLoadingStep(loadingSteps[2])
        } else if (newProgress >= 75 && stepIndex === 2) {
          stepIndex = 3
          setLoadingStep(loadingSteps[3])
        }

        if (newProgress >= 90) {
          clearInterval(interval)
          return 90
        }
        return newProgress
      })
    }, 100)

    setTimeout(() => {
      clearInterval(interval)
      setLoadingProgress(100)
      setLoading(false)
      setShowResults(true)
    }, 4000)
  }

  const handleCopyRoadmap = () => {
    const roadmapText = dummyData.roadmap
      .map((item, idx) => {
        const steps = item.steps.map((step, i) => `   ${i + 1}. ${step}`).join("\n")
        return `${idx + 1}. ${item.title}\n\n   Description: ${item.description}\n\n   Priority: ${item.priority} | Impact: ${item.impact}\n\n   Action Steps:\n${steps}\n`
      })
      .join("\n---\n\n")

    navigator.clipboard.writeText(roadmapText)
    setCopiedRoadmap(true)
    setTimeout(() => setCopiedRoadmap(false), 2000)
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getRatingColor = (rating: string) => {
    if (rating.includes("Advanced") || rating.includes("Expert")) return "bg-gradient-to-r from-purple-600 to-blue-600"
    if (rating.includes("Gold")) return "bg-yellow-500"
    if (rating.includes("Silver")) return "bg-gray-400"
    return "bg-orange-500"
  }

  const getPriorityColor = (priority: string) => {
    if (priority === "High") return "bg-red-500"
    if (priority === "Medium") return "bg-yellow-500"
    return "bg-blue-500"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Button
        onClick={toggleDarkMode}
        size="icon"
        variant="outline"
        className="fixed top-20 right-6 z-50 rounded-full w-12 h-12 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700"
        aria-label="Toggle dark mode"
      >
        {isDarkMode ? (
          <Sun className="h-5 w-5 text-yellow-500 transition-transform duration-300 rotate-0" />
        ) : (
          <Moon className="h-5 w-5 text-slate-700 transition-transform duration-300 rotate-0" />
        )}
      </Button>

      <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-slate-950/80 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
              <Github className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              GitGrade Repository Mirror
            </h1>
          </div>
          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 font-medium">By SkillCraft Team</p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
              <Github className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
              Repository Evaluator
            </h1>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Get comprehensive analysis and personalized improvement recommendations powered by AI
          </p>
        </div>

        <Card className="mb-8 shadow-xl border-2 border-slate-200 dark:border-slate-800 hover:shadow-2xl transition-shadow duration-300">
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Analyze Your GitHub Project
            </CardTitle>
            <CardDescription className="text-base">
              Enter a public GitHub repository URL to get detailed quality metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Input
                type="url"
                placeholder="https://github.com/username/repository"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                disabled={loading}
                className="flex-1 text-base h-12 border-2 focus:border-blue-500 dark:focus:border-blue-400"
              />
              <Button
                onClick={handleAnalyze}
                disabled={loading || !repoUrl}
                className="sm:w-auto w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 dark:from-blue-500 dark:to-purple-500 dark:hover:from-blue-600 dark:hover:to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing... Please Wait (4 Steps)
                  </>
                ) : (
                  "Analyze & Get Score"
                )}
              </Button>
            </div>
            {loading && (
              <div className="mt-6 space-y-3 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-900">
                <Progress value={loadingProgress} className="h-3" />
                <p className="text-base font-medium text-blue-700 dark:text-blue-300 text-center animate-pulse">
                  {loadingStep}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {showResults && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
            <Card className="shadow-xl border-2 border-slate-200 dark:border-slate-800 lg:col-span-1 hover:shadow-2xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-xl">Overall Score</CardTitle>
                <CardDescription className="truncate" title={analyzedRepo}>
                  <Github className="inline w-4 h-4 mr-1" />
                  {analyzedRepo}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center space-y-6 py-8">
                <div className="relative">
                  <div className={`text-7xl font-bold ${getScoreColor(dummyData.score)} drop-shadow-lg`}>
                    {dummyData.score}
                    <span className="text-4xl text-slate-400">/100</span>
                  </div>
                </div>

                <Progress value={dummyData.score} className="w-full h-4 shadow-inner" />

                <Badge
                  className={`${getRatingColor(dummyData.rating)} text-white px-8 py-3 text-lg font-semibold shadow-lg`}
                >
                  {dummyData.rating}
                </Badge>

                <div className="grid grid-cols-3 gap-4 w-full text-center pt-6 border-t-2 border-slate-200 dark:border-slate-800">
                  <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">A+</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">Code Quality</div>
                  </div>
                  <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900">
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">B</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">Documentation</div>
                  </div>
                  <div className="p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-900">
                    <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">A</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">Activity</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl border-2 border-slate-200 dark:border-slate-800 lg:col-span-2 hover:shadow-2xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-xl">Detailed Quality Breakdown</CardTitle>
                <CardDescription>Key metrics contributing to your repository score</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {qualityMetrics.map((metric, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between gap-4 p-4 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                    >
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">{metric.name}</h4>

                        {metric.type === "progress" && (
                          <div className="space-y-2">
                            <Progress value={metric.value} className="h-2.5" />
                            <span className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                              {metric.value}%
                            </span>
                          </div>
                        )}

                        {metric.type === "stars" && (
                          <div className="flex items-center gap-1">
                            {Array.from({ length: metric.maxStars! }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-5 h-5 ${
                                  i < metric.value
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700"
                                }`}
                              />
                            ))}
                            <span className="text-sm text-slate-600 dark:text-slate-400 ml-2 font-medium">
                              {metric.value}/{metric.maxStars}
                            </span>
                          </div>
                        )}

                        {metric.type === "badge" && (
                          <Badge className={`${metric.color} text-white font-semibold px-3 py-1`}>{metric.value}</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl border-2 border-slate-200 dark:border-slate-800 lg:col-span-1 hover:shadow-2xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-xl">Evaluation Summary</CardTitle>
                <CardDescription>Quick quality overview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm">{dummyData.summary}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t-2 border-slate-200 dark:border-slate-800">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">42</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Contributors</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">1.2k</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Commits</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">15</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Branches</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">89%</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Coverage</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl border-2 border-slate-200 dark:border-slate-800 lg:col-span-3 hover:shadow-2xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-xl">Personalized Improvement Roadmap</CardTitle>
                <CardDescription>AI Mentor Guidance - Detailed actionable steps to enhance quality</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {dummyData.roadmap.map((item, index) => (
                    <div
                      key={index}
                      className="p-6 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-base">
                            {index + 1}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 leading-tight">
                              {item.title}
                            </h3>
                            <Badge
                              className={`${getPriorityColor(item.priority)} text-white font-semibold px-3 py-1 flex-shrink-0`}
                            >
                              {item.priority}
                            </Badge>
                          </div>

                          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                            {item.description}
                          </p>

                          <div className="bg-blue-50 dark:bg-blue-950/30 p-3 rounded-md mb-4">
                            <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                              <span className="font-bold">Impact:</span> {item.impact}
                            </p>
                          </div>

                          <div>
                            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                              <ArrowRight className="w-4 h-4 text-blue-500" />
                              Action Steps:
                            </h4>
                            <ol className="space-y-2 ml-6">
                              {item.steps.map((step, stepIndex) => (
                                <li
                                  key={stepIndex}
                                  className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-decimal"
                                >
                                  {step}
                                </li>
                              ))}
                            </ol>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex justify-center">
                  <Button onClick={handleCopyRoadmap} variant="outline" size="lg" className="gap-2 bg-transparent">
                    {copiedRoadmap ? (
                      <>
                        <Check className="w-4 h-4" />
                        Roadmap Steps Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Roadmap Steps
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
