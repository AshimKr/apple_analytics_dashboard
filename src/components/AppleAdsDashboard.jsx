import React, { useState, useReducer } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

// Mock Data
const summaryMock = [
  { id: 1, title: 'Conversions ROAS', value: '$6,109.89', pct: 27.42 },
  { id: 2, title: 'Revenue', value: '$2,101', pct: 0 },
  { id: 3, title: 'CPA', value: '$2.91', pct: 0 },
  { id: 4, title: 'Conversions', value: 0, pct: 0 }
];

const storefrontsMock = [
  { region: 'India', spend: 20000 },
  { region: 'US', spend: 15000 },
  { region: 'UK', spend: 12000 },
  { region: 'AU', spend: 7000 }
];

const trendsMock = Array.from({ length: 7 }).map((_, i) => ({
  date: `2025-07-${String(5 + i).padStart(2, '0')}`,
  spend: Math.round(1000 + Math.random() * 5000),
  revenue: Math.round(2000 + Math.random() * 8000),
}));

const topListMock = [
  { campaign: 'Discovery (LOC)', country: 'India', spend: 6109.89, installs: 44, conversions: 0 },
  { campaign: 'Competitor (LOC)', country: 'India', spend: 6109.89, installs: 121, conversions: 0 },
  { campaign: 'Today tab (LOC)', country: 'India', spend: 6109.89, installs: 44, conversions: 0 },
  { campaign: 'Branding (LOC)', country: 'India', spend: 6109.89, installs: 44, conversions: 0 },
];

const biggestChangesMock = [
  { campaign: 'Discovery (LOC)', changePercent: 27.42, value: 6109.89 },
  { campaign: 'Competitor (LOC)', changePercent: 12.2, value: 6109.89 },
  { campaign: 'Today tab (LOC)', changePercent: -5.4, value: 6109.89 },
  { campaign: 'Branding (LOC)', changePercent: 3.2, value: 6109.89 },
];

// Summary Cards Component
const SummaryCards = ({ items }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item) => (
        <div key={item.id} className="bg-white p-4 rounded-lg shadow transition-all duration-300 hover:shadow-lg">
          <div className="text-sm text-gray-500">{item.title}</div>
          <div className="text-2xl font-semibold mt-2">{item.value}</div>
          <div className={`text-xs mt-1 ${item.pct > 0 ? 'text-green-600' : 'text-gray-400'}`}>
            {item.pct > 0 ? `+${item.pct}%` : `${item.pct}%`}
          </div>
        </div>
      ))}
    </div>
  );
};

// Trends Chart Component
const TrendsChart = ({ data }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow h-64">
      <h3 className="mb-2 font-medium">Trends</h3>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="spend" stroke="#f97316" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

// Storefronts List Component
const StorefrontsList = ({ data }) => {
  const spends = data.map(d => d.spend);
  const max = spends.length ? Math.max(...spends) : 1;
  
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="mb-2 font-medium">Storefronts</h3>
      <div className="space-y-3">
        {data.map(item => (
          <div key={item.region} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              <div>
                <div className="text-sm font-medium">{item.region}</div>
                <div className="text-xs text-gray-500">{item.spend.toLocaleString()}</div>
              </div>
            </div>
            <div className="w-48 bg-gray-100 rounded-full h-3">
              <div 
                className="h-3 rounded-full bg-orange-400 transition-all duration-300" 
                style={{ width: `${Math.round((item.spend/max)*100)}%` }} 
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Top List Table Component
const TopListTable = ({ rows }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow overflow-auto">
      <h3 className="mb-2 font-medium">Top List</h3>
      <table className="w-full text-left min-w-[600px]">
        <thead>
          <tr className="text-xs text-gray-500">
            <th className="py-2">Campaign</th>
            <th>Spend</th>
            <th>Installs</th>
            <th>Conversions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx} className="border-t hover:bg-gray-50 transition-colors">
              <td className="py-3">
                {row.campaign} 
                <div className="text-xs text-gray-400">{row.country}</div>
              </td>
              <td>${Number(row.spend).toLocaleString()}</td>
              <td>{row.installs}</td>
              <td>{row.conversions}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Biggest Changes Component
const BiggestChanges = ({ items }) => {
  const max = items.length ? Math.max(...items.map(i => Math.abs(i.changePercent))) : 1;
  
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="mb-2 font-medium">Biggest Changes</h3>
      <div className="space-y-3">
        {items.map(item => (
          <div key={item.campaign} className="flex items-center justify-between">
            <div>
              <div className="text-sm">{item.campaign}</div>
              <div className="text-xs text-gray-400">India</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-40 bg-gray-100 rounded h-3">
                <div 
                  className={`h-3 rounded transition-all duration-300 ${
                    item.changePercent > 0 ? 'bg-orange-400' : 'bg-red-400'
                  }`} 
                  style={{ width: `${Math.round((Math.abs(item.changePercent)/max)*100)}%` }} 
                />
              </div>
              <div className="text-sm">${Number(item.value).toLocaleString()}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Filters Component
const Filters = ({ filters, onDateRangeChange, onCampaignChange }) => {
  return (
    <div className="flex gap-3 items-center">
      <div className="text-sm">Date:</div>
      <input 
        type="date" 
        value={filters.dateRange.start} 
        onChange={(e) => onDateRangeChange({ start: e.target.value, end: filters.dateRange.end })} 
        className="p-1 border rounded focus:outline-none focus:ring-2 focus:ring-orange-500" 
      />
      <input 
        type="date" 
        value={filters.dateRange.end} 
        onChange={(e) => onDateRangeChange({ start: filters.dateRange.start, end: e.target.value })} 
        className="p-1 border rounded focus:outline-none focus:ring-2 focus:ring-orange-500" 
      />
      <select 
        value={filters.campaign} 
        onChange={(e) => onCampaignChange(e.target.value)} 
        className="p-1 border rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
      >
        <option>All</option>
        <option>Discovery (LOC)</option>
        <option>Competitor (LOC)</option>
      </select>
    </div>
  );
};

// Reducer for managing state
const initialState = {
  metrics: {
    summary: summaryMock,
    storefronts: storefrontsMock,
    trends: trendsMock,
    topList: topListMock,
    biggestChanges: biggestChangesMock,
  },
  filters: {
    dateRange: { start: '2025-07-05', end: '2025-07-11' },
    campaign: 'All'
  }
};

function dashboardReducer(state, action) {
  switch (action.type) {
    case 'SET_DATE_RANGE':
      return {
        ...state,
        filters: { ...state.filters, dateRange: action.payload }
      };
    case 'SET_CAMPAIGN':
      return {
        ...state,
        filters: { ...state.filters, campaign: action.payload }
      };
    case 'SET_METRICS':
      return {
        ...state,
        metrics: { ...state.metrics, ...action.payload }
      };
    default:
      return state;
  }
}

// Main Dashboard Component
export default function AppleAdsDashboard() {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);

  const handleDateRangeChange = (dateRange) => {
    dispatch({ type: 'SET_DATE_RANGE', payload: dateRange });
  };

  const handleCampaignChange = (campaign) => {
    dispatch({ type: 'SET_CAMPAIGN', payload: campaign });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Overview Dashboard</h1>
          <Filters 
            filters={state.filters}
            onDateRangeChange={handleDateRangeChange}
            onCampaignChange={handleCampaignChange}
          />
        </div>

        <div className="mb-6">
          <SummaryCards items={state.metrics.summary} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <StorefrontsList data={state.metrics.storefronts} />
          <TrendsChart data={state.metrics.trends} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <TopListTable rows={state.metrics.topList} />
          <BiggestChanges items={state.metrics.biggestChanges} />
        </div>
      </div>
    </div>
  );
}