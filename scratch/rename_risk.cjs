const fs = require('fs');
const path = 'c:/TestDev/DecisionMakingAHPp/decisionmakingahpp/src/App.jsx';
let content = fs.readFileSync(path, 'utf8');

const replacements = [
  {from: /risk-dashboard/g, to: 'maturity-assessment'},
  {from: /Risk Management Dashboard/g, to: 'Maturity Assessment Dashboard'},
  {from: /Risk Structure/g, to: 'Assessment Structure'},
  {from: /\bisRisk\b/g, to: 'isMaturity'},
  {from: /RiskSunburstChart/g, to: 'MaturitySunburstChart'},
  {from: /\briskData\b/g, to: 'assessmentData'},
  {from: /\bsetRiskData\b/g, to: 'setAssessmentData'},
  {from: /RiskStatusInputStep/g, to: 'QuestionnaireStep'},
  {from: /Assess Risks\?/g, to: 'Answer Questionnaire?'},
  {from: /Key Risk Indicators \(KRIs\)/g, to: 'Assessment Criteria'},
  {from: /Key Risk Indicator/g, to: 'Assessment Criterion'},
  {from: /Risk Dashboard/g, to: 'Maturity Dashboard'},
  {from: /Risk Factor/g, to: 'Criterion'},
  {from: /Risk Exposure/g, to: 'Maturity Score'},
  {from: /Risk Impact/g, to: 'Weight Impact'},
  {from: /Assess Status/g, to: 'Answer Questions'},
  {from: /riskType/g, to: 'kpiType'},
  {from: /kri/g, to: 'kri_unused'},
  {from: /Risk Assessment/g, to: 'Maturity Questionnaire'},
  {from: /Evaluate your risk exposure/g, to: 'Provide maturity inputs to evaluate your score'},
  {from: /Risk Distribution/g, to: 'Score Distribution'},
  {from: /Low Risk Zone/g, to: 'Low Maturity'},
  {from: /Medium Risk Zone/g, to: 'Medium Maturity'},
  {from: /High Risk Zone/g, to: 'High Maturity'}
];

replacements.forEach(r => {
  content = content.replace(r.from, r.to);
});

fs.writeFileSync(path, content, 'utf8');
console.log('Renaming complete.');
