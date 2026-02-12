import { motion } from "motion/react";
import { AlertCircle, CheckCircle, ExternalLink, Clock, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

interface BackendURL {
  url: string;
  version_count: number;
  latest_timestamp?: string;
}

interface DashboardScreenProps {
  onViewChanges: (url: string) => void; // 🔥 URL instead of ID
}

export function DashboardScreen({ onViewChanges }: DashboardScreenProps) {

  const [documents, setDocuments] = useState<BackendURL[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch monitored URLs
  useEffect(() => {
    async function fetchDocuments() {
      try {
        const res = await fetch("http://127.0.0.1:8000/urls");
        const data = await res.json();
        setDocuments(data || []);
      } catch (err) {
        console.error("Failed to fetch monitored URLs:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchDocuments();
  }, []);

  // Stats
  const totalDocuments = documents.length;
  const changesDetected = documents.filter(d => d.version_count > 1).length;
  const noChanges = documents.filter(d => d.version_count <= 1).length;

  return (
    <div className="p-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of monitored Aruba documentation</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Total Monitored" value={totalDocuments} icon={<TrendingUp />} color="blue" />
        <StatCard title="Changes Detected" value={changesDetected} icon={<AlertCircle />} color="orange" />
        <StatCard title="Up to Date" value={noChanges} icon={<CheckCircle />} color="green" />
      </div>

      {/* Documents Table */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white rounded-xl border shadow-sm overflow-hidden"
      >

        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">Monitored Documents</h2>
        </div>

        {loading ? (
          <p className="p-6 text-gray-500">Loading monitored URLs...</p>
        ) : documents.length === 0 ? (
          <p className="p-6 text-gray-500">No Aruba URLs monitored yet.</p>
        ) : (

          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">Document</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">Source</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">Last Checked</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">Status</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">

              {documents.map((doc, index) => (

                <tr key={index} className="hover:bg-gray-50 transition">

                  {/* Document Name */}
                  <td className="px-6 py-4 font-medium">
                    Aruba API Documentation
                  </td>

                  {/* Source URL */}
                  <td className="px-6 py-4">
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-blue-600"
                    >
                      <span className="truncate max-w-sm">{doc.url}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </td>

                  {/* Timestamp */}
                  <td className="px-6 py-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {doc.latest_timestamp
                        ? new Date(doc.latest_timestamp).toLocaleString()
                        : "N/A"}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    {doc.version_count > 1 ? (
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
                        {doc.version_count - 1} Changes
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                        No Changes
                      </span>
                    )}
                  </td>

                  {/* 🔥 View Changes Button */}
                  <td className="px-6 py-4">
                    <button
                      onClick={() => onViewChanges(doc.url)}
                      className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                    >
                      View Details
                    </button>
                  </td>

                </tr>

              ))}

            </tbody>
          </table>

        )}

      </motion.div>

    </div>
  );
}


// Reusable Stat Card
interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: "blue" | "orange" | "green";
}

function StatCard({ title, value, icon, color }: StatCardProps) {

  const colors = {
    blue: "bg-blue-100 text-blue-600",
    orange: "bg-orange-100 text-orange-600",
    green: "bg-green-100 text-green-600"
  };

  return (
    <motion.div className="bg-white rounded-xl p-6 border shadow-sm">

      <div className="flex justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colors[color]}`}>
          {icon}
        </div>

        <span className="text-2xl font-bold">{value}</span>
      </div>

      <h3 className="text-gray-600">{title}</h3>

    </motion.div>
  );
}
