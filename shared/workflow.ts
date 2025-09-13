// Shared API interfaces for workflow system

export interface WorkflowStep {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  status: "pending" | "in_progress" | "completed";
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowProgress {
  userId?: string;
  currentStepId: number;
  completedSteps: number[];
  startedAt: string;
  lastActivity: string;
}

// API Request/Response interfaces
export interface GetWorkflowStepsResponse {
  success: boolean;
  data: WorkflowStep[];
  message?: string;
}

export interface GetWorkflowStepResponse {
  success: boolean;
  data: WorkflowStep | null;
  message?: string;
}

export interface UpdateStepStatusRequest {
  stepId: number;
  status: WorkflowStep["status"];
  userId?: string;
}

export interface UpdateStepStatusResponse {
  success: boolean;
  data: WorkflowStep | null;
  message?: string;
}

export interface GetProgressResponse {
  success: boolean;
  data: WorkflowProgress | null;
  message?: string;
}

export interface UpdateProgressRequest {
  userId?: string;
  currentStepId: number;
  completedSteps?: number[];
}

export interface UpdateProgressResponse {
  success: boolean;
  data: WorkflowProgress | null;
  message?: string;
}

// External integration interfaces
export interface LovableIntegrationRequest {
  action: "sync_progress" | "get_status" | "update_step";
  userId?: string;
  data?: any;
}

export interface LovableIntegrationResponse {
  success: boolean;
  data: any;
  message?: string;
}
