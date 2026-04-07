import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { mockActivities, mockScoreHistory } from "../data/mockData";
import { FileText, CheckCircle, Clock, XCircle, Trophy } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { Link } from "react-router";

export function DashboardPage() {
  const totalActivities = mockActivities.length;
  const approvedCount = mockActivities.filter(a => a.status === 'approved').length;
  const pendingCount = mockActivities.filter(a => a.status === 'pending').length;
  const rejectedCount = mockActivities.filter(a => a.status === 'rejected').length;
  const totalScore = mockActivities
    .filter(a => a.score)
    .reduce((sum, a) => sum + (a.score || 0), 0);

  const statusData = [
    { name: 'Approved', value: approvedCount, color: '#388E3C' },
    { name: 'Pending', value: pendingCount, color: '#FF9800' },
    { name: 'Rejected', value: rejectedCount, color: '#F44336' },
  ];

  const recentActivities = mockActivities.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-600 mt-1">Welcome back! Here's your green campus activities overview</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Activities</p>
                <p className="text-3xl mt-2 text-gray-900">{totalActivities}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-3xl mt-2 text-[#388E3C]">{approvedCount}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-[#388E3C]" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-3xl mt-2 text-orange-600">{pendingCount}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white hover:shadow-lg transition-shadow">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Score</p>
                <p className="text-3xl mt-2 text-[#388E3C]">{totalScore}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                <Trophy className="h-6 w-6 text-[#388E3C]" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Activity Status Pie Chart */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Activity Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-4">
              {statusData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-600">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Score Over Time Line Chart */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Score Progress Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockScoreHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis dataKey="month" stroke="#757575" />
                <YAxis stroke="#757575" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#388E3C"
                  strokeWidth={3}
                  dot={{ fill: '#388E3C', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card className="bg-white">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Activities</CardTitle>
            <Link to="/dashboard/my-activities" className="text-sm text-[#388E3C] hover:text-[#2E7D32]">
              View All
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-[#388E3C] hover:shadow-sm transition-all"
              >
                <div className="flex-1">
                  <h4 className="text-gray-900">{activity.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{activity.category} • {activity.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  {activity.score && (
                    <div className="text-right mr-4">
                      <p className="text-sm text-gray-600">Score</p>
                      <p className="text-lg text-[#388E3C]">{activity.score}</p>
                    </div>
                  )}
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      activity.status === 'approved'
                        ? 'bg-green-100 text-green-700'
                        : activity.status === 'pending'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
