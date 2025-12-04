// src/constants.js

export const INDIA_STATE_DATA = {
  "Andaman and Nicobar Islands": { irradiance: 4.8, tariff: 6.5, stateSubsidy: 0 },
  "Andhra Pradesh": { irradiance: 5.0, tariff: 7.1, stateSubsidy: 0 },
  "Arunachal Pradesh": { irradiance: 3.8, tariff: 4.8, stateSubsidy: 0 },
  "Assam": { irradiance: 4.2, tariff: 7.2, stateSubsidy: 0 },
  "Bihar": { irradiance: 5.1, tariff: 6.8, stateSubsidy: 0 },
  "Chandigarh": { irradiance: 5.3, tariff: 5.5, stateSubsidy: 0 },
  "Chhattisgarh": { irradiance: 5.2, tariff: 6.2, stateSubsidy: 0 },
  "Dadra and Nagar Haveli": { irradiance: 5.4, tariff: 4.5, stateSubsidy: 0 },
  "Delhi": { 
    irradiance: 5.3, 
    tariff: 6.5, 
    stateSubsidy: 2000 // Delhi offers ₹2000/kW extra
  },
  "Goa": { irradiance: 5.4, tariff: 4.2, stateSubsidy: 0 },
  "Gujarat": { irradiance: 5.8, tariff: 5.9, stateSubsidy: 0 },
  "Haryana": { irradiance: 5.3, tariff: 6.7, stateSubsidy: 0 },
  "Himachal Pradesh": { irradiance: 4.5, tariff: 5.2, stateSubsidy: 0 },
  "Jammu and Kashmir": { irradiance: 4.7, tariff: 4.8, stateSubsidy: 0 },
  "Jharkhand": { irradiance: 5.0, tariff: 6.3, stateSubsidy: 0 },
  "Karnataka": { irradiance: 5.4, tariff: 7.8, stateSubsidy: 0 },
  "Kerala": { irradiance: 5.2, tariff: 7.9, stateSubsidy: 0 },
  "Ladakh": { irradiance: 6.0, tariff: 3.5, stateSubsidy: 0 }, // Very high irradiance
  "Lakshadweep": { irradiance: 5.6, tariff: 6.0, stateSubsidy: 0 },
  "Madhya Pradesh": { irradiance: 5.6, tariff: 6.8, stateSubsidy: 0 },
  "Maharashtra": { irradiance: 5.5, tariff: 9.8, stateSubsidy: 0 },
  "Manipur": { irradiance: 4.1, tariff: 5.8, stateSubsidy: 0 },
  "Meghalaya": { irradiance: 4.0, tariff: 5.5, stateSubsidy: 0 },
  "Mizoram": { irradiance: 4.2, tariff: 5.9, stateSubsidy: 0 },
  "Nagaland": { irradiance: 3.9, tariff: 6.0, stateSubsidy: 0 },
  "Odisha": { irradiance: 4.9, tariff: 5.8, stateSubsidy: 0 },
  "Puducherry": { irradiance: 5.4, tariff: 6.1, stateSubsidy: 0 },
  "Punjab": { irradiance: 5.2, tariff: 7.5, stateSubsidy: 0 },
  "Rajasthan": { irradiance: 6.1, tariff: 7.9, stateSubsidy: 0 }, // Highest in India
  "Sikkim": { irradiance: 4.1, tariff: 5.0, stateSubsidy: 0 },
  "Tamil Nadu": { irradiance: 5.6, tariff: 7.5, stateSubsidy: 0 },
  "Telangana": { irradiance: 5.3, tariff: 7.2, stateSubsidy: 0 },
  "Tripura": { irradiance: 4.3, tariff: 6.8, stateSubsidy: 0 },
  "Uttar Pradesh": { 
    irradiance: 5.1, 
    tariff: 7.2, 
    stateSubsidy: 15000, // UP Top-up subsidy (max 30k)
    stateSubsidyCap: 30000 
  },
  "Uttarakhand": { irradiance: 4.8, tariff: 6.1, stateSubsidy: 0 },
  "West Bengal": { irradiance: 4.7, tariff: 8.5, stateSubsidy: 0 },
};

export const PM_SURYA_GHAR_SCHEME = {
  details: "Under PM Surya Ghar: Muft Bijli Yojana (2025), households get subsidies directly into their bank accounts.",
  slabs: [
    { range: "0-1 kW", amount: 30000 },
    { range: "1-2 kW", amount: 60000 },
    { range: "2-3 kW", amount: 78000 },
    { range: "Above 3 kW", amount: 78000 } // Capped
  ]
};