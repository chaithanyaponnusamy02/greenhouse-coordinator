import { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Upload, Save, Send } from "lucide-react";
import { toast } from "sonner";

const categories = [
  'Energy',
  'Waste',
  'Water',
  'Plantation',
  'Transportation',
  'Education & Awareness',
  'Infrastructure',
  'Other'
];

export function AddActivityPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    date: '',
    proofDocument: null as File | null
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, proofDocument: e.target.files![0] }));
    }
  };

  const handleSaveDraft = () => {
    toast.info("Draft saving not implemented yet");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.category || !formData.description || !formData.date) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Authentication required");
        navigate("/login");
        return;
      }

      const response = await fetch("https://greenhouse-backend-kvyr.onrender.com/api/activity/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: formData.title,
          category: formData.category,
          description: formData.description,
          activity_date: formData.date,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create activity");
      }

      toast.success("Activity submitted successfully! Waiting for auditor approval.");
      setTimeout(() => {
        navigate('/dashboard/my-activities');
      }, 1500);
    } catch (error: any) {
      console.error("Submit error:", error);
      toast.error(error.message || "Failed to submit activity");
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-gray-900">Add Green Activity</h1>
        <p className="text-sm text-gray-600 mt-1">Submit a new green campus initiative for evaluation</p>
      </div>

      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Activity Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Activity Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Activity Title *</Label>
              <Input
                id="title"
                placeholder="e.g., Solar Panel Installation"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                required
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date */}
            <div className="space-y-2">
              <Label htmlFor="date">Activity Date *</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Provide detailed information about the activity, its impact, and implementation..."
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={5}
                required
              />
            </div>

            {/* Upload Proof */}
            <div className="space-y-2">
              <Label htmlFor="proof">Upload Proof Document *</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-[#388E3C] transition-colors">
                <div className="flex flex-col items-center justify-center gap-2">
                  <Upload className="h-10 w-10 text-gray-400" />
                  <div className="text-center">
                    <label htmlFor="proof" className="text-sm text-[#388E3C] hover:text-[#2E7D32] cursor-pointer">
                      Click to upload
                    </label>
                    <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG up to 10MB</p>
                  </div>
                  <input
                    id="proof"
                    type="file"
                    className="hidden"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileChange}
                    required
                  />
                  {formData.proofDocument && (
                    <p className="text-sm text-gray-700 mt-2">
                      Selected: {formData.proofDocument.name}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1 border-[#388E3C] text-[#388E3C] hover:bg-[#C8E6C9]"
                onClick={handleSaveDraft}
              >
                <Save className="h-4 w-4 mr-2" />
                Save as Draft
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-[#388E3C] to-[#2E7D32] hover:from-[#2E7D32] hover:to-[#1B5E20] text-white"
              >
                <Send className="h-4 w-4 mr-2" />
                Submit Activity
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
