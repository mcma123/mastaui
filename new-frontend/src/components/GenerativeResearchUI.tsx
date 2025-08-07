import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink,
  Lightbulb,
  BookOpen,
  Globe,
  TrendingUp
} from 'lucide-react';
import './GenerativeResearchUI.css';

export interface ResearchStep {
  id: string;
  title: string;
  status: 'pending' | 'in-progress' | 'completed' | 'error';
  startTime?: number;
  endTime?: number;
  results?: any[];
}

export interface ResearchState {
  query: string;
  steps: ResearchStep[];
  finalResults?: any[];
  isComplete: boolean;
  error?: string;
}

interface ProgressIndicatorProps {
  step: ResearchStep;
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({ step }) => {
  const getIcon = () => {
    switch (step.status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-gray-400" />;
      case 'in-progress':
        return <Search className="w-4 h-4 text-blue-500 animate-spin" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusText = () => {
    switch (step.status) {
      case 'pending':
        return 'Waiting...';
      case 'in-progress':
        return 'Researching...';
      case 'completed':
        return 'Complete';
      case 'error':
        return 'Error';
      default:
        return 'Unknown';
    }
  };

  const duration = step.startTime && step.endTime 
    ? ((step.endTime - step.startTime) / 1000).toFixed(1) + 's'
    : '';

  return (
    <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 transition-all">
      {getIcon()}
      <div className="flex-1">
        <div className="font-medium text-gray-800">{step.title}</div>
        <div className="text-sm text-gray-500 flex items-center space-x-2">
          <span>{getStatusText()}</span>
          {duration && <span>• {duration}</span>}
        </div>
      </div>
      {step.status === 'in-progress' && (
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
      )}
    </div>
  );
};

interface SearchResultCardProps {
  result: {
    title: string;
    abstract: string;
    url?: string;
    source?: string;
  };
  index: number;
}

const SearchResultCard: React.FC<SearchResultCardProps> = ({ result, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow bg-white">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
            <BookOpen className="w-4 h-4 mr-2 text-blue-500" />
            {result.title}
          </h3>
          <div className="text-sm text-gray-600 mb-3">
            <p className={`${isExpanded ? '' : 'line-clamp-2'}`}>
              {result.abstract}
            </p>
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
        <div className="flex items-center space-x-2 text-xs text-gray-500">
          {result.source && (
            <span className="bg-gray-100 px-2 py-1 rounded">
              {result.source}
            </span>
          )}
          <span>Result #{index + 1}</span>
        </div>
        
        <div className="flex items-center space-x-2">
          {result.url && (
            <a
              href={result.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-600 flex items-center text-sm"
            >
              <ExternalLink className="w-3 h-3 mr-1" />
              Source
            </a>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-gray-500 hover:text-gray-600 flex items-center text-sm"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-3 h-3 mr-1" />
                Less
              </>
            ) : (
              <>
                <ChevronDown className="w-3 h-3 mr-1" />
                More
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

interface ResearchProgressProps {
  state: ResearchState;
}

export const ResearchProgress: React.FC<ResearchProgressProps> = ({ state }) => {
  const completedSteps = state.steps.filter(step => step.status === 'completed').length;
  const totalSteps = state.steps.length;
  const progressPercentage = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-4">
      <div className="flex items-center mb-4">
        <Globe className="w-5 h-5 text-blue-500 mr-2" />
        <h2 className="text-lg font-semibold text-gray-800">
          Researching: "{state.query}"
        </h2>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">Research Progress</span>
          <span className="text-sm text-gray-500">{completedSteps}/{totalSteps} steps</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-500 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-3">
        {state.steps.map((step) => (
          <ProgressIndicator key={step.id} step={step} />
        ))}
      </div>

      {state.error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center">
            <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
            <span className="text-sm text-red-700">{state.error}</span>
          </div>
        </div>
      )}
    </div>
  );
};

interface ResearchResultsProps {
  results: any[];
  query: string;
}

export const ResearchResults: React.FC<ResearchResultsProps> = ({ results, query }) => {
  const [showInsights, setShowInsights] = useState(true);

  if (!results || results.length === 0) {
    return null;
  }

  // Extract insights from results
  const insights = {
    totalSources: results.length,
    avgContentLength: results.reduce((acc, r) => acc + (r.abstract?.length || 0), 0) / results.length,
    uniqueSources: new Set(results.map(r => r.source)).size,
    topSources: Array.from(new Set(results.map(r => r.source))).slice(0, 3)
  };

  return (
    <div className="space-y-6">
      {/* Research Insights */}
      {showInsights && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <TrendingUp className="w-5 h-5 text-blue-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-800">Research Insights</h3>
            </div>
            <button
              onClick={() => setShowInsights(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{insights.totalSources}</div>
              <div className="text-sm text-gray-600">Sources Found</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{insights.uniqueSources}</div>
              <div className="text-sm text-gray-600">Unique Sources</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{Math.round(insights.avgContentLength)}</div>
              <div className="text-sm text-gray-600">Avg. Content Length</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{insights.topSources.length}</div>
              <div className="text-sm text-gray-600">Top Sources</div>
            </div>
          </div>

          {insights.topSources.length > 0 && (
            <div className="mt-4 pt-4 border-t border-blue-100">
              <div className="flex items-center mb-2">
                <Lightbulb className="w-4 h-4 text-yellow-500 mr-2" />
                <span className="text-sm font-medium text-gray-700">Top Sources:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {insights.topSources.map((source, idx) => (
                  <span key={idx} className="bg-white px-2 py-1 rounded text-xs border border-blue-200">
                    {source}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Results Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center">
            <BookOpen className="w-5 h-5 mr-2 text-blue-500" />
            Research Results ({results.length})
          </h3>
        </div>
        
        <div className="grid gap-4">
          {results.map((result, index) => (
            <SearchResultCard key={index} result={result} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

// Main Research UI Component
interface GenerativeResearchUIProps {
  state: ResearchState;
}

export const GenerativeResearchUI: React.FC<GenerativeResearchUIProps> = ({ state }) => {
  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <ResearchProgress state={state} />
      
      {state.isComplete && state.finalResults && (
        <ResearchResults 
          results={state.finalResults} 
          query={state.query}
        />
      )}
    </div>
  );
};
