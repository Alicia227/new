'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { 
  Map, Globe2, Layers, Database, BarChart3, FileSpreadsheet, Download, PieChart, Target, Network, Route, FileOutput,
  Phone, Mail, CheckCircle2, AlertCircle, ArrowRight, ArrowLeft,
  BookOpen, GraduationCap, Users, Compass, Navigation,
  Crosshair, MapPin, Clock, Lightbulb, Award, Eye,
  ChevronRight, ChevronLeft, Loader2, User, Key, MessageCircle, Settings, Send, Trash2, Ban, UserCheck, Shield
} from 'lucide-react'
import { modulesData, ModuleContent, ModuleStep } from '@/data/modules'

type PageState = 'cover' | 'home' | 'register' | 'formation' | 'admin'

interface UserData {
  id: string
  nom: string
  prenom: string
  code: string
  isAdmin?: boolean
}

interface MessageData {
  id: string
  content: string
  createdAt: string
  isRead: boolean
  sender: { id: string; nom: string; prenom: string; isAdmin: boolean }
}

interface UserInfo {
  id: string
  nom: string
  prenom: string
  code: string
  isActive: boolean
  createdAt: string
  unreadMessages: number
  sentMessages: MessageData[]
}

// Styles globaux pour les polices - AGRANDIS
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cambria&display=swap');
  
  * {
    font-family: 'Candara', 'Segoe UI', sans-serif;
  }
  
  .title-cambria {
    font-family: 'Cambria', 'Times New Roman', serif;
  }
  
  .content-candara {
    font-family: 'Candara', 'Segoe UI', sans-serif;
  }
  
  .module-title {
    font-family: 'Cambria', 'Times New Roman', serif;
    font-size: 18px;
    font-weight: 600;
  }
  
  .module-content {
    font-family: 'Candara', 'Segoe UI', sans-serif;
    font-size: 16px;
    line-height: 1.7;
  }
  
  .step-title {
    font-family: 'Cambria', 'Times New Roman', serif;
    font-size: 18px;
  }
  
  .step-content {
    font-family: 'Candara', 'Segoe UI', sans-serif;
    font-size: 16px;
  }
  
  .page-title {
    font-family: 'Cambria', 'Times New Roman', serif;
    font-size: 24px;
    font-weight: 700;
  }
  
  .section-title {
    font-family: 'Cambria', 'Times New Roman', serif;
    font-size: 20px;
    font-weight: 600;
  }
`

// Protection RENFORCÉE et SILENCIEUSE
function ContentProtection() {
  useEffect(() => {
    // Bloquer clic droit
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
      e.stopPropagation()
      return false
    }

    // Bloquer tous les raccourcis
    const handleKeyDown = (e: KeyboardEvent) => {
      // PrintScreen
      if (e.key === 'PrintScreen') {
        e.preventDefault()
        e.stopPropagation()
        navigator.clipboard.writeText('').catch(() => {})
        return false
      }
      
      // Raccourcis interdits
      if (e.ctrlKey && (e.key === 's' || e.key === 'p' || e.key === 'u' || e.key === 'c')) {
        e.preventDefault()
        e.stopPropagation()
        return false
      }
      
      // F12
      if (e.key === 'F12') {
        e.preventDefault()
        e.stopPropagation()
        return false
      }
      
      // DevTools
      if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) {
        e.preventDefault()
        e.stopPropagation()
        return false
      }
      
      // Alt+PrintScreen
      if (e.altKey && e.key === 'PrintScreen') {
        e.preventDefault()
        e.stopPropagation()
        return false
      }

      // Windows screenshot
      if (e.metaKey && e.shiftKey && (e.key === 'S' || e.key === '3' || e.key === '4')) {
        e.preventDefault()
        e.stopPropagation()
        return false
      }
    }

    // Bloquer glisser
    const handleDragStart = (e: DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      return false
    }

    // Bloquer sélection
    const handleSelectStart = (e: Event) => {
      const target = e.target as HTMLElement
      if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
        e.preventDefault()
        e.stopPropagation()
        return false
      }
    }

    // Flouter quand onglet inactif
    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.body.style.filter = 'blur(20px)'
        document.body.style.opacity = '0.1'
      } else {
        document.body.style.filter = 'none'
        document.body.style.opacity = '1'
      }
    }

    // Détecter DevTools
    const handleDevTools = () => {
      const threshold = 160
      if (window.outerHeight - window.innerHeight > threshold || 
          window.outerWidth - window.innerWidth > threshold) {
        document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;background:#1a1a2e;color:#e94560;font-size:24px;font-family:sans-serif;">Accès non autorisé</div>'
      }
    }

    // Bloquer copier/couper
    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault()
      e.stopPropagation()
      return false
    }

    const handleCut = (e: ClipboardEvent) => {
      e.preventDefault()
      e.stopPropagation()
      return false
    }

    // Ajouter écouteurs
    document.addEventListener('contextmenu', handleContextMenu, true)
    document.addEventListener('keydown', handleKeyDown, true)
    document.addEventListener('dragstart', handleDragStart, true)
    document.addEventListener('selectstart', handleSelectStart, true)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    document.addEventListener('copy', handleCopy, true)
    document.addEventListener('cut', handleCut, true)
    
    const devToolsInterval = setInterval(handleDevTools, 500)
    const clipboardInterval = setInterval(() => {
      navigator.clipboard.writeText('').catch(() => {})
    }, 3000)

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu, true)
      document.removeEventListener('keydown', handleKeyDown, true)
      document.removeEventListener('dragstart', handleDragStart, true)
      document.removeEventListener('selectstart', handleSelectStart, true)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      document.removeEventListener('copy', handleCopy, true)
      document.removeEventListener('cut', handleCut, true)
      clearInterval(devToolsInterval)
      clearInterval(clipboardInterval)
    }
  }, [])
  
  return null
}

// ============== COVER PAGE ==============
function CoverPage({ onEnter }: { onEnter: () => void }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  return (
    <>
      <style jsx global>{globalStyles}</style>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-teal-900 overflow-hidden relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          {[...Array(15)].map((_, i) => (
            <div key={i} className="absolute text-emerald-400/30 font-mono text-xs animate-pulse content-candara"
              style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${i * 0.3}s` }}>
              {Math.random() > 0.5 ? `${(Math.random() * 2 + 6).toFixed(4)}°N` : `${(Math.random() * 3 + 1).toFixed(4)}°E`}
            </div>
          ))}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-emerald-500/20 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-teal-500/20 rounded-full animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 border border-emerald-500/20 rounded-full animate-spin" style={{ animationDuration: '18s', animationDirection: 'reverse' }} />
        </div>

        <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
          <div className={`absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-6 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            <Layers className="w-6 h-6 text-emerald-400/60 animate-pulse" />
            <Database className="w-6 h-6 text-teal-400/60 animate-pulse" style={{ animationDelay: '0.2s' }} />
            <Globe2 className="w-8 h-8 text-cyan-400/60 animate-pulse" style={{ animationDelay: '0.4s' }} />
            <Map className="w-6 h-6 text-emerald-400/60 animate-pulse" style={{ animationDelay: '0.6s' }} />
            <BarChart3 className="w-6 h-6 text-teal-400/60 animate-pulse" style={{ animationDelay: '0.8s' }} />
          </div>

          <div className={`transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
            <div className="relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-72 h-72 sm:w-80 sm:h-80 border-2 border-emerald-500/30 rounded-full animate-spin" style={{ animationDuration: '30s' }} />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 sm:w-72 sm:h-72 border border-teal-500/30 rounded-full animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />
              </div>
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full animate-pulse" />
                <div className="relative bg-gradient-to-br from-emerald-600 to-teal-600 p-6 sm:p-8 rounded-full shadow-2xl shadow-emerald-500/30">
                  <Globe2 className="w-16 h-16 sm:w-20 sm:h-20 text-white animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          <div className={`mt-12 text-center transition-all duration-1000 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="page-title text-white mb-4 tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400">SIG</span>
              <span className="text-white/90"> Formation</span>
            </h1>
            <div className="flex items-center justify-center gap-3 text-emerald-300/80 text-lg sm:text-xl content-candara">
              <Crosshair className="w-5 h-5" />
              <span>Systèmes d'Information Géographique</span>
              <Crosshair className="w-5 h-5" />
            </div>
          </div>

          <div className={`mt-8 flex flex-wrap items-center justify-center gap-4 transition-all duration-1000 delay-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {[{ icon: MapPin, label: 'Cartographie' }, { icon: Layers, label: 'Analyse Spatiale' }, { icon: Database, label: 'Données' }, { icon: Compass, label: 'QGIS' }].map((item, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-emerald-500/20">
                <item.icon className="w-4 h-4 text-emerald-400" />
                <span className="text-white/80 content-candara">{item.label}</span>
              </div>
            ))}
          </div>

          <div className={`mt-12 transition-all duration-1000 delay-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Button onClick={onEnter} size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold px-12 py-6 text-lg rounded-full shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-105 group content-candara">
              <span>Entrer</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-8 text-white/40 content-candara ${mounted ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: '1200ms'}}>
            <div className="flex items-center gap-2"><BookOpen className="w-4 h-4" /><span>20 Modules</span></div>
            <div className="w-px h-4 bg-white/20" />
            <div className="flex items-center gap-2"><Clock className="w-4 h-4" /><span>20+ Heures</span></div>
            <div className="w-px h-4 bg-white/20" />
            <div className="flex items-center gap-2"><GraduationCap className="w-4 h-4" /><span>Certifiant</span></div>
          </div>
        </div>
      </div>
    </>
  )
}

const iconMap: Record<string, any> = { Globe2, Download, Map, Layers, Database, FileSpreadsheet, PieChart, BarChart3, Target, MapPin, Network, Route, FileOutput, ImageIcon: Layers }

function ModuleCard({ module, onClick, isCompleted }: { module: ModuleContent; onClick: () => void; isCompleted: boolean }) {
  const IconComponent = iconMap[module.icon] || Map
  return (
    <Card className={`border-2 transition-all duration-300 cursor-pointer group hover:shadow-xl ${isCompleted ? 'border-green-300 bg-green-50/50 hover:border-green-400' : module.category === 'base' ? 'border-emerald-100 hover:border-emerald-300' : 'border-teal-100 hover:border-teal-300'}`} onClick={onClick}>
      <CardContent className="pt-4 sm:pt-6">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className={`p-2 sm:p-3 rounded-xl shadow text-white flex-shrink-0 ${isCompleted ? 'bg-gradient-to-br from-green-500 to-emerald-500' : module.category === 'base' ? 'bg-gradient-to-br from-emerald-500 to-teal-500' : 'bg-gradient-to-br from-teal-500 to-cyan-500'} group-hover:scale-105 transition`}>
            <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <Badge variant="outline" className={`content-candara text-sm ${isCompleted ? 'bg-green-100 text-green-700 border-green-200' : module.category === 'base' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-teal-50 text-teal-700 border-teal-200'}`}>Module {module.id}</Badge>
              {isCompleted && <Badge className="bg-green-500 text-white content-candara text-sm"><CheckCircle2 className="w-3 h-3 mr-1" />Terminé</Badge>}
            </div>
            <h4 className="module-title text-gray-900 mb-1 line-clamp-2">{module.title}</h4>
            <p className="module-content text-gray-600 line-clamp-2">{module.description}</p>
            <div className="flex items-center gap-3 mt-2 text-sm text-gray-500 content-candara">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{module.duration}</span>
              <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{module.steps.length} étapes</span>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition flex-shrink-0" />
        </div>
      </CardContent>
    </Card>
  )
}

function ModuleViewer({ module, onBack, onComplete, isCompleted }: { module: ModuleContent; onBack: () => void; onComplete: () => void; isCompleted: boolean }) {
  const [currentStep, setCurrentStep] = useState(0)
  const step: ModuleStep = module.steps[currentStep]
  const progress = ((currentStep + 1) / module.steps.length) * 100

  const handleNext = () => {
    if (currentStep < module.steps.length - 1) { 
      setCurrentStep(currentStep + 1); 
      window.scrollTo({ top: 0, behavior: 'smooth' }) 
    } else { 
      onComplete() 
    }
  }

  const handlePrev = () => { 
    if (currentStep > 0) { 
      setCurrentStep(currentStep - 1); 
      window.scrollTo({ top: 0, behavior: 'smooth' }) 
    } 
  }

  // Navigation clavier
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && currentStep > 0) {
        handlePrev()
      } else if (e.key === 'ArrowRight' && currentStep < module.steps.length - 1) {
        handleNext()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentStep, module.steps.length])

  return (
    <>
      <ContentProtection />
      <style jsx global>{globalStyles}</style>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 select-none pb-24">
        <header className="bg-white/95 backdrop-blur-sm border-b border-emerald-100 sticky top-0 z-50 shadow-sm">
          <div className="max-w-4xl mx-auto px-3 sm:px-4 py-3 sm:py-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <Button variant="ghost" size="sm" onClick={onBack} className="flex-shrink-0 content-candara"><ChevronLeft className="w-4 h-4 sm:mr-2" /><span className="hidden sm:inline">Retour aux modules</span></Button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="outline" className="content-candara text-sm">Module {module.id}</Badge>
                  {isCompleted && <Badge className="bg-green-500 text-white content-candara text-sm">Terminé</Badge>}
                </div>
                <h1 className="module-title text-gray-900 truncate">{module.title}</h1>
              </div>
              <img src="/boot-logo.png" alt="SIG Boot Camp" className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-contain flex-shrink-0" />
            </div>
            <div className="mt-3 sm:mt-4">
              <div className="flex justify-between text-sm text-gray-600 mb-1 content-candara">
                <span>Étape {currentStep + 1} sur {module.steps.length}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
          <Card className="border-emerald-100 shadow-lg mb-4 sm:mb-6 overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 pb-3 sm:pb-4">
              <CardTitle className="step-title text-emerald-800 flex items-center gap-2">
                <div className="bg-emerald-600 text-white w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">{currentStep + 1}</div>
                <span>{step.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 sm:pt-6 space-y-4 sm:space-y-6">
              <div className="bg-blue-50 border-l-4 border-blue-400 p-3 sm:p-4 rounded-r-lg">
                <div className="flex items-start gap-2 sm:gap-3">
                  <Eye className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="step-title text-blue-900 mb-1">📋 Instruction</h3>
                    <p className="step-content text-blue-800 leading-relaxed whitespace-pre-line">{step.instruction}</p>
                  </div>
                </div>
              </div>
              <div className="bg-purple-50 border-l-4 border-purple-400 p-3 sm:p-4 rounded-r-lg">
                <div className="flex items-start gap-2 sm:gap-3">
                  <Target className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="step-title text-purple-900 mb-1">🎯 Pourquoi ?</h3>
                    <p className="step-content text-purple-800 leading-relaxed whitespace-pre-line">{step.why}</p>
                  </div>
                </div>
              </div>
              {step.tip && (
                <div className="bg-amber-50 border-l-4 border-amber-400 p-3 sm:p-4 rounded-r-lg">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="step-title text-amber-900 mb-1">💡 Conseil Pro</h3>
                      <p className="step-content text-amber-800 leading-relaxed whitespace-pre-line">{step.tip}</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Indicateur de navigation clavier */}
          <div className="text-center text-sm text-gray-400 mb-4 content-candara hidden sm:block">
            Utilisez les flèches ← → pour naviguer
          </div>
        </main>

        {/* Barre de navigation fixe en bas */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-emerald-100 shadow-lg z-50">
          <div className="max-w-4xl mx-auto px-3 sm:px-4 py-3 sm:py-4">
            {/* Indicateur d'étapes */}
            <div className="flex justify-center gap-1.5 mb-3">
              {module.steps.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentStep 
                      ? 'w-8 bg-emerald-500' 
                      : idx < currentStep 
                        ? 'w-2 bg-emerald-300' 
                        : 'w-2 bg-gray-200'
                  }`}
                  onClick={() => { setCurrentStep(idx); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                />
              ))}
            </div>
            
            {/* Boutons de navigation */}
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                onClick={handlePrev} 
                disabled={currentStep === 0} 
                className="flex-1 content-candara h-12 text-lg border-2 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50 disabled:opacity-40"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Précédent
              </Button>
              <Button 
                onClick={handleNext} 
                className={`flex-1 content-candara h-12 text-lg ${
                  currentStep === module.steps.length - 1 
                    ? 'bg-green-600 hover:bg-green-700' 
                    : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700'
                }`}
              >
                {currentStep === module.steps.length - 1 ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    Terminer le module
                  </>
                ) : (
                  <>
                    Suivant
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ============== PAGE ADMIN ==============
function AdminPage({ userData, onBack }: { userData: UserData; onBack: () => void }) {
  const [users, setUsers] = useState<UserInfo[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState<UserInfo | null>(null)
  const [messages, setMessages] = useState<MessageData[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [sending, setSending] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    loadUsers()
  }, [])

  useEffect(() => {
    if (selectedUser) {
      loadMessages()
      const interval = setInterval(loadMessages, 3000)
      return () => clearInterval(interval)
    }
  }, [selectedUser])

  const loadUsers = async () => {
    try {
      const response = await fetch(`/api/admin?adminCode=${userData.code}`)
      const data = await response.json()
      if (data.success) {
        setUsers(data.users)
      }
    } catch (error) {
      console.error('Erreur:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadMessages = async () => {
    if (!selectedUser) return
    try {
      const response = await fetch(`/api/messages?userId=${userData.id}&otherUserId=${selectedUser.id}`)
      const data = await response.json()
      if (data.success) {
        setMessages(data.messages)
        scrollToBottom()
      }
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleUserStatus = async (userId: string, currentStatus: boolean) => {
    try {
      const reason = currentStatus ? prompt('Raison de la désactivation :') : null
      if (currentStatus && !reason) return

      const response = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminCode: userData.code,
          action: 'toggle_active',
          userId,
          reason
        })
      })
      const data = await response.json()
      if (data.success) {
        loadUsers()
        alert(data.message)
      }
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedUser) return
    setSending(true)
    try {
      await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderId: userData.id,
          receiverId: selectedUser.id,
          content: newMessage
        })
      })
      setNewMessage('')
      loadMessages()
    } catch (error) {
      console.error('Erreur:', error)
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <style jsx global>{globalStyles}</style>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <header className="bg-slate-800/80 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 sm:py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" onClick={onBack} className="text-white hover:bg-slate-700 content-candara">
                  <ArrowLeft className="w-4 h-4 mr-2" />Retour à la formation
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-amber-400" />
                <h1 className="page-title text-white">Panneau d'Administration</h1>
              </div>
              <Badge className="bg-amber-500 text-white content-candara">
                Admin: {userData.prenom} {userData.nom}
              </Badge>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-3 sm:px-4 py-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Liste des utilisateurs */}
            <div className="lg:col-span-1">
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white section-title flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Utilisateurs ({users.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="max-h-[600px] overflow-y-auto">
                  {loading ? (
                    <div className="text-center py-8"><Loader2 className="w-8 h-8 animate-spin mx-auto text-emerald-400" /></div>
                  ) : (
                    <div className="space-y-2">
                      {users.map(user => (
                        <div 
                          key={user.id}
                          onClick={() => setSelectedUser(user)}
                          className={`p-3 rounded-lg cursor-pointer transition ${selectedUser?.id === user.id ? 'bg-emerald-600' : 'bg-slate-700 hover:bg-slate-600'}`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-white font-medium content-candara">{user.prenom} {user.nom}</p>
                              <p className="text-slate-300 text-xs content-candara">{user.code}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              {user.unreadMessages > 0 && (
                                <Badge className="bg-red-500 text-white text-xs">{user.unreadMessages}</Badge>
                              )}
                              {user.isActive ? (
                                <div className="w-3 h-3 bg-green-400 rounded-full" title="Actif" />
                              ) : (
                                <div className="w-3 h-3 bg-red-400 rounded-full" title="Désactivé" />
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Détails utilisateur et messagerie */}
            <div className="lg:col-span-2">
              {selectedUser ? (
                <div className="space-y-4">
                  {/* Info utilisateur */}
                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white section-title flex items-center justify-between">
                        <span>{selectedUser.prenom} {selectedUser.nom}</span>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant={selectedUser.isActive ? "destructive" : "default"}
                            onClick={() => toggleUserStatus(selectedUser.id, selectedUser.isActive)}
                            className={`content-candara ${selectedUser.isActive ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'}`}
                          >
                            {selectedUser.isActive ? <><Ban className="w-4 h-4 mr-1" />Désactiver</> : <><UserCheck className="w-4 h-4 mr-1" />Réactiver</>}
                          </Button>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4 content-candara text-slate-300">
                        <div><strong>Code:</strong> {selectedUser.code}</div>
                        <div><strong>Statut:</strong> {selectedUser.isActive ? 'Actif' : 'Désactivé'}</div>
                        <div><strong>Inscrit le:</strong> {new Date(selectedUser.createdAt).toLocaleDateString('fr-FR')}</div>
                        <div><strong>Messages non lus:</strong> {selectedUser.unreadMessages}</div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Messagerie */}
                  <Card className="bg-slate-800 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white section-title flex items-center gap-2">
                        <MessageCircle className="w-5 h-5" />
                        Messagerie
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {/* Messages */}
                      <div className="h-80 overflow-y-auto mb-4 bg-slate-900 rounded-lg p-4">
                        {messages.length === 0 ? (
                          <p className="text-slate-400 text-center py-8 content-candara">Aucun message</p>
                        ) : (
                          <div className="space-y-3">
                            {messages.map(msg => (
                              <div key={msg.id} className={`p-3 rounded-lg ${msg.sender.isAdmin ? 'bg-emerald-600 ml-8' : 'bg-slate-700 mr-8'}`}>
                                <p className="text-white content-candara">{msg.content}</p>
                                <p className="text-xs text-slate-300 mt-1 content-candara">
                                  {msg.sender.prenom} {msg.sender.nom} • {new Date(msg.createdAt).toLocaleString('fr-FR')}
                                </p>
                              </div>
                            ))}
                            <div ref={messagesEndRef} />
                          </div>
                        )}
                      </div>

                      {/* Envoyer message */}
                      <div className="flex gap-2">
                        <Input
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder="Écrire un message..."
                          className="bg-slate-700 border-slate-600 text-white content-candara"
                          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        />
                        <Button onClick={sendMessage} disabled={sending} className="bg-emerald-600 hover:bg-emerald-700">
                          <Send className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card className="bg-slate-800 border-slate-700 h-full flex items-center justify-center">
                  <CardContent className="text-center py-20">
                    <Users className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400 content-candara text-lg">Sélectionnez un utilisateur pour voir les détails et envoyer des messages</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default function Home() {
  const [currentPage, setCurrentPage] = useState<PageState>('cover')
  const [nom, setNom] = useState('')
  const [prenom, setPrenom] = useState('')
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [userData, setUserData] = useState<UserData | null>(null)
  const [selectedModule, setSelectedModule] = useState<ModuleContent | null>(null)
  const [completedModules, setCompletedModules] = useState<number[]>([])
  const [rememberMe, setRememberMe] = useState(false)
  const [savedCredentials, setSavedCredentials] = useState<{nom: string, prenom: string, code: string} | null>(null)
  
  // Messages
  const [showMessages, setShowMessages] = useState(false)
  const [messages, setMessages] = useState<MessageData[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem('sig_credentials')
    if (saved) {
      try {
        const creds = JSON.parse(saved)
        setSavedCredentials(creds)
        setNom(creds.nom)
        setPrenom(creds.prenom)
        setCode(creds.code)
        setRememberMe(true)
      } catch {}
    }
  }, [])

  // Charger messages non lus
  useEffect(() => {
    if (userData && currentPage === 'formation') {
      const loadUnread = async () => {
        try {
          const response = await fetch('/api/messages', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: userData.id })
          })
          const data = await response.json()
          if (data.success) {
            setUnreadCount(data.unreadCount)
          }
        } catch (error) {
          console.error('Erreur:', error)
        }
      }
      loadUnread()
      const interval = setInterval(loadUnread, 5000)
      return () => clearInterval(interval)
    }
  }, [userData, currentPage])

  const loadMessages = async () => {
    if (!userData || userData.isAdmin) return
    try {
      // Trouver l'admin
      const adminResponse = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: 'ADMIN-SIG-2024-MASTER' })
      })
      const adminData = await adminResponse.json()
      if (!adminData.success) return

      const response = await fetch(`/api/messages?userId=${userData.id}&otherUserId=${adminData.user.id}`)
      const data = await response.json()
      if (data.success) {
        setMessages(data.messages)
        scrollToBottom()
      }
    } catch (error) {
      console.error('Erreur:', error)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const sendMessage = async () => {
    if (!newMessage.trim() || !userData || userData.isAdmin) return
    setSending(true)
    try {
      // Trouver l'admin
      const adminResponse = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: 'ADMIN-SIG-2024-MASTER' })
      })
      const adminData = await adminResponse.json()
      if (!adminData.success) return

      await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderId: userData.id,
          receiverId: adminData.user.id,
          content: newMessage
        })
      })
      setNewMessage('')
      loadMessages()
    } catch (error) {
      console.error('Erreur:', error)
    } finally {
      setSending(false)
    }
  }

  const handleRegister = async () => {
    setError('')
    if (!nom.trim() || !prenom.trim() || !code.trim()) { setError('Veuillez remplir tous les champs.'); return }
    setLoading(true)
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom: nom.trim(), prenom: prenom.trim(), code: code.trim().toUpperCase() }),
      })
      const data = await response.json()
      if (data.success) {
        if (rememberMe) { localStorage.setItem('sig_credentials', JSON.stringify({ nom: nom.trim(), prenom: prenom.trim(), code: code.trim().toUpperCase() })) }
        else { localStorage.removeItem('sig_credentials') }
        setUserData({ id: data.user.id, nom: data.user.nom, prenom: data.user.prenom, code: data.user.code, isAdmin: data.user.isAdmin })
        setSelectedModule(null)
        
        // Si admin, aller à la page admin, sinon formation
        if (data.user.isAdmin) {
          setCurrentPage('admin')
        } else {
          setCurrentPage('formation')
        }
      } else { setError(data.message) }
    } catch { setError('Une erreur est survenue. Veuillez réessayer.') }
    finally { setLoading(false) }
  }

  const handleModuleComplete = () => {
    if (selectedModule && !completedModules.includes(selectedModule.id)) { setCompletedModules([...completedModules, selectedModule.id]) }
    setSelectedModule(null)
  }

  if (currentPage === 'cover') return <CoverPage onEnter={() => setCurrentPage('home')} />
  if (selectedModule) return <ModuleViewer module={selectedModule} onBack={() => setSelectedModule(null)} onComplete={handleModuleComplete} isCompleted={completedModules.includes(selectedModule.id)} />
  
  if (currentPage === 'admin' && userData?.isAdmin) {
    return <AdminPage userData={userData} onBack={() => setCurrentPage('formation')} />
  }

  if (currentPage === 'home') {
    return (
      <>
        <style jsx global>{globalStyles}</style>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
          <header className="bg-white/80 backdrop-blur-sm border-b border-emerald-100 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 p-2 sm:p-2.5 rounded-xl shadow-lg"><Map className="w-5 h-5 sm:w-7 sm:h-7 text-white" /></div>
                <div><h1 className="title-cambria text-gray-900">SIG Formation</h1><p className="text-sm text-emerald-600 font-medium hidden sm:block content-candara">Plateforme d'apprentissage QGIS</p></div>
              </div>
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 content-candara text-sm">Formation Complète</Badge>
            </div>
          </header>

          <main className="max-w-6xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
            <div className="text-center mb-8 sm:mb-12">
              <Badge className="mb-3 sm:mb-4 bg-emerald-100 text-emerald-800 hover:bg-emerald-100 content-candara text-sm">Bienvenue dans la formation</Badge>
              <h2 className="page-title text-gray-900 mb-4 sm:mb-6 leading-tight px-2">
                Formation complète aux <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">Systèmes d'Information Géographique (SIG)</span> avec QGIS
              </h2>
              <p className="module-content text-gray-600 max-w-4xl mx-auto leading-relaxed px-2">
                Bienvenue dans cette plateforme de formation dédiée à l'apprentissage des Systèmes d'Information Géographique (SIG) à travers le logiciel QGIS.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="lg:col-span-2 space-y-4 sm:space-y-6">
                <Card className="border-emerald-100 shadow-lg">
                  <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50">
                    <CardTitle className="section-title text-emerald-800">À propos de cette formation</CardTitle>
                    <CardDescription className="module-content">Une formation complète et accessible à tous</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 sm:pt-6">
                    <p className="module-content text-gray-700 mb-4">Cette formation a été conçue pour permettre à toute personne débutante ou intermédiaire d'acquérir progressivement les compétences nécessaires pour maîtriser les bases du SIG et produire des cartes professionnelles.</p>
                    <ul className="space-y-2 sm:space-y-3">
                      {['Comprendre les principes fondamentaux des SIG', 'Installer et configurer QGIS', 'Manipuler les données géographiques', 'Réaliser des analyses spatiales', 'Produire des cartes cartographiques professionnelles', 'Exploiter les données pour la prise de décision'].map((item, index) => (
                        <li key={index} className="flex items-start gap-2 sm:gap-3"><CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 mt-0.5 flex-shrink-0" /><span className="module-content text-gray-700">{item}</span></li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-amber-100 bg-gradient-to-br from-amber-50 to-orange-50 shadow-lg">
                  <CardContent className="pt-4 sm:pt-6">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="bg-amber-100 p-2 sm:p-3 rounded-xl flex-shrink-0"><Target className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" /></div>
                      <div>
                        <h3 className="section-title text-gray-900 mb-2">Objectif de la formation</h3>
                        <p className="module-content text-gray-700">Vous permettre de devenir autonome dans l'utilisation de QGIS et de comprendre les bases indispensables de la cartographie numérique et de l'analyse spatiale.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-3 gap-4">
                  <Card className="border-emerald-200 bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-xl col-span-1">
                    <CardContent className="pt-4 text-center">
                      <p className="text-emerald-100 text-sm mb-1 content-candara">Prix</p>
                      <div className="flex items-baseline justify-center gap-1"><span className="text-2xl font-bold">3000</span><span className="text-base">FCFA</span></div>
                    </CardContent>
                  </Card>
                  <Card className="border-emerald-100 bg-white/80 col-span-1">
                    <CardContent className="pt-4 text-center">
                      <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600 mx-auto mb-1" />
                      <p className="text-xl sm:text-2xl font-bold text-gray-900">20</p>
                      <p className="text-sm text-gray-600 content-candara">Modules</p>
                    </CardContent>
                  </Card>
                  <Card className="border-emerald-100 bg-white/80 col-span-1">
                    <CardContent className="pt-4 text-center">
                      <Users className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600 mx-auto mb-1" />
                      <p className="text-xl sm:text-2xl font-bold text-gray-900">80</p>
                      <p className="text-sm text-gray-600 content-candara">Places</p>
                    </CardContent>
                  </Card>
                </div>

                <Button onClick={() => setCurrentPage('register')} className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 font-semibold py-4 sm:py-6 text-lg shadow-lg content-candara">Continuer<ArrowRight className="w-5 h-5 ml-2" /></Button>
              </div>

              <div className="space-y-4 sm:space-y-6">
                <Card className="border-emerald-100 shadow-lg overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-3 sm:p-4">
                    <h3 className="text-white section-title">Formation en présentiel</h3>
                    <p className="text-emerald-100 content-candara">Accompagnement personnalisé disponible</p>
                  </div>
                  <CardContent className="pt-4 sm:pt-6">
                    <div className="flex flex-col items-center text-center mb-4">
                      <img src="/formateur.jpeg" alt="Géraud ADF - Formateur SIG" className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-emerald-200 mb-3" />
                      <p className="section-title text-gray-900">Géraud ADF</p>
                      <p className="content-candara text-emerald-600">Expert en Géomatique & SIG</p>
                    </div>
                    <div className="bg-emerald-50 rounded-lg p-3 mb-4">
                      <h4 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2 content-candara"><User className="w-4 h-4 text-emerald-600" />À propos du formateur</h4>
                      <p className="module-content text-gray-700 leading-relaxed">
                        Spécialiste en géomatique et passionné par les systèmes d'information géographique (SIG) et la cartographie interactive. Fort de plusieurs années d'expérience dans l'analyse spatiale et le traitement de données géographiques, il accompagne les professionnels et étudiants dans la maîtrise des outils SIG pour des projets concrets en urbanisme, environnement, agriculture et gestion de territoires.
                      </p>
                    </div>
                    <Separator className="my-3" />
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 sm:gap-3 content-candara"><Phone className="w-4 h-4 text-emerald-600 flex-shrink-0" /><a href="tel:+22944255427" className="text-gray-700 hover:text-emerald-600">+229 44 25 54 27</a></div>
                      <div className="flex items-center gap-2 sm:gap-3 content-candara"><Mail className="w-4 h-4 text-emerald-600 flex-shrink-0" /><a href="mailto:geraudadf@gmail.com" className="text-gray-700 hover:text-emerald-600 break-all">geraudadf@gmail.com</a></div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
          <footer className="bg-gray-900 text-white py-6 sm:py-8 mt-8 sm:mt-12">
            <div className="max-w-6xl mx-auto px-3 sm:px-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-4"><Map className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" /><span className="section-title">SIG Formation</span></div>
              <p className="text-gray-400 content-candara">© 2024 Formation SIG avec QGIS. Tous droits réservés.</p>
            </div>
          </footer>
        </div>
      </>
    )
  }

  // Register Page
  if (currentPage === 'register') {
    return (
      <>
        <style jsx global>{globalStyles}</style>
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
          <header className="bg-white/80 backdrop-blur-sm border-b border-emerald-100 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 sm:py-4">
              <button onClick={() => setCurrentPage('home')} className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition">
                <div className="bg-gradient-to-br from-emerald-600 to-teal-600 p-2 sm:p-2.5 rounded-xl shadow-lg"><Map className="w-5 h-5 sm:w-7 sm:h-7 text-white" /></div>
                <div className="text-left"><h1 className="title-cambria text-gray-900">SIG Formation</h1><p className="text-sm text-emerald-600 font-medium content-candara">Inscription</p></div>
              </button>
            </div>
          </header>

          <main className="max-w-6xl mx-auto px-3 sm:px-4 py-8 sm:py-12">
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
              <div className="hidden lg:flex flex-col justify-center">
                <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="bg-white/20 p-3 rounded-xl">
                        <Key className="w-8 h-8" />
                      </div>
                      <h2 className="page-title">Votre clé d'accès</h2>
                    </div>
                    
                    <p className="text-emerald-100 text-lg mb-8 leading-relaxed content-candara">
                      Pour accéder à la formation complète, vous avez besoin d'un code unique fourni par le formateur.
                    </p>

                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
                      <h3 className="section-title mb-4 flex items-center gap-2">
                        <MessageCircle className="w-5 h-5" />
                        Comment obtenir votre code ?
                      </h3>
                      <p className="text-emerald-100 leading-relaxed mb-4 content-candara">
                        Contactez directement le formateur pour obtenir votre code d'accès personnel et unique. Ce code vous permettra de débloquer tous les modules de formation.
                      </p>
                      <div className="space-y-3">
                        <a href="tel:+22944255427" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 rounded-xl px-4 py-3 transition content-candara">
                          <Phone className="w-5 h-5" />
                          <span className="font-medium">+229 44 25 54 27</span>
                        </a>
                        <a href="mailto:geraudadf@gmail.com" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 rounded-xl px-4 py-3 transition content-candara">
                          <Mail className="w-5 h-5" />
                          <span className="font-medium">geraudadf@gmail.com</span>
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <img src="/formateur.jpeg" alt="Géraud ADF" className="w-14 h-14 rounded-full border-2 border-white/50 object-cover" />
                      <div>
                        <p className="font-semibold content-candara">Géraud ADF</p>
                        <p className="text-emerald-200 content-candara">Formateur SIG & Géomatique</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <Card className="border-emerald-100 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50">
                    <CardTitle className="title-cambria text-emerald-800">Inscription à la formation</CardTitle>
                    <CardDescription className="module-content">Formation SIG avec QGIS - 3000 FCFA</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6 sm:pt-8 space-y-4 sm:space-y-6">
                    {error && <Alert variant="destructive" className="bg-red-50 border-red-200"><AlertCircle className="h-4 w-4" /><AlertDescription className="module-content">{error}</AlertDescription></Alert>}
                    
                    <div className="space-y-2">
                      <Label htmlFor="nom" className="text-gray-700 font-medium module-content">Nom</Label>
                      <Input id="nom" type="text" placeholder="Entrez votre nom" value={nom} onChange={(e) => setNom(e.target.value)} className="border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500 content-candara text-base" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="prenom" className="text-gray-700 font-medium module-content">Prénom</Label>
                      <Input id="prenom" type="text" placeholder="Entrez votre prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)} className="border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500 content-candara text-base" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="code" className="text-gray-700 font-medium module-content">Code de formation</Label>
                      <Input id="code" type="text" placeholder="Ex: QG-XXXXXXXX-XXXX-XXXX" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} className="border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500 font-mono content-candara text-base" />
                      <p className="module-content text-gray-500">Le code vous est fourni par le formateur après inscription</p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="rememberMe" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-4 h-4 text-emerald-600 border-emerald-300 rounded focus:ring-emerald-500" />
                      <Label htmlFor="rememberMe" className="module-content text-gray-600 cursor-pointer">Se souvenir de mes identifiants</Label>
                    </div>
                    
                    {savedCredentials && <div className="bg-green-50 border border-green-200 rounded-lg p-3 module-content text-green-700 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" />Identifiants reconnus ! Reconnectez-vous directement.</div>}
                    
                    <Button 
                      onClick={handleRegister} 
                      disabled={loading} 
                      className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 py-4 sm:py-6 text-lg font-semibold shadow-lg content-candara"
                    >
                      {loading ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Inscription en cours...</> : <><span>Valider l'inscription</span><CheckCircle2 className="w-5 h-5 ml-2" /></>}
                    </Button>
                  </CardContent>
                </Card>

                <div className="lg:hidden mt-6">
                  <Alert className="bg-emerald-50 border-emerald-200">
                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                    <AlertDescription className="module-content text-emerald-800">
                      <strong className="block mb-1">Besoin d'un code ?</strong>
                      Contactez le formateur :<br />
                      <strong>+229 44 25 54 27</strong> | <strong>geraudadf@gmail.com</strong>
                    </AlertDescription>
                  </Alert>
                </div>
              </div>
            </div>
          </main>
        </div>
      </>
    )
  }

  // Formation Page
  return (
    <>
      <ContentProtection />
      <style jsx global>{globalStyles}</style>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 select-none">
        <header className="bg-white/95 backdrop-blur-sm border-b border-emerald-100 sticky top-0 z-50 shadow-sm">
          <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 sm:py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <img src="/boot-logo.png" alt="SIG Boot Camp" className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-contain" />
                <div>
                  <h1 className="title-cambria text-gray-900">Espace Apprenant</h1>
                  <p className="text-sm text-emerald-600 hidden sm:block content-candara">Bienvenue, {userData?.prenom} {userData?.nom}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {userData?.isAdmin && (
                  <Button onClick={() => setCurrentPage('admin')} className="bg-amber-500 hover:bg-amber-600 text-white content-candara">
                    <Settings className="w-4 h-4 mr-1" />Admin
                  </Button>
                )}
                <Button onClick={() => { setShowMessages(!showMessages); if (!showMessages) loadMessages() }} className="bg-emerald-600 hover:bg-emerald-700 text-white content-candara relative">
                  <MessageCircle className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">{unreadCount}</span>
                  )}
                </Button>
                <Badge className="bg-emerald-100 text-emerald-800 content-candara text-sm">
                  {completedModules.length}/{modulesData.length} modules
                </Badge>
                <Award className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" />
              </div>
            </div>
          </div>
        </header>

        {/* Panneau de messagerie */}
        {showMessages && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowMessages(false)}>
            <Card className="w-full max-w-lg max-h-[80vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <CardHeader className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
                <CardTitle className="section-title flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Messages avec le formateur
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-64 overflow-y-auto p-4 bg-slate-50">
                  {messages.length === 0 ? (
                    <p className="text-gray-400 text-center py-8 content-candara">Aucun message</p>
                  ) : (
                    <div className="space-y-3">
                      {messages.map(msg => (
                        <div key={msg.id} className={`p-3 rounded-lg ${msg.sender.isAdmin ? 'bg-emerald-100 ml-8' : 'bg-white mr-8 border'}`}>
                          <p className="content-candara">{msg.content}</p>
                          <p className="text-xs text-gray-400 mt-1 content-candara">
                            {new Date(msg.createdAt).toLocaleString('fr-FR')}
                          </p>
                        </div>
                      ))}
                      <div ref={messagesEndRef} />
                    </div>
                  )}
                </div>
                <div className="p-4 border-t flex gap-2">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Écrire un message..."
                    className="content-candara"
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  />
                  <Button onClick={sendMessage} disabled={sending} className="bg-emerald-600 hover:bg-emerald-700">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <main className="max-w-6xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              <div>
                <h2 className="page-title text-gray-900">Modules de formation</h2>
                <p className="module-content text-gray-600">Progression : {completedModules.length} sur {modulesData.length} modules terminés</p>
              </div>
              <Progress value={(completedModules.length / modulesData.length) * 100} className="w-full sm:w-48 h-3" />
            </div>
          </div>

          <div className="mb-6">
            <h3 className="section-title text-gray-800 mb-4 flex items-center gap-2">
              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full content-candara text-base">Niveau de base</span>
            </h3>
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              {modulesData.filter(m => m.category === 'base').map(module => (
                <ModuleCard key={module.id} module={module} onClick={() => setSelectedModule(module)} isCompleted={completedModules.includes(module.id)} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="section-title text-gray-800 mb-4 flex items-center gap-2">
              <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full content-candara text-base">Niveau avancé</span>
            </h3>
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              {modulesData.filter(m => m.category === 'advanced').map(module => (
                <ModuleCard key={module.id} module={module} onClick={() => setSelectedModule(module)} isCompleted={completedModules.includes(module.id)} />
              ))}
            </div>
          </div>
        </main>

        <footer className="bg-gray-900 text-white py-4 sm:py-6 mt-8 sm:mt-12">
          <div className="max-w-6xl mx-auto px-3 sm:px-4 text-center">
            <p className="text-gray-400 content-candara">© 2024 Formation SIG avec QGIS - Tous droits réservés</p>
          </div>
        </footer>
      </div>
    </>
  )
}
