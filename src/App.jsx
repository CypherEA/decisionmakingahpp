import React, { useState, useMemo, useEffect, useRef } from 'react';
import * as d3 from 'd3';

// ==========================================
// CONFIGURATION
// ==========================================
const getEnv = (key) => {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env) {
      return import.meta.env[key] || "";
    }
    return "";
  } catch (e) {
    return "";
  }
};

const GOOGLE_CLIENT_ID = getEnv("VITE_GOOGLE_CLIENT_ID");
const GOOGLE_API_KEY = getEnv("VITE_GOOGLE_API_KEY");
const GOOGLE_APP_ID = getEnv("VITE_GOOGLE_APP_ID");
const SCOPES = "https://www.googleapis.com/auth/drive.file";
// Note: drive.file only allows access to files created by this app 
// or opened by the user via the Picker. It is safer than full drive access.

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
const IconGoogle = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
  </svg>
);
const IconHardDrive = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="22" y1="12" x2="2" y2="12"></line><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path><line x1="6" y1="16" x2="6.01" y2="16"></line><line x1="10" y1="16" x2="10.01" y2="16"></line></svg>
);
const IconCloud = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>
);

/**
 * UTILITY: AHP Math Engine (Geometric Mean Method)
 */
const RI_TABLE = {
  1: 0, 2: 0, 3: 0.58, 4: 0.90, 5: 1.12,
  6: 1.24, 7: 1.32, 8: 1.41, 9: 1.45, 10: 1.49,
  11: 1.51, 12: 1.48, 13: 1.56, 14: 1.57, 15: 1.59
};
const SAATY_DEFINITIONS = { 1: "Equal Importance", 2: "Weak / Slight", 3: "Moderate Importance", 4: "Moderate Plus", 5: "Strong Importance", 6: "Strong Plus", 7: "Very Strong", 8: "Very, Very Strong", 9: "Extreme Importance" };
const ALTERNATIVE_DEFINITIONS = { 1: "Equal Value", 2: "Slight Preference", 3: "Moderate Judgement", 4: "Moderate Plus", 5: "Experientially Stronger", 6: "Experientially Plus", 7: "Evidently Stronger", 8: "Evidently Plus", 9: "Evidently Superior" };

const sliderToAHP = (val) => { if (val === 0) return 1; return val > 0 ? val + 1 : 1 / (Math.abs(val) + 1); };
const ahpToDisplay = (val) => { if (val >= 1) return val.toFixed(0); return (1 / val).toFixed(0); };
const getSliderLabel = (val) => { if (val === 0) return "Equal Importance"; const score = ahpToDisplay(sliderToAHP(val)); return val < 0 ? `${score}x Left Stronger` : `${score}x Right Stronger`; };
const getTooltipText = (val, definitions) => { const absVal = Math.abs(val); const score = absVal + 1; return definitions[score] || "Intermediate"; };

const calculateMatrixStats = (items, comparisons) => {
  if (!items || !Array.isArray(items)) return { weights: [], CR: 0, CI: 0, RI: 0, matrix: [[1]] };
  const n = items.length;
  if (n < 2 || items.some(i => !i)) return { weights: items.map(() => 0), CR: 0, CI: 0, RI: 0, matrix: [[1]] };
  const matrix = Array(n).fill(0).map(() => Array(n).fill(1));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      const idA = items[i]?.id; const idB = items[j]?.id; if (!idA || !idB) continue;
      const key = i < j ? `${idA}-${idB}` : `${idB}-${idA}`;
      const val = comparisons[key] || 0;
      const ahpVal = sliderToAHP(val);
      if (i < j) { matrix[i][j] = 1 / ahpVal; matrix[j][i] = ahpVal; } else { matrix[i][j] = ahpVal; matrix[j][i] = 1 / ahpVal; }
    }
  }
  const geoMeans = matrix.map(row => { const product = row.reduce((acc, val) => acc * val, 1); return Math.pow(product, 1 / n); });
  const sumGeoMeans = geoMeans.reduce((acc, val) => acc + val, 0);
  const weights = sumGeoMeans === 0 ? geoMeans.map(() => 0) : geoMeans.map(val => val / sumGeoMeans);
  const colSums = matrix[0].map((_, colIndex) => matrix.reduce((sum, row) => sum + row[colIndex], 0));
  const lambdaMax = colSums.reduce((sum, colSum, idx) => sum + (colSum * weights[idx]), 0);
  const CI = (lambdaMax - n) / (n - 1);
  const RI = RI_TABLE[n] || 1.59;
  const CR = RI === 0 ? 0 : CI / RI;
  return { weights, CR, CI, RI, matrix };
};

const calculateDirectPriorities = (items, values, type) => {
  if (!items || items.length === 0) return { weights: [], matrix: [] };
  const rawValues = items.map(item => { const val = parseFloat(values[item.id]); return isNaN(val) ? 0 : val; });
  const hasValues = rawValues.some(v => v > 0);
  if (!hasValues) return { weights: items.map(() => 1 / items.length), CR: 0 };
  let scores = [];
  if (type === 'cost') {
    const validCosts = rawValues.filter(c => c > 0);
    const minVal = validCosts.length > 0 ? Math.min(...validCosts) : 0;
    scores = rawValues.map(c => (c > 0 ? minVal / c : 0));
  } else {
    scores = [...rawValues];
  }
  const sumScores = scores.reduce((a, b) => a + b, 0);
  const weights = sumScores === 0 ? items.map(() => 1 / items.length) : scores.map(s => s / sumScores);
  return { weights, CR: 0 };
};

const calculateGlobalWeights = (hierarchy, criteriaComparisons) => {
  const itemsWithWeights = {};
  let sumCR = 0;
  let matrixCount = 0;
  const traverse = (node, parentGlobalWeight) => {
    const realChildren = node.children ? node.children.filter(c => !c.type || !c.type.startsWith('answer')) : [];
    let localWeights = [];
    if (realChildren.length > 0) {
      const compData = criteriaComparisons[node.id] || {};
      const stats = calculateMatrixStats(realChildren, compData);
      localWeights = stats.weights;
      sumCR += stats.CR;
      matrixCount++;
    }
    if (realChildren.length === 0) {
      itemsWithWeights[node.id] = { name: node.name, type: node.type || 'pairwise', description: node.description, globalWeight: parentGlobalWeight, localWeight: 1 };
    }
    realChildren.forEach((child, idx) => {
      const weight = localWeights[idx] || 0;
      traverse(child, parentGlobalWeight * weight);
      const childRealChildren = child.children ? child.children.filter(c => !c.type || !c.type.startsWith('answer')) : [];
      itemsWithWeights[child.id] = { ...itemsWithWeights[child.id], name: child.name, type: child.type || 'pairwise', description: child.description, localWeight: weight, globalWeight: parentGlobalWeight * weight, isLeaf: (childRealChildren.length === 0) };
    });
  };
  traverse(hierarchy, 1.0);
  const globalCR = matrixCount === 0 ? 0 : sumCR / matrixCount;
  return { itemsWithWeights, globalCR };
};

const getCompareGroups = (node) => {
  const groups = [];
  if (!node) return groups;
  const traverse = (n) => {
    const realChildren = n.children ? n.children.filter(c => !c.type || !c.type.startsWith('answer')) : [];
    if (realChildren.length > 0) {
      groups.push({ parent: n, children: realChildren });
      realChildren.forEach(traverse);
    }
  };
  traverse(node);
  return groups;
};

const getLeafCriteria = (node) => {
  const leaves = [];
  if (!node) return leaves;
  const traverse = (n) => {
    const realChildren = n.children ? n.children.filter(c => !c.type || !c.type.startsWith('answer')) : [];
    if (realChildren.length === 0) {
      if (n.id !== 'root' && (!n.type || !n.type.startsWith('answer'))) leaves.push(n);
    } else {
      realChildren.forEach(traverse);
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

// ... Components (Card, Button, Modals, Charts, CriteriaNode, PairwiseModule, DirectInputModule) ...
// These are unchanged but included for context in the full app structure
const Card = ({ children, className = "" }) => <div className={`bg-white rounded-lg shadow-md border border-gray-200 p-6 ${className}`}>{children}</div>;
const Button = ({ onClick, children, variant = 'primary', disabled = false, className = '' }) => {
  const base = "px-4 py-2 rounded-md font-medium transition-colors flex items-center gap-2 justify-center";
  const styles = { primary: "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300", secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:bg-gray-50", danger: "bg-red-50 text-red-600 hover:bg-red-100", outline: "border border-gray-300 text-gray-700 hover:bg-gray-50", suggestion: "bg-amber-500 text-white hover:bg-amber-600 disabled:bg-amber-300", success: "bg-green-600 text-white hover:bg-green-700" };
  return <button onClick={onClick} disabled={disabled} className={`${base} ${styles[variant]} ${className}`}>{children}</button>;
};

const ConfirmationModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"><div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-sm"><h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3><p className="text-gray-600 mb-6">{message}</p><div className="flex justify-end gap-3"><Button variant="secondary" onClick={onCancel}>Cancel</Button><Button variant="danger" onClick={onConfirm}>Confirm</Button></div></div></div>;
};

const SaveMethodModal = ({ isOpen, onLocal, onDrive, onCancel }) => {
  if (!isOpen) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"><div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-sm"><h3 className="text-lg font-bold text-gray-900 mb-4">Save Project</h3><p className="text-gray-600 mb-6 text-sm">Where would you like to save your AHP project?</p><div className="space-y-3"><button onClick={onDrive} className="w-full flex items-center justify-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-200 transition-colors group"><IconCloud size={20} className="text-blue-600" /><div className="text-left"><div className="font-bold text-gray-800 group-hover:text-blue-700">Google Drive</div><div className="text-xs text-gray-500">Sync to 'DecideAHPp' folder</div></div></button><button onClick={onLocal} className="w-full flex items-center justify-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group"><IconHardDrive size={20} className="text-gray-600" /><div className="text-left"><div className="font-bold text-gray-800">Local Device</div><div className="text-xs text-gray-500">Download .json file</div></div></button></div><div className="mt-6 flex justify-end"><button onClick={onCancel} className="text-sm text-gray-500 hover:text-gray-700">Cancel</button></div></div></div>;
};

const SimpleBarChart = ({ data }) => {
  if (!data || data.length === 0) return null;
  const maxScore = Math.max(...data.map(d => d.score));
  const getColor = (index, total) => { if (total <= 1) return 'hsl(120, 70%, 45%)'; const startHue = 120; const endHue = 25; const hue = startHue - (index / (total - 1)) * (startHue - endHue); return `hsl(${hue}, 85%, 45%)`; };
  return <div className="w-full flex flex-col gap-3 py-4">{data.map((item, idx) => <div key={idx} className="flex items-center gap-4"><div className="w-24 text-right font-medium text-sm truncate" title={item.name}>{item.name}</div><div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden relative"><div className="h-full rounded-full transition-all duration-500 flex items-center justify-end px-2" style={{ width: `${(item.score / (maxScore || 100)) * 100}%`, minWidth: '2rem', backgroundColor: getColor(idx, data.length) }}><span className="text-xs text-white font-bold">{item.score.toFixed(1)}%</span></div></div></div>)}</div>;
};

// ... Rest of components (CriteriaNode, PairwiseModule, etc.) as previously defined ...
// Ensuring they are present for context completeness
const CriteriaNode = ({ node, depth = 0, onAdd, onRemove, onUpdate, workflowType }) => {
  const [showDesc, setShowDesc] = useState(false);
  const isAnswer = node.type && node.type.startsWith('answer');
  const isMaturity = workflowType === 'maturity-assessment';

  if (isAnswer) {
    return (
      <div className={`ml-6 flex items-center gap-2 mt-2 ${node.type === 'answer-slider' ? 'bg-indigo-50 border-indigo-200' : 'bg-purple-50 border-purple-200'} border rounded p-2 max-w-2xl`}>
        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded text-white ${node.type === 'answer-slider' ? 'bg-indigo-500' : 'bg-purple-500'}`}>{node.type === 'answer-slider' ? 'SLIDER' : 'CHOICE'}</span>
        <input value={node.name} onChange={(e) => onUpdate(node.id, { name: e.target.value })} className="flex-1 outline-none text-sm bg-transparent border-b border-gray-300 focus:border-blue-400" placeholder={node.type === 'answer-slider' ? "e.g., Completion %" : "e.g., Level 2: Defined"} />
        {node.type === 'answer-choice' && (<div className="flex items-center gap-1"><span className="text-xs text-gray-500">Maturity Score:</span><input type="number" min="0" max="100" value={node.score !== undefined ? node.score : 0} onChange={(e) => onUpdate(node.id, { score: parseInt(e.target.value) || 0 })} className="w-16 border border-gray-300 rounded text-xs p-1 text-center" /></div>)}
        <button onClick={() => onRemove(node.id)} className="text-red-400 hover:text-red-600 p-1"><IconTrash2 size={16} /></button>
      </div>
    );
  }

  const hasStandardChildren = node.children && node.children.some(c => !c.type || !c.type.startsWith('answer'));
  const hasMultipleChoiceChildren = node.children && node.children.some(c => c.type === 'answer-choice');
  const hasSliderChild = node.children && node.children.some(c => c.type === 'answer-slider');

  return (
    <div className="ml-6 relative">
      {depth > 0 && <div className="absolute -left-6 top-4 w-6 h-0.5 bg-gray-300"></div>}
      <div className={`flex flex-col mb-2 ${depth === 0 ? 'mt-4' : 'mt-2'}`}>
        <div className={`p-2 rounded-md border bg-white shadow-sm w-full max-w-2xl ${depth === 0 ? 'border-blue-200 ring-2 ring-blue-50' : 'border-gray-200'}`}>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono text-gray-400 bg-gray-100 px-1 rounded flex-shrink-0">{depth === 0 ? 'Goal' : `L${depth}`}</span>
            <input value={node.name} onChange={(e) => onUpdate(node.id, { name: e.target.value })} className="flex-1 outline-none text-sm font-medium min-w-0" placeholder={depth === 0 ? "Enter Goal..." : "Enter Criteria..."} />
            {depth > 0 && <select value={isMaturity ? (node.kpiType || 'kri_unused') : (node.type || 'pairwise')} onChange={(e) => { if (isMaturity) { onUpdate(node.id, { kpiType: e.target.value }); } else { onUpdate(node.id, { type: e.target.value }); } }} className={`text-xs border rounded p-1 flex-shrink-0 ${isMaturity ? (node.kpiType === 'kpi' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-red-50 text-red-700 border-red-200') : (node.type === 'cost' ? 'bg-green-50 text-green-700 border-green-200' : node.type === 'capacity' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-gray-50 text-gray-600')}`} title={isMaturity ? "Indicator Type" : "Evaluation Method"}>{isMaturity ? <><option value="kri_unused">KRI (Lower is Better)</option><option value="kpi">KPI (Higher is Better)</option></> : <><option value="pairwise">Pairwise</option><option value="cost">Cost (Low is Better)</option><option value="capacity">Capacity (High is Better)</option></>}</select>}
            <button onClick={() => setShowDesc(!showDesc)} className={`p-1 rounded flex-shrink-0 ${showDesc ? 'bg-gray-100 text-gray-800' : 'text-gray-400 hover:bg-gray-50'}`} title="Toggle Description/Question"><IconChevronDown size={16} className={`transition-transform ${showDesc ? 'rotate-180' : ''}`} /></button>
            <button onClick={() => onAdd(node.id, 'pairwise')} className="text-blue-500 hover:bg-blue-50 p-1 rounded flex-shrink-0" title="Add Sub-criteria"><IconPlus size={16} /></button>
            {isMaturity && depth > 0 && !hasStandardChildren && (
              <>
                <button onClick={() => onAdd(node.id, 'answer-choice')} className={`p-1 rounded text-xs font-bold transition-colors ${hasSliderChild ? 'text-gray-300 cursor-not-allowed' : 'text-purple-500 hover:bg-purple-50'}`} disabled={hasSliderChild} title="Add Multiple Choice Maturity Level">+ Option</button>
                <button onClick={() => onAdd(node.id, 'answer-slider')} className={`p-1 rounded text-xs font-bold transition-colors ${hasMultipleChoiceChildren || hasSliderChild ? 'text-gray-300 cursor-not-allowed' : 'text-indigo-500 hover:bg-indigo-50'}`} disabled={hasMultipleChoiceChildren || hasSliderChild} title="Add Slider Assessment">+ Slider</button>
              </>
            )}
            {depth > 0 && <button onClick={() => onRemove(node.id)} className="text-red-400 hover:bg-red-50 p-1 rounded flex-shrink-0" title="Remove"><IconTrash2 size={16} /></button>}
          </div>
          {showDesc && <div className="pl-8 pr-8 mt-2 mb-1 animate-in fade-in slide-in-from-top-1"><input value={node.description || ''} onChange={(e) => onUpdate(node.id, { description: e.target.value })} className="w-full text-xs text-gray-600 border-b border-gray-200 focus:border-blue-300 outline-none pb-1 bg-transparent italic" placeholder={isMaturity ? "Enter full question or description here..." : "Enter description or definition here..."} autoFocus /></div>}
        </div>
      </div>
      <div className="border-l-2 border-gray-300 ml-0 pl-0">{node.children.map(child => <CriteriaNode key={child.id} node={child} depth={depth + 1} onAdd={onAdd} onRemove={onRemove} onUpdate={onUpdate} workflowType={workflowType} />)}</div>
    </div>
  );
};

const PairwiseModule = ({ items, comparisons, setComparisons, suggestions, setSuggestions, isSuggestionMode, scaleType = 'criteria', title }) => {
  const pairs = useMemo(() => { const p = []; if (!items || items.length < 2) return p; for (let i = 0; i < items.length; i++) { for (let j = i + 1; j < items.length; j++) { if (items[i] && items[j]) p.push({ id: `${items[i].id}-${items[j].id}`, a: items[i], b: items[j] }); } } return p; }, [items]);
  const stats = useMemo(() => calculateMatrixStats(items, comparisons), [items, comparisons]);
  const tooltips = scaleType === 'alternatives' ? ALTERNATIVE_DEFINITIONS : SAATY_DEFINITIONS;
  const handleSliderChange = (pairId, newVal) => { const val = parseInt(newVal); if (isSuggestionMode) setSuggestions(prev => ({ ...prev, [pairId]: val })); else setComparisons(prev => ({ ...prev, [pairId]: val })); };
  const acceptSuggestion = (pairId, val) => { if (val !== undefined) { setComparisons(prev => ({ ...prev, [pairId]: val })); const newS = { ...suggestions }; delete newS[pairId]; setSuggestions(newS); } };
  const rejectSuggestion = (pairId) => { const newS = { ...suggestions }; delete newS[pairId]; setSuggestions(newS); };
  if (items.length < 2) return <div className="text-gray-500 italic p-4">Need at least 2 items to compare.</div>;

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="shrink-0 space-y-4">
        <div className="flex justify-between items-center"><h3 className="font-bold text-lg text-gray-800">{title}</h3><div className={`px-3 py-1 rounded text-sm font-bold flex items-center gap-2 ${stats.CR > 0.1 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{stats.CR > 0.1 ? <IconAlertTriangle size={16} /> : <IconCheckCircle size={16} />} CR: {stats.CR.toFixed(4)} {stats.CR > 0.1 && "(Inconsistent!)"}</div></div>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4"><h4 className="text-xs font-bold text-gray-500 uppercase mb-2 flex items-center gap-2"><IconCalculator size={14} /> Geometric Mean Priorities</h4><div className="flex flex-wrap gap-2">{items.map((item, idx) => <div key={item.id} className="flex items-center bg-white px-3 py-1.5 border rounded-full text-sm shadow-sm"><span className="mr-2 text-gray-700 font-medium">{item.name}</span><span className="font-mono font-bold text-blue-600">{(stats.weights[idx] * 100).toFixed(2)}%</span></div>)}</div></div>
      </div>
      <div className="overflow-y-auto max-h-[60vh] pr-2 space-y-4">
        {pairs.map((pair) => {
          const actualVal = comparisons[pair.id] || 0; const suggestedVal = suggestions ? suggestions[pair.id] : undefined; const valToRender = isSuggestionMode ? (suggestedVal !== undefined ? suggestedVal : actualVal) : actualVal; const accentColor = isSuggestionMode ? "accent-amber-500" : "accent-blue-600"; const hasPendingSuggestion = suggestedVal !== undefined && suggestedVal !== actualVal; const tooltipLeft = ((valToRender + 8) * 100) / 16;
          return (
            <div key={pair.id} className={`p-5 rounded-xl border transition-colors ${isSuggestionMode && hasPendingSuggestion ? 'bg-amber-50 border-amber-200' : 'bg-white border-gray-200 shadow-sm'}`}>
              {hasPendingSuggestion && <div className="flex items-center justify-between mb-3 bg-amber-100/50 p-2 rounded"><div className="flex items-center gap-2 text-amber-800 text-xs"><IconMessageSquarePlus size={14} /><span>Suggestion: <strong>{getSliderLabel(suggestedVal)}</strong> vs Current: {getSliderLabel(actualVal)}</span></div><div className="flex gap-1"><button onClick={() => acceptSuggestion(pair.id, suggestedVal)} className="p-1 bg-green-100 text-green-700 rounded hover:bg-green-200"><IconCheck size={14} /></button><button onClick={() => rejectSuggestion(pair.id)} className="p-1 bg-red-100 text-red-700 rounded hover:bg-red-200"><IconX size={14} /></button></div></div>}
              <div className="flex justify-between items-center mb-4 text-sm"><div className="w-1/3 text-left font-bold text-blue-800 truncate" title={pair.a.name}>{pair.a.name}</div><div className="w-1/3 text-center text-xs font-mono text-gray-400">VS</div><div className="w-1/3 text-right font-bold text-indigo-800 truncate" title={pair.b.name}>{pair.b.name}</div></div>
              <div className="relative px-2 pt-6">
                <div className="absolute top-0 transform -translate-x-1/2 -translate-y-full mb-2 bg-gray-800 text-white text-[10px] py-1 px-2 rounded shadow transition-all duration-150 pointer-events-none whitespace-nowrap z-10" style={{ left: `${tooltipLeft}%` }}>{getTooltipText(valToRender, tooltips)}<div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-2 h-2 bg-gray-800 rotate-45"></div></div>
                <input type="range" min="-8" max="8" step="1" value={valToRender} onChange={(e) => handleSliderChange(pair.id, e.target.value)} className={`w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer ${accentColor} relative z-0`} />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-mono px-1"><span>9</span><span>7</span><span>5</span><span>3</span><span className="font-bold text-gray-500">1</span><span>3</span><span>5</span><span>7</span><span>9</span></div>
                <div className={`text-center mt-2 font-medium text-sm ${isSuggestionMode ? 'text-amber-700' : 'text-gray-600'}`}>{getSliderLabel(valToRender)}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const DirectInputModule = ({ items, values, setValues, title, type }) => {
  const stats = useMemo(() => calculateDirectPriorities(items, values, type), [items, values, type]);
  const handleChange = (id, val) => setValues(prev => ({ ...prev, [id]: val }));
  const isCost = type === 'cost'; const headerText = isCost ? "Cost (Lower is better)" : "Value (Higher is better)"; const icon = isCost ? <IconDollarSign size={16} /> : <IconMaximize size={16} />; const badgeClass = isCost ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700";

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4"><h3 className="font-bold text-lg text-gray-800">{title}</h3><div className={`px-3 py-1 rounded text-sm font-bold flex items-center gap-2 ${badgeClass}`}>{icon} Direct Input: {isCost ? 'Cost' : 'Capacity'}</div></div>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col">
        <div className="grid grid-cols-3 bg-gray-50 p-3 border-b text-xs font-bold text-gray-500 uppercase shrink-0"><div className="col-span-1 pl-2">Alternative</div><div className="col-span-1 text-center">{headerText}</div><div className="col-span-1 text-right pr-2">Calculated Priority</div></div>
        <div className="divide-y divide-gray-100 overflow-y-auto max-h-[60vh]">{items.map((item, idx) => <div key={item.id} className="grid grid-cols-3 p-3 items-center hover:bg-gray-50 transition-colors"><div className="font-medium text-gray-800 pl-2">{item.name}</div><div className="flex justify-center"><input type="number" min="0" step="0.01" placeholder="0.00" value={values[item.id] || ''} onChange={(e) => handleChange(item.id, e.target.value)} className="border border-gray-300 rounded px-2 py-1 w-24 text-center focus:ring-2 focus:ring-blue-500 focus:outline-none" /></div><div className="text-right pr-2 font-mono text-blue-600 font-bold">{(stats.weights[idx] * 100).toFixed(2)}%</div></div>)}</div>
      </div>
      <div className="text-xs text-gray-400 italic text-center">{isCost ? "* Using Inverted Ratio Method: Priority is derived from Min Cost / Item Cost." : "* Using Direct Ratio Method: Priority is derived from Value / Sum of Values."}</div>
    </div>
  );
};

const CriteriaComparisonStep = ({ hierarchy, comparisons, setComparisons, suggestions, setSuggestions, isSuggestionMode, onDone }) => {
  const groups = useMemo(() => getCompareGroups(hierarchy), [hierarchy]);
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  if (groups.length === 0) return <div>No criteria to compare.</div>;
  const activeGroup = groups[activeGroupIdx];
  const setGroupComparisons = (updater) => setComparisons(prev => ({ ...prev, [activeGroup.parent.id]: typeof updater === 'function' ? updater(prev[activeGroup.parent.id] || {}) : updater }));
  const setGroupSuggestions = (updater) => setSuggestions(prev => ({ ...prev, [activeGroup.parent.id]: typeof updater === 'function' ? updater(prev[activeGroup.parent.id] || {}) : updater }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div><h2 className="text-2xl font-bold text-gray-800">Weight Criteria</h2><p className="text-gray-500">Comparing sub-criteria for: <span className="font-bold text-blue-600">{activeGroup.parent.name}</span></p></div>
        <div className="flex gap-2 items-center"><span className="text-sm text-gray-400 mr-2">Level {activeGroupIdx + 1} of {groups.length}</span><Button variant="secondary" disabled={activeGroupIdx === 0} onClick={() => setActiveGroupIdx(i => i - 1)}>Back</Button><Button onClick={() => { if (activeGroupIdx < groups.length - 1) setActiveGroupIdx(i => i + 1); else onDone(); }}>{activeGroupIdx < groups.length - 1 ? "Next Level" : "Review Criteria Weights"}</Button></div>
      </div>
      <Card><PairwiseModule key={activeGroup.parent.id} title={`Compare children of "${activeGroup.parent.name}"`} items={activeGroup.children} comparisons={comparisons[activeGroup.parent.id] || {}} setComparisons={setGroupComparisons} suggestions={suggestions[activeGroup.parent.id] || {}} setSuggestions={setGroupSuggestions} isSuggestionMode={isSuggestionMode} scaleType="criteria" /></Card>
    </div>
  );
};

const CriteriaResultsStep = ({ hierarchy, itemsWithWeights, globalCR, onProceed, renderRow, workflowType }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4"><div><h2 className="text-2xl font-bold text-gray-800">Criteria Weights Calculated</h2><p className="text-gray-500">Review the calculated importance of your criteria.</p></div><Button onClick={onProceed}>Proceed to {workflowType === 'maturity-assessment' ? 'Risk Status Input' : 'Alternatives'} <IconChevronRight size={16} /></Button></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className={`bg-gradient-to-br border ${globalCR <= 0.1 ? 'from-green-50 to-white border-green-100' : 'from-red-50 to-white border-red-100'}`}><div className="text-gray-500 text-sm font-bold uppercase">Overall Consistency (CR)</div><div className={`text-2xl font-bold mt-1 ${globalCR <= 0.1 ? 'text-green-700' : 'text-red-700'}`}>{globalCR.toFixed(4)}</div><div className="text-sm text-gray-500">{globalCR <= 0.1 ? "Your judgments are consistent." : "High inconsistency detected. Consider revising."}</div></Card>
        <Card className="bg-blue-50 border-blue-100 flex items-center justify-center"><div className="text-center"><div className="text-blue-900 font-bold text-lg">{workflowType === 'maturity-assessment' ? "Ready to Answer Questionnaire?" : "Ready for Alternatives?"}</div><p className="text-blue-700 text-sm">{workflowType === 'maturity-assessment' ? "Enter current status for each Assessment Criterion." : "Add candidates like 'Vendor A' or 'Product B'."}</p></div></Card>
      </div>
      <Card><h3 className="font-bold text-gray-700 mb-4">Criteria Hierarchy & Global Weights</h3><div className="overflow-x-auto"><table className="w-full text-sm text-left border-collapse"><thead className="bg-gray-100 text-gray-600 uppercase font-bold text-xs"><tr><th className="px-4 py-3 rounded-tl-lg text-left w-2/3">Criterion Hierarchy</th><th className="px-4 py-3 text-center">Local Weight</th><th className="px-4 py-3 text-center">Global Weight</th></tr></thead><tbody className="divide-y divide-gray-100">{hierarchy.children.map(child => renderRow(child, 0, itemsWithWeights))}</tbody></table></div></Card>
    </div>
  );
};

const AltComparisonStep = ({ hierarchy, alternatives, comparisons, setComparisons, directValues, setDirectValues, suggestions, setSuggestions, isSuggestionMode, onDone }) => {
  const leafCriteria = useMemo(() => getLeafCriteria(hierarchy), [hierarchy]);
  const [activeCritIdx, setActiveCritIdx] = useState(0);
  if (leafCriteria.length === 0) return <div>No criteria defined to score against.</div>;
  const activeCrit = leafCriteria[activeCritIdx];
  const breadcrumbPath = useMemo(() => { const path = getPathToNode(hierarchy, activeCrit.id); return path ? path.map(n => n.name).join(' > ') : activeCrit.name; }, [hierarchy, activeCrit.id]);
  const setAltGroupComparisons = (updater) => setComparisons(prev => ({ ...prev, [activeCrit.id]: typeof updater === 'function' ? updater(prev[activeCrit.id] || {}) : updater }));
  const setAltGroupValues = (updater) => setDirectValues(prev => ({ ...prev, [activeCrit.id]: typeof updater === 'function' ? updater(prev[activeCrit.id] || {}) : updater }));
  const setAltGroupSuggestions = (updater) => setSuggestions(prev => ({ ...prev, [activeCrit.id]: typeof updater === 'function' ? updater(prev[activeCrit.id] || {}) : updater }));
  const isDirect = activeCrit.type === 'cost' || activeCrit.type === 'capacity';

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <div><h2 className="text-2xl font-bold text-gray-800">Score Alternatives</h2><p className="text-gray-500">Compare alternatives regarding:<br /><span className="font-bold text-indigo-600">{breadcrumbPath}</span>{activeCrit.type === 'cost' && <span className="ml-2 bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded font-bold uppercase">Cost Criteria</span>}{activeCrit.type === 'capacity' && <span className="ml-2 bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded font-bold uppercase">Capacity Criteria</span>}</p></div>
        <div className="flex gap-2 items-center"><span className="text-sm text-gray-400 mr-2">Criterion {activeCritIdx + 1} of {leafCriteria.length}</span><Button variant="secondary" disabled={activeCritIdx === 0} onClick={() => setActiveCritIdx(i => i - 1)}>Back</Button><Button onClick={() => { if (activeCritIdx < leafCriteria.length - 1) setActiveCritIdx(i => i + 1); else onDone(); }}>{activeCritIdx < leafCriteria.length - 1 ? "Next Criterion" : "Finish & View Results"}</Button></div>
      </div>
      <Card>{isDirect ? <DirectInputModule key={activeCrit.id} title={`Enter values for "${activeCrit.name}"`} items={alternatives} type={activeCrit.type} values={directValues[activeCrit.id] || {}} setValues={setAltGroupValues} /> : <PairwiseModule key={activeCrit.id} title={`Which alternative is better for "${activeCrit.name}"?`} items={alternatives} comparisons={comparisons[activeCrit.id] || {}} setComparisons={setAltGroupComparisons} suggestions={suggestions[activeCrit.id] || {}} setSuggestions={setAltGroupSuggestions} isSuggestionMode={isSuggestionMode} scaleType="alternatives" />}</Card>
    </div>
  );
};

const MaturitySunburstChart = ({ hierarchy, itemsWithWeights, assessmentData }) => {
  const svgRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!hierarchy || !svgRef.current || !containerRef.current || !itemsWithWeights) return;

    // Use a ResizeObserver to ensure we wait for the flex container to have dimensions
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        drawChart(entry.contentRect.width, entry.contentRect.height);
      }
    });
    observer.observe(containerRef.current);

    // Initial draw attempt
    const initialRect = containerRef.current.getBoundingClientRect();
    if (initialRect.width > 0 && initialRect.height > 0) {
      drawChart(initialRect.width, initialRect.height);
    }

    return () => observer.disconnect();
  }, [hierarchy, itemsWithWeights, assessmentData]);

  const drawChart = (containerWidth, containerHeight) => {
    const w = containerWidth || 400; const h = containerHeight || 400;
    const radius = Math.min(w, h) / 2.2;

    const calculateMaturityScore = (node) => {
      const realChildren = (node.children || []).filter(c => !c.type || !c.type.startsWith('answer'));
      if (realChildren.length === 0) {
        return (assessmentData[node.id]?.score || 0) / 100;
      }
      let weightedSum = 0; let weightTotal = 0;
      realChildren.forEach(child => {
        const childScore = calculateMaturityScore(child);
        const childLocalWeight = itemsWithWeights[child.id]?.localWeight || 0;
        weightedSum += (childScore * childLocalWeight);
        weightTotal += childLocalWeight;
      });
      return weightTotal > 0 ? (weightedSum / weightTotal) : 0;
    };

    const buildD3Hierarchy = (node) => {
      const realChildren = (node.children || []).filter(c => !c.type || !c.type.startsWith('answer'));
      const nodeName = node.name || 'Goal';
      // Ensure weight is never 0 for rendering purposes. Use a tiny baseline.
      const rawLocalWeight = itemsWithWeights[node.id]?.localWeight;
      const safeWeight = (rawLocalWeight === undefined || rawLocalWeight <= 0) ? (node.id === 'root' ? 1 : 0.01) : rawLocalWeight;

      const d3Node = {
        name: nodeName,
        id: node.id,
        weight: safeWeight,
        score: calculateMaturityScore(node),
        children: []
      };

      if (realChildren.length > 0) {
        realChildren.forEach(child => {
          d3Node.children.push(buildD3Hierarchy(child));
        });
      }
      return d3Node;
    };

    const rootData = buildD3Hierarchy(hierarchy);
    const d3Hierarchy = d3.hierarchy(rootData);

    d3Hierarchy.data.absoluteWeight = 1.0;
    d3Hierarchy.eachBefore(n => {
      if (n.parent) {
        n.data.absoluteWeight = n.parent.data.absoluteWeight * (n.data.weight || 0.01);
      }
    });

    // Ensure all leaves have a positive value so partition can draw them
    d3Hierarchy.sum(d => (d.children && d.children.length > 0) ? 0 : d.absoluteWeight);
    d3Hierarchy.sort((a, b) => b.value - a.value);

    // If the hierarchy sum is 0 (no data), don't crash, but force a baseline
    if (d3Hierarchy.value <= 0) {
      d3Hierarchy.value = 1;
    }

    console.log("D3 HIERARCHY ROOT NODE:", d3Hierarchy);
    console.log("HIERARCHY SUM VALUE:", d3Hierarchy.value);
    console.log("DESCENDANTS:", d3Hierarchy.descendants());

    const x = d3.scaleLinear().range([0, 2 * Math.PI]);
    const y = d3.scaleSqrt().range([0, radius]);
    const color = d3.scaleSequential([0, 1], d3.interpolateRdYlGn);

    const partition = d3.partition();
    const arc = d3.arc().startAngle(d => Math.max(0, Math.min(2 * Math.PI, x(d.x0)))).endAngle(d => Math.max(0, Math.min(2 * Math.PI, x(d.x1)))).innerRadius(d => Math.max(0, y(d.y0))).outerRadius(d => Math.max(0, y(d.y1)));

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous
    svg.attr("viewBox", `-${w / 2} -${h / 2} ${w} ${h}`).style("font", "10px sans-serif"); // Important: center the origin

    const root = partition(d3Hierarchy);
    const g = svg.append("g");

    const path = g.append("g").selectAll("path").data(root.descendants().filter(d => d.depth)).join("path").attr("fill", d => d.data.score === undefined ? '#ccc' : color(d.data.score)).attr("d", arc).style("cursor", "pointer").attr("stroke", "#fff").attr("stroke-width", "1px");

    const getAcronym = (name) => { if (!name) return ''; const words = name.split(' '); if (words.length > 1) return words.slice(0, 3).map(w => w[0]).join('').toUpperCase(); return name.substring(0, 3).toUpperCase(); };

    const label = g.append("g").attr("pointer-events", "none").attr("text-anchor", "middle").style("user-select", "none").selectAll("text").data(root.descendants().filter(d => d.depth)).join("text").attr("dy", "0.35em").attr("fill", "white").style("text-shadow", "0 0 3px black").style("font-weight", "bold").text(d => getAcronym(d.data.name)).attr("transform", d => { const x0 = x(d.x0); const x1 = x(d.x1); const y0 = y(d.y0); const y1 = y(d.y1); if (!y0) return ""; const rot = (x0 + x1) / 2 * 180 / Math.PI; const transY = (y0 + y1) / 2; return `rotate(${rot - 90}) translate(${transY},0) rotate(${rot < 180 ? 0 : 180})`; }).attr("display", d => { const x0 = x(d.x0); const x1 = x(d.x1); const y0 = y(d.y0); const y1 = y(d.y1); const arcWidth = (x1 - x0) * (y0 + y1) / 2; return arcWidth > 12 ? "inline" : "none"; });

    const formatPct = (val) => `${(val * 100).toFixed(1)}%`;

    const centerText = g.append("text").attr("text-anchor", "middle").attr("dy", "0.35em").style("font-size", "24px").style("font-weight", "bold").style("fill", "#374151").style("cursor", "pointer").text(formatPct(root.data.score)).on("click", (event) => click(event, root));

    path.append("title").text(d => `${d.data.name}\nMaturity/Score: ${formatPct(d.data.score)}\nWeight: ${formatPct(d.data.weight)}`);

    function click(event, p) {
      const target = p.children ? p : p.parent || root;
      svg.transition().duration(750).tween("scale", () => { const xd = d3.interpolate(x.domain(), [target.x0, target.x1]); const yd = d3.interpolate(y.domain(), [target.y0, 1]); const yr = d3.interpolate(y.range(), [target.y0 ? 20 : 0, radius]); return t => { x.domain(xd(t)); y.domain(yd(t)).range(yr(t)); }; }).selectAll("path").attrTween("d", d => () => arc(d));
      centerText.text(formatPct(target.data.score)).style("fill", color(target.data.score));
      label.transition().duration(750).attrTween("transform", d => () => { const x0 = x(d.x0); const x1 = x(d.x1); const y0 = y(d.y0); const y1 = y(d.y1); if (!y0) return ""; const rot = (x0 + x1) / 2 * 180 / Math.PI; const transY = (y0 + y1) / 2; return `rotate(${rot - 90}) translate(${transY},0) rotate(${rot < 180 ? 0 : 180})`; }).styleTween("display", d => () => { const x0 = x(d.x0); const x1 = x(d.x1); const y0 = y(d.y0); const y1 = y(d.y1); if (x1 <= x0 || y0 >= y1) return "none"; const arcWidth = (x1 - x0) * (y0 + y1) / 2; return arcWidth > 12 ? "inline" : "none"; });
    }
  };

  return (
    <div ref={containerRef} className="w-full h-full min-h-[350px] flex items-center justify-center overflow-hidden relative">
      <svg ref={svgRef} className="absolute inset-0 w-full h-full" overflow="visible"></svg>
    </div>
  );
};

const QuestionnaireStep = ({ hierarchy, itemsWithWeights, assessmentData, setAssessmentData, onDone, onBack }) => {
  const leafCriteria = useMemo(() => getLeafCriteria(hierarchy).filter(n => !n.type || !n.type.startsWith('answer')), [hierarchy]);

  return (
    <div className="flex flex-col h-[75vh] gap-4">
      <div className="flex justify-between items-center border-b pb-2 shrink-0">
        <div><h2 className="text-2xl font-bold text-gray-800">Maturity Questionnaire</h2><p className="text-gray-500">Provide maturity inputs to evaluate your risk exposure.</p></div>
        <div className="flex gap-2"><Button variant="secondary" onClick={onBack}>Back</Button><Button onClick={onDone}>View Dashboard <IconChevronRight size={16} /></Button></div>
      </div>
      <div className="flex flex-1 gap-6 overflow-hidden">
        <div className="w-1/2 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col p-4">
          <h3 className="font-bold text-gray-700 mb-2 border-b pb-2">Maturity Sunburst</h3>
          <div className="flex-1 relative"><MaturitySunburstChart hierarchy={hierarchy} itemsWithWeights={itemsWithWeights} assessmentData={assessmentData} /></div>
        </div>
        <div className="w-1/2 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col overflow-hidden">
          <h3 className="font-bold text-gray-700 p-4 bg-gray-50 border-b shrink-0 flex items-center gap-2"><IconFileText size={18} /> Assessment Questionnaire</h3>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {leafCriteria.map(item => {
              const data = assessmentData[item.id] || { score: 50, selectedAnswerId: null };
              const children = item.children || [];
              const answerChoices = children.filter(c => c.type === 'answer-choice');
              const answerSlider = children.find(c => c.type === 'answer-slider');

              return (
                <div key={item.id} className="p-4 border border-gray-200 rounded-lg shadow-sm hover:border-blue-300 transition-colors">
                  <div className="font-bold text-gray-800 mb-1 flex items-center justify-between">
                    {item.name}
                    <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold">{data.score}%</span>
                  </div>
                  {item.description && <div className="text-sm text-gray-600 mb-4 italic">{item.description}</div>}

                  {answerChoices.length > 0 ? (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {answerChoices.map(ans => {
                        const isSelected = data.selectedAnswerId === ans.id;
                        return (
                          <button key={ans.id} onClick={() => {
                            setAssessmentData(prev => ({ ...prev, [item.id]: { score: ans.score !== undefined ? ans.score : 0, selectedAnswerId: ans.id } }));
                          }} className={`px-3 py-2 rounded text-sm transition-colors border ${isSelected ? 'bg-blue-600 border-blue-700 text-white font-bold shadow-inner' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                            {ans.name}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="flex items-center gap-4 mt-2">
                      <input type="range" min="0" max="100" value={data.score} onChange={(e) => setAssessmentData(prev => ({ ...prev, [item.id]: { ...prev[item.id], score: parseInt(e.target.value) || 0 } }))} className="flex-1 accent-blue-600" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

const RiskDashboard = ({ hierarchy, itemsWithWeights, assessmentData }) => {
  const calculateMaturityScore = (node) => {
    if (!node.children || node.children.length === 0) { const rawScore = assessmentData[node.id]?.score || 0; return rawScore; }
    let weightedSum = 0; node.children.forEach(child => { const childMaturityScore = calculateMaturityScore(child); const childLocalWeight = itemsWithWeights[child.id]?.localWeight || 0; weightedSum += (childMaturityScore * childLocalWeight); });
    return weightedSum;
  };
  const renderMaturityRow = (node, depth, score) => {
    const isLeaf = !node.children || node.children.length === 0; const paddingLeft = `${depth * 20 + 10}px`;
    let barColor = "bg-green-500"; if (score >= 80) barColor = "bg-red-500"; else if (score >= 50) barColor = "bg-amber-500";
    const globalWeight = itemsWithWeights[node.id]?.globalWeight || 0; let displayScore = score.toFixed(0); let scoreLabel = "";
    if (isLeaf) { const rawInput = assessmentData[node.id]?.score || 0; displayScore = rawInput.toFixed(0); }
    return (
      <React.Fragment key={node.id}>
        <tr className="hover:bg-gray-50 border-b border-gray-100 text-sm"><td className="py-3 text-left font-medium text-gray-700 truncate" style={{ paddingLeft }}><div className="flex items-center gap-2">{isLeaf && <div className={`w-2 h-2 rounded-full ${barColor}`}></div>}{node.name} <span className="text-[10px] text-gray-400">{scoreLabel}</span></div></td><td className="py-3 text-center">{(globalWeight * 100).toFixed(2)}%</td><td className="py-3"><div className="flex items-center gap-2 w-full px-4"><div className="flex-1 bg-gray-200 rounded-full h-2"><div className={`h-2 rounded-full ${barColor}`} style={{ width: `${score}%` }}></div></div><span className="text-xs font-mono w-8 text-right">{score.toFixed(0)}</span></div></td><td className="py-3 text-center text-gray-500 text-xs">{isLeaf ? displayScore : "-"}</td></tr>
        {node.children && node.children.map(child => renderMaturityRow(child, depth + 1, calculateMaturityScore(child)))}
      </React.Fragment>
    );
  };
  const totalMaturityScore = calculateMaturityScore(hierarchy);
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4"><h2 className="text-3xl font-bold text-gray-800">Maturity Assessment Dashboard</h2></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className={`bg-gradient-to-br border ${totalMaturityScore < 50 ? 'from-green-50 to-white border-green-100' : totalMaturityScore < 80 ? 'from-amber-50 to-white border-amber-100' : 'from-red-50 to-white border-red-100'}`}><div className="text-gray-500 text-sm font-bold uppercase">Overall Maturity Level</div><div className={`text-4xl font-bold mt-2 ${totalMaturityScore < 50 ? 'text-green-700' : totalMaturityScore < 80 ? 'text-amber-700' : 'text-red-700'}`}>{totalMaturityScore.toFixed(1)} <span className="text-lg text-gray-400 font-normal">/ 100</span></div></Card>
        <Card className="col-span-2 bg-white"><div className="h-full flex flex-col justify-center"><h4 className="text-gray-500 font-bold uppercase text-xs mb-2">Score Distribution</h4><div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden flex"><div className="bg-green-500 h-full" style={{ width: '50%' }} title="Low Maturity"></div><div className="bg-amber-500 h-full" style={{ width: '30%' }} title="Medium Maturity"></div><div className="bg-red-500 h-full" style={{ width: '20%' }} title="High Maturity"></div></div><div className="relative w-full h-2 mt-1"><div className="absolute top-0 transform -translate-x-1/2" style={{ left: `${totalMaturityScore}%` }}><div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-black"></div></div></div><div className="flex justify-between text-xs text-gray-400 mt-1"><span>Initial</span><span>Optimized</span></div></div></Card>
      </div>
      <Card><h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2"><IconActivity size={20} /> Detailed Maturity Breakdown</h3><div className="overflow-x-auto"><table className="w-full text-left border-collapse"><thead className="bg-gray-100 text-gray-600 uppercase font-bold text-xs"><tr><th className="px-4 py-3 rounded-tl-lg text-left w-1/3">Criterion (Hierarchy)</th><th className="px-4 py-3 text-center">Impact (Weight)</th><th className="px-4 py-3 text-center w-1/3">Maturity Score (Weighted)</th><th className="px-4 py-3 text-center">Raw Input</th></tr></thead><tbody className="divide-y divide-gray-100">{renderMaturityRow(hierarchy, 0, totalMaturityScore)}</tbody></table></div></Card>
    </div>
  );
};

// ... GoogleDriveManager ...
const GoogleDriveManager = ({ isLoggedIn, user, onLogin, onLogout, onSaveFile, onLoadFile, children }) => {
  const [isGapiLoaded, setIsGapiLoaded] = useState(false); const [isGisLoaded, setIsGisLoaded] = useState(false); const tokenClient = useRef(null);
  useEffect(() => {
    const script1 = document.createElement('script'); script1.src = "https://apis.google.com/js/api.js"; script1.async = true; script1.defer = true; script1.onload = () => setIsGapiLoaded(true); document.body.appendChild(script1);
    const script2 = document.createElement('script'); script2.src = "https://accounts.google.com/gsi/client"; script2.async = true; script2.defer = true; script2.onload = () => setIsGisLoaded(true); document.body.appendChild(script2);
    return () => { document.body.removeChild(script1); document.body.removeChild(script2); }
  }, []);

  const handleLogin = () => {
    if (!isGisLoaded) return;
    tokenClient.current = window.google.accounts.oauth2.initTokenClient({ client_id: GOOGLE_CLIENT_ID, scope: SCOPES, callback: async (response) => { if (response.error) { console.error(response); return; } try { const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: `Bearer ${response.access_token}` } }); const profile = await res.json(); onLogin({ ...profile, accessToken: response.access_token }); } catch (err) { console.error(err); } }, });
    tokenClient.current.requestAccessToken();
  };

  const handleDriveSave = async (fileName, content) => {
    if (!user?.accessToken) return;
    const accessToken = user.accessToken;
    try {
      const q = "mimeType='application/vnd.google-apps.folder' and name='DecideAHPp' and trashed=false"; const res = await fetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}`, { headers: { Authorization: `Bearer ${accessToken}` } }); const data = await res.json();
      let folderId; if (data.files && data.files.length > 0) { folderId = data.files[0].id; } else { const meta = { name: 'DecideAHPp', mimeType: 'application/vnd.google-apps.folder' }; const createRes = await fetch('https://www.googleapis.com/drive/v3/files', { method: 'POST', headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' }, body: JSON.stringify(meta) }); const folderData = await createRes.json(); folderId = folderData.id; }
      const fileMetadata = { name: fileName, parents: [folderId] }; const media = { mimeType: 'application/json', body: content };
      const form = new FormData(); form.append('metadata', new Blob([JSON.stringify(fileMetadata)], { type: 'application/json' })); form.append('file', new Blob([JSON.stringify(content)], { type: 'application/json' }));
      await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', { method: 'POST', headers: { Authorization: `Bearer ${accessToken}` }, body: form });
      alert("Saved to Google Drive in 'DecideAHPp' folder!");
    } catch (err) { console.error("Drive Save Error", err); alert("Failed to save to Drive"); }
  };

  const handleDriveLoad = () => {
    if (!isGapiLoaded || !user?.accessToken) return;
    const pickerCallback = async (data) => { if (data.action === window.google.picker.Action.PICKED) { const fileId = data.docs[0].id; const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, { headers: { Authorization: `Bearer ${user.accessToken}` } }); const json = await res.json(); onLoadFile(json); } };
    window.gapi.load('picker', () => { const picker = new window.google.picker.PickerBuilder().addView(window.google.picker.ViewId.DOCS).setOAuthToken(user.accessToken).setDeveloperKey(GOOGLE_API_KEY).setCallback(pickerCallback).build(); picker.setVisible(true); });
  };
  return children({ isReady: isGisLoaded && isGapiLoaded, login: handleLogin, saveToDrive: handleDriveSave, loadFromDrive: handleDriveLoad });
};

// ... Main AHPApp Component ...
export default function AHPApp() {
  const [step, setStep] = useState('intro');
  const [projectTitle, setProjectTitle] = useState("My Project");
  const [workflowType, setWorkflowType] = useState('ahp-standard');
  const [isSuggestionMode, setIsSuggestionMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [googleUser, setGoogleUser] = useState(null);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);

  // Data Models
  const [hierarchy, setHierarchy] = useState({ id: 'root', name: 'Main Goal', type: 'pairwise', children: [] });
  const [criteriaComparisons, setCriteriaComparisons] = useState({});
  const [criteriaSuggestions, setCriteriaSuggestions] = useState({});
  const [alternatives, setAlternatives] = useState([]);
  const [altComparisons, setAltComparisons] = useState({});
  const [altDirectValues, setAltDirectValues] = useState({});
  const [altSuggestions, setAltSuggestions] = useState({});
  const [assessmentData, setAssessmentData] = useState({});

  const { itemsWithWeights, globalCR } = useMemo(() => calculateGlobalWeights(hierarchy, criteriaComparisons), [hierarchy, criteriaComparisons]);

  const handleResetClick = () => setIsResetModalOpen(true);
  const confirmReset = () => { setStep('intro'); setProjectTitle("My Project"); setHierarchy({ id: 'root', name: 'Main Goal', type: 'pairwise', children: [] }); setCriteriaComparisons({}); setCriteriaSuggestions({}); setAlternatives([]); setAltComparisons({}); setAltDirectValues({}); setAltSuggestions({}); setAssessmentData({}); setIsSuggestionMode(false); setIsResetModalOpen(false); };
  const addNode = (parentId, newType = 'pairwise') => { const isSlider = newType === 'answer-slider'; const isChoice = newType === 'answer-choice'; const newNode = { id: Math.random().toString(36).substr(2, 9), name: isSlider ? 'Slider Scale' : (isChoice ? 'Option' : 'New Criteria'), type: newType, children: [] }; if (isChoice) newNode.score = 0; const updateTree = (node) => { if (node.id === parentId) return { ...node, children: [...node.children, newNode] }; return { ...node, children: node.children.map(updateTree) }; }; setHierarchy(updateTree(hierarchy)); };
  const removeNode = (nodeId) => { const removeFromTree = (node) => ({ ...node, children: node.children.filter(c => c.id !== nodeId).map(removeFromTree) }); setHierarchy(removeFromTree(hierarchy)); };
  const updateNode = (nodeId, updates) => { const updateTree = (node) => { if (node.id === nodeId) return { ...node, ...updates }; return { ...node, children: node.children.map(updateTree) }; }; setHierarchy(updateTree(hierarchy)); };
  const getProjectData = () => ({ projectTitle, workflowType, hierarchy, criteriaComparisons, criteriaSuggestions, alternatives, altComparisons, altDirectValues, altSuggestions, assessmentData, timestamp: new Date().toISOString() });
  const handleImportFile = (fileData) => { try { setProjectTitle(fileData.projectTitle || "Untitled"); setHierarchy(fileData.hierarchy); setCriteriaComparisons(fileData.criteriaComparisons); setCriteriaSuggestions(fileData.criteriaSuggestions || {}); if (fileData.workflowType) setWorkflowType(fileData.workflowType); else setWorkflowType(fileData.assessmentData ? 'maturity-assessment' : 'ahp-standard'); setAlternatives(fileData.alternatives || []); setAltComparisons(fileData.altComparisons || {}); setAltDirectValues(fileData.altDirectValues || {}); setAltSuggestions(fileData.altSuggestions || {}); setAssessmentData(fileData.assessmentData || {}); setStep('structure'); } catch (err) { alert("Invalid File Data"); } };
  const handleLocalImport = (e) => { const file = e.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = (evt) => handleImportFile(JSON.parse(evt.target.result)); reader.readAsText(file); };
  const handleLocalExport = () => { const data = getProjectData(); const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `${projectTitle.replace(/\s+/g, '_')}_${workflowType}.json`; a.click(); setIsSaveModalOpen(false); };

  // Calculate Final Scores (Internal Function to close over state)
  const calculateFinalScores = () => {
    const leafCriteria = getLeafCriteria(hierarchy);
    const scores = alternatives.map(alt => ({ ...alt, score: 0, details: {} }));

    leafCriteria.forEach(crit => {
      const criteriaGlobalWeight = itemsWithWeights[crit.id]?.globalWeight || 0;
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
        if (altObj) {
          altObj.score += contribution;
          altObj.details[crit.id] = { rawWeight: weights[idx], contribution: contribution };
        }
      });
    });
    return { scores: scores.sort((a, b) => b.score - a.score), globalCR, itemsWithWeights, leafCriteria };
  };

  // Render Functions
  const renderIntro = () => (
    <div className="flex flex-col items-center justify-center h-full space-y-8 p-10 text-center">
      <div className="bg-blue-100 p-6 rounded-full"><IconLayers size={64} className="text-blue-600" /></div>
      <h1 className="text-4xl font-extrabold text-gray-800">Advanced Decision Suite</h1>
      <p className="max-w-xl text-gray-600">Select a workflow to begin. Structure your problem, weight criteria using pairwise comparison, and then either score alternatives or assess risk status.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mt-4">
        <button onClick={() => { setWorkflowType('ahp-standard'); setStep('structure'); }} className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all group text-left"><div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors"><IconTarget size={24} className="text-blue-600" /></div><h3 className="font-bold text-lg text-gray-800 mb-2">Decision Matrix (AHP)</h3><p className="text-sm text-gray-500">Compare multiple alternatives against weighted criteria to find the best option.</p></button>
        <button onClick={() => { setWorkflowType('maturity-assessment'); setStep('structure'); }} className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-red-500 hover:shadow-lg transition-all group text-left"><div className="bg-red-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-100 transition-colors"><IconActivity size={24} className="text-red-600" /></div><h3 className="font-bold text-lg text-gray-800 mb-2">Maturity Assessment Dashboard</h3><p className="text-sm text-gray-500">Define Assessment Criteria, weight their impact, and assess current risk levels.</p></button>
      </div>
      <label className="cursor-pointer flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors mt-4"><IconUpload size={16} /> Load Existing Project from JSON<input type="file" accept=".json" onChange={handleLocalImport} className="hidden" /></label>
    </div>
  );

  const renderStructure = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4"><div><h2 className="text-2xl font-bold text-gray-800">Define {workflowType === 'maturity-assessment' ? 'Assessment Structure' : 'Criteria Hierarchy'}</h2><p className="text-gray-500">Break down your {workflowType === 'maturity-assessment' ? 'risks' : 'decision'} into a hierarchy. Use '+' to add sub-criteria.</p></div><div className="flex gap-2"><input value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} className="border rounded px-3 py-2 font-medium" placeholder="Project Title" /><Button onClick={() => setStep('criteria-compare')} disabled={hierarchy.children.length < 2}>Next: Weight Criteria <IconChevronRight size={16} /></Button></div></div>
      <div className="bg-gray-50 p-8 rounded-xl border border-dashed border-gray-300 min-h-[400px]"><CriteriaNode node={hierarchy} onAdd={addNode} onRemove={removeNode} onUpdate={updateNode} workflowType={workflowType} /></div>
    </div>
  );

  const renderAlternatives = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center border-b pb-4"><div><h2 className="text-2xl font-bold text-gray-800">Define Alternatives</h2><p className="text-gray-500">List the options you are choosing between (e.g., Vendor A, Vendor B).</p></div><Button onClick={() => setStep('alt-compare')} disabled={alternatives.length < 2}>Next: Score Alternatives <IconChevronRight size={16} /></Button></div>
      <Card className="min-h-[300px]">
        <div className="flex gap-2 mb-6"><input id="newAlt" className="flex-1 border p-2 rounded outline-blue-500" placeholder="Enter Alternative Name..." onKeyDown={(e) => { if (e.key === 'Enter') { const val = e.target.value.trim(); if (val) { setAlternatives([...alternatives, { id: Math.random().toString(36).substr(2), name: val }]); e.target.value = ""; } } }} /><Button onClick={() => { const el = document.getElementById('newAlt'); const val = el.value.trim(); if (val) { setAlternatives([...alternatives, { id: Math.random().toString(36).substr(2), name: val }]); el.value = ""; } }}>Add</Button></div>
        <div className="grid gap-3">{alternatives.map((alt, idx) => <div key={alt.id} className="flex justify-between items-center p-3 bg-gray-50 rounded border group"><span className="font-medium flex items-center gap-3"><span className="bg-blue-100 text-blue-700 w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold">{idx + 1}</span>{alt.name}</span><button onClick={() => setAlternatives(alternatives.filter(a => a.id !== alt.id))} className="text-red-300 hover:text-red-500"><IconTrash2 size={18} /></button></div>)}{alternatives.length === 0 && <div className="text-center text-gray-400 py-10">No alternatives added yet.</div>}</div>
      </Card>
    </div>
  );

  // Recursive Helper for Breakdown Table
  const renderBreakdownRow = (node, depth, itemsWithWeights, scores) => {
    const data = itemsWithWeights[node.id]; if (!data) return null;
    const isLeaf = !node.children || node.children.length === 0;
    const paddingLeft = `${depth * 20 + 10}px`;
    let maxVal = -1; let minVal = 999;
    if (isLeaf) { scores.forEach(s => { const val = s.details[node.id]?.rawWeight || 0; if (val > maxVal) maxVal = val; if (val < minVal) minVal = val; }); }

    return (
      <React.Fragment key={node.id}>
        <tr className="hover:bg-gray-50 border-b border-gray-100">
          <td className="py-2 text-left font-medium text-gray-700" style={{ paddingLeft }}><div className="relative group inline-block" title={data.description || ""}>{isLeaf ? <span className={`flex items-center gap-2 ${data.description ? 'cursor-help border-b border-dotted border-gray-400' : ''}`}><div className={`w-2 h-2 rounded-full ${node.type === 'cost' ? 'bg-green-400' : node.type === 'capacity' ? 'bg-blue-400' : 'bg-gray-400'}`}></div>{node.name}{node.type === 'cost' && <span className="text-[10px] bg-green-100 text-green-700 px-1 rounded ml-1">COST</span>}{node.type === 'capacity' && <span className="text-[10px] bg-blue-100 text-blue-700 px-1 rounded ml-1">CAP</span>}</span> : <span className={`font-bold text-gray-800 ${data.description ? 'cursor-help border-b border-dotted border-gray-400' : ''}`}>{node.name}</span>}{data.description && <div className="absolute left-0 bottom-full mb-2 w-64 p-2 bg-gray-800 text-white text-xs rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">{data.description}<div className="absolute top-full left-4 border-4 border-transparent border-t-gray-800"></div></div>}</div></td>
          <td className="py-2 text-center text-gray-600">{(data.localWeight * 100).toFixed(2)}%</td>
          <td className="py-2 text-center font-bold text-blue-700">{(data.globalWeight * 100).toFixed(2)}%</td>
          {scores.map(s => { let valDisplay = "-"; let cellClass = "py-2 text-center text-gray-500 text-sm"; if (isLeaf) { const rawWeight = s.details[node.id]?.rawWeight || 0; valDisplay = `${(rawWeight * 100).toFixed(1)}%`; if (Math.abs(rawWeight - maxVal) < 0.0001 && maxVal !== minVal) { cellClass += " bg-green-50 text-green-700 font-bold"; } else if (Math.abs(rawWeight - minVal) < 0.0001 && maxVal !== minVal) { cellClass += " bg-red-50 text-red-700"; } } return <td key={s.id} className={cellClass}>{valDisplay}</td> })}
        </tr>
        {node.children && node.children.map(child => renderBreakdownRow(child, depth + 1, itemsWithWeights, scores))}
      </React.Fragment>
    );
  };

  // Reusing renderCriteriaResultRow from earlier definitions, but needs to be accessible here
  const renderCriteriaResultRow = (node, depth, itemsWithWeights) => {
    const data = itemsWithWeights[node.id]; if (!data) return null;
    const isLeaf = !node.children || node.children.length === 0;
    const paddingLeft = `${depth * 20 + 10}px`;
    return (
      <React.Fragment key={node.id}>
        <tr className="hover:bg-gray-50 border-b border-gray-100">
          <td className="py-2 text-left font-medium text-gray-700" style={{ paddingLeft }}><div className="relative group inline-block" title={data.description || ""}>{isLeaf ? <span className={`flex items-center gap-2 ${data.description ? 'cursor-help border-b border-dotted border-gray-400' : ''}`}><div className="w-2 h-2 rounded-full bg-blue-400"></div>{node.name}</span> : <span className={`font-bold text-gray-800 ${data.description ? 'cursor-help border-b border-dotted border-gray-400' : ''}`}>{node.name}</span>}{data.description && <div className="absolute left-0 bottom-full mb-2 w-64 p-2 bg-gray-800 text-white text-xs rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">{data.description}<div className="absolute top-full left-4 border-4 border-transparent border-t-gray-800"></div></div>}</div></td>
          <td className="py-2 text-center text-gray-600">{(data.localWeight * 100).toFixed(2)}%</td>
          <td className="py-2 text-center font-bold text-blue-700">{(data.globalWeight * 100).toFixed(2)}%</td>
        </tr>
        {node.children && node.children.map(child => renderCriteriaResultRow(child, depth + 1, itemsWithWeights))}
      </React.Fragment>
    );
  };

  const renderResults = () => {
    const { scores, globalCR, itemsWithWeights, leafCriteria } = calculateFinalScores(); // Helper call
    const dataForChart = scores.map(s => ({ name: s.name, score: parseFloat((s.score * 100).toFixed(1)), raw: s.score }));

    if (dataForChart.length === 0) return <div className="space-y-8"><div className="flex justify-between items-center border-b pb-4"><h2 className="text-3xl font-bold text-gray-800">Decision Matrix Results</h2><Button onClick={() => setStep('intro')}><IconRefreshCw size={16} /> Restart</Button></div><div className="text-center p-10 text-gray-500">No alternatives scored yet.</div></div>;

    return (
      <div className="space-y-8">
        <div className="flex justify-between items-center border-b pb-4"><div><h2 className="text-3xl font-bold text-gray-800">Decision Matrix Results</h2><p className="text-gray-500">Based on {alternatives.length} alternatives and the weighted criteria hierarchy.</p></div><div className="flex gap-2"><Button variant="outline" onClick={handleLocalExport}><IconSave size={16} /> Save to JSON</Button><Button onClick={() => setStep('intro')}><IconRefreshCw size={16} /> Restart</Button></div></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-white border-blue-100"><div className="text-gray-500 text-sm font-bold uppercase">Winning Option</div><div className="text-2xl font-bold text-blue-700 mt-1">{scores[0].name}</div><div className="text-sm text-blue-600">{(scores[0].score * 100).toFixed(2)}% Preference</div></Card>
          <Card className={`bg-gradient-to-br border ${globalCR <= 0.1 ? 'from-green-50 to-white border-green-100' : 'from-red-50 to-white border-red-100'}`}><div className="text-gray-500 text-sm font-bold uppercase">Global Consistency (CR)</div><div className={`text-2xl font-bold mt-1 ${globalCR <= 0.1 ? 'text-green-700' : 'text-red-700'}`}>{globalCR.toFixed(4)}</div><div className="text-sm text-gray-500">{globalCR <= 0.1 ? "Your judgments are consistent." : "High inconsistency detected."}</div></Card>
          <Card className="bg-gray-50"><div className="text-gray-500 text-sm font-bold uppercase">Project</div><div className="text-lg font-bold text-gray-700 mt-1 truncate">{projectTitle}</div><div className="text-sm text-gray-400">{new Date().toLocaleDateString()}</div></Card>
        </div>
        <Card className="h-[400px]"><h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2"><IconBarChart size={20} /> Final Ranking</h3><SimpleBarChart data={dataForChart} /></Card>
        <Card><h3 className="font-bold text-gray-700 mb-4">Detailed Breakdown</h3><div className="overflow-x-auto"><table className="w-full text-sm text-left border-collapse"><thead className="bg-gray-100 text-gray-600 uppercase font-bold text-xs"><tr><th className="px-4 py-3 rounded-tl-lg text-left w-1/3">Criterion Hierarchy</th><th className="px-4 py-3 text-center">Local Weight</th><th className="px-4 py-3 text-center">Global Weight</th>{scores.map(s => <th key={s.id} className="px-4 py-3 text-center">{s.name}</th>)}</tr></thead><tbody className="divide-y divide-gray-100">{hierarchy.children.map(child => renderBreakdownRow(child, 0, itemsWithWeights, scores))}</tbody></table></div></Card>
      </div>
    );
  };

  // Sidebar (Pass props explicitly)
  const Sidebar = ({ setStep, activeStep, projectTitle, setProjectTitle, workflowType }) => {
    const stepsAHP = [{ id: 'intro', label: 'Overview', icon: <IconLayers size={18} /> }, { id: 'structure', label: 'Structure', icon: <IconLayers size={18} /> }, { id: 'criteria-compare', label: 'Criteria Weights', icon: <IconScale size={18} /> }, { id: 'criteria-results', label: 'Criteria Results', icon: <IconFileText size={18} /> }, { id: 'alternatives', label: 'Alternatives', icon: <IconUsers size={18} /> }, { id: 'alt-compare', label: 'Score Alternatives', icon: <IconTarget size={18} /> }, { id: 'results', label: 'Results', icon: <IconBarChart size={18} /> }];
    const stepsRisk = [{ id: 'intro', label: 'Overview', icon: <IconLayers size={18} /> }, { id: 'structure', label: 'Assessment Structure', icon: <IconLayers size={18} /> }, { id: 'criteria-compare', label: 'Weight Impact', icon: <IconScale size={18} /> }, { id: 'criteria-results', label: 'Impact Results', icon: <IconFileText size={18} /> }, { id: 'risk-input', label: 'Answer Questions', icon: <IconCheckCircle size={18} /> }, { id: 'results', label: 'Maturity Dashboard', icon: <IconActivity size={18} /> }];
    const activeSteps = workflowType === 'maturity-assessment' ? stepsRisk : stepsAHP;
    return (
      <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
        <div className="h-full flex flex-col"><div className="h-16 flex items-center px-6 border-b border-gray-200"><div className="flex items-center gap-2 font-bold text-xl text-blue-900"><IconLayers className="text-blue-600" /><span className="truncate">Decision Suite</span></div></div><div className="p-4"><div className="text-xs font-bold text-gray-400 uppercase mb-2">Current Project</div><input value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} className="w-full border rounded px-3 py-2 text-sm font-medium mb-6" placeholder="Project Title" /><nav className="space-y-1">{activeSteps.map((s) => <button key={s.id} onClick={() => { setStep(s.id); setIsMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeStep === s.id ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>{s.icon}{s.label}</button>)}</nav></div><div className="mt-auto p-4 border-t border-gray-200"><div className="text-xs text-gray-400 text-center">Mode: {workflowType === 'maturity-assessment' ? 'Maturity Dashboard' : 'Decision Matrix'}</div></div></div>
      </aside>
    );
  };

  return (
    <GoogleDriveManager isLoggedIn={!!googleUser} user={googleUser} onLogin={setGoogleUser} onLogout={() => setGoogleUser(null)} onLoadFile={handleImportFile} onSaveFile={(name, data) => { }}>
      {({ isReady, login, saveToDrive, loadFromDrive }) => (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
          {isMobileMenuOpen && <div className="fixed inset-0 z-20 bg-black/50 md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>}
          <ConfirmationModal isOpen={isResetModalOpen} title="Reset Project?" message="Are you sure? Unsaved data will be lost." onConfirm={confirmReset} onCancel={() => setIsResetModalOpen(false)} />
          <SaveMethodModal isOpen={isSaveModalOpen} onLocal={handleLocalExport} onDrive={() => { saveToDrive(`${projectTitle}_${workflowType}.json`, getProjectData()); setIsSaveModalOpen(false); }} onCancel={() => setIsSaveModalOpen(false)} />
          <Sidebar setStep={setStep} activeStep={step} projectTitle={projectTitle} setProjectTitle={setProjectTitle} workflowType={workflowType} />
          <div className="flex-1 flex flex-col h-screen overflow-hidden">
            <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0 z-10">
              <div className="flex items-center gap-3"><button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 hover:bg-gray-100 rounded"><IconMenu size={20} /></button><h1 className="text-lg font-bold text-gray-800 md:hidden truncate">{projectTitle}</h1>{isReady && <div className="hidden md:flex items-center gap-2 ml-4">{googleUser ? <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full text-xs text-blue-700 font-medium"><img src={googleUser.picture} alt="Profile" className="w-5 h-5 rounded-full" />{googleUser.name}</div> : <button onClick={login} className="flex items-center gap-2 text-xs font-medium text-gray-600 hover:text-blue-600 transition-colors"><IconGoogle size={16} /> Sign in with Google</button>}</div>}</div>
              <div className="flex items-center gap-2"><button onClick={() => setIsSuggestionMode(!isSuggestionMode)} className={`px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold border ${isSuggestionMode ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-white border-gray-200 text-gray-600'}`}><IconMessageSquarePlus size={16} /> {isSuggestionMode ? "Suggestion" : "Edit"}</button><div className="h-6 w-px bg-gray-200 mx-2"></div><button onClick={handleResetClick} className="p-2 hover:bg-gray-100 rounded text-gray-500 hover:text-red-600"><IconRefreshCw size={18} /></button>{googleUser ? <button onClick={loadFromDrive} className="p-2 hover:bg-blue-50 rounded text-blue-600" title="Load from Drive"><IconCloud size={18} /></button> : <label className="cursor-pointer p-2 hover:bg-gray-100 rounded text-gray-500 hover:text-blue-600" title="Import JSON"><IconUpload size={18} /><input type="file" accept=".json" onChange={handleLocalImport} className="hidden" /></label>}<button onClick={() => googleUser ? setIsSaveModalOpen(true) : handleLocalExport()} className="p-2 hover:bg-gray-100 rounded text-gray-500 hover:text-blue-600" title="Save Project"><IconSave size={18} /></button></div>
            </header>
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
              <div className="max-w-5xl mx-auto">
                {step === 'intro' && renderIntro()}
                {step === 'structure' && renderStructure()}
                {step === 'criteria-compare' && <CriteriaComparisonStep hierarchy={hierarchy} comparisons={criteriaComparisons} setComparisons={setCriteriaComparisons} suggestions={criteriaSuggestions} setSuggestions={setCriteriaSuggestions} isSuggestionMode={isSuggestionMode} onDone={() => setStep('criteria-results')} />}
                {step === 'criteria-results' && <CriteriaResultsStep hierarchy={hierarchy} itemsWithWeights={itemsWithWeights} globalCR={globalCR} onProceed={() => setStep(workflowType === 'maturity-assessment' ? 'risk-input' : 'alternatives')} renderRow={renderCriteriaResultRow} workflowType={workflowType} />}
                {step === 'alternatives' && renderAlternatives()}
                {step === 'alt-compare' && <AltComparisonStep hierarchy={hierarchy} alternatives={alternatives} comparisons={altComparisons} setComparisons={setAltComparisons} directValues={altDirectValues} setDirectValues={setAltDirectValues} suggestions={altSuggestions} setSuggestions={setAltSuggestions} isSuggestionMode={isSuggestionMode} onDone={() => setStep('results')} />}
                {step === 'risk-input' && <QuestionnaireStep hierarchy={hierarchy} itemsWithWeights={itemsWithWeights} assessmentData={assessmentData} setAssessmentData={setAssessmentData} onDone={() => setStep('results')} onBack={() => setStep('criteria-results')} />}
                {step === 'results' && workflowType === 'ahp-standard' && renderResults()}
                {step === 'results' && workflowType === 'maturity-assessment' && <RiskDashboard hierarchy={hierarchy} itemsWithWeights={itemsWithWeights} assessmentData={assessmentData} />}
              </div>
            </main>
            <img src="BLRMKR_GRC_NoBottom.png" alt="Watermark" className="fixed bottom-4 right-4 w-64 opacity-50 pointer-events-none z-[1] mix-blend-multiply" />
          </div>
        </div>
      )}
    </GoogleDriveManager>
  );
}