// src/App.jsx
import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Sun, IndianRupee, MapPin, CheckCircle2, AlertTriangle, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { INDIA_STATE_DATA, PM_SURYA_GHAR_SCHEME } from './constants';
import { calculateROI } from './utils';

// --- Components ---

// 1. Bug-Free Input Component
const NumberInput = ({ label, value, onChange, prefix, suffix, hint }) => {
  const handleChange = (e) => {
    const val = e.target.value;
    // Allow empty string to let user delete everything, otherwise parse
    if (val === '') {
      onChange('');
    } else {
      onChange(parseFloat(val));
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-slate-700 mb-2">{label}</label>
      <div className="relative group">
        {prefix && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium group-focus-within:text-blue-600 transition-colors">
            {prefix}
          </div>
        )}
        <input
          type="number"
          className={`w-full bg-white border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-medium text-slate-900 ${prefix ? 'pl-9' : ''} ${suffix ? 'pr-12' : ''}`}
          placeholder="0"
          value={value}
          onChange={handleChange}
          onWheel={(e) => e.target.blur()} // Prevent accidental scroll changes
        />
        {suffix && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-medium">
            {suffix}
          </div>
        )}
      </div>
      {hint && <p className="text-xs text-slate-500 mt-2 ml-1">{hint}</p>}
    </div>
  );
};

// 2. Result Card Component
const ResultCard = ({ title, value, sub, highlight = false, icon: Icon }) => (
  <div className={`p-5 rounded-2xl border ${highlight ? 'bg-blue-600 border-blue-600 text-white' : 'bg-white border-slate-100 shadow-sm'}`}>
    <div className="flex justify-between items-start mb-2">
      <p className={`text-sm font-medium ${highlight ? 'text-blue-100' : 'text-slate-500'}`}>{title}</p>
      {Icon && <Icon className={`h-5 w-5 ${highlight ? 'text-blue-200' : 'text-blue-600'}`} />}
    </div>
    <div className="flex items-baseline gap-1">
      <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
    </div>
    {sub && <p className={`text-xs mt-1 ${highlight ? 'text-blue-200' : 'text-slate-400'}`}>{sub}</p>}
  </div>
);

// --- Main App ---

const App = () => {
  const [step, setStep] = useState(1);
  const [inputs, setInputs] = useState({
    stateName: 'Delhi',
    monthlyBill: 3500,
    roofArea: 450, // sq ft (more common in India than sq m)
    electricityRate: 0, // 0 means use default
  });
  const [result, setResult] = useState(null);

  useEffect(() => {
    // Live calculation for Step 3
    if (step === 3) {
      // Convert sq ft to sq m for calculation: 1 sq m = 10.764 sq ft
      const roofInSqM = inputs.roofArea / 10.764;
      const data = calculateROI({ ...inputs, roofArea: roofInSqM });
      setResult(data);
    }
  }, [step, inputs]);

  const handleNext = () => setStep(s => Math.min(s + 1, 3));
  const handleBack = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100">
      
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 p-1.5 rounded-lg">
              <Sun className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-slate-800 text-lg">SolarWizard<span className="text-orange-500">.AI</span></span>
          </div>
          <div className="flex gap-2 text-sm font-medium text-slate-500">
            <span className={step >= 1 ? "text-blue-600" : ""}>1. Location</span>
            <span>/</span>
            <span className={step >= 2 ? "text-blue-600" : ""}>2. Usage</span>
            <span>/</span>
            <span className={step >= 3 ? "text-blue-600" : ""}>3. Report</span>
          </div>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-6 py-10">
        
        {/* STEP 1: LOCATION */}
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Where is your property?</h1>
            <p className="text-slate-500 mb-8 text-lg">Solar potential varies massively by latitude. We use satellite data to check your specific sun hours.</p>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-3">Select State / Union Territory</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600 h-5 w-5" />
                <select 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl appearance-none outline-none focus:ring-2 focus:ring-blue-500 text-lg font-medium text-slate-900 cursor-pointer"
                  value={inputs.stateName}
                  onChange={(e) => setInputs({...inputs, stateName: e.target.value})}
                >
                  {Object.keys(INDIA_STATE_DATA).sort().map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <ChevronRight className="rotate-90 h-5 w-5 text-slate-400" />
                </div>
              </div>
              
              {/* Contextual Info Box */}
              <div className="mt-6 bg-blue-50 p-4 rounded-xl flex gap-3 items-start border border-blue-100">
                <CheckCircle2 className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 text-sm">Solar Potential: {INDIA_STATE_DATA[inputs.stateName].irradiance} kWh/m²/day</h4>
                  <p className="text-blue-700 text-xs mt-1">
                    {inputs.stateName === 'Rajasthan' ? 'Excellent! One of the best regions in the world for solar.' : 
                     inputs.stateName === 'Kerala' ? 'Good potential, though monsoon months see lower generation.' :
                     'Moderate to High solar potential region.'}
                  </p>
                </div>
              </div>
            </div>
            
            <button onClick={handleNext} className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all">
              Next Step <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* STEP 2: USAGE */}
        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Analyze Consumption</h1>
            <p className="text-slate-500 mb-8 text-lg">We'll design a system that kills your bill, not one that's too big or too small.</p>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm mb-6 space-y-6">
              
              <NumberInput 
                label="Average Monthly Electricity Bill"
                value={inputs.monthlyBill}
                onChange={(val) => setInputs({...inputs, monthlyBill: val})}
                prefix="₹"
                hint="Tip: Take the average of summer and winter bills."
              />

              <NumberInput 
                label="Approx. Roof Area Available"
                value={inputs.roofArea}
                onChange={(val) => setInputs({...inputs, roofArea: val})}
                suffix="sq ft"
                hint="We need about 100 sq ft for every 1kW of panels."
              />

              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-slate-700">Tariff Rate</label>
                  <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-500">Auto-detected</span>
                </div>
                <div className="flex items-center gap-3">
                  <input 
                    type="number"
                    value={inputs.electricityRate || INDIA_STATE_DATA[inputs.stateName].tariff}
                    onChange={(e) => setInputs({...inputs, electricityRate: parseFloat(e.target.value)})}
                    className="w-24 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-center font-medium"
                  />
                  <span className="text-slate-500 text-sm">₹ / Unit (kWh)</span>
                </div>
              </div>

            </div>

            <div className="flex gap-4">
              <button onClick={handleBack} className="w-1/3 py-4 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl font-semibold transition-all">
                Back
              </button>
              <button onClick={handleNext} className="w-2/3 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all">
                Generate Report <Zap className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: PROFESSIONAL REPORT */}
        {step === 3 && result && (
          <div className="animate-in zoom-in-95 duration-500">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Solar Feasibility Report</h2>
              <button onClick={() => setStep(1)} className="text-sm text-blue-600 font-medium hover:underline">
                Start Over
              </button>
            </div>

            {/* Warning if Roof Limited */}
            {result.isRoofLimited && (
              <div className="mb-6 bg-amber-50 border border-amber-200 p-4 rounded-xl flex gap-3 text-amber-900 text-sm">
                <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
                <p>
                  <strong>Note:</strong> Your roof area limits the system size. To offset your full bill, you would need {((result.monthlyUnits * 30 / INDIA_STATE_DATA[inputs.stateName].irradiance) * 1.1).toFixed(1)}kW, but your roof supports max {result.systemSize}kW.
                </p>
              </div>
            )}

            {/* Key Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <ResultCard 
                title="System Size" 
                value={`${result.systemSize} kW`} 
                sub="Recommended" 
                icon={Sun}
              />
              <ResultCard 
                title="Net Cost" 
                value={`₹${(result.netCost/1000).toFixed(0)}k`} 
                sub="After Subsidy" 
                highlight 
                icon={IndianRupee}
              />
              <ResultCard 
                title="Monthly Saving" 
                value={`₹${(result.firstYearSavings/12).toLocaleString()}`} 
                sub="Est. Year 1" 
              />
              <ResultCard 
                title="Payback" 
                value={`${result.paybackPeriod} Yrs`} 
                sub="ROI Time" 
              />
            </div>

            {/* Financial Breakdown Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                <h3 className="font-semibold text-slate-800">Financial Breakdown</h3>
                <span className="text-xs font-medium bg-green-100 text-green-700 px-2 py-1 rounded-full">PM Surya Ghar Scheme Applied</span>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex justify-between text-slate-600">
                  <span>Gross System Cost</span>
                  <span>₹{result.totalCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Central Subsidy (MNRE)</span>
                  <span>- ₹{result.centralSubsidy.toLocaleString()}</span>
                </div>
                {result.stateSubsidy > 0 && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>State Top-up ({result.state})</span>
                    <span>- ₹{result.stateSubsidy.toLocaleString()}</span>
                  </div>
                )}
                <div className="h-px bg-slate-200 my-2"></div>
                <div className="flex justify-between text-slate-900 font-bold text-lg">
                  <span>Net Investment</span>
                  <span>₹{result.netCost.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Why This Matters (Professional Insights) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-2xl">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-400" />
                  Bank Account Impact
                </h3>
                <p className="text-slate-300 text-sm mb-4">
                  Over 25 years, this system will save you approximately:
                </p>
                <div className="text-3xl font-bold text-green-400 mb-1">
                  ₹{((result.firstYearSavings * 25) - result.netCost).toLocaleString()}
                </div>
                <p className="text-xs text-slate-400">Net profit after covering installation costs.</p>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-2xl">
                <h3 className="font-semibold text-slate-900 mb-4">Government Scheme Details</h3>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
                    Subsidy is capped at 3kW (₹78,000 max).
                  </li>
                  <li className="flex gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
                    Amount is credited directly to your bank account within 30-45 days.
                  </li>
                  <li className="flex gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
                    Requires net-meter installation by your local DISCOM.
                  </li>
                </ul>
              </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
};

export default App;