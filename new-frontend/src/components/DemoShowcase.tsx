import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  Globe, 
  Zap,
  Eye,
  BarChart3,
  MessageSquare,
  ArrowRight,
  Play,
  CheckCircle
} from 'lucide-react';
import './DemoShowcase.css';

const DemoShowcase: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Generative UI",
      description: "Real-time UI generation based on agent responses",
      demo: "Watch as the interface adapts and shows progress in real-time",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "Research Progress",
      description: "Visual progress tracking during research operations",
      demo: "See step-by-step progress as the agent researches topics",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Data Visualization",
      description: "Interactive charts and insights from research results",
      demo: "Get visual insights and analytics from research findings",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Source Analysis",
      description: "Credibility analysis and source categorization",
      demo: "Understand source reliability and information quality",
      color: "from-orange-500 to-red-500"
    }
  ];

  const exampleQueries = [
    {
      icon: <Search className="w-4 h-4" />,
      text: "Research the latest developments in artificial intelligence",
      category: "Technology Research"
    },
    {
      icon: <Globe className="w-4 h-4" />,
      text: "Find information about renewable energy trends",
      category: "Environment Research"
    },
    {
      icon: <BarChart3 className="w-4 h-4" />,
      text: "Search for data on climate change impacts",
      category: "Data Analysis"
    },
    {
      icon: <MessageSquare className="w-4 h-4" />,
      text: "What's the weather like in Tokyo?",
      category: "Weather Query"
    }
  ];

  return (
    <div className="demo-showcase">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles className="w-4 h-4" />
            <span>Powered by CopilotKit & AG-UI</span>
          </div>
          <h1 className="hero-title">
            Experience the Future of
            <span className="gradient-text"> Generative UI</span>
          </h1>
          <p className="hero-description">
            Watch as your research agent comes alive with real-time progress tracking,
            interactive visualizations, and dynamic UI components that adapt to every query.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Real-time</div>
            </div>
            <div className="stat">
              <div className="stat-number">6</div>
              <div className="stat-label">Research Steps</div>
            </div>
            <div className="stat">
              <div className="stat-number">∞</div>
              <div className="stat-label">Possibilities</div>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card">
            <div className="card-header">
              <div className="status-indicator animate-pulse"></div>
              <span>Research in Progress</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '67%' }}></div>
            </div>
            <div className="progress-steps">
              <div className="step completed">✓ Query Analysis</div>
              <div className="step completed">✓ Web Search</div>
              <div className="step active">🔄 Processing Results</div>
              <div className="step pending">⏳ Generating Insights</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section">
        <h2 className="section-title">Key Features</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`feature-card ${activeFeature === index ? 'active' : ''}`}
              onClick={() => setActiveFeature(index)}
            >
              <div className={`feature-icon bg-gradient-to-r ${feature.color}`}>
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <div className="feature-demo">{feature.demo}</div>
              {activeFeature === index && (
                <div className="feature-highlight">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Active Feature</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Example Queries */}
      <div className="examples-section">
        <h2 className="section-title">Try These Examples</h2>
        <p className="section-description">
          Copy any of these example queries to see the generative UI in action
        </p>
        <div className="examples-grid">
          {exampleQueries.map((query, index) => (
            <div key={index} className="example-card">
              <div className="example-header">
                <div className="example-icon">
                  {query.icon}
                </div>
                <div className="example-category">{query.category}</div>
              </div>
              <div className="example-text">"{query.text}"</div>
              <button 
                className="copy-button"
                onClick={() => navigator.clipboard.writeText(query.text)}
              >
                <ArrowRight className="w-4 h-4" />
                Try This Query
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="how-it-works-section">
        <h2 className="section-title">How It Works</h2>
        <div className="workflow-steps">
          <div className="workflow-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>Ask Your Question</h3>
              <p>Type any research query or request for information</p>
            </div>
          </div>
          <ArrowRight className="w-6 h-6 text-gray-400" />
          <div className="workflow-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>Watch the Magic</h3>
              <p>See real-time progress as the agent works</p>
            </div>
          </div>
          <ArrowRight className="w-6 h-6 text-gray-400" />
          <div className="workflow-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>Get Rich Results</h3>
              <p>Receive structured, visual results with insights</p>
            </div>
          </div>
        </div>
      </div>

      {/* Technology Stack */}
      <div className="tech-stack-section">
        <h2 className="section-title">Built With Modern Technology</h2>
        <div className="tech-grid">
          <div className="tech-item">
            <div className="tech-logo">🤖</div>
            <div className="tech-name">CopilotKit</div>
            <div className="tech-desc">AI Agent Framework</div>
          </div>
          <div className="tech-item">
            <div className="tech-logo">⚡</div>
            <div className="tech-name">Mastra</div>
            <div className="tech-desc">Backend Infrastructure</div>
          </div>
          <div className="tech-item">
            <div className="tech-logo">🎨</div>
            <div className="tech-name">AG-UI Protocol</div>
            <div className="tech-desc">Generative Interface</div>
          </div>
          <div className="tech-item">
            <div className="tech-logo">🧠</div>
            <div className="tech-name">Google Gemini</div>
            <div className="tech-desc">Language Model</div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Experience Generative UI?</h2>
          <p className="cta-description">
            Start chatting with the research assistant and watch as the interface
            comes alive with real-time progress and interactive visualizations.
          </p>
          <button className="cta-button">
            <Play className="w-5 h-5" />
            Start Exploring
            <Sparkles className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DemoShowcase;
