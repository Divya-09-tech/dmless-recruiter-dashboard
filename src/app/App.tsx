import { useState } from "react";
import { AuthPage } from "./components/AuthPage";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { CreateJobLink } from "./components/CreateJobLink";
import { JobLinkCard } from "./components/JobLinkCard";
import { CandidateAssessment } from "./components/CandidateAssessment";
import { CandidatesView } from "./components/CandidatesView";
import { Button } from "./components/ui/button";
import { Plus } from "lucide-react";
import { Toaster } from "./components/ui/sonner";
import { motion } from "motion/react";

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
  createdAt: Date;
  applicants: number;
  qualified: number;
}

interface Candidate {
  id: string;
  jobId: string;
  name: string;
  email: string;
  phone: string;
  appliedDate: Date;
  status: "qualified" | "rejected";
  score?: number;
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [activeView, setActiveView] = useState("dashboard");
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: "1",
      title: "Senior Frontend Developer",
      description: "We're looking for an experienced frontend developer with expertise in React, TypeScript, and modern web technologies.",
      mcqs: [
        {
          question: "What is the virtual DOM in React?",
          options: [
            "A direct representation of the actual DOM",
            "A lightweight copy of the real DOM",
            "A CSS framework",
            "A database"
          ],
          correctAnswer: 1
        },
        {
          question: "What is TypeScript?",
          options: [
            "A JavaScript library",
            "A typed superset of JavaScript",
            "A CSS preprocessor",
            "A database language"
          ],
          correctAnswer: 1
        },
        {
          question: "What are React Hooks?",
          options: [
            "Functions that let you use state in functional components",
            "A CSS library",
            "A testing framework",
            "A routing library"
          ],
          correctAnswer: 0
        },
        {
          question: "What is the purpose of useEffect?",
          options: [
            "To style components",
            "To perform side effects in functional components",
            "To create routes",
            "To manage forms"
          ],
          correctAnswer: 1
        },
        {
          question: "What is JSX?",
          options: [
            "A database query language",
            "A CSS framework",
            "A syntax extension for JavaScript",
            "A testing library"
          ],
          correctAnswer: 2
        }
      ],
      createdAt: new Date("2026-02-15"),
      applicants: 24,
      qualified: 16
    },
    {
      id: "2",
      title: "Digital Marketing Specialist",
      description: "Join our marketing team to create and manage campaigns across LinkedIn, Instagram, and other social channels.",
      mcqs: [
        {
          question: "What is SEO?",
          options: [
            "Social Email Optimization",
            "Search Engine Optimization",
            "Sales Engagement Online",
            "System Error Output"
          ],
          correctAnswer: 1
        },
        {
          question: "Which metric measures engagement on Instagram?",
          options: [
            "Page views only",
            "Likes, comments, shares, and saves",
            "Email opens",
            "Phone calls"
          ],
          correctAnswer: 1
        },
        {
          question: "What is a conversion rate?",
          options: [
            "The speed of website loading",
            "The percentage of visitors who complete a desired action",
            "The number of social followers",
            "The email open rate"
          ],
          correctAnswer: 1
        },
        {
          question: "What is LinkedIn's main advantage for B2B marketing?",
          options: [
            "Entertainment content",
            "Professional networking and targeting",
            "Video streaming",
            "Gaming community"
          ],
          correctAnswer: 1
        },
        {
          question: "What is A/B testing?",
          options: [
            "Testing website speed",
            "Comparing two versions to see which performs better",
            "Testing alphabetical order",
            "Testing battery life"
          ],
          correctAnswer: 1
        }
      ],
      createdAt: new Date("2026-02-18"),
      applicants: 18,
      qualified: 12
    }
  ]);
  const [candidates, setCandidates] = useState<Candidate[]>([
    {
      id: "c1",
      jobId: "1",
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+1 555-0123",
      appliedDate: new Date("2026-02-16"),
      status: "qualified",
      score: 5
    },
    {
      id: "c2",
      jobId: "1",
      name: "Michael Chen",
      email: "m.chen@email.com",
      phone: "+1 555-0124",
      appliedDate: new Date("2026-02-17"),
      status: "qualified",
      score: 4
    },
    {
      id: "c3",
      jobId: "1",
      name: "Emily Davis",
      email: "emily.d@email.com",
      phone: "+1 555-0125",
      appliedDate: new Date("2026-02-17"),
      status: "rejected"
    },
    {
      id: "c4",
      jobId: "2",
      name: "David Martinez",
      email: "david.m@email.com",
      phone: "+1 555-0126",
      appliedDate: new Date("2026-02-19"),
      status: "qualified",
      score: 5
    }
  ]);
  const [isCreatingJob, setIsCreatingJob] = useState(false);
  const [viewingJobId, setViewingJobId] = useState<string | null>(null);
  const [publicJobView, setPublicJobView] = useState<string | null>(null);

  const handleLogin = (email: string, name: string) => {
    setUser({ email, name });
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setActiveView("dashboard");
  };

  const handleCreateJob = (jobData: { title: string; description: string; mcqs: MCQ[] }) => {
    const newJob: Job = {
      id: Date.now().toString(),
      ...jobData,
      createdAt: new Date(),
      applicants: 0,
      qualified: 0
    };
    setJobs([newJob, ...jobs]);
    setIsCreatingJob(false);
    setActiveView("links");
  };

  const handleCandidateSubmit = (data: {
    jobId: string;
    name: string;
    email: string;
    phone: string;
    resume: File | null;
    passed: boolean;
  }) => {
    const newCandidate: Candidate = {
      id: Date.now().toString(),
      jobId: data.jobId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      appliedDate: new Date(),
      status: data.passed ? "qualified" : "rejected",
      score: data.passed ? 5 : undefined
    };
    setCandidates([...candidates, newCandidate]);
    
    // Update job stats
    setJobs(jobs.map(job => 
      job.id === data.jobId 
        ? {
            ...job,
            applicants: job.applicants + 1,
            qualified: data.passed ? job.qualified + 1 : job.qualified
          }
        : job
    ));
  };

  const stats = {
    totalJobs: jobs.length,
    totalApplicants: jobs.reduce((sum, job) => sum + job.applicants, 0),
    qualifiedCandidates: jobs.reduce((sum, job) => sum + job.qualified, 0),
    successRate: jobs.length > 0 
      ? Math.round((jobs.reduce((sum, job) => sum + job.qualified, 0) / 
          jobs.reduce((sum, job) => sum + job.applicants, 0)) * 100) || 0
      : 0
  };

  // Public assessment view
  if (publicJobView) {
    const job = jobs.find(j => j.id === publicJobView);
    if (job) {
      return (
        <>
          <CandidateAssessment
            job={job}
            onSubmit={handleCandidateSubmit}
          />
          <Toaster />
        </>
      );
    }
  }

  if (!isAuthenticated) {
    return (
      <>
        <AuthPage onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeView={activeView} onViewChange={setActiveView} onLogout={handleLogout} />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {activeView === "dashboard" && <Dashboard stats={stats} />}

          {activeView === "links" && !isCreatingJob && !viewingJobId && (
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
              >
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Hiring Links</h1>
                  <p className="text-gray-600 mt-1">Create and manage your job postings</p>
                </div>
                <Button
                  onClick={() => setIsCreatingJob(true)}
                  className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Link
                </Button>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {jobs.map((job, index) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <JobLinkCard
                      job={job}
                      onViewCandidates={(jobId) => setViewingJobId(jobId)}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeView === "links" && isCreatingJob && (
            <CreateJobLink
              onSave={handleCreateJob}
              onCancel={() => setIsCreatingJob(false)}
            />
          )}

          {activeView === "links" && viewingJobId && (
            <div>
              <Button
                variant="ghost"
                onClick={() => setViewingJobId(null)}
                className="mb-4"
              >
                ← Back to Links
              </Button>
              <CandidatesView
                jobTitle={jobs.find(j => j.id === viewingJobId)?.title || ""}
                candidates={candidates.filter(c => c.jobId === viewingJobId)}
              />
            </div>
          )}

          {activeView === "candidates" && (
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h1 className="text-3xl font-bold text-gray-900">All Candidates</h1>
                <p className="text-gray-600 mt-1">View and manage all applicants</p>
              </motion.div>

              {jobs.map((job) => {
                const jobCandidates = candidates.filter(c => c.jobId === job.id);
                if (jobCandidates.length === 0) return null;
                return (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <CandidatesView
                      jobTitle={job.title}
                      candidates={jobCandidates}
                    />
                  </motion.div>
                );
              })}
            </div>
          )}

          {activeView === "settings" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
              <div className="max-w-2xl">
                <p className="text-gray-600">Settings and preferences will be available here.</p>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      <Toaster />
    </div>
  );
}

export default App;
