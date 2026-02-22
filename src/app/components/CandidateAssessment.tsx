import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, XCircle, Upload, Sparkles } from "lucide-react";

interface MCQ {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface Job {
  id: string;
  title: string;
  description: string;
  mcqs: MCQ[];
}

interface CandidateAssessmentProps {
  job: Job;
  onSubmit: (data: {
    jobId: string;
    name: string;
    email: string;
    phone: string;
    resume: File | null;
    passed: boolean;
  }) => void;
}

export function CandidateAssessment({ job, onSubmit }: CandidateAssessmentProps) {
  const [step, setStep] = useState<"info" | "assessment" | "resume" | "result">("info");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isKnockedOut, setIsKnockedOut] = useState(false);
  const [resume, setResume] = useState<File | null>(null);

  const handleInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("assessment");
  };

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === job.mcqs[currentQuestion].correctAnswer;

    if (!isCorrect) {
      setIsKnockedOut(true);
      setStep("result");
      onSubmit({
        jobId: job.id,
        name,
        email,
        phone,
        resume: null,
        passed: false,
      });
    } else if (currentQuestion < job.mcqs.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setStep("resume");
    }
  };

  const handleResumeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("result");
    onSubmit({
      jobId: job.id,
      name,
      email,
      phone,
      resume,
      passed: true,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-indigo-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              dmless
            </h1>
          </div>
          <h2 className="text-3xl font-bold text-gray-900">{job.title}</h2>
          <p className="text-gray-600 mt-2">Complete the assessment to apply</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Step 1: Personal Info */}
          {step === "info" && (
            <motion.div
              key="info"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Your Information</CardTitle>
                  <CardDescription>Let's start with your basic details</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleInfoSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-violet-600 to-indigo-600">
                      Start Assessment
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 2: Assessment */}
          {step === "assessment" && (
            <motion.div
              key="assessment"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Question {currentQuestion + 1} of {job.mcqs.length}</CardTitle>
                    <div className="text-sm text-gray-500">
                      {Math.round(((currentQuestion + 1) / job.mcqs.length) * 100)}% Complete
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-violet-600 to-indigo-600"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentQuestion + 1) / job.mcqs.length) * 100}%` }}
                    />
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <p className="text-lg font-medium text-gray-900">
                      {job.mcqs[currentQuestion].question}
                    </p>
                  </div>

                  <RadioGroup
                    value={selectedAnswer?.toString()}
                    onValueChange={(value) => setSelectedAnswer(parseInt(value))}
                  >
                    <div className="space-y-3">
                      {job.mcqs[currentQuestion].options.map((option, index) => (
                        <div
                          key={index}
                          className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-colors ${
                            selectedAnswer === index
                              ? "border-violet-500 bg-violet-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                          <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>

                  <Button
                    onClick={handleAnswerSubmit}
                    disabled={selectedAnswer === null}
                    className="w-full bg-gradient-to-r from-violet-600 to-indigo-600"
                  >
                    {currentQuestion < job.mcqs.length - 1 ? "Next Question" : "Submit Assessment"}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 3: Resume Upload */}
          {step === "resume" && (
            <motion.div
              key="resume"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="h-6 w-6 text-green-500" />
                    Assessment Passed!
                  </CardTitle>
                  <CardDescription>Upload your resume to complete your application</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleResumeSubmit} className="space-y-4">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-violet-500 transition-colors">
                      <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                      <Label htmlFor="resume" className="cursor-pointer">
                        <span className="text-violet-600 hover:underline">Click to upload</span>
                        <span className="text-gray-600"> or drag and drop</span>
                      </Label>
                      <p className="text-sm text-gray-500 mt-2">PDF, DOC, DOCX (MAX. 5MB)</p>
                      <Input
                        id="resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => setResume(e.target.files?.[0] || null)}
                        required
                      />
                      {resume && (
                        <p className="mt-4 text-sm font-medium text-green-600">
                          ✓ {resume.name}
                        </p>
                      )}
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-violet-600 to-indigo-600">
                      Submit Application
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 4: Result */}
          {step === "result" && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <Card className="text-center">
                <CardContent className="py-12">
                  {isKnockedOut ? (
                    <>
                      <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        Thank You for Applying
                      </h3>
                      <p className="text-gray-600">
                        Unfortunately, you didn't meet the minimum requirements for this position.
                        We appreciate your interest and encourage you to apply for other opportunities.
                      </p>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        Application Submitted!
                      </h3>
                      <p className="text-gray-600">
                        Congratulations! You've passed the assessment and your application has been
                        submitted. We'll review your resume and get back to you soon.
                      </p>
                    </>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
