import { useState } from "react";
import { motion } from "motion/react";
import { Link2, Sparkles, Shield, Clock, ArrowRight } from "lucide-react";

interface URLInputScreenProps {
  onSubmit?: (url: string) => void;
}

export function URLInputScreen({ onSubmit }: URLInputScreenProps) {

  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Strong Aruba URL Validation
  function isArubaUrl(link: string) {
    return link.startsWith("https://developer.arubanetworks.com/central/docs");
  }

  // ✅ Backend Call
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!url.trim()) return;

    if (!isArubaUrl(url)) {
      setResult("❌ Only Aruba Central documentation URLs allowed");
      return;
    }

    try {
      setLoading(true);
      setResult("🔄 Connecting to backend...");

      const response = await fetch("http://127.0.0.1:8000/monitor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      // ✅ Handle backend HTTP errors
      if (!response.ok) {
        const errorData = await response.json();
        setResult(`❌ ${errorData.detail || "Backend error occurred"}`);
        return;
      }

      const data = await response.json();

      setResult(
        data.is_new_version
          ? "✅ New Aruba documentation version stored"
          : "ℹ️ No changes detected"
      );

      if (onSubmit) {
        onSubmit(url);
      }

      setUrl("");

    } catch (error) {
      console.error(error);
      setResult("❌ Cannot reach backend. Is server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-6">

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl w-full"
      >

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            AGENTIC-AI
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Monitor Aruba API documentation and detect version changes automatically.
          </p>
        </div>

        {/* Input Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-8"
        >

          <label className="block text-sm font-medium text-gray-700 mb-3">
            Enter Aruba Documentation URL
          </label>

          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Link2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://developer.arubanetworks.com/central/docs/..."
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 flex items-center gap-2 font-medium"
            >
              {loading ? "Monitoring..." : "Start Monitoring"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* ✅ Result Message */}
          {result && (
            <p className="text-sm mt-4 text-blue-600">
              {result}
            </p>
          )}

        </motion.form>

        {/* Features */}
        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white rounded-xl p-6 border">
            <Shield className="w-6 h-6 text-blue-600 mb-3" />
            <h3 className="font-semibold">Secure Monitoring</h3>
            <p className="text-sm text-gray-600">
              Only Aruba documentation tracked securely
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border">
            <Clock className="w-6 h-6 text-indigo-600 mb-3" />
            <h3 className="font-semibold">Version Tracking</h3>
            <p className="text-sm text-gray-600">
              Complete version history of API docs
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border">
            <Sparkles className="w-6 h-6 text-purple-600 mb-3" />
            <h3 className="font-semibold">AI Change Detection</h3>
            <p className="text-sm text-gray-600">
              Detect meaningful API changes automatically
            </p>
          </div>

        </motion.div>

      </motion.div>
    </div>
  );
}
