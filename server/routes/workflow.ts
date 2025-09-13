import { RequestHandler } from "express";
import {
  WorkflowStep,
  WorkflowProgress,
  GetWorkflowStepsResponse,
  GetWorkflowStepResponse,
  UpdateStepStatusRequest,
  UpdateStepStatusResponse,
  GetProgressResponse,
  UpdateProgressRequest,
  UpdateProgressResponse,
  LovableIntegrationRequest,
  LovableIntegrationResponse,
} from "@shared/workflow";

// In-memory storage for demo purposes
// In production, this would be connected to a database
let workflowSteps: WorkflowStep[] = [
  {
    id: 1,
    title: "Tiếp nhận và tư vấn",
    description:
      "Tiếp nhận yêu cầu từ khách hàng đã ký hợp đồng qua các kênh chính thức.\nTư vấn giải pháp, định hướng phương án thực hiện phù hợp mục tiêu và ngân sách của khách hàng.",
    imageUrl:
      "https://api.builder.io/api/v1/image/assets/TEMP/5b32410cbc11ccb658e6ca1400e99f1856c5599b?width=1193",
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Xử lý brief và xây dựng chiến lược",
    description:
      "Phân tích brief của khách hàng để hiểu rõ nhu cầu, mục tiêu và kỳ vọng.\nXây dựng chiến lược triển khai, bao gồm kế hoạch, ngân sách, nguồn lực và KPI.",
    imageUrl:
      "https://api.builder.io/api/v1/image/assets/TEMP/46b1195538b320a87ee542acc2ffe078bba1064c?width=1193",
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Thống nhất, ký hợp đồng và triển khai theo kế hoạch",
    description:
      "Thống nhất nội dung chiến lược và điều khoản hợp đồng.\nKý kết hợp đồng và triển khai các hạng mục công việc theo kế hoạch đã thống nhất.",
    imageUrl:
      "https://api.builder.io/api/v1/image/assets/TEMP/2dbeb73380bd0f27781383f2b3a0e15ce9676b32?width=1193",
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 4,
    title: "Giám sát và nghiệm thu",
    description:
      "Giám sát tiến độ và chất lượng trong suốt quá trình thực hiện.\nNghiệm thu kết quả cùng khách hàng và điều chỉnh (nếu cần) để đạt chất lượng tối ưu.",
    imageUrl:
      "https://api.builder.io/api/v1/image/assets/TEMP/5ab31142c6d091e99d2d0e825ab41f677797b0d5?width=1193",
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 5,
    title: "Vận hành và hỗ trợ",
    description:
      "Vận hành sản phẩm/dịch vụ sau bàn giao theo đúng cam kết hợp đồng.",
    imageUrl:
      "https://api.builder.io/api/v1/image/assets/TEMP/df9dfe00b5a7d96d3281a3c022a81d82bd719f10?width=1193",
    status: "pending",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

let userProgress: Record<string, WorkflowProgress> = {};

// GET /api/workflow/steps - Get all workflow steps
export const getWorkflowSteps: RequestHandler = (req, res) => {
  try {
    const response: GetWorkflowStepsResponse = {
      success: true,
      data: workflowSteps,
      message: "Workflow steps retrieved successfully",
    };
    res.json(response);
  } catch (error) {
    const response: GetWorkflowStepsResponse = {
      success: false,
      data: [],
      message: "Failed to retrieve workflow steps",
    };
    res.status(500).json(response);
  }
};

// GET /api/workflow/steps/:id - Get specific workflow step
export const getWorkflowStep: RequestHandler = (req, res) => {
  try {
    const stepId = parseInt(req.params.id);
    const step = workflowSteps.find((s) => s.id === stepId);

    const response: GetWorkflowStepResponse = {
      success: !!step,
      data: step || null,
      message: step
        ? "Workflow step retrieved successfully"
        : "Workflow step not found",
    };

    res.status(step ? 200 : 404).json(response);
  } catch (error) {
    const response: GetWorkflowStepResponse = {
      success: false,
      data: null,
      message: "Failed to retrieve workflow step",
    };
    res.status(500).json(response);
  }
};

// PUT /api/workflow/steps/:id/status - Update step status
export const updateStepStatus: RequestHandler = (req, res) => {
  try {
    const stepId = parseInt(req.params.id);
    const { status, userId }: UpdateStepStatusRequest = req.body;

    const stepIndex = workflowSteps.findIndex((s) => s.id === stepId);
    if (stepIndex === -1) {
      const response: UpdateStepStatusResponse = {
        success: false,
        data: null,
        message: "Workflow step not found",
      };
      return res.status(404).json(response);
    }

    workflowSteps[stepIndex] = {
      ...workflowSteps[stepIndex],
      status,
      updatedAt: new Date().toISOString(),
    };

    const response: UpdateStepStatusResponse = {
      success: true,
      data: workflowSteps[stepIndex],
      message: "Step status updated successfully",
    };

    res.json(response);
  } catch (error) {
    const response: UpdateStepStatusResponse = {
      success: false,
      data: null,
      message: "Failed to update step status",
    };
    res.status(500).json(response);
  }
};

// GET /api/workflow/progress/:userId - Get user progress
export const getUserProgress: RequestHandler = (req, res) => {
  try {
    const userId = req.params.userId || "default";
    const progress = userProgress[userId];

    const response: GetProgressResponse = {
      success: true,
      data: progress || null,
      message: progress
        ? "Progress retrieved successfully"
        : "No progress found for user",
    };

    res.json(response);
  } catch (error) {
    const response: GetProgressResponse = {
      success: false,
      data: null,
      message: "Failed to retrieve progress",
    };
    res.status(500).json(response);
  }
};

// POST /api/workflow/progress - Update user progress
export const updateUserProgress: RequestHandler = (req, res) => {
  try {
    const {
      userId = "default",
      currentStepId,
      completedSteps,
    }: UpdateProgressRequest = req.body;

    const existingProgress = userProgress[userId];
    const now = new Date().toISOString();

    userProgress[userId] = {
      userId,
      currentStepId,
      completedSteps: completedSteps || existingProgress?.completedSteps || [],
      startedAt: existingProgress?.startedAt || now,
      lastActivity: now,
    };

    const response: UpdateProgressResponse = {
      success: true,
      data: userProgress[userId],
      message: "Progress updated successfully",
    };

    res.json(response);
  } catch (error) {
    const response: UpdateProgressResponse = {
      success: false,
      data: null,
      message: "Failed to update progress",
    };
    res.status(500).json(response);
  }
};

// POST /api/workflow/lovable-integration - Integration endpoint for Lovable
export const lovableIntegration: RequestHandler = (req, res) => {
  try {
    const {
      action,
      userId = "default",
      data,
    }: LovableIntegrationRequest = req.body;

    let responseData: any = null;
    let message = "";

    switch (action) {
      case "sync_progress":
        // Sync progress with Lovable project
        const progress = userProgress[userId];
        responseData = {
          currentStep: progress?.currentStepId || 1,
          completedSteps: progress?.completedSteps || [],
          totalSteps: workflowSteps.length,
          lastActivity: progress?.lastActivity,
        };
        message = "Progress synced successfully";
        break;

      case "get_status":
        // Get current workflow status
        responseData = {
          steps: workflowSteps.map((step) => ({
            id: step.id,
            title: step.title,
            status: step.status,
          })),
          userProgress: userProgress[userId] || null,
        };
        message = "Status retrieved successfully";
        break;

      case "update_step":
        // Update step from Lovable
        if (data?.stepId && data?.status) {
          const stepIndex = workflowSteps.findIndex(
            (s) => s.id === data.stepId,
          );
          if (stepIndex !== -1) {
            workflowSteps[stepIndex].status = data.status;
            workflowSteps[stepIndex].updatedAt = new Date().toISOString();
            responseData = workflowSteps[stepIndex];
            message = "Step updated from Lovable successfully";
          } else {
            throw new Error("Step not found");
          }
        } else {
          throw new Error("Invalid data for update_step action");
        }
        break;

      default:
        throw new Error("Unknown action");
    }

    const response: LovableIntegrationResponse = {
      success: true,
      data: responseData,
      message,
    };

    res.json(response);
  } catch (error) {
    const response: LovableIntegrationResponse = {
      success: false,
      data: null,
      message: error instanceof Error ? error.message : "Integration failed",
    };
    res.status(400).json(response);
  }
};
