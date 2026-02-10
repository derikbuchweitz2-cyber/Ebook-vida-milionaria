import type { MetaFunction } from "@remix-run/node";

export const meta: MetaFunction = () => {
  return [{ title: "Sales Dashboard | Remix Dashboard" }];
};

export default function SalesDashboard() {
  // Mock data
  const stats = [
    { title: "Total Revenue", value: "$54,239", trend: "+12.5%", color: "from-blue-500 to-cyan-500" },
    { title: "Active Orders", value: "1,245", trend: "+5.2%", color: "from-purple-500 to-pink-500" },
    { title: "New Customers", value: "342", trend: "+18.1%", color: "from-orange-500 to-red-500" },
    { title: "Conversion Rate", value: "3.45%", trend: "-0.4%", color: "from-emerald-500 to-teal-500" },
  ];

  const transactions = [
    { id: 1, user: "Ana Silva", amount: "+ $120.00", status: "Completed", date: "Today, 14:00" },
    { id: 2, user: "Bruno Souza", amount: "+ $350.00", status: "Completed", date: "Today, 12:30" },
    { id: 3, user: "Carla Dias", amount: "+ $85.50", status: "Pending", date: "Today, 11:15" },
    { id: 4, user: "Daniel Rocha", amount: "+ $900.00", status: "Completed", date: "Yesterday" },
    { id: 5, user: "Eduarda Lima", amount: "+ $45.00", status: "Failed", date: "Yesterday" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
          Sales Overview
        </h1>
        <p className="text-slate-500">Welcome back! Here's what's happening with your store today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div key={index} className={`p-6 text-white rounded-2xl shadow-lg bg-gradient-to-br ${stat.color} transition-transform hover:scale-105 duration-300`}>
             <h3 className="text-sm font-medium opacity-90">{stat.title}</h3>
             <div className="flex items-end justify-between mt-4">
                <span className="text-3xl font-bold">{stat.value}</span>
                <span className="px-2 py-1 text-xs font-bold bg-white/20 rounded-lg backdrop-blur-sm">{stat.trend}</span>
             </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Chart Area (Mockup) */}
        <div className="p-6 bg-white shadow-xl lg:col-span-2 rounded-2xl shadow-slate-200/50">
           <div className="flex items-center justify-between mb-6">
             <h2 className="text-xl font-bold text-slate-800">Revenue Analytics</h2>
             <select className="px-3 py-1 text-sm border rounded-lg bg-slate-50 border-slate-200 text-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500">
               <option>Last 7 Days</option>
               <option>Last 30 Days</option>
               <option>This Year</option>
             </select>
           </div>
           
           {/* CSS-only Bar Chart Mockup */}
           <div className="flex items-end justify-between h-64 gap-2 pt-8 pb-2 mt-4 border-b border-dashed border-slate-200">
              {[40, 65, 45, 80, 55, 90, 75].map((h, i) => (
                <div key={i} className="relative flex flex-col items-center group grow">
                  <div className="w-full max-w-[40px] bg-indigo-100 rounded-t-lg h-full relative overflow-hidden group-hover:bg-indigo-50 transition-colors">
                     <div 
                        className="absolute bottom-0 w-full transition-all duration-1000 ease-out bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t-lg group-hover:to-pink-500" 
                        style={{ height: `${h}%` }}
                     ></div>
                  </div>
                  <span className="mt-2 text-xs font-medium text-slate-400">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                  </span>
                  {/* Tooltip */}
                   <div className="absolute px-2 py-1 mb-2 text-xs font-bold text-white transition-opacity opacity-0 -translate-x-1/2 bg-slate-800 rounded opacity-0 bottom-full left-1/2 group-hover:opacity-100 whitespace-nowrap z-10 pointer-events-none">
                    ${h * 100}
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* Recent Transactions */}
        <div className="p-6 bg-white shadow-xl rounded-2xl shadow-slate-200/50">
           <h2 className="mb-6 text-xl font-bold text-slate-800">Recent Transactions</h2>
           <div className="flex flex-col gap-4">
             {transactions.map((tx) => (
               <div key={tx.id} className="flex items-center justify-between p-3 transition-colors rounded-xl hover:bg-slate-50 group">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 font-bold text-white rounded-full bg-gradient-to-tr from-slate-700 to-slate-500">
                      {tx.user.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{tx.user}</p>
                      <p className="text-xs text-slate-400">{tx.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-700">{tx.amount}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      tx.status === 'Completed' ? 'bg-green-100 text-green-600' :
                      tx.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                      'bg-red-100 text-red-600'
                    }`}>
                      {tx.status}
                    </span>
                  </div>
               </div>
             ))}
           </div>
           <button className="w-full py-3 mt-6 text-sm font-semibold text-center text-purple-600 transition-colors bg-purple-50 rounded-xl hover:bg-purple-100 cursor-pointer">
             View All Transactions
           </button>
        </div>
      </div>
    </div>
  );
}
