"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, Menu, X, Code, Database, Smartphone, Palette, Server, Shield, GitBranch } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// Dynamic import for jsPDF to avoid SSR issues
const jsPDF = typeof window !== 'undefined' ? require('jspdf').jsPDF : null

// Animated Background Component
const AnimatedBackground = () => {
  const [bubbles, setBubbles] = useState([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const generateBubbles = () => {
      const newBubbles = []
      for (let i = 0; i < 15; i++) {
        newBubbles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 60 + 20,
          duration: Math.random() * 20 + 10,
          delay: Math.random() * 5,
        })
      }
      setBubbles(newBubbles)
    }

    generateBubbles()
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Animated Bubbles */}
      {bubbles.map((bubble) => (
        <div
          key={bubble.id}
          className="absolute rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 animate-float"
          style={{
            left: `${bubble.x}%`,
            top: `${bubble.y}%`,
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            animationDuration: `${bubble.duration}s`,
            animationDelay: `${bubble.delay}s`,
          }}
        />
      ))}

      {/* Matrix Rain Effect - Only render on client side */}
      {mounted && (
        <div className="matrix-rain">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="matrix-column"
              style={{
                left: `${i * 5}%`,
                animationDelay: `${(i * 0.2) % 5}s`,
              }}
            >
              {Array.from({ length: 10 }).map((_, j) => (
                <span
                  key={j}
                  className="matrix-char"
                  style={{
                    animationDelay: `${j * 0.1}s`,
                  }}
                >
                  {String.fromCharCode(0x30a0 + ((i * 10 + j) % 96))}
                </span>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Floating Animation Component
const FloatingElement = ({ children, delay = 0 }) => {
  return (
    <div
      className="animate-float-slow"
      style={{
        animationDelay: `${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeButton, setActiveButton] = useState(null)
  const [notification, setNotification] = useState("")
  const [clickCount, setClickCount] = useState(0)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  const showNotification = (message) => {
    setNotification(message)
    setTimeout(() => setNotification(""), 2000)
  }

  const toggleDarkMode = () => {
    console.log('Dark mode toggled')
    setClickCount(prev => prev + 1)
    showNotification(`Switched to ${!darkMode ? 'dark' : 'light'} mode`)
    setDarkMode(!darkMode)
  }

  const scrollToSection = (sectionId) => {
    console.log('Scrolling to section:', sectionId)
    setClickCount(prev => prev + 1)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      showNotification(`Scrolled to ${sectionId} section`)
    } else {
      console.log('Section not found:', sectionId)
      showNotification(`Section ${sectionId} not found`)
    }
    setMobileMenuOpen(false)
  }

  const handleButtonClick = (buttonId) => {
    console.log('Button clicked:', buttonId)
    setActiveButton(buttonId)
    setTimeout(() => setActiveButton(null), 300)
  }

  const downloadResume = () => {
    if (!jsPDF) return
    handleButtonClick("download")
    const doc = new jsPDF()

    // Header
    doc.setFontSize(24)
    doc.setFont("helvetica", "bold")
    doc.text("Amol Jadhav", 105, 20, { align: "center" })

    doc.setFontSize(14)
    doc.setFont("helvetica", "normal")
    doc.text("Professional Web Developer & Android App Developer", 105, 30, { align: "center" })

    // Contact Information
    doc.setFontSize(12)
    doc.text("Contact Information", 20, 50)
    doc.setFont("helvetica", "normal")
    doc.text("Mobile: +91 9552 678 123", 20, 60)
    doc.text("Email: amolj9238@gmail.com", 20, 70)
    doc.text("LinkedIn: linkedin.com/in/amol-jadhav-818a232a6", 20, 80)
    doc.text("GitHub: github.com/AMOLJADHAV9", 20, 90)
    doc.text("Instagram: instagram.com/mr_amol9552", 20, 100)

    // Education
    doc.setFont("helvetica", "bold")
    doc.text("Education", 20, 110)
    doc.setFont("helvetica", "normal")
    doc.text("BTech Computer Science & Engineering", 20, 120)
    doc.text("MPGI School of Engineering, Nanded", 20, 130)
    doc.text("Currently 7th Semester | CGPA: 7.0 | Expected Graduation: 2026", 20, 140)

    doc.text("HSC (12th) - 2022 | 71% - Science Stream", 20, 155)
    doc.text("Shivaji Junior Science College, Renapur", 20, 165)

    doc.text("SSC (10th) - 2020 | 68% - State Board", 20, 180)
    doc.text("Shrishail Mallikarjun Vidya Mandir, Kolgon Samsapur", 20, 190)

    // Extracurricular Activities
    doc.setFont("helvetica", "bold")
    doc.text("Extracurricular Activities", 20, 210)
    doc.setFont("helvetica", "normal")
    doc.text("• Technical Event Organizer - College coding competitions, robotic competitions", 25, 220)
    doc.text("• IIT Bombay Techfest Participant - Participated in technical events", 25, 230)

    // Experience
    doc.setFont("helvetica", "bold")
    doc.text("Experience", 20, 250)
    doc.setFont("helvetica", "normal")
    doc.text("Freelance Developer (2022 - Present)", 20, 260)
    doc.text("• Web development and Android app development projects", 25, 270)
    doc.text("• Client consultation and project management", 25, 280)

    doc.text("Hackathon Participant (2021 - Present)", 20, 295)
    doc.text("• Active participation in various hackathons", 25, 305)
    doc.text("• Developing innovative solutions under time constraints", 25, 315)

    // Projects
    doc.setFont("helvetica", "bold")
    doc.text("Featured Projects", 20, 115)
    doc.setFont("helvetica", "normal")

    doc.text("E-Commerce Website", 20, 130)
    doc.text("• Full-stack platform with payment integration and admin dashboard", 25, 140)
    doc.text("• Technologies: React.js, Node.js, MongoDB, Express.js", 25, 150)

    doc.text("Learning Management System", 20, 165)
    doc.text("• Complete LMS with course management and assessment tools", 25, 175)
    doc.text("• Technologies: React.js, Firebase, Tailwind CSS", 25, 185)

    doc.text("Student Attendance Management System", 20, 200)
    doc.text("• Comprehensive attendance tracking with automated reporting", 25, 210)
    doc.text("• Technologies: Python, React.js, SQLite, Flask", 25, 220)

    doc.text("Technical Event Management System & App", 20, 235)
    doc.text("• Complete event management platform with mobile app", 25, 245)
    doc.text("• Technologies: React.js, React Native, Node.js, MongoDB", 25, 255)

    // Add new page for additional projects
    doc.addPage()
    doc.setFont("helvetica", "bold")
    doc.setFontSize(12)
    doc.text("Additional Projects", 20, 20)

    doc.setFont("helvetica", "normal")
    doc.text("Student Information Management System", 20, 35)
    doc.text("• Centralized system for managing student records and enrollment", 25, 45)
    doc.text("• Technologies: React.js, Python, PostgreSQL, Django", 25, 55)

    doc.text("Student Result Management System", 20, 70)
    doc.text("• Digital platform for exam results and grade calculations", 25, 80)
    doc.text("• Technologies: React.js, Python, MySQL, Flask", 25, 90)

    doc.text("Food Shopping Website", 20, 105)
    doc.text("• Online food ordering with real-time tracking", 25, 115)
    doc.text("• Technologies: React.js, Node.js, MongoDB, JWT", 25, 125)

    doc.text("Dry Clean Website", 20, 140)
    doc.text("• Service booking platform with scheduling", 25, 150)
    doc.text("• Technologies: React.js, Express.js, Firebase", 25, 160)

    // Continue with Technical Skills section
    doc.setFont("helvetica", "bold")
    doc.text("Technical Skills", 20, 180)

    doc.setFont("helvetica", "normal")
    doc.text("Frontend: HTML, CSS, JavaScript, React.js, TypeScript, Tailwind CSS", 20, 195)
    doc.text("Backend: Node.js, Express.js, Java, Python, Flask, Django", 20, 205)
    doc.text("Database: MongoDB, Firebase, Firestore, MySQL, PostgreSQL, SQLite", 20, 215)
    doc.text("Authentication: Firebase Auth, JWT Authentication", 20, 225)
    doc.text("Mobile: Flutter, Android Development, React Native", 20, 235)
    doc.text("Design: UI/UX Design, Figma, Flow Development", 20, 245)
    doc.text("Other: Social Media Handling, Git/GitHub", 20, 255)

    // Save the PDF
    doc.save("Amol_Jadhav_Resume.pdf")
  }

  const skills = {
    frontend: {
      title: "Frontend",
      icon: <Code className="h-6 w-6" />,
      skills: ["HTML", "CSS", "JavaScript", "React.js", "TypeScript", "Tailwind CSS"],
    },
    backend: {
      title: "Backend",
      icon: <Server className="h-6 w-6" />,
      skills: ["Node.js", "Express.js", "Java"],
    },
    database: {
      title: "Database",
      icon: <Database className="h-6 w-6" />,
      skills: ["MongoDB", "Firebase", "Firestore"],
    },
    auth: {
      title: "Authentication",
      icon: <Shield className="h-6 w-6" />,
      skills: ["Firebase Auth", "JWT Authentication"],
    },
    mobile: {
      title: "Mobile Development",
      icon: <Smartphone className="h-6 w-6" />,
      skills: ["Flutter", "Android Development"],
    },
    design: {
      title: "Design & Tools",
      icon: <Palette className="h-6 w-6" />,
      skills: ["UI/UX Design", "Figma", "Flow Development"],
    },
    other: {
      title: "Other Skills",
      icon: <GitBranch className="h-6 w-6" />,
      skills: ["Social Media Handling", "Git/GitHub"],
    },
  }

  const projects = [
    {
      title: "E-Commerce Website",
      description: "Full-stack e-commerce platform with payment integration and admin dashboard",
      tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
      image: "/modern-ecommerce-website.png",
    },
    {
      title: "Learning Management System",
      description: "Complete LMS with course management, student tracking, and assessment tools",
      tech: ["React.js", "Firebase", "Tailwind CSS"],
      image: "/lms-dashboard.png",
    },
    {
      title: "Food Shopping Website",
      description: "Online food ordering platform with real-time tracking and payment gateway",
      tech: ["React.js", "Node.js", "MongoDB", "JWT"],
      image: "/food-delivery-app-interface.png",
    },
    {
      title: "Dry Clean Website",
      description: "Service booking platform for dry cleaning with scheduling and tracking",
      tech: ["React.js", "Express.js", "Firebase"],
      image: "/dry-cleaning-website.png",
    },
    {
      title: "Student Attendance Management System",
      description: "Comprehensive attendance tracking system with automated reporting and analytics",
      tech: ["Python", "React.js", "SQLite", "Flask"],
      image: "/student-attendance-dashboard.png",
    },
    {
      title: "Technical Event Management System",
      description: "Complete event management platform for organizing technical competitions and hackathons",
      tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
      image: "/technical-event-dashboard.png",
    },
    {
      title: "Technical Event Management App",
      description: "Mobile application for event registration, updates, and real-time notifications",
      tech: ["React Native", "Firebase", "Redux", "Push Notifications"],
      image: "/placeholder-nlsss.png",
    },
    {
      title: "Student Information Management System",
      description: "Centralized system for managing student records, enrollment, and academic information",
      tech: ["React.js", "Python", "PostgreSQL", "Django"],
      image: "/student-info-system.png",
    },
    {
      title: "Student Result Management System",
      description: "Digital platform for managing exam results, grade calculations, and report generation",
      tech: ["React.js", "Python", "MySQL", "Flask"],
      image: "/student-result-dashboard.png",
    },
  ]

  const pricingPlans = [
    {
      name: "Basic",
      price: "₹15,000",
      description: "Perfect for small businesses and startups",
      features: [
        "Responsive Website Development",
        "Basic Android App",
        "5 Pages/Screens",
        "Contact Form Integration",
        "Basic SEO Setup",
        "1 Month Support",
      ],
    },
    {
      name: "Premium",
      price: "₹30,000",
      description: "Ideal for growing businesses",
      features: [
        "Advanced Website Development",
        "Feature-rich Android App",
        "10 Pages/Screens",
        "Database Integration",
        "Payment Gateway Integration",
        "Admin Dashboard",
        "3 Months Support",
      ],
      popular: true,
    },
    {
      name: "Premium Plus",
      price: "₹45,000",
      description: "Complete solution with extra features",
      features: [
        "Full-Stack Web Application",
        "Advanced Android App",
        "Unlimited Pages/Screens",
        "Custom API Development",
        "Advanced Analytics",
        "Multi-user System",
        "Cloud Deployment",
        "6 Months Support",
      ],
    },
  ]

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "dark" : ""}`} suppressHydrationWarning>
      <AnimatedBackground />
      
      {/* Notification */}
      {notification && (
        <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-slide-down">
          {notification}
        </div>
      )}
      
      <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 min-h-screen relative z-10">
        {/* Header */}
        <header className="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-50 border-b border-gray-200 dark:border-gray-700">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-pulse">
                Amol Jadhav
                <div className="text-xs text-gray-500 mt-1">Clicks: {clickCount}</div>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-8">
                <button
                  onClick={() => {
                    console.log('About button clicked')
                    scrollToSection("about")
                  }}
                  className="hover:text-blue-600 transition-all duration-300 hover:scale-110 transform active:scale-95"
                >
                  About
                </button>
                <button
                  onClick={() => {
                    console.log('Skills button clicked')
                    scrollToSection("skills")
                  }}
                  className="hover:text-blue-600 transition-all duration-300 hover:scale-110 transform active:scale-95"
                >
                  Skills
                </button>
                <button
                  onClick={() => {
                    console.log('Projects button clicked')
                    scrollToSection("projects")
                  }}
                  className="hover:text-blue-600 transition-all duration-300 hover:scale-110 transform active:scale-95"
                >
                  Projects
                </button>
                <button
                  onClick={() => {
                    console.log('Pricing button clicked')
                    scrollToSection("pricing")
                  }}
                  className="hover:text-blue-600 transition-all duration-300 hover:scale-110 transform active:scale-95"
                >
                  Pricing
                </button>
                <button
                  onClick={() => {
                    console.log('Resume button clicked')
                    scrollToSection("resume")
                  }}
                  className="hover:text-blue-600 transition-all duration-300 hover:scale-110 transform active:scale-95"
                >
                  Resume
                </button>
              </nav>

              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    console.log('Dark mode button clicked')
                    toggleDarkMode()
                  }}
                  className="rounded-full hover:scale-110 transition-transform duration-300 active:scale-95"
                >
                  {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>

                {/* Mobile Menu Button */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden hover:scale-110 transition-transform duration-300"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
              <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 dark:border-gray-700 animate-slide-down">
                <div className="flex flex-col space-y-4 pt-4">
                  <button
                    onClick={() => scrollToSection("about")}
                    className="text-left hover:text-blue-600 transition-all duration-300 hover:translate-x-2"
                  >
                    About
                  </button>
                  <button
                    onClick={() => scrollToSection("skills")}
                    className="text-left hover:text-blue-600 transition-all duration-300 hover:translate-x-2"
                  >
                    Skills
                  </button>
                  <button
                    onClick={() => scrollToSection("projects")}
                    className="text-left hover:text-blue-600 transition-all duration-300 hover:translate-x-2"
                  >
                    Projects
                  </button>
                  <button
                    onClick={() => scrollToSection("pricing")}
                    className="text-left hover:text-blue-600 transition-all duration-300 hover:translate-x-2"
                  >
                    Pricing
                  </button>
                  <button
                    onClick={() => scrollToSection("resume")}
                    className="text-left hover:text-blue-600 transition-all duration-300 hover:translate-x-2"
                  >
                    Resume
                  </button>
                </div>
              </nav>
            )}
          </div>
        </header>

        {/* Hero Section */}
        <section className="pt-24 pb-16 px-4">
          <div className="container mx-auto text-center">
            <div className="mb-8">
              <FloatingElement delay={0}>
                <img
                  src="/amol-profile.jpg"
                  alt="Amol Jadhav"
                  className="w-48 h-48 rounded-full mx-auto mb-6 border-4 border-white shadow-2xl hover:scale-105 transition-transform duration-500"
                />
              </FloatingElement>
              <FloatingElement delay={0.2}>
                <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient">
                  Amol Jadhav
                </h1>
              </FloatingElement>
              <FloatingElement delay={0.4}>
                <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6">
                  Professional Web Developer & Android App Developer
                </p>
              </FloatingElement>
              <FloatingElement delay={0.6}>
                <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-8">
                  Full-stack developer specializing in modern web technologies and mobile app development. I create
                  innovative solutions that help businesses grow and succeed in the digital world.
                </p>
              </FloatingElement>
              <FloatingElement delay={0.8}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={() => {
                      console.log('View My Work button clicked')
                      setClickCount(prev => prev + 1)
                      handleButtonClick("view-work")
                      scrollToSection("projects")
                    }}
                    className={`bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 ${
                      activeButton === "view-work" ? "scale-95" : ""
                    }`}
                  >
                    View My Work
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      console.log('Get In Touch button clicked')
                      setClickCount(prev => prev + 1)
                      handleButtonClick("get-in-touch")
                      scrollToSection("contact")
                    }}
                    className={`transform transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 ${
                      activeButton === "get-in-touch" ? "scale-95" : ""
                    }`}
                  >
                    Get In Touch
                  </Button>
                </div>
              </FloatingElement>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 px-4 bg-white/50 dark:bg-gray-800/50">
          <div className="container mx-auto">
            <FloatingElement>
              <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                About Me
              </h2>
            </FloatingElement>
            <FloatingElement delay={0.2}>
              <div className="max-w-4xl mx-auto text-center">
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 animate-fade-in">
                  I'm a passionate full-stack developer with expertise in both web and mobile app development. Currently
                  pursuing BTech in Computer Science and Engineering, I combine academic knowledge with practical
                  experience gained through hackathons and freelancing projects.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 animate-fade-in">
                  My goal is to create digital solutions that not only meet technical requirements but also provide
                  exceptional user experiences. I believe in continuous learning and staying updated with the latest
                  technologies to deliver cutting-edge solutions.
                </p>
              </div>
            </FloatingElement>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16 px-4">
          <div className="container mx-auto">
            <FloatingElement>
              <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                My Skills
              </h2>
            </FloatingElement>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.entries(skills).map(([category, skillData], index) => (
                <FloatingElement key={category} delay={index * 0.1}>
                  <Card className="hover:shadow-xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 group">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-xl">
                        <div className="p-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-lg text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300">
                          {skillData.icon}
                        </div>
                        {skillData.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {skillData.skills.map((skill, skillIndex) => (
                          <span
                            key={skill}
                            className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-800 dark:text-blue-200 rounded-full text-sm hover:scale-110 transition-transform duration-300 cursor-pointer"
                            style={{
                              animationDelay: `${skillIndex * 0.1}s`,
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </FloatingElement>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16 px-4 bg-white/50 dark:bg-gray-800/50">
          <div className="container mx-auto">
            <FloatingElement>
              <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Featured Projects
              </h2>
            </FloatingElement>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <FloatingElement key={index} delay={index * 0.2}>
                  <Card className="hover:shadow-2xl transition-all duration-500 overflow-hidden group hover:scale-105">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <CardHeader>
                      <CardTitle className="text-xl group-hover:text-blue-600 transition-colors duration-300">
                        {project.title}
                      </CardTitle>
                      <CardDescription>{project.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, techIndex) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900 dark:to-blue-900 text-green-800 dark:text-green-200 rounded text-xs hover:scale-110 transition-transform duration-300 cursor-pointer"
                            style={{
                              animationDelay: `${techIndex * 0.1}s`,
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </FloatingElement>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-16 px-4">
          <div className="container mx-auto">
            <FloatingElement>
              <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Pricing Plans
              </h2>
            </FloatingElement>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {pricingPlans.map((plan, index) => (
                <FloatingElement key={index} delay={index * 0.2}>
                  <Card
                    className={`relative hover:shadow-2xl transition-all duration-500 hover:scale-105 group ${
                      plan.popular ? "border-2 border-blue-500 scale-105" : ""
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium animate-pulse">
                          Most Popular
                        </span>
                      </div>
                    )}
                    <CardHeader className="text-center">
                      <CardTitle className="text-2xl group-hover:text-blue-600 transition-colors duration-300">
                        {plan.name}
                      </CardTitle>
                      <div className="text-4xl font-bold text-blue-600 my-4 group-hover:scale-110 transition-transform duration-300">
                        {plan.price}
                      </div>
                      <CardDescription>{plan.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {plan.features.map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-center hover:translate-x-2 transition-transform duration-300"
                          >
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button
                        className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
                        onClick={() => handleButtonClick(`plan-${index}`)}
                      >
                        Choose Plan
                      </Button>
                    </CardContent>
                  </Card>
                </FloatingElement>
              ))}
            </div>
          </div>
        </section>

        {/* Resume Section */}
        <section id="resume" className="py-16 px-4 bg-white/50 dark:bg-gray-800/50">
          <div className="container mx-auto">
            <FloatingElement>
              <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Resume
              </h2>
            </FloatingElement>
            <FloatingElement delay={0.1}>
              <div className="text-center mb-8">
                <Button
                  onClick={downloadResume}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
                >
                  Download Resume (PDF)
                </Button>
              </div>
            </FloatingElement>
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8">
                {/* Experience */}
                <FloatingElement delay={0.1}>
                  <Card className="hover:shadow-xl transition-all duration-500 hover:scale-105 group">
                    <CardHeader>
                      <CardTitle className="text-2xl group-hover:text-blue-600 transition-colors duration-300">
                        Experience
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="hover:translate-x-2 transition-transform duration-300">
                        <h3 className="font-semibold text-lg">Freelance Developer</h3>
                        <p className="text-gray-600 dark:text-gray-400">2022 - Present</p>
                        <p className="text-sm mt-2">
                          Web development and Android app development projects for various clients
                        </p>
                      </div>
                      <div className="hover:translate-x-2 transition-transform duration-300">
                        <h3 className="font-semibold text-lg">Hackathon Participant</h3>
                        <p className="text-gray-600 dark:text-gray-400">2021 - Present</p>
                        <p className="text-sm mt-2">
                          Active participation in various hackathons, developing innovative solutions
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </FloatingElement>

                {/* Education */}
                <FloatingElement delay={0.2}>
                  <Card className="hover:shadow-xl transition-all duration-500 hover:scale-105 group">
                    <CardHeader>
                      <CardTitle className="text-2xl group-hover:text-blue-600 transition-colors duration-300">
                        Education
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="hover:translate-x-2 transition-transform duration-300">
                        <h3 className="font-semibold text-lg">BTech Computer Science & Engineering</h3>
                        <p className="text-blue-600 dark:text-blue-400 font-medium">
                          MPGI School of Engineering, Nanded
                        </p>
                        <p className="text-gray-600 dark:text-gray-400">
                          Currently 7th Semester | Expected Graduation: 2026
                        </p>
                        <p className="text-sm mt-2">CGPA: 7.0</p>
                      </div>
                      <div className="hover:translate-x-2 transition-transform duration-300">
                        <h3 className="font-semibold text-lg">HSC (12th)</h3>
                        <p className="text-blue-600 dark:text-blue-400 font-medium">
                          Shivaji Junior Science College, Renapur
                        </p>
                        <p className="text-gray-600 dark:text-gray-400">2022</p>
                        <p className="text-sm mt-2">71% - Science Stream</p>
                      </div>
                      <div className="hover:translate-x-2 transition-transform duration-300">
                        <h3 className="font-semibold text-lg">SSC (10th)</h3>
                        <p className="text-blue-600 dark:text-blue-400 font-medium">
                          Shrishail Mallikarjun Vidya Mandir, Kolgon Samsapur
                        </p>
                        <p className="text-gray-600 dark:text-gray-400">2020</p>
                        <p className="text-sm mt-2">68% - State Board</p>
                      </div>
                    </CardContent>
                  </Card>
                </FloatingElement>

                {/* Extracurricular Activities */}
                <FloatingElement delay={0.3}>
                  <Card className="hover:shadow-xl transition-all duration-500 hover:scale-105 group">
                    <CardHeader>
                      <CardTitle className="text-2xl group-hover:text-blue-600 transition-colors duration-300">
                        Extracurricular Activities
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="hover:translate-x-2 transition-transform duration-300">
                        <h3 className="font-semibold text-lg">Technical Event Organizer</h3>
                        <p className="text-gray-600 dark:text-gray-400">College Level</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                          Organized and managed technical events including coding competitions and robotic competitions
                          in college
                        </p>
                      </div>
                      <div className="hover:translate-x-2 transition-transform duration-300">
                        <h3 className="font-semibold text-lg">IIT Bombay Techfest Participant</h3>
                        <p className="text-gray-600 dark:text-gray-400">National Level</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                          Participated in prestigious technical events at IIT Bombay Techfest, gaining exposure to
                          cutting-edge technology and innovation
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </FloatingElement>
              </div>

              {/* Hobbies */}
              <FloatingElement delay={0.4}>
                <Card className="mt-8 hover:shadow-xl transition-all duration-500 hover:scale-105 group">
                  <CardHeader>
                    <CardTitle className="text-2xl group-hover:text-blue-600 transition-colors duration-300">
                      Hobbies & Interests
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 rounded-lg hover:scale-105 transition-transform duration-300">
                        <h3 className="font-semibold">Cultural Exploration</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                          Meeting new cultures and exploring different places
                        </p>
                      </div>
                      {/* Additional hobbies can be added here */}
                    </div>
                  </CardContent>
                </Card>
              </FloatingElement>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 px-4">
          <div className="container mx-auto">
            <FloatingElement>
              <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Get In Touch
              </h2>
            </FloatingElement>
            <div className="max-w-4xl mx-auto">
              <FloatingElement delay={0.2}>
                <Card className="hover:shadow-xl transition-all duration-500 hover:scale-105">
                  <CardHeader>
                    <CardTitle className="text-2xl text-center">Contact Information</CardTitle>
                    <CardDescription className="text-center">
                      Feel free to reach out for collaborations, projects, or just to say hello!
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                            📱
                          </div>
                          <div>
                            <p className="font-semibold">Phone</p>
                            <a 
                              href="tel:+919552678123" 
                              className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                            >
                              +91 9552 678 123
                            </a>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                            📧
                          </div>
                          <div>
                            <p className="font-semibold">Email</p>
                            <a 
                              href="mailto:amolj9238@gmail.com" 
                              className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                            >
                              amolj9238@gmail.com
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                            💼
                          </div>
                          <div>
                            <p className="font-semibold">LinkedIn</p>
                            <a 
                              href="https://linkedin.com/in/amol-jadhav-818a232a6" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                            >
                              linkedin.com/in/amol-jadhav-818a232a6
                            </a>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                            🐙
                          </div>
                          <div>
                            <p className="font-semibold">GitHub</p>
                            <a 
                              href="https://github.com/AMOLJADHAV9" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                            >
                              github.com/AMOLJADHAV9
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-8 text-center">
                      <Button
                        onClick={() => {
                          handleButtonClick("contact")
                          window.open('mailto:amolj9238@gmail.com', '_blank')
                        }}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
                      >
                        Send Email
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </FloatingElement>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12 px-4">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                  Amol Jadhav
                </h3>
                <p className="text-gray-300 mb-4">
                  Professional Web Developer & Android App Developer passionate about creating innovative digital solutions.
                </p>
                <div className="flex space-x-4">
                  <a 
                    href="https://github.com/AMOLJADHAV9" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    🐙 GitHub
                  </a>
                  <a 
                    href="https://linkedin.com/in/amol-jadhav-818a232a6" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors duration-300"
                  >
                    💼 LinkedIn
                  </a>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  <li>
                    <button 
                      onClick={() => scrollToSection("about")}
                      className="text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => scrollToSection("skills")}
                      className="text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      Skills
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => scrollToSection("projects")}
                      className="text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      Projects
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => scrollToSection("contact")}
                      className="text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      Contact
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
                <div className="space-y-2 text-gray-400">
                  <p>📧 amolj9238@gmail.com</p>
                  <p>📱 +91 9552 678 123</p>
                  <p>📍 Nanded, Maharashtra, India</p>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2024 Amol Jadhav. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
