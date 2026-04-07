import { useParams, Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { mockActivities, type ActivityStatus } from "../data/mockData";
import { ArrowLeft, Calendar, Tag, FileText, MessageSquare, Award } from "lucide-react";

export function ActivityDetailsPage() {
  const { id } = useParams();
  const activity = mockActivities.find(a => a.id === id);

  if (!activity) {
    return (
      <div className="text-center py-12">
        <h2>Activity not found</h2>
        <Link to="/dashboard/my-activities">
          <Button className="mt-4">Back to Activities</Button>
        </Link>
      </div>
    );
  }

  const getStatusBadge = (status: ActivityStatus) => {
    const styles = {
      approved: 'bg-green-100 text-green-700',
      pending: 'bg-orange-100 text-orange-700',
      rejected: 'bg-red-100 text-red-700'
    };

    return (
      <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Back Button */}
      <Link to="/dashboard/my-activities">
        <Button variant="ghost" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Activities
        </Button>
      </Link>

      {/* Page Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-gray-900">{activity.title}</h1>
          <p className="text-sm text-gray-600 mt-1">Activity Details</p>
        </div>
        {getStatusBadge(activity.status)}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Information */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Activity Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Tag className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Category</p>
                  <p className="text-gray-900">{activity.category}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm text-gray-600">Activity Date</p>
                  <p className="text-gray-900">{activity.date}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-gray-500 mt-1" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-2">Description</p>
                    <p className="text-gray-900 leading-relaxed">{activity.description}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Proof Document */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Uploaded Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border border-gray-200 rounded-lg p-4 hover:border-[#388E3C] transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center">
                      <FileText className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-gray-900">{activity.proofDocument}</p>
                      <p className="text-sm text-gray-500">Uploaded on {activity.createdAt.split('T')[0]}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Preview
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Auditor Comments */}
          {activity.auditorComments && (
            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-[#388E3C]" />
                  Auditor Comments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-[#388E3C]">
                  <p className="text-gray-900">{activity.auditorComments}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Score Card */}
          {activity.score && (
            <Card className="bg-gradient-to-br from-[#388E3C] to-[#2E7D32] text-white">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Score Awarded
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <p className="text-6xl font-bold">{activity.score}</p>
                  <p className="text-sm text-green-100 mt-2">Out of 100</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Timeline */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                      <div className="h-3 w-3 rounded-full bg-[#388E3C]"></div>
                    </div>
                    <div className="w-px h-full bg-gray-200"></div>
                  </div>
                  <div className="pb-4">
                    <p className="text-sm text-gray-900">Activity Created</p>
                    <p className="text-xs text-gray-500">{activity.createdAt.split('T')[0]}</p>
                  </div>
                </div>

                {activity.status === 'approved' && (
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                        <div className="h-3 w-3 rounded-full bg-[#388E3C]"></div>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">Approved</p>
                      <p className="text-xs text-gray-500">{activity.date}</p>
                    </div>
                  </div>
                )}

                {activity.status === 'pending' && (
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center">
                        <div className="h-3 w-3 rounded-full bg-orange-600"></div>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">Pending Review</p>
                      <p className="text-xs text-gray-500">Awaiting auditor evaluation</p>
                    </div>
                  </div>
                )}

                {activity.status === 'rejected' && (
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center">
                        <div className="h-3 w-3 rounded-full bg-red-600"></div>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">Rejected</p>
                      <p className="text-xs text-gray-500">Requires revision</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
