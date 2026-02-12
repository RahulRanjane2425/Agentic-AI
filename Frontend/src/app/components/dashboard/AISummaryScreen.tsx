import { motion } from "motion/react";
import { ArrowLeft, Sparkles, AlertTriangle, TrendingUp, Trash2, Info } from "lucide-react";

interface AISummaryScreenProps {
  onBack: () => void;
}

export function AISummaryScreen({ onBack }: AISummaryScreenProps) {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Comparison
        </button>
        
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">AI Change Summary</h1>
            <p className="text-gray-600">GDPR Compliance Guidelines - Analysis</p>
          </div>
        </div>
      </div>

      {/* Overall Impact */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200 rounded-xl p-6 mb-6"
      >
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-semibold text-gray-900">High Impact Changes Detected</h3>
              <span className="px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded-full">
                HIGH
              </span>
            </div>
            <p className="text-gray-700 leading-relaxed">
              The updated GDPR guidelines introduce stricter data minimization requirements and new logging obligations. 
              Your organization should review current data processing practices immediately.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Change Categories */}
      <div className="space-y-6">
        {/* New Rules Added */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
        >
          <div className="bg-green-50 border-b border-green-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">New Rules Added</h3>
              <p className="text-sm text-gray-600">1 new requirement introduced</p>
            </div>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-1 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-gray-900">Data Processing Activity Logging</h4>
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded">
                      HIGH
                    </span>
                  </div>
                  <p className="text-gray-700 mb-3">
                    All data processing activities must be logged and retained for a minimum of 3 years.
                  </p>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-900 mb-1">Action Required</p>
                        <p className="text-sm text-blue-800">
                          Implement comprehensive activity logging system and ensure logs are retained for the required period.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Modified Rules */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
        >
          <div className="bg-yellow-50 border-b border-yellow-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Modified Rules</h3>
              <p className="text-sm text-gray-600">2 existing requirements updated</p>
            </div>
          </div>
          
          <div className="p-6">
            <div className="space-y-6">
              {/* Change 1 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-1 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-gray-900">Data Minimization Requirement</h4>
                    <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded">
                      MEDIUM
                    </span>
                  </div>
                  <div className="mb-3">
                    <p className="text-gray-700 mb-2">
                      <strong>Changed from:</strong> "adequate, relevant and limited to what is necessary"
                    </p>
                    <p className="text-gray-700">
                      <strong>Changed to:</strong> "adequate, relevant and <strong>strictly</strong> limited to what is necessary"
                    </p>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-900 mb-1">Impact Analysis</p>
                        <p className="text-sm text-blue-800">
                          The addition of "strictly" emphasizes a more rigorous standard for data collection. Review all data collection practices.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Change 2 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-1 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-gray-900">Compliance Demonstration</h4>
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded">
                      HIGH
                    </span>
                  </div>
                  <div className="mb-3">
                    <p className="text-gray-700 mb-2">
                      <strong>Changed from:</strong> "demonstrate compliance"
                    </p>
                    <p className="text-gray-700">
                      <strong>Changed to:</strong> "demonstrate compliance through documented processes and regular audits"
                    </p>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-900 mb-1">Action Required</p>
                        <p className="text-sm text-blue-800">
                          Establish formal documentation and audit schedules to demonstrate compliance as required.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Removed Rules */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
        >
          <div className="bg-gray-50 border-b border-gray-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-400 rounded-lg flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Removed Rules</h3>
              <p className="text-sm text-gray-600">No content removed in this update</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Action Summary */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6"
      >
        <h3 className="font-semibold text-gray-900 mb-4">Recommended Next Steps</h3>
        <ul className="space-y-2">
          <li className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
              1
            </span>
            <p className="text-gray-700">Implement comprehensive data processing activity logging system</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
              2
            </span>
            <p className="text-gray-700">Review and tighten data minimization practices to meet "strictly limited" standard</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
              3
            </span>
            <p className="text-gray-700">Establish formal documentation and regular audit schedule for compliance demonstration</p>
          </li>
        </ul>
      </motion.div>
    </div>
  );
}
