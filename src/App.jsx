import { useState, useEffect } from 'react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const revenueData = [
    { month: 'Jan', revenue: 12400, growth: 5.2 },
    { month: 'Feb', revenue: 13200, growth: 6.4 },
    { month: 'Mar', revenue: 14800, growth: 12.1 },
    { month: 'Apr', revenue: 16100, growth: 8.8 },
    { month: 'May', revenue: 17500, growth: 8.7 },
    { month: 'Jun', revenue: 19200, growth: 9.7 },
  ]

  const userEngagement = [
    { name: 'Desktop', value: 67.2, color: '#0088FE' },
    { name: 'Mobile', value: 28.4, color: '#00C49F' },
    { name: 'Tablet', value: 4.4, color: '#FFBB28' },
  ]

  const recentActivity = [
    { id: 1, action: 'New Enterprise Client Onboarded', user: 'Sarah Chen', time: '2 min ago', status: 'success' },
    { id: 2, action: 'Q4 Financial Review Completed', user: 'Michael Rodriguez', time: '15 min ago', status: 'info' },
    { id: 3, action: 'Security Audit Initiated', user: 'System', time: '1 hour ago', status: 'warning' },
    { id: 4, action: 'API Rate Limit Reached', user: 'System', time: '2 hours ago', status: 'error' },
    { id: 5, action: 'Marketing Campaign Launched', user: 'Emma Thompson', time: '3 hours ago', status: 'success' },
  ]

  const performanceMetrics = [
    { name: 'Server Uptime', value: 99.9, color: 'success' },
    { name: 'Customer Satisfaction', value: 94.2, color: 'primary' },
    { name: 'Revenue Target', value: 87.5, color: 'warning' },
    { name: 'Market Share', value: 23.1, color: 'info' },
  ]

  const ThemeSelector = () => (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost m-1">
        <svg width="20" height="20" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="h-5 w-5 stroke-current">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a4 4 0 004-4V5z"></path>
        </svg>
        <span className="hidden sm:inline">Theme</span>
        <svg width="12px" height="12px" className="h-2 w-2 fill-current opacity-60 inline-block" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2048 2048">
          <path d="M1799 349l242 241-1017 1017L7 590l242-241 775 775 775-775z"></path>
        </svg>
      </div>
      <ul tabIndex={0} className="dropdown-content z-[1] p-2 shadow-2xl bg-base-300 rounded-box w-52 menu">
        <li>
          <button 
            className={theme === 'light' ? 'active' : ''} 
            onClick={() => setTheme('light')}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd"></path>
            </svg>
            Light
          </button>
        </li>
        <li>
          <button 
            className={theme === 'dark' ? 'active' : ''} 
            onClick={() => setTheme('dark')}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
            </svg>
            Dark
          </button>
        </li>
        <li>
          <button 
            className={theme === 'wireframe' ? 'active' : ''} 
            onClick={() => setTheme('wireframe')}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Wireframe
          </button>
        </li>
      </ul>
    </div>
  )

  return (
    <div className="min-h-screen bg-base-100">
      {/* Header */}
      <div className="navbar bg-base-200 shadow-lg">
        <div className="navbar-start">
          <h1 className="text-xl font-bold">TechCorp Executive Dashboard</h1>
        </div>
        <div className="navbar-end">
          <ThemeSelector />
        </div>
      </div>

      <div className="container mx-auto p-6 space-y-6">
        {/* KPI Stats */}
        <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
          <div className="stat">
            <div className="stat-figure text-primary">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
            </div>
            <div className="stat-title">Monthly Revenue</div>
            <div className="stat-value">$19.2M</div>
            <div className="stat-desc text-success">↗︎ 9.7% (2.1M)</div>
          </div>

          <div className="stat">
            <div className="stat-figure text-secondary">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="stat-title">Active Users</div>
            <div className="stat-value">847K</div>
            <div className="stat-desc text-success">↗︎ 12.3% (92K)</div>
          </div>

          <div className="stat">
            <div className="stat-figure text-accent">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="stat-title">Conversion Rate</div>
            <div className="stat-value">4.7%</div>
            <div className="stat-desc text-success">↗︎ 0.8% improvement</div>
          </div>

          <div className="stat">
            <div className="stat-figure text-warning">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="stat-title">Support Tickets</div>
            <div className="stat-value">127</div>
            <div className="stat-desc text-error">↘︎ 23 pending resolution</div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart */}
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Revenue Growth Trend</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value}K`, 'Revenue']} />
                    <Area type="monotone" dataKey="revenue" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* User Engagement */}
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">User Engagement by Platform</h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={userEngagement}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {userEngagement.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4">
                {userEngagement.map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="badge badge-outline" style={{borderColor: item.color}}>{item.name}</div>
                    <div className="text-sm font-semibold">{item.value}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="card bg-base-200 shadow-xl">
          <div className="card-body">
            <h2 className="card-title mb-4">Key Performance Indicators</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {performanceMetrics.map((metric, index) => (
                <div key={index} className="text-center">
                  <div className={`radial-progress text-${metric.color}`} style={{"--value": metric.value}} role="progressbar">
                    {metric.value}%
                  </div>
                  <div className="mt-2 font-semibold">{metric.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card bg-base-200 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Recent System Activity</h2>
            <div className="overflow-x-auto">
              <table className="table table-zebra">
                <thead>
                  <tr>
                    <th>Activity</th>
                    <th>User</th>
                    <th>Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentActivity.map((activity) => (
                    <tr key={activity.id}>
                      <td className="font-medium">{activity.action}</td>
                      <td>{activity.user}</td>
                      <td className="text-sm opacity-70">{activity.time}</td>
                      <td>
                        <span className={`badge badge-${activity.status} badge-sm`}>
                          {activity.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="btn btn-primary">Generate Report</button>
          <button className="btn btn-secondary">Export Data</button>
          <button className="btn btn-accent">Schedule Review</button>
          <button className="btn btn-outline">View Analytics</button>
        </div>
      </div>

      {/* SVG Filters for Wireframe Theme */}
      <svg id="wireframe-filters" width="0" height="0">
        <defs>
          <filter id="roughPaper" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence baseFrequency="0.04" numOctaves="5" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1" />
          </filter>
          <pattern id="wireframePattern" patternUnits="userSpaceOnUse" width="4" height="4">
            <path d="M 0,4 l 4,-4 M -1,1 l 2,-2 M 3,5 l 2,-2" stroke="#000" strokeWidth="0.5"/>
          </pattern>
        </defs>
      </svg>
    </div>
  )
}

export default App
