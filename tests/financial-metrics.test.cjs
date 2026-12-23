const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = name => JSON.parse(fs.readFileSync(path.join(__dirname,'..','workflows',name),'utf8'));
const lab = read('scenario-lab.json');
const form = read('market-entry-form.json');
const code = (workflow, node) => workflow.nodes.find(n => n.name === node).parameters.jsCode;
const scenarios = new Function(code(lab,'Synthetic market inputs'))();
const calculate = rows => new Function('$input',code(lab,'Calculate and assess'))({all:()=>rows}).map(x=>x.json);
const [premium,mid,budget,loss] = calculate(scenarios);
assert.equal(premium.projectedUnits,5000);
assert.equal(premium.projectedRevenue,125000000);
assert.equal(premium.annualProfit,45000000);
assert.equal(premium.breakEvenVolume,500);
assert.equal(premium.roi,450);
assert.equal(premium.halfMarketShareProfit,20000000);
assert.equal(mid.annualProfit,109500000);
assert.equal(mid.halfMarketShareProfit,53250000);
assert.ok(mid.riskFlags.includes('High competitive intensity'));
assert.equal(budget.annualProfit,198000000);
assert.equal(loss.annualProfit,-7000000);
assert.equal(loss.breakEvenVolume,null);
assert.equal(loss.investmentPaybackYears,null);
assert.equal(loss.halfMarketShareProfit,-4500000);
for (const patch of [{marketShare:101},{requiredInvestment:0},{marketShare:''},{marketSize:2.5}]) {
  assert.throws(()=>calculate([{json:{...scenarios[0].json,...patch}}]));
}
const formCalc = new Function('$input',code(form,'Calculate scenario'));
const {reportHtml,...formResult}=formCalc({first:()=>scenarios[0]})[0].json; assert.deepEqual(formResult,premium);assert.match(reportHtml,/Annual operating profit/);assert.match(reportHtml,/4,50,00,000/);
const labels = Object.fromEntries(form.nodes[0].parameters.formFields.values.map(f=>[f.fieldLabel,scenarios[0].json[f.fieldName]]));
const {reportHtml:labelReport,...labelResult}=formCalc({first:()=>({json:labels})})[0].json;assert.deepEqual(labelResult,premium);assert.equal(labelReport,reportHtml);
for (const workflow of [lab,form]) {
  assert.equal(workflow.active,false);
  assert.ok(workflow.nodes.every(n=>!n.credentials && /^n8n-nodes-base\.(code|manualTrigger|formTrigger|form)$/.test(n.type)));
}
console.log('PASS: exact workflow scripts, 4 scenarios, invalid inputs, matching form inputs, inactive credential-free workflows.');
console.table([premium,mid,budget,loss].map(({marketSegment,projectedUnits,annualProfit,roi,halfMarketShareProfit})=>({marketSegment,projectedUnits,annualProfit,roi,halfMarketShareProfit})));
