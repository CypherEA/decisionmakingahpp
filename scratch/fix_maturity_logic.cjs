const fs = require('fs');
const path = 'c:/TestDev/DecisionMakingAHPp/decisionmakingahpp/src/App.jsx';
let content = fs.readFileSync(path, 'utf8');

const replacements = [
  {from: /calculateRiskExposure/g, to: 'calculateMaturityScore'},
  {from: /const isKPI = node.kpiType === 'kpi'; return isKPI \? \(100 - rawScore\) : rawScore;/g, to: 'return rawScore;'},
  {from: /childRiskScore/g, to: 'childMaturityScore'},
  {from: /renderRiskRow/g, to: 'renderMaturityRow'},
  {from: /totalRiskScore/g, to: 'totalMaturityScore'},
  {from: /Overall Risk Level/g, to: 'Overall Maturity Level'},
  {from: /Safe<\/span><span>Critical/g, to: 'Initial</span><span>Optimized'},
  {from: /Detailed Risk Breakdown/g, to: 'Detailed Maturity Breakdown'},
  {from: /let scoreLabel = "";\n    if \(isLeaf\) \{ const rawInput = assessmentData\[node\.id\]\?\.score \|\| 0; const isKPI = node\.kpiType === 'kpi'; displayScore = rawInput\.toFixed\(0\); scoreLabel = isKPI \? "\(KPI\)" : "\(KRI\)"; \}/g, to: 'let scoreLabel = "";\n    if (isLeaf) { const rawInput = assessmentData[node.id]?.score || 0; displayScore = rawInput.toFixed(0); }'}
];

replacements.forEach(r => {
  content = content.replace(r.from, r.to);
});

fs.writeFileSync(path, content, 'utf8');
console.log('Fixing complete.');
