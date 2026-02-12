import { motion } from "motion/react";
import { ArrowLeft, Calendar, FileText, AlertTriangle } from "lucide-react";
import { useEffect, useState } from "react";

interface Version {
  content: string;
  timestamp: string;
}

interface ChangeDetectionScreenProps {
  url: string;
  onBack: () => void;
}

export function ChangeDetectionScreen({ url, onBack }: ChangeDetectionScreenProps) {

  const [oldVersion, setOldVersion] = useState<Version | null>(null);
  const [newVersion, setNewVersion] = useState<Version | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔥 Fetch Version History
  useEffect(() => {
    async function fetchHistory() {

      try {
        const encoded = encodeURIComponent(url);
        const res = await fetch(`http://127.0.0.1:8000/history/${encoded}`);

        const data = await res.json();

        if (data.history.length >= 2) {
          setOldVersion(data.history[data.history.length - 2]);
          setNewVersion(data.history[data.history.length - 1]);
        }

      } catch (err) {
        console.error("Failed to fetch history", err);
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();

  }, [url]);

  if (loading) return <p className="p-8">Loading versions...</p>;

  if (!oldVersion || !newVersion)
    return <p className="p-8">Not enough versions to compare.</p>;

  return (
    <div className="p-8">

      {/* HEADER */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 mb-4"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      <h1 className="text-2xl font-bold mb-4">Change Detection</h1>

      {/* VERSION INFO */}
      <div className="grid grid-cols-2 gap-6 mb-6">

        <VersionCard title="Previous Version" timestamp={oldVersion.timestamp} />
        <VersionCard title="Current Version" timestamp={newVersion.timestamp} />

      </div>

      {/* ALERT */}
      <motion.div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6 flex gap-3">
        <AlertTriangle className="text-orange-600" />
        <p className="text-orange-700">
          Changes detected between last 2 versions.
        </p>
      </motion.div>

      {/* SPLIT VIEW */}
      <motion.div className="bg-white rounded-xl border shadow-sm overflow-hidden">

        <div className="grid grid-cols-2 divide-x">

          <DiffColumn title="Old Version" content={oldVersion.content} />
          <DiffColumn title="New Version" content={newVersion.content} highlight />

        </div>

      </motion.div>

    </div>
  );
}

// ------------------------

function VersionCard({ title, timestamp }: any) {
  return (
    <motion.div className="bg-white border rounded-xl p-4 flex gap-3">
      <Calendar className="text-blue-500" />
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="font-semibold">{new Date(timestamp).toLocaleString()}</p>
      </div>
    </motion.div>
  );
}

// ------------------------

function DiffColumn({ title, content, highlight = false }: any) {

  return (
    <div className={`p-6 ${highlight ? "bg-gray-50" : ""}`}>
      <div className="flex items-center gap-2 mb-4">
        <FileText />
        <h3 className="font-semibold">{title}</h3>
      </div>

      <pre className="whitespace-pre-wrap text-sm text-gray-700">
        {content.slice(0, 4000)}
      </pre>
    </div>
  );
}
