import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Link2, Copy, Users, Calendar, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";

interface JobLinkCardProps {
  job: {
    id: string;
    title: string;
    description: string;
    createdAt: Date;
    applicants: number;
    qualified: number;
  };
  onViewCandidates: (jobId: string) => void;
}

export function JobLinkCard({ job, onViewCandidates }: JobLinkCardProps) {
  const link = `${window.location.origin}/apply/${job.id}`;

  const copyLink = () => {
    navigator.clipboard.writeText(link);
    toast.success("Link copied to clipboard!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="flex items-center gap-2">
                {job.title}
                <Badge variant="secondary" className="text-xs">
                  Active
                </Badge>
              </CardTitle>
              <CardDescription className="mt-2 line-clamp-2">
                {job.description}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <Users className="h-5 w-5 mx-auto text-gray-600 mb-1" />
              <div className="font-semibold">{job.applicants}</div>
              <div className="text-xs text-gray-600">Applicants</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <Users className="h-5 w-5 mx-auto text-green-600 mb-1" />
              <div className="font-semibold text-green-600">{job.qualified}</div>
              <div className="text-xs text-gray-600">Qualified</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <Calendar className="h-5 w-5 mx-auto text-gray-600 mb-1" />
              <div className="text-xs text-gray-600 mt-1">
                {job.createdAt.toLocaleDateString()}
              </div>
            </div>
          </div>

          {/* Link */}
          <div className="flex items-center gap-2 p-3 bg-violet-50 rounded-lg">
            <Link2 className="h-4 w-4 text-violet-600 flex-shrink-0" />
            <input
              type="text"
              value={link}
              readOnly
              className="flex-1 bg-transparent text-sm text-violet-700 outline-none"
            />
            <Button size="sm" variant="ghost" onClick={copyLink}>
              <Copy className="h-4 w-4" />
            </Button>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              onClick={() => onViewCandidates(job.id)}
              className="flex-1"
              variant="outline"
            >
              <Users className="h-4 w-4 mr-2" />
              View Candidates
            </Button>
            <Button size="icon" variant="outline" onClick={copyLink}>
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
