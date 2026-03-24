import React, { useEffect, useState } from "react";
import { 
  ArrowRight, BarChart3, Target, Map, Users, CheckCircle2, 
  BrainCircuit, LayoutDashboard, TrendingUp, Layers, ChevronRight, Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/FadeIn";
import { DashboardDemo } from "@/components/DashboardDemo";
import { Link } from "wouter";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToDemo = () => {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCta = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 relative selection:bg-primary/20 selection:text-primary">
      {/* HEADER */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white/80 backdrop-blur-lg shadow-sm border-b border-slate-200/50 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center shadow-lg shadow-blue-500/30">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">
              JUNO <span className="text-primary font-extrabold">Performance</span>
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#solution" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Solution</a>
            <a href="#fonctionnalites" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Fonctionnalités</a>
            <a href="#impact" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Impact</a>
            <a href="#demo" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Démo</a>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex" onClick={scrollToDemo}>
              Voir la plateforme
            </Button>
            <Button onClick={scrollToCta}>
              Demander une démo
            </Button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-blue-100/50 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-cyan-100/40 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <FadeIn direction="up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-wider mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              NEXT-GEN PHARMA COMMERCIAL PLANNING
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-8 max-w-5xl mx-auto">
              Optimisation intelligente de la <span className="text-gradient">performance commerciale</span> pharmaceutique
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              JUNO Performance permet aux laboratoires pharmaceutiques de transformer leurs données de ventes en objectifs commerciaux précis, et d'optimiser le dimensionnement de la force de vente.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto" onClick={scrollToCta}>
                Demander une démo <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-white" onClick={scrollToDemo}>
                Explorer le Dashboard
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="py-24 bg-white" id="solution">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">La planification commerciale pharmaceutique reste encore largement manuelle</h2>
              <p className="text-lg text-slate-600">Des processus obsolètes limitent le potentiel de croissance de vos équipes terrain.</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Target, title: "Objectifs manuels", desc: "Des objectifs commerciaux définis sans bases analytiques solides." },
              { icon: Map, title: "Territoires déséquilibrés", desc: "Des zones géographiques mal réparties créant des iniquités." },
              { icon: Users, title: "Allocation inefficace", desc: "Un placement des délégués médicaux non optimal face au potentiel." },
              { icon: BrainCircuit, title: "Décisions intuitives", desc: "Un pilotage basé sur l'intuition plutôt que sur la donnée." }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1} direction="up">
                <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-100 hover:shadow-lg transition-all duration-300 group h-full">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 text-slate-400 group-hover:text-blue-600 group-hover:scale-110 transition-all">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* THE SOLUTION */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative" id="fonctionnalites">
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Une plateforme intelligente de planification commerciale</h2>
              <p className="text-lg text-slate-300">Notre moteur d'analyse transforme la complexité en plans d'action clairs et précis.</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Objectifs par produit", desc: "Calcul automatisé des cibles nationales basées sur l'historique et les tendances du marché.", span: "" },
              { title: "Objectifs par région", desc: "Déclinaison intelligente des objectifs au niveau régional en fonction du potentiel local.", span: "" },
              { title: "Objectifs par gouvernorat", desc: "Granularité fine pour un suivi ultra-précis des performances.", span: "" },
              { title: "Objectifs par secteur", desc: "Des cibles adaptées à la réalité du terrain de chaque représentant.", span: "lg:col-span-2" },
              { title: "Dimensionnement force de vente", desc: "Allocation optimale des ressources humaines pour maximiser le ROI.", span: "" }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.1} className={item.span}>
                <div className="h-full p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-2 rounded-full bg-blue-500/20 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed pl-12">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Comment fonctionne JUNO Performance</h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
            
            {[
              { step: "01", title: "Analyse des ventes", desc: "Intégration de vos données historiques." },
              { step: "02", title: "Segmentation", desc: "Analyse géographique et sectorielle." },
              { step: "03", title: "Paramétrage", desc: "Application de vos règles stratégiques." },
              { step: "04", title: "Optimisation", desc: "Génération automatique du plan." }
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.15} className="relative z-10">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-white border-4 border-slate-50 shadow-xl flex items-center justify-center text-2xl font-extrabold text-blue-600 mb-6 relative">
                    {item.step}
                    {/* Ring animation on hover via CSS is tricky here, but we can do a permanent soft pulse */}
                    <div className="absolute inset-0 rounded-full border-2 border-blue-200 scale-[1.2] opacity-50"></div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* DASHBOARD DEMO SECTION */}
      <section className="py-24 bg-slate-50 border-y border-slate-200" id="demo">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Tableau de bord analytique</h2>
              <p className="text-lg text-slate-600">Visualisez vos performances et ajustez vos stratégies en temps réel avec notre interface intuitive.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} direction="up">
            <DashboardDemo />
          </FadeIn>
        </div>
      </section>

      {/* BUSINESS IMPACT */}
      <section className="py-24 bg-white" id="impact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Impact direct sur la performance commerciale</h2>
              <p className="text-lg text-slate-600 mb-8">
                Passez d'une gestion réactive à un pilotage proactif. JUNO Performance transforme l'organisation de vos équipes terrain pour un maximum d'efficacité.
              </p>
              
              <ul className="space-y-5">
                {[
                  "Meilleure couverture du marché",
                  "Pression promotionnelle optimisée",
                  "Équilibrage de la charge des équipes",
                  "Objectifs commerciaux réalistes et motivants",
                  "Décisions managériales basées sur la donnée"
                ].map((text, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                      <Check className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-lg font-medium text-slate-800">{text}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-10">
                <Button size="lg" onClick={scrollToCta}>Démarrer l'optimisation</Button>
              </div>
            </FadeIn>
            
            <FadeIn direction="left">
              {/* Abstract graphic representing impact */}
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-teal-50 rounded-[3rem] rotate-6"></div>
                <div className="absolute inset-0 bg-white rounded-[3rem] shadow-2xl border border-slate-100 -rotate-3 overflow-hidden flex flex-col p-8">
                  <div className="flex justify-between items-center mb-8">
                    <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Croissance Estimée</div>
                      <div className="text-3xl font-black text-slate-900">+24%</div>
                    </div>
                  </div>
                  
                  <div className="space-y-4 flex-1 flex flex-col justify-end">
                    {[80, 60, 95, 45, 100].map((h, i) => (
                      <div key={i} className="w-full bg-slate-50 rounded-full h-8 overflow-hidden flex items-center">
                        <div 
                          style={{ width: `${h}%`, transitionDelay: `${i * 0.1}s` }}
                          className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-1000"
                        ></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* JUNO ECOSYSTEM */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Une solution intégrée dans l'écosystème JUNO</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Découvrez la synergie parfaite entre la gestion des stocks et la performance commerciale.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* JUNO STOCK */}
            <FadeIn direction="up">
              <div className="p-8 rounded-3xl bg-white border border-slate-200 opacity-70 grayscale-[30%] hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                <div className="flex items-center gap-3 mb-6">
                  <Layers className="w-8 h-8 text-slate-400" />
                  <h3 className="text-2xl font-bold text-slate-500">JUNO Stock</h3>
                </div>
                <p className="text-slate-600 mb-6 min-h-[80px]">
                  Analyse approfondie des ventes et gestion prédictive des stocks pharmaceutiques.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2 text-sm text-slate-500"><Check className="w-4 h-4" /> Traçabilité complète</li>
                  <li className="flex items-center gap-2 text-sm text-slate-500"><Check className="w-4 h-4" /> Alertes ruptures</li>
                </ul>
                <Button variant="outline" className="w-full" disabled>Découvrir JUNO Stock</Button>
              </div>
            </FadeIn>

            {/* JUNO PERFORMANCE */}
            <FadeIn direction="up" delay={0.2}>
              <div className="p-8 rounded-3xl bg-white border-2 border-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.15)] relative transform md:-translate-y-4">
                <div className="absolute top-0 right-0 px-4 py-1 bg-blue-500 text-white text-xs font-bold rounded-bl-xl rounded-tr-2xl">
                  MODULE ACTUEL
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <BarChart3 className="w-8 h-8 text-blue-600" />
                  <h3 className="text-2xl font-bold text-slate-900">JUNO Performance</h3>
                </div>
                <p className="text-slate-600 mb-6 min-h-[80px]">
                  L'outil décisionnel ultime pour l'optimisation de la planification commerciale.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2 text-sm text-slate-700 font-medium"><Check className="w-4 h-4 text-blue-500" /> Cadrage d'objectifs IA</li>
                  <li className="flex items-center gap-2 text-sm text-slate-700 font-medium"><Check className="w-4 h-4 text-blue-500" /> Sectorisation dynamique</li>
                </ul>
                <Button className="w-full" onClick={scrollToCta}>Demander une démo</Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24" id="contact">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative rounded-[3rem] overflow-hidden bg-gradient-primary p-12 md:p-20 text-center text-white shadow-2xl shadow-blue-900/20">
              {/* Background patterns */}
              <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
              
              <div className="relative z-10 max-w-2xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Prêt à transformer vos performances ?</h2>
                <p className="text-blue-100 text-lg md:text-xl mb-10 leading-relaxed">
                  Planifiez une démonstration personnalisée et découvrez comment JUNO Performance peut optimiser la planification commerciale de votre laboratoire dès aujourd'hui.
                </p>
                
                <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => {
                  e.preventDefault();
                  alert("Merci pour votre intérêt ! Notre équipe vous contactera très prochainement.");
                }}>
                  <input 
                    type="email" 
                    placeholder="Votre adresse email pro" 
                    required
                    className="flex-1 px-6 py-4 rounded-xl text-slate-900 bg-white border-0 focus:ring-4 focus:ring-blue-400/50 outline-none"
                  />
                  <Button type="submit" size="lg" className="bg-slate-900 text-white hover:bg-slate-800 shadow-xl py-4 h-auto">
                    Demander une démo
                  </Button>
                </form>
                <p className="text-sm text-blue-200/60 mt-6">Aucun engagement requis. Démo gratuite de 30 minutes.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center">
                  <BarChart3 className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="font-bold text-lg text-slate-900">
                  JUNO <span className="text-primary">Performance</span>
                </span>
              </div>
              <p className="text-slate-500 max-w-sm">
                Plateforme SaaS de planification et d'optimisation commerciale dédiée à l'industrie pharmaceutique.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Produit</h4>
              <ul className="space-y-3">
                <li><a href="#solution" className="text-slate-500 hover:text-primary transition-colors">Solution</a></li>
                <li><a href="#fonctionnalites" className="text-slate-500 hover:text-primary transition-colors">Fonctionnalités</a></li>
                <li><a href="#impact" className="text-slate-500 hover:text-primary transition-colors">Impact</a></li>
                <li><a href="#demo" className="text-slate-500 hover:text-primary transition-colors">Démo Interactive</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Société</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">À propos</a></li>
                <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Écosystème JUNO</a></li>
                <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Mentions légales</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} JUNO Solutions. Tous droits réservés.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
