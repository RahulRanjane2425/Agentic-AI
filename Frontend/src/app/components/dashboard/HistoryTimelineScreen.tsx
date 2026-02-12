import { motion } from "motion/react";
import { ArrowLeft, Calendar, FileText, GitCompare, Clock } from "lucide-react";
import { useEffect, useState } from "react";

interface HistoryTimelineScreenProps {
  url: string;
  onBack: () => void;
  onCompare: (oldVersion: string, newVersion: string) => void;
}

interface Version {
  hash: string;
  timestamp: string;
  content: string;
}

export function HistoryTimelineScreen({
  url,
  onBack,
  onCompare
}: HistoryTimelineScreenProps) {

  const [versions, setVersions] = useState<Version[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 Fetch version history from backend
  useEffect(() => {
    async function fetchHistory() {
      try {

        const encodedURL = encodeURIComponent(url);
        const res = await fetch(`http://127.0.0.1:8000/history/${encodedURL}`);
        const data = await res.json();

        // Latest first
        setVersions(data.history.reverse());

      } catch (err) {
        console.error("Failed to fetch history", err);
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();
  }, [url]);

  return (
    <div className="p-8">

      {/* Header */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Dashboard
      </button>

      <h1 className="text-3xl font-bold mb-8">Version History</h1>

      {loading && <p>Loading history...</p>}

      {!loading && versions.length === 0 && (
        <p>No version history found.</p>
      )}

      <div className="relative">

        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />

        <div className="space-y-8">

          {versions.map((version, index) => {

            const isLatest = index === 0;

            return (
              <motion.div
                key={version.hash}
                className="relative pl-16"
              >

                {/* Dot */}
                <div className={`absolute left-0 w-12 h-12 rounded-full flex items-center justify-center ${
                  isLatest ? "bg-blue-600" : "bg-gray-400"
                }`}>
                  <Calendar className="w-6 h-6 text-white" />
                </div>

                {/* Card */}
                <div className="bg-gray-50 p-6 rounded-xl border">

                  <div className="flex justify-between mb-2">

                    <div>
                      <h3 className="font-semibold">
                        Aruba Version Snapshot
                      </h3>

                      <p className="text-sm text-gray-500">
                        {new Date(version.timestamp).toLocaleString()}
                      </p>
                    </div>

                    {/* Compare Button */}
                    {!isLatest && (
                      <button
                        onClick={() =>
                          onCompare(
                            version.hash,
                            versions[0].hash
                          )
                        }
                        className="px-4 py-2 border rounded-lg hover:bg-gray-100 text-sm"
                      >
                        Compare With Latest
                      </button>
                    )}

                  </div>

                </div>

              </motion.div>
            );
          })}

        </div>
      </div>
    </div>
  );
}
