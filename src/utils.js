// src/utils.js
import { INDIA_STATE_DATA } from './constants';

export const calculateROI = (inputs) => {
  const stateData = INDIA_STATE_DATA[inputs.stateName] || INDIA_STATE_DATA["Delhi"];
  
  const sunHours = stateData.irradiance;
  const electricityRate = inputs.electricityRate || stateData.tariff;
  const panelEfficiency = 0.21; // Modern 2025 panels
  const performanceRatio = 0.82; // Improved inverter tech

  // 1. Consumption to System Size
  // Formula: (Monthly Bill / Rate) -> Monthly Units -> Daily Units -> Required kW
  const monthlyUnits = inputs.monthlyBill / electricityRate;
  const dailyTarget = monthlyUnits / 30;
  const rawSystemSize = dailyTarget / sunHours;
  
  // Round up to nearest 0.5kW for market realism
  let systemSize = Math.ceil(rawSystemSize * 2) / 2;
  
  // Roof constraint
  const maxPossible = inputs.roofArea / 10; // ~10m² per kW
  const isRoofLimited = maxPossible < systemSize;
  if (isRoofLimited) systemSize = maxPossible;

  // 2. Precise Subsidy Calculation (Central)
  let centralSubsidy = 0;
  if (systemSize <= 2) {
    centralSubsidy = systemSize * 30000;
  } else if (systemSize <= 3) {
    centralSubsidy = 60000 + ((systemSize - 2) * 18000);
  } else {
    centralSubsidy = 78000;
  }

  // 3. State Top-up Calculation
  let stateSubsidy = 0;
  if (stateData.stateSubsidy) {
    const rawStateSub = systemSize * stateData.stateSubsidy;
    stateSubsidy = stateData.stateSubsidyCap 
      ? Math.min(rawStateSub, stateData.stateSubsidyCap)
      : rawStateSub;
  }

  const totalSubsidy = centralSubsidy + stateSubsidy;
  
  // Cost Benchmarks 2025 (Economy of scale)
  let costPerKw = 55000;
  if (systemSize > 3) costPerKw = 52000;
  if (systemSize > 6) costPerKw = 48000;
  
  const totalCost = systemSize * costPerKw;
  const netCost = totalCost - totalSubsidy;

  // 4. ROI Projections
  const dailyGen = systemSize * sunHours * performanceRatio;
  const annualGen = dailyGen * 365;
  const firstYearSavings = annualGen * electricityRate;
  
  // Payback Calculation
  const simplePaybackYears = netCost / firstYearSavings;

  return {
    state: inputs.stateName,
    systemSize: systemSize.toFixed(1),
    isRoofLimited,
    totalCost,
    centralSubsidy,
    stateSubsidy,
    netCost: Math.max(0, netCost), // Cannot be negative
    monthlyUnits: Math.round(monthlyUnits),
    annualGeneration: Math.round(annualGen),
    firstYearSavings: Math.round(firstYearSavings),
    paybackPeriod: simplePaybackYears.toFixed(1),
    co2: Math.round(annualGen * 0.72) // 0.72 kg/kWh India Grid
  };
};