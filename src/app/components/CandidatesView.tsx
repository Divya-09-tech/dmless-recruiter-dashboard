import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Download, Mail, Phone, Calendar, CheckCircle, XCircle } from "lucide-react";
import { motion } from "motion/react";

interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  appliedDate: Date;
  status: "qualified" | "rejected";
  score?: number;
}

interface CandidatesViewProps {
  jobTitle: string;
  candidates: Candidate[];
}

export function CandidatesView({ jobTitle, candidates }: CandidatesViewProps) {
  const qualified = candidates.filter((c) => c.status === "qualified");
  const rejected = candidates.filter((c) => c.status === "rejected");

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900">{jobTitle}</h1>
        <p className="text-gray-600 mt-1">
          {candidates.length} total applicants • {qualified.length} qualified • {rejected.length} rejected
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{candidates.length}</div>
              <p className="text-sm text-gray-600 mt-1">Total Applications</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{qualified.length}</div>
              <p className="text-sm text-gray-600 mt-1">Qualified</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">{rejected.length}</div>
              <p className="text-sm text-gray-600 mt-1">Rejected</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Qualified Candidates */}
      {qualified.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                Qualified Candidates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {qualified.map((candidate, index) => (
                  <motion.div
                    key={candidate.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <Avatar>
                        <AvatarFallback className="bg-green-600 text-white">
                          {candidate.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-900">{candidate.name}</div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {candidate.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {candidate.phone}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {candidate.appliedDate.toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      {candidate.score && (
                        <Badge className="bg-green-600">Score: {candidate.score}/5</Badge>
                      )}
                    </div>
                    <Button size="sm" variant="outline" className="ml-4">
                      <Download className="h-4 w-4 mr-2" />
                      Resume
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Rejected Candidates */}
      {rejected.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <XCircle className="h-5 w-5 text-red-600" />
                Rejected Candidates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {rejected.map((candidate, index) => (
                  <motion.div
                    key={candidate.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback className="bg-red-600 text-white">
                          {candidate.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-gray-900">{candidate.name}</div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {candidate.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {candidate.appliedDate.toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Badge variant="destructive">Failed Assessment</Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
