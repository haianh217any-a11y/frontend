import React, { useState, useEffect } from "react";
import {
  WorkflowStep,
  GetWorkflowStepsResponse,
  UpdateProgressRequest,
} from "@shared/workflow";

export default function WorkflowProcess() {
  const [workflowSteps, setWorkflowSteps] = useState<WorkflowStep[]>([]);
  const [activeStep, setActiveStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch workflow steps from API
  useEffect(() => {
    fetchWorkflowSteps();
  }, []);

  const fetchWorkflowSteps = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/workflow/steps");
      const data: GetWorkflowStepsResponse = await response.json();

      if (data.success) {
        setWorkflowSteps(data.data);
        setError(null);
      } else {
        setError(data.message || "Failed to load workflow steps");
      }
    } catch (err) {
      setError("Network error: Failed to load workflow steps");
      console.error("Error fetching workflow steps:", err);
    } finally {
      setLoading(false);
    }
  };

  // Update user progress when step changes
  const handleStepChange = async (stepId: number) => {
    setActiveStep(stepId);

    try {
      const progressData: UpdateProgressRequest = {
        userId: "default",
        currentStepId: stepId,
      };

      await fetch("/api/workflow/progress", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(progressData),
      });
    } catch (err) {
      console.error("Failed to update progress:", err);
    }
  };

  const currentStep =
    workflowSteps.find((step) => step.id === activeStep) || workflowSteps[0];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải quy trình...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">❌</div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchWorkflowSteps}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  if (!workflowSteps.length) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Không có dữ liệu quy trình</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-8 pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-80 w-full">
            <div className="relative">
              {/* Vertical connecting line */}
              <div className="absolute left-[18px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-black to-gray-300 hidden lg:block"></div>

              {/* Steps List */}
              <div className="space-y-8">
                {workflowSteps.map((step, index) => (
                  <div key={step.id} className="relative">
                    {/* Step Circle */}
                    <div
                      className={`absolute left-0 lg:left-[14px] top-2 w-2.5 h-2.5 rounded-full z-10 ${
                        step.status === "completed"
                          ? "bg-green-500"
                          : step.status === "in_progress"
                            ? "bg-blue-500"
                            : "bg-black"
                      }`}
                    ></div>

                    {/* Step Content */}
                    <div className="pl-8 lg:pl-12">
                      <button
                        onClick={() => handleStepChange(step.id)}
                        className={`text-left transition-colors duration-200 ${
                          activeStep === step.id
                            ? "text-black font-medium"
                            : "text-black/40 font-normal"
                        }`}
                      >
                        <span className="text-sm lg:text-base leading-relaxed block">
                          {step.title}
                        </span>
                        {step.status === "completed" && (
                          <span className="text-xs text-green-600 block mt-1">
                            ✓ Hoàn thành
                          </span>
                        )}
                        {step.status === "in_progress" && (
                          <span className="text-xs text-blue-600 block mt-1">
                            🔄 Đang thực hiện
                          </span>
                        )}
                      </button>
                      {activeStep === step.id && (
                        <div className="lg:hidden mt-2"> {/* Reduced top margin */}
                          <img
                            src={currentStep.imageUrl}
                            alt={currentStep.title}
                            className="w-full h-[150px] object-cover rounded-lg mt-2" /* Added top margin */
                          />
                          <p className="text-sm text-black leading-relaxed whitespace-pre-line mt-2"> {/* Added top margin */}
                            {currentStep.description}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Connecting line between steps on mobile */}
                    {index < workflowSteps.length - 1 && (
                      <div className="lg:hidden w-8 h-px bg-gradient-to-r from-black to-gray-300 ml-1 mt-4"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content for Desktop */}
          <div className="flex-1 hidden lg:block">
            {activeStep && (
              <div className="bg-white rounded-[28px] shadow-[2px_8px_19px_4px_rgba(0,76,153,0.66)] overflow-hidden">
                <div className="p-8">
                  {/* Title */}
                  <h2 className="text-2xl lg:text-[32px] font-bold text-black leading-tight mb-6">
                    {currentStep.title}
                  </h2>

                  {/* Image */}
                  <div className="mb-6">
                    <img
                      src={currentStep.imageUrl}
                      alt={currentStep.title}
                      className="w-full h-[200px] lg:h-[233px] object-cover rounded-[22px]"
                    />
                  </div>

                  {/* Description */}
                  <div className="text-lg lg:text-xl text-black leading-relaxed whitespace-pre-line mb-6">
                    {currentStep.description}
                  </div>

                  {/* Status and Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">Trạng thái:</span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          currentStep.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : currentStep.status === "in_progress"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {currentStep.status === "completed"
                          ? "Hoàn thành"
                          : currentStep.status === "in_progress"
                            ? "Đang thực hiện"
                            : "Chưa bắt đầu"}
                      </span>
                    </div>

                    <div className="text-xs text-gray-500">
                      Cập nhật:{" "}
                      {new Date(currentStep.updatedAt).toLocaleDateString(
                        "vi-VN",
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
