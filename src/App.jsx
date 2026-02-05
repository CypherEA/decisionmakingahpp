import React, { useState, useMemo, useEffect } from 'react';

// --- ICONS REPLACEMENT (Inline SVGs) ---
const IconSave = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>
);
const IconUpload = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
);
const IconPlus = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
const IconTrash2 = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
);
const IconChevronRight = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="9 18 15 12 9 6"></polyline></svg>
);
const IconChevronDown = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="6 9 12 15 18 9"></polyline></svg>
);
const IconPlay = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
);
const IconCheckCircle = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);
const IconAlertTriangle = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
);
const IconArrowRight = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
);
const IconLayers = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
);
const IconRefreshCw = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>
);
const IconCalculator = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="16" y1="14" x2="16" y2="18"></line><path d="M16 10h.01"></path><path d="M12 10h.01"></path><path d="M8 10h.01"></path><path d="M12 14h.01"></path><path d="M8 14h.01"></path><path d="M12 18h.01"></path><path d="M8 18h.01"></path></svg>
);
const IconMessageSquarePlus = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><line x1="9" y1="10" x2="15" y2="10"></line><line x1="12" y1="7" x2="12" y2="13"></line></svg>
);
const IconCheck = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12"></polyline></svg>
);
const IconX = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const IconBarChart = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
);
const IconMenu = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
);
const IconUsers = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);
const IconTarget = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
);
const IconScale = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"></path><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1z"></path><path d="M7 21h10"></path><path d="M12 3v18"></path><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"></path></svg>
);
const IconFileText = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
);
const IconDollarSign = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
);
const IconMaximize = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path></svg>
);
const IconShield = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
);
const IconActivity = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
);
const IconTrendingUp = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
);
const IconTrendingDown = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline><polyline points="17 18 23 18 23 12"></polyline></svg>
);

/**
 * UTILITY: AHP Math Engine (Geometric Mean Method)
 */

const RI_TABLE = { 
  1: 0, 2: 0, 3: 0.58, 4: 0.90, 5: 1.12, 
  6: 1.24, 7: 1.32, 8: 1.41, 9: 1.45, 10: 1.49,
  11: 1.51, 12: 1.48, 13: 1.56, 14: 1.57, 15: 1.59 
};

// Saaty Scale Definitions (Standard)
const SAATY_DEFINITIONS = {
  1: "Equal Importance",
  2: "Weak / Slight",
  3: "Moderate Importance",
  4: "Moderate Plus",
  5: "Strong Importance",
  6: "Strong Plus",
  7: "Very Strong",
  8: "Very, Very Strong",
  9: "Extreme Importance"
};

// Alternative Scale Definitions (Custom)
const ALTERNATIVE_DEFINITIONS = {
  1: "Equal Value",
  2: "Slight Preference",
  3: "Moderate Judgement",
  4: "Moderate Plus",
  5: "Experientially Stronger",
  6: "Experientially Plus",
  7: "Evidently Stronger",
  8: "Evidently Plus",
  9: "Evidently Superior"
};

const sliderToAHP = (val) => {
  if (val === 0) return 1;
  return val > 0 ? val + 1 : 1 / (Math.abs(val) + 1);
};

const ahpToDisplay = (val) => {
  if (val >= 1) return val.toFixed(0);
  return (1/val).toFixed(0);
};

const getSliderLabel = (val) => {
  if (val === 0) return "Equal Importance";
  const score = ahpToDisplay(sliderToAHP(val));
  return val < 0 ? `${score}x Left Stronger` : `${score}x Right Stronger`;
};

// Get tooltip text based on the raw slider value (-8 to 8) and dictionary
const getTooltipText = (val, definitions) => {
  const absVal = Math.abs(val);
  const score = absVal + 1; // 0->1, 1->2, 8->9
  return definitions[score] || "Intermediate";
};

const calculateMatrixStats = (items, comparisons) => {
  if (!items || !Array.isArray(items)) {
    return { weights: [], CR: 0, CI: 0, RI: 0, matrix: [[1]] };
  }

  const n = items.length;

  if (n < 2 || items.some(i => !i)) {
    return { weights: items.map(() => 0), CR: 0, CI: 0, RI: 0, matrix: [[1]] };
  }

  const matrix = Array(n).fill(0).map(() => Array(n).fill(1));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      
      const idA = items[i]?.id;
      const idB = items[j]?.id;
      if (!idA || !idB) continue;

      const key = i < j ? `${idA}-${idB}` : `${idB}-${idA}`;
      const val = comparisons[key] || 0; 
      
      const ahpVal = sliderToAHP(val);
      
      if (i < j) {
        matrix[i][j] = 1 / ahpVal; 
        matrix[j][i] = ahpVal;
      } else {
        matrix[i][j] = ahpVal;
        matrix[j][i] = 1 / ahpVal;
      }
    }
  }

  const geoMeans = matrix.map(row => {
    const product = row.reduce((acc, val) => acc * val, 1);
    return Math.pow(product, 1 / n);
  });

  const sumGeoMeans = geoMeans.reduce((acc, val) => acc + val, 0);
  
  const weights = sumGeoMeans === 0 ? geoMeans.map(() => 0) : geoMeans.map(val => val / sumGeoMeans);

  const colSums = matrix[0].map((_, colIndex) => matrix.reduce((sum, row) => sum + row[colIndex], 0));
  const lambdaMax = colSums.reduce((sum, colSum, idx) => sum + (colSum * weights[idx]), 0);
  
  const CI = (lambdaMax - n) / (n - 1);
  const RI = RI_TABLE[n] || 1.59; 
  const CR = RI === 0 ? 0 : CI / RI;

  return { weights, CR, CI, RI, matrix };
};

// --- NEW UTILITY: Direct Priority Calculation (Cost & Capacity) ---
const calculateDirectPriorities = (items, values, type) => {
  if (!items || items.length === 0) return { weights: [], matrix: [] };
  
  // 1. Extract values, default to 0 if not present
  const rawValues = items.map(item => {
    const val = parseFloat(values[item.id]);
    return isNaN(val) ? 0 : val;
  });

  // Handle case where all values are 0 or empty
  const hasValues = rawValues.some(v => v > 0);
  if (!hasValues) {
    return { weights: items.map(() => 1/items.length), CR: 0 }; 
  }

  let scores = [];

  if (type === 'cost') {
    // --- Cost: Lower is Better (Inverted Ratio) ---
    // S(i) = Min / Value(i)
    const validCosts = rawValues.filter(c => c > 0);
    const minVal = validCosts.length > 0 ? Math.min(...validCosts) : 0;
    scores = rawValues.map(c => (c > 0 ? minVal / c : 0));
  } else {
    // --- Capacity/Volume: Higher is Better (Direct Ratio) ---
    // S(i) = Value(i) (Normalized later)
    scores = [...rawValues];
  }

  // 4. Normalize Scores to Priorities
  const sumScores = scores.reduce((a, b) => a + b, 0);
  const weights = sumScores === 0 
    ? items.map(() => 1/items.length) 
    : scores.map(s => s / sumScores);

  return { weights, CR: 0 }; // Direct methods are always "consistent"
};

const getCompareGroups = (node) => {
  const groups = [];
  if (!node) return groups;
  const traverse = (n) => {
    if (n.children && n.children.length > 0) {
      groups.push({ parent: n, children: n.children });
      n.children.forEach(traverse);
    }
  };
  traverse(node);
  return groups;
};

const getLeafCriteria = (node) => {
  const leaves = [];
  if (!node) return leaves; 
  const traverse = (n) => {
    if (!n.children || n.children.length === 0) {
      if(n.id !== 'root') leaves.push(n);
    } else {
      n.children.forEach(traverse);
    }
  };
  traverse(node);
  return leaves;
};

const getPathToNode = (root, targetId) => {
  if (root.id === targetId) return [root];
  if (root.children) {
    for (const child of root.children) {
      const path = getPathToNode(child, targetId);
      if (path) return [root, ...path];
    }
  }
  return null;
};

/**
 * COMPONENTS
 */

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-lg shadow-md border border-gray-200 p-6 ${className}`}>{children}</div>
);

const Button = ({ onClick, children, variant = 'primary', disabled = false, className = '' }) => {
  const base = "px-4 py-2 rounded-md font-medium transition-colors flex items-center gap-2 justify-center";
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300",
    secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:bg-gray-50",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50",
    suggestion: "bg-amber-500 text-white hover:bg-amber-600 disabled:bg-amber-300",
    success: "bg-green-600 text-white hover:bg-green-700"
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
};

// Confirmation Modal
const ConfirmationModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onCancel}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm}>Confirm Reset</Button>
        </div>
      </div>
    </div>
  );
};

const SimpleBarChart = ({ data }) => {
  if (!data || data.length === 0) return null;
  const maxScore = Math.max(...data.map(d => d.score));
  
  // Calculate color based on position in ranking
  // Hue: Green (120) to Orange/Red (25)
  const getColor = (index, total) => {
    if (total <= 1) return 'hsl(120, 70%, 45%)';
    const startHue = 120;
    const endHue = 25;
    const hue = startHue - (index / (total - 1)) * (startHue - endHue);
    return `hsl(${hue}, 85%, 45%)`;
  };
  
  return (
    <div className="w-full flex flex-col gap-3 py-4">
      {data.map((item, idx) => (
        <div key={idx} className="flex items-center gap-4">
          <div className="w-24 text-right font-medium text-sm truncate" title={item.name}>{item.name}</div>
          <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden relative">
            <div 
              className="h-full rounded-full transition-all duration-500 flex items-center justify-end px-2"
              style={{ 
                width: `${(item.score / (maxScore || 100)) * 100}%`, 
                minWidth: '2rem',
                backgroundColor: getColor(idx, data.length)
              }}
            >
              <span className="text-xs text-white font-bold">{item.score.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Updated CriteriaNode with Collapsible Description
const CriteriaNode = ({ node, depth = 0, onAdd, onRemove, onUpdate, workflowType }) => {
  const isLeaf = !node.children || node.children.length === 0;
  const [showDesc, setShowDesc] = useState(false);

  return (
    <div className="ml-6 relative">
      {depth > 0 && (
        <div className="absolute -left-6 top-4 w-6 h-0.5 bg-gray-300"></div>
      )}
      <div className={`flex flex-col mb-2 ${depth === 0 ? 'mt-4' : 'mt-2'}`}>
        <div className={`p-2 rounded-md border bg-white shadow-sm w-full max-w-2xl ${depth === 0 ? 'border-blue-200 ring-2 ring-blue-50' : 'border-gray-200'}`}>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono text-gray-400 bg-gray-100 px-1 rounded flex-shrink-0">{depth === 0 ? 'Goal' : `L${depth}`}</span>
            
            <input 
              value={node.name}
              onChange={(e) => onUpdate(node.id, { name: e.target.value })}
              className="flex-1 outline-none text-sm font-medium min-w-0"
              placeholder={depth === 0 ? "Enter Goal..." : "Enter Criteria..."}
            />
            
            {/* Type Selector (Context Aware) */}
            {depth > 0 && (
               <select 
                 value={workflowType === 'risk-dashboard' ? (node.riskType || 'kri') : (node.type || 'pairwise')}
                 onChange={(e) => {
                    if (workflowType === 'risk-dashboard') {
                        onUpdate(node.id, { riskType: e.target.value });
                    } else {
                        onUpdate(node.id, { type: e.target.value });
                    }
                 }}
                 className={`text-xs border rounded p-1 flex-shrink-0 
                    ${workflowType === 'risk-dashboard' 
                        ? (node.riskType === 'kpi' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-red-50 text-red-700 border-red-200')
                        : (node.type === 'cost' ? 'bg-green-50 text-green-700 border-green-200' : node.type === 'capacity' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-gray-50 text-gray-600')
                    }
                 `}
                 title={workflowType === 'risk-dashboard' ? "Indicator Type" : "Evaluation Method"}
               >
                 {workflowType === 'risk-dashboard' ? (
                    <>
                        <option value="kri">KRI (Lower is Better)</option>
                        <option value="kpi">KPI (Higher is Better)</option>
                    </>
                 ) : (
                    <>
                        <option value="pairwise">Pairwise</option>
                        <option value="cost">Cost (Low is Better)</option>
                        <option value="capacity">Capacity (High is Better)</option>
                    </>
                 )}
               </select>
            )}

            <button 
              onClick={() => setShowDesc(!showDesc)} 
              className={`p-1 rounded flex-shrink-0 ${showDesc ? 'bg-gray-100 text-gray-800' : 'text-gray-400 hover:bg-gray-50'}`} 
              title="Toggle Description"
            >
              <IconChevronDown size={16} className={`transition-transform ${showDesc ? 'rotate-180' : ''}`} />
            </button>

            <button onClick={() => onAdd(node.id)} className="text-blue-500 hover:bg-blue-50 p-1 rounded flex-shrink-0" title="Add Sub-criteria">
              <IconPlus size={16} />
            </button>
            
            {depth > 0 && (
              <button onClick={() => onRemove(node.id)} className="text-red-400 hover:bg-red-50 p-1 rounded flex-shrink-0" title="Remove">
                <IconTrash2 size={16} />
              </button>
            )}
          </div>
          
          {/* Collapsible Description Field */}
          {showDesc && (
            <div className="pl-8 pr-8 mt-2 mb-1 animate-in fade-in slide-in-from-top-1">
              <input
                value={node.description || ''}
                onChange={(e) => onUpdate(node.id, { description: e.target.value })}
                className="w-full text-xs text-gray-600 border-b border-gray-200 focus:border-blue-300 outline-none pb-1 bg-transparent italic"
                placeholder="Enter description or definition here..."
                autoFocus
              />
            </div>
          )}
        </div>
      </div>
      <div className="border-l-2 border-gray-300 ml-0 pl-0">
        {node.children.map(child => (
          <CriteriaNode 
            key={child.id} 
            node={child} 
            depth={depth + 1} 
            onAdd={onAdd} 
            onRemove={onRemove} 
            onUpdate={onUpdate}
            workflowType={workflowType}
          />
        ))}
      </div>
    </div>
  );
};

const PairwiseModule = ({ 
  items, 
  comparisons, 
  setComparisons, 
  suggestions, 
  setSuggestions, 
  isSuggestionMode, 
  scaleType = 'criteria', // 'criteria' or 'alternatives'
  title 
}) => {
  const pairs = useMemo(() => {
    const p = [];
    if (!items || items.length < 2) return p;
    for(let i=0; i<items.length; i++) {
      for(let j=i+1; j<items.length; j++) {
        if (items[i] && items[j]) {
          p.push({ 
            id: `${items[i].id}-${items[j].id}`, 
            a: items[i], 
            b: items[j] 
          });
        }
      }
    }
    return p;
  }, [items]);

  const stats = useMemo(() => calculateMatrixStats(items, comparisons), [items, comparisons]);
  const tooltips = scaleType === 'alternatives' ? ALTERNATIVE_DEFINITIONS : SAATY_DEFINITIONS;

  if (items.length < 2) return <div className="text-gray-500 italic p-4">Need at least 2 items to compare.</div>;

  const handleSliderChange = (pairId, newVal) => {
    const val = parseInt(newVal);
    if (isSuggestionMode) {
      setSuggestions(prev => ({ ...prev, [pairId]: val }));
    } else {
      setComparisons(prev => ({ ...prev, [pairId]: val }));
    }
  };

  const acceptSuggestion = (pairId, val) => {
    if (val !== undefined) {
      setComparisons(prev => ({ ...prev, [pairId]: val }));
      const newS = { ...suggestions };
      delete newS[pairId];
      setSuggestions(newS);
    }
  };

  const rejectSuggestion = (pairId) => {
    const newS = { ...suggestions };
    delete newS[pairId];
    setSuggestions(newS);
  };

  return (
    <div className="flex flex-col h-full gap-6">
      {/* 1. Header & Stats Section (Moved to Top) - Non-scrollable */}
      <div className="shrink-0 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg text-gray-800">{title}</h3>
          <div className={`px-3 py-1 rounded text-sm font-bold flex items-center gap-2 ${stats.CR > 0.1 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {stats.CR > 0.1 ? <IconAlertTriangle size={16} /> : <IconCheckCircle size={16} />}
            CR: {stats.CR.toFixed(4)} {stats.CR > 0.1 && "(Inconsistent!)"}
          </div>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h4 className="text-xs font-bold text-gray-500 uppercase mb-2 flex items-center gap-2">
            <IconCalculator size={14}/> Geometric Mean Priorities
          </h4>
          <div className="flex flex-wrap gap-2">
            {items.map((item, idx) => (
              <div key={item.id} className="flex items-center bg-white px-3 py-1.5 border rounded-full text-sm shadow-sm">
                <span className="mr-2 text-gray-700 font-medium">{item.name}</span>
                <span className="font-mono font-bold text-blue-600">{(stats.weights[idx] * 100).toFixed(2)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Scrollable List of All Pairs */}
      <div className="overflow-y-auto max-h-[60vh] pr-2 space-y-4">
        {pairs.map((pair) => {
          const actualVal = comparisons[pair.id] || 0;
          const suggestedVal = suggestions ? suggestions[pair.id] : undefined;
          const valToRender = isSuggestionMode ? (suggestedVal !== undefined ? suggestedVal : actualVal) : actualVal;
          const accentColor = isSuggestionMode ? "accent-amber-500" : "accent-blue-600";
          const hasPendingSuggestion = suggestedVal !== undefined && suggestedVal !== actualVal;
          
          const tooltipLeft = ((valToRender + 8) * 100) / 16;

          return (
            <div key={pair.id} className={`p-5 rounded-xl border transition-colors ${isSuggestionMode && hasPendingSuggestion ? 'bg-amber-50 border-amber-200' : 'bg-white border-gray-200 shadow-sm'}`}>
              
              {/* Suggestion Banner inside Card */}
              {hasPendingSuggestion && (
                <div className="flex items-center justify-between mb-3 bg-amber-100/50 p-2 rounded">
                  <div className="flex items-center gap-2 text-amber-800 text-xs">
                    <IconMessageSquarePlus size={14} />
                    <span>Suggestion: <strong>{getSliderLabel(suggestedVal)}</strong> vs Current: {getSliderLabel(actualVal)}</span>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => acceptSuggestion(pair.id, suggestedVal)} className="p-1 bg-green-100 text-green-700 rounded hover:bg-green-200"><IconCheck size={14} /></button>
                    <button onClick={() => rejectSuggestion(pair.id)} className="p-1 bg-red-100 text-red-700 rounded hover:bg-red-200"><IconX size={14} /></button>
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center mb-4 text-sm">
                <div className="w-1/3 text-left font-bold text-blue-800 truncate" title={pair.a.name}>{pair.a.name}</div>
                <div className="w-1/3 text-center text-xs font-mono text-gray-400">VS</div>
                <div className="w-1/3 text-right font-bold text-indigo-800 truncate" title={pair.b.name}>{pair.b.name}</div>
              </div>

              <div className="relative px-2 pt-6">
                
                {/* Floating Tooltip */}
                <div 
                  className="absolute top-0 transform -translate-x-1/2 -translate-y-full mb-2 bg-gray-800 text-white text-[10px] py-1 px-2 rounded shadow transition-all duration-150 pointer-events-none whitespace-nowrap z-10"
                  style={{ left: `${tooltipLeft}%` }}
                >
                  {getTooltipText(valToRender, tooltips)}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-800 rotate-45"></div>
                </div>

                <input 
                  type="range" 
                  min="-8" 
                  max="8" 
                  step="1"
                  value={valToRender}
                  onChange={(e) => handleSliderChange(pair.id, e.target.value)}
                  className={`w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer ${accentColor} relative z-0`}
                />
                
                {/* Expanded Ticks: 9, 7, 5, 3, 1, 3, 5, 7, 9 */}
                <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-mono px-1">
                  <span>9</span>
                  <span>7</span>
                  <span>5</span>
                  <span>3</span>
                  <span className="font-bold text-gray-500">1</span>
                  <span>3</span>
                  <span>5</span>
                  <span>7</span>
                  <span>9</span>
                </div>
                
                <div className={`text-center mt-2 font-medium text-sm ${isSuggestionMode ? 'text-amber-700' : 'text-gray-600'}`}>
                  {getSliderLabel(valToRender)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// --- NEW COMPONENT: Direct Input Module for Cost/Capacity ---
const DirectInputModule = ({ items, values, setValues, title, type }) => {
  const stats = useMemo(() => calculateDirectPriorities(items, values, type), [items, values, type]);

  const handleChange = (id, val) => {
    setValues(prev => ({ ...prev, [id]: val }));
  };

  const isCost = type === 'cost';
  const headerText = isCost ? "Cost (Lower is better)" : "Value (Higher is better)";
  const icon = isCost ? <IconDollarSign size={16} /> : <IconMaximize size={16} />;
  const badgeClass = isCost ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700";

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg text-gray-800">{title}</h3>
        <div className={`px-3 py-1 rounded text-sm font-bold flex items-center gap-2 ${badgeClass}`}>
           {icon} Direct Input: {isCost ? 'Cost' : 'Capacity'}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col">
        {/* Header - Sticky or just flex item */}
        <div className="grid grid-cols-3 bg-gray-50 p-3 border-b text-xs font-bold text-gray-500 uppercase shrink-0">
          <div className="col-span-1 pl-2">Alternative</div>
          <div className="col-span-1 text-center">{headerText}</div>
          <div className="col-span-1 text-right pr-2">Calculated Priority</div>
        </div>
        {/* Scrollable Body */}
        <div className="divide-y divide-gray-100 overflow-y-auto max-h-[60vh]">
          {items.map((item, idx) => (
            <div key={item.id} className="grid grid-cols-3 p-3 items-center hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-800 pl-2">{item.name}</div>
              <div className="flex justify-center">
                <input 
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={values[item.id] || ''}
                  onChange={(e) => handleChange(item.id, e.target.value)}
                  className="border border-gray-300 rounded px-2 py-1 w-24 text-center focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div className="text-right pr-2 font-mono text-blue-600 font-bold">
                {(stats.weights[idx] * 100).toFixed(2)}%
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="text-xs text-gray-400 italic text-center">
        {isCost 
          ? "* Using Inverted Ratio Method: Priority is derived from Min Cost / Item Cost."
          : "* Using Direct Ratio Method: Priority is derived from Value / Sum of Values."
        }
      </div>
    </div>
  );
};

// ... CriteriaComparisonStep ...
const CriteriaComparisonStep = ({ 
  hierarchy, 
  comparisons, 
  setComparisons, 
  suggestions,
  setSuggestions,
  isSuggestionMode,
  onDone 
}) => {
  const groups = useMemo(() => getCompareGroups(hierarchy), [hierarchy]);
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);

  if (groups.length === 0) return <div>No criteria to compare.</div>;

  const activeGroup = groups[activeGroupIdx];
  
  const setGroupComparisons = (updater) => {
    setComparisons(prev => {
      const currentVals = prev[activeGroup.parent.id] || {};
      const newVals = typeof updater === 'function' ? updater(currentVals) : updater;
      return { ...prev, [activeGroup.parent.id]: newVals };
    });
  };

  const setGroupSuggestions = (updater) => {
    setSuggestions(prev => {
      const currentVals = prev[activeGroup.parent.id] || {};
      const newVals = typeof updater === 'function' ? updater(currentVals) : updater;
      return { ...prev, [activeGroup.parent.id]: newVals };
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Weight Criteria</h2>
          <p className="text-gray-500">
            Comparing sub-criteria for: <span className="font-bold text-blue-600">{activeGroup.parent.name}</span>
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <span className="text-sm text-gray-400 mr-2">Level {activeGroupIdx + 1} of {groups.length}</span>
          <Button variant="secondary" disabled={activeGroupIdx === 0} onClick={() => setActiveGroupIdx(i => i - 1)}>
            Back
          </Button>
          <Button 
            onClick={() => {
              if (activeGroupIdx < groups.length - 1) setActiveGroupIdx(i => i + 1);
              else onDone();
            }}
          >
            {activeGroupIdx < groups.length - 1 ? "Next Level" : "Review Criteria Weights"}
          </Button>
        </div>
      </div>

      <Card>
        <PairwiseModule 
          key={activeGroup.parent.id} 
          title={`Compare children of "${activeGroup.parent.name}"`}
          items={activeGroup.children}
          comparisons={comparisons[activeGroup.parent.id] || {}}
          setComparisons={setGroupComparisons}
          suggestions={suggestions[activeGroup.parent.id] || {}}
          setSuggestions={setGroupSuggestions}
          isSuggestionMode={isSuggestionMode}
          scaleType="criteria" // Explicitly pass criteria type
        />
      </Card>
    </div>
  );
};

// ... CriteriaResultsStep ...
const CriteriaResultsStep = ({ 
  hierarchy, 
  itemsWithWeights, 
  globalCR, 
  onProceed, 
  renderRow,
  workflowType
}) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Criteria Weights Calculated</h2>
          <p className="text-gray-500">
            Review the calculated importance of your criteria.
          </p>
        </div>
        <Button onClick={onProceed}>
          Proceed to {workflowType === 'risk-dashboard' ? 'Risk Status Input' : 'Alternatives'} <IconChevronRight size={16} />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className={`bg-gradient-to-br border ${globalCR <= 0.1 ? 'from-green-50 to-white border-green-100' : 'from-red-50 to-white border-red-100'}`}>
          <div className="text-gray-500 text-sm font-bold uppercase">Overall Consistency (CR)</div>
          <div className={`text-2xl font-bold mt-1 ${globalCR <= 0.1 ? 'text-green-700' : 'text-red-700'}`}>
            {globalCR.toFixed(4)}
          </div>
          <div className="text-sm text-gray-500">
            {globalCR <= 0.1 ? "Your judgments are consistent." : "High inconsistency detected. Consider revising."}
          </div>
        </Card>
        <Card className="bg-blue-50 border-blue-100 flex items-center justify-center">
            <div className="text-center">
                <div className="text-blue-900 font-bold text-lg">
                  {workflowType === 'risk-dashboard' ? "Ready to Assess Risks?" : "Ready for Alternatives?"}
                </div>
                <p className="text-blue-700 text-sm">
                  {workflowType === 'risk-dashboard' ? "Enter current status for each Key Risk Indicator." : "Add candidates like 'Vendor A' or 'Product B'."}
                </p>
            </div>
        </Card>
      </div>

      <Card>
        <h3 className="font-bold text-gray-700 mb-4">Criteria Hierarchy & Global Weights</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead className="bg-gray-100 text-gray-600 uppercase font-bold text-xs">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg text-left w-2/3">Criterion Hierarchy</th>
                <th className="px-4 py-3 text-center">Local Weight</th>
                <th className="px-4 py-3 text-center">Global Weight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {hierarchy.children.map(child => renderRow(child, 0, itemsWithWeights))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

// ... AltComparisonStep ...
const AltComparisonStep = ({ 
  hierarchy, 
  alternatives, 
  comparisons, 
  setComparisons,
  directValues, // New Prop
  setDirectValues, // New Prop
  suggestions,
  setSuggestions,
  isSuggestionMode,
  onDone 
}) => {
  const leafCriteria = useMemo(() => getLeafCriteria(hierarchy), [hierarchy]);
  const [activeCritIdx, setActiveCritIdx] = useState(0);

  if (leafCriteria.length === 0) return <div>No criteria defined to score against.</div>;
  const activeCrit = leafCriteria[activeCritIdx];
  
  const breadcrumbPath = useMemo(() => {
    const path = getPathToNode(hierarchy, activeCrit.id);
    return path ? path.map(n => n.name).join(' > ') : activeCrit.name;
  }, [hierarchy, activeCrit.id]);

  const setAltGroupComparisons = (updater) => {
    setComparisons(prev => {
      const currentVals = prev[activeCrit.id] || {};
      const newVals = typeof updater === 'function' ? updater(currentVals) : updater;
      return { ...prev, [activeCrit.id]: newVals };
    });
  };

  const setAltGroupValues = (updater) => {
    setDirectValues(prev => {
      const currentVals = prev[activeCrit.id] || {};
      const newVals = typeof updater === 'function' ? updater(currentVals) : updater;
      return { ...prev, [activeCrit.id]: newVals };
    });
  };

  const setAltGroupSuggestions = (updater) => {
    setSuggestions(prev => {
      const currentVals = prev[activeCrit.id] || {};
      const newVals = typeof updater === 'function' ? updater(currentVals) : updater;
      return { ...prev, [activeCrit.id]: newVals };
    });
  };

  const isDirect = activeCrit.type === 'cost' || activeCrit.type === 'capacity';

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Score Alternatives</h2>
          <p className="text-gray-500">
            Compare alternatives regarding:<br />
            <span className="font-bold text-indigo-600">{breadcrumbPath}</span>
            {activeCrit.type === 'cost' && <span className="ml-2 bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded font-bold uppercase">Cost Criteria</span>}
            {activeCrit.type === 'capacity' && <span className="ml-2 bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded font-bold uppercase">Capacity Criteria</span>}
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <span className="text-sm text-gray-400 mr-2">Criterion {activeCritIdx + 1} of {leafCriteria.length}</span>
          <Button variant="secondary" disabled={activeCritIdx === 0} onClick={() => setActiveCritIdx(i => i - 1)}>
            Back
          </Button>
          <Button 
            onClick={() => {
              if (activeCritIdx < leafCriteria.length - 1) setActiveCritIdx(i => i + 1);
              else onDone();
            }}
          >
            {activeCritIdx < leafCriteria.length - 1 ? "Next Criterion" : "Finish & View Results"}
          </Button>
        </div>
      </div>

      <Card>
        {isDirect ? (
          <DirectInputModule 
            key={activeCrit.id}
            title={`Enter values for "${activeCrit.name}"`}
            items={alternatives}
            type={activeCrit.type}
            values={directValues[activeCrit.id] || {}}
            setValues={setAltGroupValues}
          />
        ) : (
          <PairwiseModule 
            key={activeCrit.id}
            title={`Which alternative is better for "${activeCrit.name}"?`}
            items={alternatives}
            comparisons={comparisons[activeCrit.id] || {}}
            setComparisons={setAltGroupComparisons}
            suggestions={suggestions[activeCrit.id] || {}}
            setSuggestions={setAltGroupSuggestions}
            isSuggestionMode={isSuggestionMode}
            scaleType="alternatives" // Use custom scale for alternatives
          />
        )}
      </Card>
    </div>
  );
};

// --- NEW COMPONENT: Risk Status Input Step ---
const RiskStatusInputStep = ({ hierarchy, riskData, setRiskData, onDone, onBack }) => {
  const leafCriteria = useMemo(() => getLeafCriteria(hierarchy), [hierarchy]);

  const handleChange = (id, field, value) => {
    setRiskData(prev => ({
      ...prev,
      [id]: { ...prev[id], [field]: value }
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Risk Assessment</h2>
          <p className="text-gray-500">Enter the current status score (0-100) for each risk factor.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={onBack}>Back</Button>
          <Button onClick={onDone}>View Risk Dashboard <IconChevronRight size={16} /></Button>
        </div>
      </div>

      <Card>
        <div className="grid grid-cols-12 bg-gray-50 p-3 border-b text-xs font-bold text-gray-500 uppercase">
          <div className="col-span-5 pl-2">Key Risk Indicator (KRI)</div>
          <div className="col-span-2 text-center">Type</div>
          <div className="col-span-3 text-center">Status Score (0-100)</div>
          <div className="col-span-2 text-center">Risk Level</div>
        </div>
        <div className="divide-y divide-gray-100 max-h-[60vh] overflow-y-auto">
          {leafCriteria.map((item) => {
            const data = riskData[item.id] || { score: 50 };
            const isKPI = item.riskType === 'kpi'; // Default is KRI
            let statusColor = "bg-gray-200 text-gray-700";
            let statusLabel = "-";
            
            // Logic for Badness (Risk Level)
            // KRI (Standard): Higher Score = Higher Risk
            // KPI (Inverse): Lower Score = Higher Risk
            const isHighRisk = isKPI ? data.score <= 20 : data.score >= 80;
            const isMediumRisk = isKPI ? (data.score > 20 && data.score <= 50) : (data.score >= 50 && data.score < 80);
            
            if (isHighRisk) {
              statusColor = "bg-red-100 text-red-700";
              statusLabel = "HIGH";
            } else if (isMediumRisk) {
              statusColor = "bg-amber-100 text-amber-700";
              statusLabel = "MEDIUM";
            } else {
              statusColor = "bg-green-100 text-green-700";
              statusLabel = "LOW";
            }

            return (
              <div key={item.id} className="grid grid-cols-12 p-3 items-center hover:bg-gray-50 transition-colors">
                <div className="col-span-5 font-medium text-gray-800 pl-2 truncate" title={item.name}>{item.name}</div>
                <div className="col-span-2 text-center">
                    <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${isKPI ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'}`}>
                        {isKPI ? 'KPI' : 'KRI'}
                    </span>
                </div>
                <div className="col-span-3 flex items-center justify-center gap-3">
                  <input 
                    type="range"
                    min="0"
                    max="100"
                    value={data.score}
                    onChange={(e) => handleChange(item.id, 'score', parseInt(e.target.value))}
                    className={`w-24 h-2 rounded-lg appearance-none cursor-pointer ${isKPI ? 'accent-blue-600' : 'accent-red-600'}`}
                  />
                  <input 
                    type="number"
                    min="0"
                    max="100"
                    value={data.score}
                    onChange={(e) => handleChange(item.id, 'score', parseInt(e.target.value))}
                    className="border border-gray-300 rounded px-2 py-1 w-14 text-center text-sm"
                  />
                </div>
                <div className="col-span-2 flex justify-center">
                  <span className={`text-xs font-bold px-2 py-1 rounded ${statusColor}`}>
                    {statusLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

// --- NEW COMPONENT: Risk Dashboard ---
const RiskDashboard = ({ hierarchy, itemsWithWeights, riskData }) => {
  
  // Calculate weighted scores recursively
  const calculateRiskExposure = (node) => {
    if (!node.children || node.children.length === 0) {
      // Leaf node
      const rawScore = riskData[node.id]?.score || 0;
      const isKPI = node.riskType === 'kpi';
      
      // Normalize to "Risk Score" (High = Bad)
      // If KRI: Score is already "Risk" (0-100)
      // If KPI: Score is "Performance" (0-100), so Risk = 100 - Score
      return isKPI ? (100 - rawScore) : rawScore;
    }
    
    // Parent node: Weighted Average of Children
    // Sum (Child Risk Score * Child Local Weight)
    let weightedSum = 0;
    
    node.children.forEach(child => {
        const childRiskScore = calculateRiskExposure(child);
        const childLocalWeight = itemsWithWeights[child.id]?.localWeight || 0;
        weightedSum += (childRiskScore * childLocalWeight);
    });
    
    return weightedSum;
  };

  const renderRiskRow = (node, depth, score) => {
    const isLeaf = !node.children || node.children.length === 0;
    const paddingLeft = `${depth * 20 + 10}px`;
    
    // Score passed here is the "Risk Score" (High = Bad)
    let barColor = "bg-green-500";
    if (score >= 80) barColor = "bg-red-500";
    else if (score >= 50) barColor = "bg-amber-500";

    const globalWeight = itemsWithWeights[node.id]?.globalWeight || 0;
    
    // Raw Score Display logic for Leaf Nodes
    let displayScore = score.toFixed(0);
    let scoreLabel = "";
    
    if (isLeaf) {
        const rawInput = riskData[node.id]?.score || 0;
        const isKPI = node.riskType === 'kpi';
        displayScore = rawInput.toFixed(0); // Show what user entered
        scoreLabel = isKPI ? "(KPI)" : "(KRI)";
    }

    return (
      <React.Fragment key={node.id}>
        <tr className="hover:bg-gray-50 border-b border-gray-100 text-sm">
          <td className="py-3 text-left font-medium text-gray-700 truncate" style={{ paddingLeft }}>
             <div className="flex items-center gap-2">
                {isLeaf && <div className={`w-2 h-2 rounded-full ${barColor}`}></div>}
                {node.name} <span className="text-[10px] text-gray-400">{scoreLabel}</span>
             </div>
          </td>
          <td className="py-3 text-center">{(globalWeight * 100).toFixed(2)}%</td>
          <td className="py-3">
            <div className="flex items-center gap-2 w-full px-4">
              {/* Bar always shows RISK level (Badness) */}
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div className={`h-2 rounded-full ${barColor}`} style={{ width: `${score}%` }}></div>
              </div>
              {/* Text shows Risk Score */}
              <span className="text-xs font-mono w-8 text-right">{score.toFixed(0)}</span>
            </div>
          </td>
          <td className="py-3 text-center text-gray-500 text-xs">
             {isLeaf ? displayScore : "-"}
          </td>
        </tr>
        {node.children && node.children.map(child => renderRiskRow(child, depth + 1, calculateRiskExposure(child)))}
      </React.Fragment>
    );
  };

  const totalRiskScore = calculateRiskExposure(hierarchy);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <h2 className="text-3xl font-bold text-gray-800">Risk Management Dashboard</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className={`bg-gradient-to-br border ${totalRiskScore < 50 ? 'from-green-50 to-white border-green-100' : totalRiskScore < 80 ? 'from-amber-50 to-white border-amber-100' : 'from-red-50 to-white border-red-100'}`}>
          <div className="text-gray-500 text-sm font-bold uppercase">Overall Risk Level</div>
          <div className={`text-4xl font-bold mt-2 ${totalRiskScore < 50 ? 'text-green-700' : totalRiskScore < 80 ? 'text-amber-700' : 'text-red-700'}`}>
            {totalRiskScore.toFixed(1)} <span className="text-lg text-gray-400 font-normal">/ 100</span>
          </div>
        </Card>
        <Card className="col-span-2 bg-white">
           <div className="h-full flex flex-col justify-center">
             <h4 className="text-gray-500 font-bold uppercase text-xs mb-2">Risk Distribution</h4>
             <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden flex">
               <div className="bg-green-500 h-full" style={{ width: '50%' }} title="Low Risk Zone"></div>
               <div className="bg-amber-500 h-full" style={{ width: '30%' }} title="Medium Risk Zone"></div>
               <div className="bg-red-500 h-full" style={{ width: '20%' }} title="High Risk Zone"></div>
             </div>
             <div className="relative w-full h-2 mt-1">
                <div className="absolute top-0 transform -translate-x-1/2" style={{ left: `${totalRiskScore}%` }}>
                   <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-black"></div>
                </div>
             </div>
             <div className="flex justify-between text-xs text-gray-400 mt-1">
               <span>Safe</span>
               <span>Critical</span>
             </div>
           </div>
        </Card>
      </div>

      <Card>
        <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
          <IconActivity size={20} /> Detailed Risk Breakdown
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-100 text-gray-600 uppercase font-bold text-xs">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg text-left w-1/3">Risk Factor (Hierarchy)</th>
                <th className="px-4 py-3 text-center">Impact (Weight)</th>
                <th className="px-4 py-3 text-center w-1/3">Risk Exposure (Weighted)</th>
                <th className="px-4 py-3 text-center">Raw Input</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {renderRiskRow(hierarchy, 0, totalRiskScore)}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default function AHPApp() {
  const [step, setStep] = useState('intro');
  const [projectTitle, setProjectTitle] = useState("My Project");
  const [workflowType, setWorkflowType] = useState('ahp-standard'); // 'ahp-standard' or 'risk-dashboard'
  
  const [isSuggestionMode, setIsSuggestionMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  
  // Data Models
  const [hierarchy, setHierarchy] = useState({ id: 'root', name: 'Main Goal', type: 'pairwise', children: [] });
  const [criteriaComparisons, setCriteriaComparisons] = useState({});
  const [criteriaSuggestions, setCriteriaSuggestions] = useState({});
  
  // Workflow 1: Alternatives
  const [alternatives, setAlternatives] = useState([]);
  const [altComparisons, setAltComparisons] = useState({});
  const [altDirectValues, setAltDirectValues] = useState({});
  const [altSuggestions, setAltSuggestions] = useState({});

  // Workflow 2: Risk
  const [riskData, setRiskData] = useState({});

  // --- ACTIONS ---

  const handleResetClick = () => {
    setIsResetModalOpen(true);
  };

  const confirmReset = () => {
    setStep('intro');
    setProjectTitle("My Project");
    setHierarchy({ id: 'root', name: 'Main Goal', type: 'pairwise', children: [] });
    setCriteriaComparisons({});
    setCriteriaSuggestions({});
    setAlternatives([]);
    setAltComparisons({});
    setAltDirectValues({});
    setAltSuggestions({});
    setRiskData({});
    setIsSuggestionMode(false);
    setIsResetModalOpen(false);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = JSON.parse(evt.target.result);
        setProjectTitle(data.projectTitle || "Untitled");
        setHierarchy(data.hierarchy);
        setCriteriaComparisons(data.criteriaComparisons);
        setCriteriaSuggestions(data.criteriaSuggestions || {});
        // Workflow detection
        if (data.workflowType) {
            setWorkflowType(data.workflowType);
        } else {
            // Fallback detection
            setWorkflowType(data.riskData ? 'risk-dashboard' : 'ahp-standard');
        }
        
        setAlternatives(data.alternatives || []);
        setAltComparisons(data.altComparisons || {});
        setAltDirectValues(data.altDirectValues || {});
        setAltSuggestions(data.altSuggestions || {});
        setRiskData(data.riskData || {});
        
        setStep('structure');
      } catch (err) {
        alert("Invalid JSON file");
      }
    };
    reader.readAsText(file);
  };

  const handleExport = () => {
    const data = {
      projectTitle,
      workflowType,
      hierarchy,
      criteriaComparisons,
      criteriaSuggestions,
      alternatives,
      altComparisons,
      altDirectValues,
      altSuggestions,
      riskData,
      timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${projectTitle.replace(/\s+/g, '_')}_${workflowType}.json`;
    a.click();
  };

  const addNode = (parentId) => {
    const newNode = { id: Math.random().toString(36).substr(2, 9), name: 'New Criteria', type: 'pairwise', children: [] };
    const updateTree = (node) => {
      if (node.id === parentId) return { ...node, children: [...node.children, newNode] };
      return { ...node, children: node.children.map(updateTree) };
    };
    setHierarchy(updateTree(hierarchy));
  };

  const removeNode = (nodeId) => {
    const removeFromTree = (node) => ({
      ...node,
      children: node.children.filter(c => c.id !== nodeId).map(removeFromTree)
    });
    setHierarchy(removeFromTree(hierarchy));
  };

  const updateNode = (nodeId, updates) => {
    const updateTree = (node) => {
      if (node.id === nodeId) return { ...node, ...updates };
      return { ...node, children: node.children.map(updateTree) };
    };
    setHierarchy(updateTree(hierarchy));
  };

  // --- CALCULATION ENGINE ---
  const calculateGlobalWeights = () => {
    const itemsWithWeights = {};
    let sumCR = 0;
    let matrixCount = 0;

    const traverse = (node, parentGlobalWeight) => {
      let localWeights = [];
      
      if (node.children && node.children.length > 0) {
        const compData = criteriaComparisons[node.id] || {};
        const stats = calculateMatrixStats(node.children, compData);
        localWeights = stats.weights;
        sumCR += stats.CR;
        matrixCount++;
      }

      if (!node.children || node.children.length === 0) {
        itemsWithWeights[node.id] = { 
          name: node.name, 
          type: node.type || 'pairwise',
          description: node.description,
          globalWeight: parentGlobalWeight,
          localWeight: 1 
        };
      }

      if (node.children) {
        node.children.forEach((child, idx) => {
          const weight = localWeights[idx] || 0;
          traverse(child, parentGlobalWeight * weight);
          
          itemsWithWeights[child.id] = {
            ...itemsWithWeights[child.id],
            name: child.name,
            type: child.type || 'pairwise',
            description: child.description,
            localWeight: weight,
            globalWeight: parentGlobalWeight * weight,
            isLeaf: (!child.children || child.children.length === 0)
          };
        });
      }
    };

    traverse(hierarchy, 1.0);
    const globalCR = matrixCount === 0 ? 0 : sumCR / matrixCount;
    return { itemsWithWeights, globalCR };
  };

  const calculateFinalScores = () => {
    const { itemsWithWeights, globalCR } = calculateGlobalWeights();
    const leafCriteria = getLeafCriteria(hierarchy);
    
    const scores = alternatives.map(alt => ({ ...alt, score: 0, details: {} }));

    leafCriteria.forEach(crit => {
      const criteriaGlobalWeight = itemsWithWeights[crit.id].globalWeight;
      let weights = [];
      
      if (crit.type === 'cost' || crit.type === 'capacity') {
        const directData = altDirectValues[crit.id] || {};
        const stats = calculateDirectPriorities(alternatives, directData, crit.type);
        weights = stats.weights;
      } else {
        const compData = altComparisons[crit.id] || {};
        const stats = calculateMatrixStats(alternatives, compData);
        weights = stats.weights;
      }

      alternatives.forEach((alt, idx) => {
        const contribution = weights[idx] * criteriaGlobalWeight;
        const altObj = scores.find(s => s.id === alt.id);
        altObj.score += contribution;
        
        altObj.details[crit.id] = {
          rawWeight: weights[idx],
          contribution: contribution 
        };
      });
    });

    return { scores: scores.sort((a,b) => b.score - a.score), globalCR, itemsWithWeights, leafCriteria };
  };

  // Helper for Criteria Result Step to render only weight columns
  const renderCriteriaResultRow = (node, depth, itemsWithWeights) => {
    const data = itemsWithWeights[node.id];
    if (!data) return null;
    const isLeaf = data.isLeaf;
    const paddingLeft = `${depth * 20 + 10}px`;

    return (
      <React.Fragment key={node.id}>
        <tr className="hover:bg-gray-50 border-b border-gray-100">
          <td className="py-2 text-left font-medium text-gray-700" style={{ paddingLeft }}>
            <div className="relative group inline-block" title={data.description || ""}>
              {isLeaf ? (
                <span className={`flex items-center gap-2 ${data.description ? 'cursor-help border-b border-dotted border-gray-400' : ''}`}>
                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                  {node.name}
                </span>
              ) : (
                <span className={`font-bold text-gray-800 ${data.description ? 'cursor-help border-b border-dotted border-gray-400' : ''}`}>{node.name}</span>
              )}
              
              {data.description && (
                <div className="absolute left-0 bottom-full mb-2 w-64 p-2 bg-gray-800 text-white text-xs rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                  {data.description}
                  <div className="absolute top-full left-4 border-4 border-transparent border-t-gray-800"></div>
                </div>
              )}
            </div>
          </td>
          <td className="py-2 text-center text-gray-600">{(data.localWeight * 100).toFixed(2)}%</td>
          <td className="py-2 text-center font-bold text-blue-700">{(data.globalWeight * 100).toFixed(2)}%</td>
        </tr>
        {node.children && node.children.map(child => renderCriteriaResultRow(child, depth + 1, itemsWithWeights))}
      </React.Fragment>
    );
  };

  // Recursive renderer for the breakdown table (Full Results)
  const renderBreakdownRow = (node, depth, itemsWithWeights, scores) => {
    const data = itemsWithWeights[node.id];
    if (!data) return null;

    const isLeaf = data.isLeaf;
    const paddingLeft = `${depth * 20 + 10}px`;

    let maxVal = -1;
    let minVal = 999;

    if (isLeaf) {
      // Calculate min/max for this specific row (criteria) to apply coloring
      scores.forEach(s => {
        const val = s.details[node.id]?.rawWeight || 0;
        if (val > maxVal) maxVal = val;
        if (val < minVal) minVal = val;
      });
    }

    return (
      <React.Fragment key={node.id}>
        <tr className="hover:bg-gray-50 border-b border-gray-100">
          <td className="py-2 text-left font-medium text-gray-700" style={{ paddingLeft }}>
            <div className="relative group inline-block" title={data.description || ""}>
              {isLeaf ? (
                <span className={`flex items-center gap-2 ${data.description ? 'cursor-help border-b border-dotted border-gray-400' : ''}`}>
                  <div className={`w-2 h-2 rounded-full ${node.type === 'cost' ? 'bg-green-400' : node.type === 'capacity' ? 'bg-blue-400' : 'bg-gray-400'}`}></div>
                  {node.name}
                  {node.type === 'cost' && <span className="text-[10px] bg-green-100 text-green-700 px-1 rounded ml-1">COST</span>}
                  {node.type === 'capacity' && <span className="text-[10px] bg-blue-100 text-blue-700 px-1 rounded ml-1">CAP</span>}
                </span>
              ) : (
                <span className={`font-bold text-gray-800 ${data.description ? 'cursor-help border-b border-dotted border-gray-400' : ''}`}>{node.name}</span>
              )}
              
              {data.description && (
                <div className="absolute left-0 bottom-full mb-2 w-64 p-2 bg-gray-800 text-white text-xs rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                  {data.description}
                  <div className="absolute top-full left-4 border-4 border-transparent border-t-gray-800"></div>
                </div>
              )}
            </div>
          </td>
          <td className="py-2 text-center text-gray-600">{(data.localWeight * 100).toFixed(2)}%</td>
          <td className="py-2 text-center font-bold text-blue-700">{(data.globalWeight * 100).toFixed(2)}%</td>
          {scores.map(s => {
            let valDisplay = "-";
            let cellClass = "py-2 text-center text-gray-500 text-sm";
            
            if (isLeaf) {
              const rawWeight = s.details[node.id]?.rawWeight || 0;
              valDisplay = `${(rawWeight * 100).toFixed(1)}%`;
              
              if (Math.abs(rawWeight - maxVal) < 0.0001 && maxVal !== minVal) {
                cellClass += " bg-green-50 text-green-700 font-bold";
              } else if (Math.abs(rawWeight - minVal) < 0.0001 && maxVal !== minVal) {
                cellClass += " bg-red-50 text-red-700";
              }
            }
            return (
              <td key={s.id} className={cellClass}>
                {valDisplay}
              </td>
            );
          })}
        </tr>
        {node.children && node.children.map(child => renderBreakdownRow(child, depth + 1, itemsWithWeights, scores))}
      </React.Fragment>
    );
  };

  // --- RENDERERS ---

  const renderIntro = () => (
    <div className="flex flex-col items-center justify-center h-full space-y-8 p-10 text-center">
      <div className="bg-blue-100 p-6 rounded-full">
        <IconLayers size={64} className="text-blue-600" />
      </div>
      <h1 className="text-4xl font-extrabold text-gray-800">Advanced Decision Suite</h1>
      <p className="max-w-xl text-gray-600">
        Select a workflow to begin. Structure your problem, weight criteria using pairwise comparison, 
        and then either score alternatives or assess risk status.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mt-4">
        {/* Workflow 1: AHP Standard */}
        <button 
          onClick={() => {
            setWorkflowType('ahp-standard');
            setStep('structure');
          }}
          className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all group text-left"
        >
          <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
            <IconTarget size={24} className="text-blue-600" />
          </div>
          <h3 className="font-bold text-lg text-gray-800 mb-2">Decision Matrix (AHP)</h3>
          <p className="text-sm text-gray-500">
            Compare multiple alternatives against weighted criteria to find the best option.
          </p>
        </button>

        {/* Workflow 2: Risk Dashboard */}
        <button 
          onClick={() => {
            setWorkflowType('risk-dashboard');
            setStep('structure');
          }}
          className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-red-500 hover:shadow-lg transition-all group text-left"
        >
          <div className="bg-red-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-100 transition-colors">
            <IconActivity size={24} className="text-red-600" />
          </div>
          <h3 className="font-bold text-lg text-gray-800 mb-2">Risk Management Dashboard</h3>
          <p className="text-sm text-gray-500">
            Define Key Risk Indicators (KRIs), weight their impact, and assess current risk levels.
          </p>
        </button>
      </div>

      <label className="cursor-pointer flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors mt-4">
        <IconUpload size={16} /> Load Existing Project from JSON
        <input type="file" accept=".json" onChange={handleImport} className="hidden" />
      </label>
    </div>
  );

  const renderStructure = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Define {workflowType === 'risk-dashboard' ? 'Risk Structure' : 'Criteria Hierarchy'}</h2>
          <p className="text-gray-500">Break down your {workflowType === 'risk-dashboard' ? 'risks' : 'decision'} into a hierarchy. Use '+' to add sub-criteria.</p>
        </div>
        <div className="flex gap-2">
          <input 
            value={projectTitle} 
            onChange={(e) => setProjectTitle(e.target.value)} 
            className="border rounded px-3 py-2 font-medium"
            placeholder="Project Title"
          />
          <Button onClick={() => setStep('criteria-compare')} disabled={hierarchy.children.length < 2}>
            Next: Weight Criteria <IconChevronRight size={16} />
          </Button>
        </div>
      </div>
      <div className="bg-gray-50 p-8 rounded-xl border border-dashed border-gray-300 min-h-[400px]">
        <CriteriaNode 
          node={hierarchy} 
          onAdd={addNode} 
          onRemove={removeNode} 
          onUpdate={updateNode} 
          workflowType={workflowType}
        />
      </div>
    </div>
  );

  const renderAlternatives = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Define Alternatives</h2>
          <p className="text-gray-500">List the options you are choosing between (e.g., Vendor A, Vendor B).</p>
        </div>
        <Button onClick={() => setStep('alt-compare')} disabled={alternatives.length < 2}>
          Next: Score Alternatives <IconChevronRight size={16} />
        </Button>
      </div>

      <Card className="min-h-[300px]">
        <div className="flex gap-2 mb-6">
          <input 
            id="newAlt"
            className="flex-1 border p-2 rounded outline-blue-500"
            placeholder="Enter Alternative Name..."
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const val = e.target.value.trim();
                if(val) {
                  setAlternatives([...alternatives, { id: Math.random().toString(36).substr(2), name: val }]);
                  e.target.value = "";
                }
              }
            }}
          />
          <Button onClick={() => {
            const el = document.getElementById('newAlt');
            const val = el.value.trim();
            if(val) {
              setAlternatives([...alternatives, { id: Math.random().toString(36).substr(2), name: val }]);
              el.value = "";
            }
          }}>Add</Button>
        </div>

        <div className="grid gap-3">
          {alternatives.map((alt, idx) => (
            <div key={alt.id} className="flex justify-between items-center p-3 bg-gray-50 rounded border group">
              <span className="font-medium flex items-center gap-3">
                <span className="bg-blue-100 text-blue-700 w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold">{idx + 1}</span>
                {alt.name}
              </span>
              <button 
                onClick={() => setAlternatives(alternatives.filter(a => a.id !== alt.id))}
                className="text-red-300 hover:text-red-500"
              >
                <IconTrash2 size={18} />
              </button>
            </div>
          ))}
          {alternatives.length === 0 && (
            <div className="text-center text-gray-400 py-10">No alternatives added yet.</div>
          )}
        </div>
      </Card>
    </div>
  );

  const renderResults = () => {
    const { scores, globalCR, itemsWithWeights } = calculateFinalScores();
    const dataForChart = scores.map(s => ({
      name: s.name,
      score: parseFloat((s.score * 100).toFixed(1)),
      raw: s.score
    }));

    if (dataForChart.length === 0) {
      return (
        <div className="space-y-8">
           <div className="flex justify-between items-center border-b pb-4">
            <h2 className="text-3xl font-bold text-gray-800">Decision Matrix Results</h2>
            <Button onClick={() => setStep('intro')}><IconRefreshCw size={16} /> Restart</Button>
          </div>
          <div className="text-center p-10 text-gray-500">No alternatives scored yet.</div>
        </div>
      );
    }

    return (
      <div className="space-y-8">
        <div className="flex justify-between items-center border-b pb-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Decision Matrix Results</h2>
            <p className="text-gray-500">Based on {alternatives.length} alternatives and the weighted criteria hierarchy.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExport}>
              <IconSave size={16} /> Save to JSON
            </Button>
            <Button onClick={() => setStep('intro')}>
              <IconRefreshCw size={16} /> Restart
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-white border-blue-100">
            <div className="text-gray-500 text-sm font-bold uppercase">Winning Option</div>
            <div className="text-2xl font-bold text-blue-700 mt-1">{scores[0].name}</div>
            <div className="text-sm text-blue-600">{(scores[0].score * 100).toFixed(2)}% Preference</div>
          </Card>
          <Card className={`bg-gradient-to-br border ${globalCR <= 0.1 ? 'from-green-50 to-white border-green-100' : 'from-red-50 to-white border-red-100'}`}>
            <div className="text-gray-500 text-sm font-bold uppercase">Global Consistency (CR)</div>
            <div className={`text-2xl font-bold mt-1 ${globalCR <= 0.1 ? 'text-green-700' : 'text-red-700'}`}>
              {globalCR.toFixed(4)}
            </div>
            <div className="text-sm text-gray-500">
              {globalCR <= 0.1 ? "Your judgments are consistent." : "High inconsistency detected."}
            </div>
          </Card>
          <Card className="bg-gray-50">
            <div className="text-gray-500 text-sm font-bold uppercase">Project</div>
            <div className="text-lg font-bold text-gray-700 mt-1 truncate">{projectTitle}</div>
            <div className="text-sm text-gray-400">{new Date().toLocaleDateString()}</div>
          </Card>
        </div>

        <Card className="h-[400px]">
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2"><IconBarChart size={20}/> Final Ranking</h3>
          <SimpleBarChart data={dataForChart} />
        </Card>

        <Card>
          <h3 className="font-bold text-gray-700 mb-4">Detailed Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-gray-100 text-gray-600 uppercase font-bold text-xs">
                <tr>
                  <th className="px-4 py-3 rounded-tl-lg text-left w-1/3">Criterion Hierarchy</th>
                  <th className="px-4 py-3 text-center">Local Weight</th>
                  <th className="px-4 py-3 text-center">Global Weight</th>
                  {scores.map(s => <th key={s.id} className="px-4 py-3 text-center">{s.name}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {hierarchy.children.map(child => renderBreakdownRow(child, 0, itemsWithWeights, scores))}
                
                <tr className="bg-indigo-50 font-bold border-t-2 border-indigo-100">
                  <td className="px-4 py-3 text-indigo-900 text-left pl-4">TOTAL SCORE</td>
                  <td className="px-4 py-3 text-center">-</td>
                  <td className="px-4 py-3 text-center text-indigo-900">100%</td>
                  {scores.map(s => (
                    <td key={s.id} className="px-4 py-3 text-center text-indigo-700 text-lg">
                      {(s.score * 100).toFixed(2)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    );
  };

  // Sidebar Component
  const Sidebar = () => {
    const stepsAHP = [
      { id: 'intro', label: 'Overview', icon: <IconLayers size={18} /> },
      { id: 'structure', label: 'Structure', icon: <IconLayers size={18} /> },
      { id: 'criteria-compare', label: 'Criteria Weights', icon: <IconScale size={18} /> },
      { id: 'criteria-results', label: 'Criteria Results', icon: <IconFileText size={18} /> },
      { id: 'alternatives', label: 'Alternatives', icon: <IconUsers size={18} /> },
      { id: 'alt-compare', label: 'Score Alternatives', icon: <IconTarget size={18} /> },
      { id: 'results', label: 'Results', icon: <IconBarChart size={18} /> },
    ];

    const stepsRisk = [
      { id: 'intro', label: 'Overview', icon: <IconLayers size={18} /> },
      { id: 'structure', label: 'Risk Structure', icon: <IconLayers size={18} /> },
      { id: 'criteria-compare', label: 'Risk Impact', icon: <IconScale size={18} /> },
      { id: 'criteria-results', label: 'Impact Results', icon: <IconFileText size={18} /> },
      { id: 'risk-input', label: 'Assess Status', icon: <IconCheckCircle size={18} /> },
      { id: 'results', label: 'Risk Dashboard', icon: <IconActivity size={18} /> },
    ];

    const activeSteps = workflowType === 'risk-dashboard' ? stepsRisk : stepsAHP;

    return (
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0
      `}>
        <div className="h-full flex flex-col">
          <div className="h-16 flex items-center px-6 border-b border-gray-200">
            <div className="flex items-center gap-2 font-bold text-xl text-blue-900">
              <IconLayers className="text-blue-600" />
              <span className="truncate">Decision Suite</span>
            </div>
          </div>

          <div className="p-4">
            <div className="text-xs font-bold text-gray-400 uppercase mb-2">Current Project</div>
            <input 
              value={projectTitle} 
              onChange={(e) => setProjectTitle(e.target.value)} 
              className="w-full border rounded px-3 py-2 text-sm font-medium mb-6"
              placeholder="Project Title"
            />
            
            <nav className="space-y-1">
              {activeSteps.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setStep(s.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors
                    ${step === s.id 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                  `}
                >
                  {s.icon}
                  {s.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto p-4 border-t border-gray-200">
            <div className="text-xs text-gray-400 text-center">
              Mode: {workflowType === 'risk-dashboard' ? 'Risk Dashboard' : 'Decision Matrix'}
            </div>
          </div>
        </div>
      </aside>
    );
  };

  // Calculate global weights to pass to intermediate screen
  const { itemsWithWeights, globalCR } = useMemo(() => calculateGlobalWeights(), [hierarchy, criteriaComparisons]);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* Confirmation Modal */}
      <ConfirmationModal 
        isOpen={isResetModalOpen}
        title="Reset Project?"
        message="Are you sure you want to reset the entire project? All data including your criteria structure, weights, and alternatives will be lost."
        onConfirm={confirmReset}
        onCancel={() => setIsResetModalOpen(false)}
      />

      <Sidebar />

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0 z-10">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded hover:bg-gray-100 text-gray-600"
            >
              <IconMenu size={20} />
            </button>
            <h1 className="text-lg font-bold text-gray-800 md:hidden truncate">{projectTitle}</h1>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsSuggestionMode(!isSuggestionMode)}
              className={`
                px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold transition-colors border
                ${isSuggestionMode 
                  ? 'bg-amber-50 border-amber-200 text-amber-700' 
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}
              `}
              title={isSuggestionMode ? "Exit Suggestion Mode" : "Enter Suggestion Mode"}
            >
              <IconMessageSquarePlus size={16} />
              {isSuggestionMode ? "Suggestion Mode" : "Edit Mode"}
            </button>

            <div className="h-6 w-px bg-gray-200 mx-2"></div>

            <button onClick={handleResetClick} className="p-2 hover:bg-gray-100 rounded text-gray-500 hover:text-red-600 transition-colors" title="Reset Project">
              <IconRefreshCw size={18} />
            </button>

            <label className="cursor-pointer p-2 hover:bg-gray-100 rounded text-gray-500 hover:text-blue-600 transition-colors" title="Import JSON">
              <IconUpload size={18} />
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>

            <button onClick={handleExport} className="p-2 hover:bg-gray-100 rounded text-gray-500 hover:text-blue-600 transition-colors" title="Save JSON">
              <IconSave size={18} />
            </button>
          </div>
        </header>

        {/* Main Content Area - Scrollable */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-5xl mx-auto">
            {step === 'intro' && renderIntro()}
            {step === 'structure' && renderStructure()}
            {step === 'criteria-compare' && (
              <CriteriaComparisonStep 
                hierarchy={hierarchy} 
                comparisons={criteriaComparisons} 
                setComparisons={setCriteriaComparisons} 
                suggestions={criteriaSuggestions}
                setSuggestions={setCriteriaSuggestions}
                isSuggestionMode={isSuggestionMode}
                onDone={() => setStep('criteria-results')} // Redirect to results first
              />
            )}
            {step === 'criteria-results' && (
              <CriteriaResultsStep 
                hierarchy={hierarchy} 
                itemsWithWeights={itemsWithWeights}
                globalCR={globalCR}
                onProceed={() => setStep(workflowType === 'risk-dashboard' ? 'risk-input' : 'alternatives')}
                renderRow={renderCriteriaResultRow}
                workflowType={workflowType}
              />
            )}
            
            {/* AHP Standard Workflow Steps */}
            {step === 'alternatives' && renderAlternatives()}
            {step === 'alt-compare' && (
              <AltComparisonStep 
                hierarchy={hierarchy} 
                alternatives={alternatives} 
                comparisons={altComparisons} 
                setComparisons={setAltComparisons} 
                directValues={altDirectValues}
                setDirectValues={setAltDirectValues}
                suggestions={altSuggestions}
                setSuggestions={setAltSuggestions}
                isSuggestionMode={isSuggestionMode}
                onDone={() => setStep('results')} 
              />
            )}
            
            {/* Risk Dashboard Workflow Steps */}
            {step === 'risk-input' && (
              <RiskStatusInputStep 
                hierarchy={hierarchy}
                riskData={riskData}
                setRiskData={setRiskData}
                onDone={() => setStep('results')}
                onBack={() => setStep('criteria-results')}
              />
            )}

            {step === 'results' && workflowType === 'ahp-standard' && renderResults()}
            {step === 'results' && workflowType === 'risk-dashboard' && (
              <RiskDashboard 
                hierarchy={hierarchy} 
                itemsWithWeights={itemsWithWeights} 
                riskData={riskData} 
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}