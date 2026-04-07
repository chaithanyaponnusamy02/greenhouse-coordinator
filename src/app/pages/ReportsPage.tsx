import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { FileText, Download, Eye, Calendar, CheckCircle, Clock } from "lucide-react";

const mockReports = [
  {
    id: '1',
    title: 'Green Campus Certification Report - Q1 2026',
    type: 'Quarterly Report',
    date: '2026-02-01',
    status: 'available',
    size: '2.4 MB'
  },
  {
    id: '2',
    title: 'Sustainability Performance Review - January 2026',
    type: 'Monthly Report',
    date: '2026-02-01',
    status: 'available',
    size: '1.8 MB'
  },
  {
    id: '3',
    title: 'Activity Summary Report - December 2025',
    type: 'Monthly Report',
    date: '2026-01-05',
    status: 'available',
    size: '1.2 MB'
  },
  {
    id: '4',
    title: 'Annual Green Campus Report 2025',
    type: 'Annual Report',
    date: '2026-01-01',
    status: 'available',
    size: '5.6 MB'
  },
  {
    id: '5',
    title: 'Green Campus Certification Report - Q2 2026',
    type: 'Quarterly Report',
    date: '2026-04-01',
    status: 'pending',
    size: '-'
  }
];

const certificationStatus = {
  level: 'Gold',
  score: 643,
  requiredScore: 750,
  percentage: 86,
  validUntil: '2027-01-15'
};

export function ReportsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-gray-900">Reports & Certification</h1>
        <p className="text-sm text-gray-600 mt-1">View certification status and download reports</p>
      </div>

      {/* Certification Status */}
      <Card className="bg-gradient-to-br from-[#388E3C] to-[#2E7D32] text-white">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <CheckCircle className="h-6 w-6" />
            Current Certification Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-green-100">Certification Level</p>
              <p className="text-3xl mt-2">{certificationStatus.level}</p>
            </div>
            <div>
              <p className="text-sm text-green-100">Current Score</p>
              <p className="text-3xl mt-2">{certificationStatus.score}/{certificationStatus.requiredScore}</p>
              <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                <div
                  className="bg-white h-2 rounded-full transition-all"
                  style={{ width: `${certificationStatus.percentage}%` }}
                ></div>
              </div>
            </div>
            <div>
              <p className="text-sm text-green-100">Valid Until</p>
              <p className="text-3xl mt-2">{certificationStatus.validUntil}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Available Reports</p>
                <p className="text-3xl mt-2 text-gray-900">
                  {mockReports.filter(r => r.status === 'available').length}
                </p>
              </div>
              <FileText className="h-10 w-10 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Latest Report</p>
                <p className="text-lg mt-2 text-gray-900">Q1 2026</p>
              </div>
              <Calendar className="h-10 w-10 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Reports</p>
                <p className="text-3xl mt-2 text-gray-900">
                  {mockReports.filter(r => r.status === 'pending').length}
                </p>
              </div>
              <Clock className="h-10 w-10 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reports List */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Generated Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockReports.map((report) => (
              <div
                key={report.id}
                className="p-4 rounded-lg border border-gray-200 hover:border-[#388E3C] hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-4 flex-1">
                    <div className={`h-12 w-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      report.status === 'available' ? 'bg-blue-100' : 'bg-gray-100'
                    }`}>
                      <FileText className={`h-6 w-6 ${
                        report.status === 'available' ? 'text-blue-600' : 'text-gray-400'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-gray-900">{report.title}</h4>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                          {report.type}
                        </span>
                        <span className="text-xs text-gray-500">
                          Generated on {report.date}
                        </span>
                        {report.status === 'available' && (
                          <span className="text-xs text-gray-500">• {report.size}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {report.status === 'available' ? (
                      <>
                        <Button variant="outline" size="sm" className="gap-2">
                          <Eye className="h-4 w-4" />
                          View
                        </Button>
                        <Button
                          size="sm"
                          className="gap-2 bg-[#388E3C] hover:bg-[#2E7D32] text-white"
                        >
                          <Download className="h-4 w-4" />
                          Download
                        </Button>
                      </>
                    ) : (
                      <Button variant="outline" size="sm" disabled>
                        <Clock className="h-4 w-4 mr-2" />
                        Pending
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Report Summary */}
      <Card className="bg-white border-l-4 border-[#388E3C]">
        <CardHeader>
          <CardTitle>Report Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Energy Conservation</p>
                <p className="text-2xl text-[#388E3C] mt-1">245 points</p>
                <p className="text-xs text-gray-500 mt-1">2 approved activities</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Plantation & Green Cover</p>
                <p className="text-2xl text-[#388E3C] mt-1">88 points</p>
                <p className="text-xs text-gray-500 mt-1">1 approved activity</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Waste Management</p>
                <p className="text-2xl text-[#388E3C] mt-1">82 points</p>
                <p className="text-xs text-gray-500 mt-1">1 approved activity</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Water Conservation</p>
                <p className="text-2xl text-orange-600 mt-1">Pending</p>
                <p className="text-xs text-gray-500 mt-1">1 activity under review</p>
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-900">💡 Certification Progress</p>
              <p className="text-sm text-gray-700 mt-2">
                You need {certificationStatus.requiredScore - certificationStatus.score} more points to achieve
                the next certification level (Platinum). Keep submitting quality green initiatives!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
