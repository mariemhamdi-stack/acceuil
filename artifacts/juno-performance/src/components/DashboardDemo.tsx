import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Activity, Target, TrendingUp, Users } from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export function DashboardDemo() {
  const lineData = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
    datasets: [
      {
        label: 'Produit A',
        data: [1200, 1350, 1250, 1400, 1600, 1750, 1700, 1850, 2000, 2150, 2300, 2450],
        borderColor: 'rgb(37, 99, 235)',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Produit B',
        data: [800, 850, 900, 850, 950, 1050, 1100, 1200, 1250, 1300, 1400, 1450],
        borderColor: 'rgb(14, 165, 233)',
        tension: 0.4,
      }
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' as const },
      title: { display: false }
    },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
      x: { grid: { display: false } }
    }
  };

  const barData = {
    labels: ['Nord', 'Centre', 'Sud', 'Est', 'Ouest'],
    datasets: [
      {
        label: 'Objectif',
        data: [5000, 4200, 3100, 3800, 3900],
        backgroundColor: 'rgba(203, 213, 225, 0.6)',
        borderRadius: 4,
      },
      {
        label: 'Réalisé',
        data: [5200, 3900, 3250, 3700, 4100],
        backgroundColor: 'rgb(37, 99, 235)',
        borderRadius: 4,
      }
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'top' as const } },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
      x: { grid: { display: false } }
    }
  };

  const doughnutData = {
    labels: ['Nord', 'Centre', 'Sud', 'Est', 'Ouest'],
    datasets: [{
      data: [35, 25, 15, 15, 10],
      backgroundColor: [
        'rgb(37, 99, 235)',
        'rgb(14, 165, 233)',
        'rgb(56, 189, 248)',
        'rgb(125, 211, 252)',
        'rgb(186, 230, 253)'
      ],
      borderWidth: 0,
    }]
  };

  const tableData = [
    { prod: 'CardioMax', obj: '45,000 €', rea: '46,200 €', tx: '102%', status: 'success' },
    { prod: 'NeuroPlus', obj: '32,000 €', rea: '30,500 €', tx: '95%', status: 'warning' },
    { prod: 'PneumoAct', obj: '28,000 €', rea: '29,400 €', tx: '105%', status: 'success' },
    { prod: 'DermoHeal', obj: '15,000 €', rea: '12,000 €', tx: '80%', status: 'danger' },
    { prod: 'OsteoFlex', obj: '55,000 €', rea: '55,000 €', tx: '100%', status: 'success' },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto bg-white rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.08)] border border-slate-100 overflow-hidden">
      {/* Dashboard Header */}
      <div className="flex items-center justify-between px-8 py-5 border-b border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
        </div>
        <div className="text-sm font-medium text-slate-500">JUNO Performance - Workspace</div>
        <div className="w-20"></div> {/* Spacer for balance */}
      </div>

      <div className="p-8 bg-slate-50/30">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Chiffre d'affaires global", value: "2.4M €", icon: TrendingUp, trend: "+12.5%" },
            { label: "Objectif atteint", value: "98.2%", icon: Target, trend: "+2.1%" },
            { label: "Délégués Actifs", value: "142", icon: Users, trend: "0%" },
            { label: "Visites ce mois", value: "4,250", icon: Activity, trend: "+5.4%" },
          ].map((kpi, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                  <kpi.icon className="w-5 h-5" />
                </div>
                <span className={`text-sm font-semibold ${kpi.trend.startsWith('+') && kpi.trend !== '+0%' ? 'text-emerald-500' : 'text-slate-400'}`}>
                  {kpi.trend}
                </span>
              </div>
              <p className="text-slate-500 text-sm font-medium">{kpi.label}</p>
              <h4 className="text-2xl font-bold text-slate-900 mt-1">{kpi.value}</h4>
            </div>
          ))}
        </div>

        {/* Main Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Évolution des Ventes vs Objectifs</h3>
            <div className="h-[300px]">
              <Line data={lineData} options={lineOptions} />
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Allocation Force de Vente</h3>
            <div className="h-[250px] flex items-center justify-center">
              <Doughnut data={doughnutData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} />
            </div>
          </div>
        </div>

        {/* Bottom Section: Bar Chart & Table */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Performance par Région</h3>
            <div className="h-[300px]">
              <Bar data={barData} options={barOptions} />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Détail par Produit</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 bg-slate-50 uppercase rounded-lg">
                  <tr>
                    <th className="px-4 py-3 rounded-l-lg">Produit</th>
                    <th className="px-4 py-3">Objectif</th>
                    <th className="px-4 py-3">Réalisé</th>
                    <th className="px-4 py-3 rounded-r-lg">Taux</th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, i) => (
                    <tr key={i} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
                      <td className="px-4 py-4 font-medium text-slate-900">{row.prod}</td>
                      <td className="px-4 py-4 text-slate-600">{row.obj}</td>
                      <td className="px-4 py-4 text-slate-600">{row.rea}</td>
                      <td className="px-4 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          row.status === 'success' ? 'bg-emerald-100 text-emerald-700' :
                          row.status === 'warning' ? 'bg-amber-100 text-amber-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {row.tx}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
