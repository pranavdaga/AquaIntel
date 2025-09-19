import React, { useState } from 'react';
import { 
  Droplets, 
  Brain, 
  Map, 
  Shield, 
  TrendingUp, 
  Users, 
  Database, 
  AlertTriangle, 
  CheckCircle, 
  ArrowRight,
  Menu,
  X,
  BarChart3,
  Zap,
  Globe,
  Download
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    {
      icon: <Database className="h-8 w-8" />,
      title: "Smart Data Ingestion",
      description: "Upload CSV/Excel files or connect IoT sensors for real-time groundwater quality monitoring.",
      color: "bg-blue-500"
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "AI-Powered Predictions",
      description: "Machine learning models predict heavy metal concentrations and forecast pollution trends.",
      color: "bg-purple-500"
    },
    {
      icon: <Map className="h-8 w-8" />,
      title: "Interactive Risk Maps",
      description: "Visualize contamination levels with dynamic heatmaps and geographical risk assessment.",
      color: "bg-green-500"
    },
    {
      icon: <AlertTriangle className="h-8 w-8" />,
      title: "Anomaly Detection",
      description: "Automatically detect unusual contamination patterns and potential industrial leakages.",
      color: "bg-red-500"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Trend Analysis",
      description: "Time-series forecasting to predict future pollution levels and seasonal variations.",
      color: "bg-indigo-500"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Risk Classification",
      description: "Automated classification of areas into Safe, Moderate, and Unsafe categories.",
      color: "bg-orange-500"
    }
  ];

  const steps = [
    {
      step: "01",
      title: "Upload Data",
      description: "Import groundwater test results via CSV/Excel or connect real-time sensors.",
      icon: <Upload className="h-6 w-6" />
    },
    {
      step: "02", 
      title: "AI Analysis",
      description: "Our ML models compute HPI, MPI, PLI indices and predict missing metal concentrations.",
      icon: <Brain className="h-6 w-6" />
    },
    {
      step: "03",
      title: "Risk Assessment", 
      description: "Get instant risk classification with explainable AI showing contamination factors.",
      icon: <BarChart3 className="h-6 w-6" />
    },
    {
      step: "04",
      title: "Take Action",
      description: "Download reports, view interactive maps, and get AI-recommended interventions.",
      icon: <CheckCircle className="h-6 w-6" />
    }
  ];

  const stats = [
    { value: "10,000+", label: "Water Samples Analyzed" },
    { value: "500+", label: "Monitoring Locations" },
    { value: "95%", label: "Prediction Accuracy" },
    { value: "24/7", label: "Real-time Monitoring" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-lg">
                <Droplets className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                AquaIntel
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-blue-600 transition-colors">How it Works</a>
              <a href="#technology" className="text-gray-600 hover:text-blue-600 transition-colors">Technology</a>
              <button className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-2 rounded-lg hover:opacity-90 transition-opacity">
                Get Started
              </button>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-4 space-y-4">
              <a href="#features" className="block text-gray-600 hover:text-blue-600">Features</a>
              <a href="#how-it-works" className="block text-gray-600 hover:text-blue-600">How it Works</a>
              <a href="#technology" className="block text-gray-600 hover:text-blue-600">Technology</a>
              <button className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-2 rounded-lg">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 lg:pt-32 lg:pb-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                  <Zap className="h-4 w-4" />
                  <span>AI-Powered Water Quality Monitoring</span>
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Protect Groundwater with
                  <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent"> Intelligent Monitoring</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Advanced AI/ML platform that predicts heavy metal contamination, detects anomalies, and provides actionable insights for groundwater protection and public health safety.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center space-x-2">
                  <span>Start Monitoring</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors">
                  View Demo
                </button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 shadow-2xl">
                <div className="bg-white rounded-lg p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900">Risk Assessment Dashboard</h3>
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-green-50 p-3 rounded-lg text-center">
                      <div className="text-green-600 font-bold">Safe</div>
                      <div className="text-2xl font-bold text-green-700">847</div>
                      <div className="text-xs text-green-600">Areas</div>
                    </div>
                    <div className="bg-yellow-50 p-3 rounded-lg text-center">
                      <div className="text-yellow-600 font-bold">Moderate</div>
                      <div className="text-2xl font-bold text-yellow-700">231</div>
                      <div className="text-xs text-yellow-600">Areas</div>
                    </div>
                    <div className="bg-red-50 p-3 rounded-lg text-center">
                      <div className="text-red-600 font-bold">High Risk</div>
                      <div className="text-2xl font-bold text-red-700">42</div>
                      <div className="text-xs text-red-600">Areas</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Heavy Metal Index</span>
                      <span className="font-semibold">94% Accuracy</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-blue-600 to-green-600 h-2 rounded-full" style={{width: '94%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-4">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <span className="text-sm font-medium">Anomaly Detected</span>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-4">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  <span className="text-sm font-medium">Trend Analysis</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-gray-900">
              Intelligent Features for
              <span className="text-blue-600"> Water Safety</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Combine the power of web development and artificial intelligence to create a comprehensive groundwater monitoring solution.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className={`${feature.color} text-white p-3 rounded-lg inline-flex mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-gray-900">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From data upload to actionable insights in four simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="relative">
                  <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mx-auto">
                    {step.step}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-600 to-green-600 transform -translate-y-0.5"></div>
                  )}
                </div>
                <div className="bg-gray-50 p-3 rounded-full inline-flex">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-green-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold">Cutting-Edge Technology Stack</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Built with modern web technologies and advanced AI/ML algorithms
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <Globe className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Web Development</h3>
                    <p className="text-gray-300">React/Angular frontend with Django/FastAPI backend, interactive mapping with Leaflet/Mapbox, and mobile-first responsive design.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-purple-600 p-2 rounded-lg">
                    <Brain className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">AI/ML Models</h3>
                    <p className="text-gray-300">Random Forest, XGBoost, Neural Networks for prediction, LSTM for time-series, and Isolation Forest for anomaly detection.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-green-600 p-2 rounded-lg">
                    <BarChart3 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Analytics Engine</h3>
                    <p className="text-gray-300">Real-time computation of HPI, MPI, PLI indices with explainable AI and automated risk classification.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold mb-6">Platform Capabilities</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Real-time Processing</span>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span>ML Model Accuracy</span>
                    <span className="font-bold text-green-400">95.2%</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span>Response Time</span>
                    <span className="font-bold text-blue-400">&lt;200ms</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span>Data Points Processed</span>
                    <span className="font-bold text-purple-400">10M+</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/20">
                  <button className="w-full bg-white text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
                    <Download className="h-5 w-5" />
                    <span>Technical Documentation</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-white">
            <h2 className="text-4xl font-bold">Ready to Protect Your Groundwater?</h2>
            <p className="text-xl opacity-90">
              Join researchers, policymakers, and environmental scientists using AquaIntel to monitor and protect groundwater quality with advanced AI technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Start Free Trial
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-gradient-to-r from-blue-600 to-green-600 p-2 rounded-lg">
                  <Droplets className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold">AquaIntel</span>
              </div>
              <p className="text-gray-400">
                Protecting groundwater with intelligent monitoring and AI-powered insights for a safer future.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Analytics</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Access</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mobile App</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Research Papers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Team</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">© 2025 AquaIntel. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Upload component for the steps section
const Upload = ({ className }: { className: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
  </svg>
);

export default App;