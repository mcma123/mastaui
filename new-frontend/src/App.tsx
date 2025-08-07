import React, { useState } from 'react';
import { EnhancedCopilotComponent } from "./components/EnhancedCopilotComponent";
import DemoShowcase from "./components/DemoShowcase";
import { MessageSquare, Info, ArrowRight } from 'lucide-react';

function App() {
  const [showDemo, setShowDemo] = useState(true);

  if (showDemo) {
    return (
      <div style={{ position: 'relative' }}>
        <DemoShowcase />
        <button
          onClick={() => setShowDemo(false)}
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            color: 'white',
            padding: '16px 24px',
            borderRadius: '50px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
            transition: 'all 0.3s ease',
            zIndex: 1000
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
          }}
        >
          <MessageSquare size={20} />
          Try the Chat Interface
          <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', height: '100vh' }}>
      <EnhancedCopilotComponent runtimeUrl="http://localhost:4111/copilotkit" />
      <button
        onClick={() => setShowDemo(true)}
        style={{
          position: 'fixed',
          top: '24px',
          right: '24px',
          background: 'rgba(255, 255, 255, 0.9)',
          border: '1px solid rgba(0, 0, 0, 0.1)',
          color: '#333',
          padding: '12px 16px',
          borderRadius: '12px',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          transition: 'all 0.3s ease',
          zIndex: 1000,
          backdropFilter: 'blur(10px)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-1px)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        }}
      >
        <Info size={16} />
        View Demo
      </button>
    </div>
  );
}

export default App;
