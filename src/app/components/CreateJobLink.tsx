import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Plus, Trash2, Check } from "lucide-react";
import { motion } from "motion/react";

interface MCQ {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface CreateJobLinkProps {
  onSave: (job: {
    title: string;
    description: string;
    mcqs: MCQ[];
  }) => void;
  onCancel: () => void;
}

export function CreateJobLink({ onSave, onCancel }: CreateJobLinkProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [mcqs, setMcqs] = useState<MCQ[]>([
    { question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { question: "", options: ["", "", "", ""], correctAnswer: 0 },
    { question: "", options: ["", "", "", ""], correctAnswer: 0 },
  ]);

  const addMCQ = () => {
    if (mcqs.length < 5) {
      setMcqs([...mcqs, { question: "", options: ["", "", "", ""], correctAnswer: 0 }]);
    }
  };

  const removeMCQ = (index: number) => {
    if (mcqs.length > 5) {
      setMcqs(mcqs.filter((_, i) => i !== index));
    }
  };

  const updateMCQ = (index: number, field: keyof MCQ, value: any) => {
    const updated = [...mcqs];
    updated[index] = { ...updated[index], [field]: value };
    setMcqs(updated);
  };

  const updateOption = (mcqIndex: number, optionIndex: number, value: string) => {
    const updated = [...mcqs];
    updated[mcqIndex].options[optionIndex] = value;
    setMcqs(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mcqs.length === 5) {
      onSave({ title, description, mcqs });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Create Hiring Link</CardTitle>
            <CardDescription>
              Set up a new job posting with knockout MCQ assessment
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Job Details */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Job Role *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Senior Frontend Developer"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Job Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the role, requirements, and responsibilities..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={6}
                    required
                  />
                </div>
              </div>

              {/* MCQs */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">Assessment Questions</h3>
                    <p className="text-sm text-gray-500">
                      Add exactly 5 MCQs with knockout logic ({mcqs.length}/5)
                    </p>
                  </div>
                  {mcqs.length < 5 && (
                    <Button type="button" onClick={addMCQ} variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Question
                    </Button>
                  )}
                </div>

                {mcqs.map((mcq, mcqIndex) => (
                  <Card key={mcqIndex} className="bg-gray-50">
                    <CardContent className="pt-6 space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <Label>Question {mcqIndex + 1} *</Label>
                          <Input
                            placeholder="Enter your question"
                            value={mcq.question}
                            onChange={(e) => updateMCQ(mcqIndex, "question", e.target.value)}
                            required
                          />
                        </div>
                        {mcqs.length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removeMCQ(mcqIndex)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label>Options (select the correct answer) *</Label>
                        <div className="space-y-2">
                          {mcq.options.map((option, optionIndex) => (
                            <div key={optionIndex} className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => updateMCQ(mcqIndex, "correctAnswer", optionIndex)}
                                className={`flex-shrink-0 h-6 w-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                                  mcq.correctAnswer === optionIndex
                                    ? "bg-green-500 border-green-500"
                                    : "border-gray-300 hover:border-green-500"
                                }`}
                              >
                                {mcq.correctAnswer === optionIndex && (
                                  <Check className="h-4 w-4 text-white" />
                                )}
                              </button>
                              <Input
                                placeholder={`Option ${optionIndex + 1}`}
                                value={option}
                                onChange={(e) => updateOption(mcqIndex, optionIndex, e.target.value)}
                                required
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  disabled={mcqs.length !== 5}
                  className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"
                >
                  Create Hiring Link
                </Button>
                <Button type="button" variant="outline" onClick={onCancel}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}