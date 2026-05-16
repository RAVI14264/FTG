import { motion } from "motion/react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, Cell, PieChart, Pie
} from 'recharts';
import { SectionTitle } from "./SectionTitle";
import { Activity, Flame, TrendingUp, Users } from "lucide-react";

const CALORIES_DATA = [
  { name: 'Mon', calories: 2400 },
  { name: 'Tue', calories: 3000 },
  { name: 'Wed', calories: 2000 },
  { name: 'Thu', calories: 2780 },
  { name: 'Fri', calories: 1890 },
  { name: 'Sat', calories: 2390 },
  { name: 'Sun', calories: 3490 },
];

const MEMBER_TRANSFORMATION = [
  { month: 'Jan', strength: 60, bodyFat: 25 },
  { month: 'Feb', strength: 65, bodyFat: 23 },
  { month: 'Mar', strength: 75, bodyFat: 21 },
  { month: 'Apr', strength: 80, bodyFat: 19 },
  { month: 'May', strength: 85, bodyFat: 18 },
  { month: 'Jun', strength: 95, bodyFat: 15 },
];

const PROGRAM_DISTRIBUTION = [
  { name: 'Weight Training', value: 40 },
  { name: 'CrossFit', value: 25 },
  { name: 'Zumba', value: 15 },
  { name: 'Yoga', value: 20 },
];

const COLORS = ['#2563EB', '#3B82F6', '#60A5FA', '#93C5FD'];

export const StatsDashboard = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Performance Tracking Dashboard" 
          subtitle="Real-Time Stats" 
        />
        
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quick Stats */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                   <Users size={24} />
                </div>
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Members</p>
                   <h4 className="text-2xl font-black font-display tracking-tighter text-slate-900">1,248</h4>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                   <Flame size={24} />
                </div>
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Calories Burned</p>
                   <h4 className="text-2xl font-black font-display text-orange-500 tracking-tighter">2.4M</h4>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500">
                   <Activity size={24} />
                </div>
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg Pulse</p>
                   <h4 className="text-2xl font-black font-display text-green-500 tracking-tighter">128 BPM</h4>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                   <TrendingUp size={24} />
                </div>
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Success Rate</p>
                   <h4 className="text-2xl font-black font-display text-blue-500 tracking-tighter">94.2%</h4>
                </div>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="lg:col-span-2 bg-slate-50 p-8 rounded-[32px] border border-slate-100 shadow-sm">
             <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Average Calories Burned Track</h4>
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={CALORIES_DATA}>
                      <defs>
                        <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#00000010" />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px' }}
                        itemStyle={{ color: '#2563EB' }}
                      />
                      <Area type="monotone" dataKey="calories" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorCalories)" />
                   </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>

          <div className="bg-slate-50 p-8 rounded-[32px] border border-slate-100 shadow-sm">
             <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">Program Popularity</h4>
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                      <Pie
                        data={PROGRAM_DISTRIBUTION}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {PROGRAM_DISTRIBUTION.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px' }}
                      />
                   </PieChart>
                </ResponsiveContainer>
             </div>
             <div className="mt-4 grid grid-cols-2 gap-2">
                {PROGRAM_DISTRIBUTION.map((p, i) => (
                  <div key={i} className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                     <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider transition-colors">{p.name}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
