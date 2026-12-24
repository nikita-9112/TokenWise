
import { apiRequest } from "./api";

export interface CreateLeadInput {
  publicId: string;
  email: string;
  companyName?: string;
  role?: string;
  monthlySpendBand?: 
    | "under_50"
    | "50_500"
    | "500_1000"
    | "1000_5000"
    | "5000_plus";
  consentToContact: boolean;
}


interface CreateLeadResponse {
  success: boolean;
  message: string;
  data: {
    lead: {
      id: string;
      email: string;
      created_at: string;
    };
    emailSent: boolean;
  };
}


export async function submitLead(input: CreateLeadInput) {
  const response = await apiRequest<CreateLeadResponse>(
    "/leads",
    {
      method: "POST",
      body: JSON.stringify(input),
    }
  );

  return response.data;
}




interface ResendLeadEmailResponse {
  success: boolean;
  message: string;
  data: {
    emailSent: boolean;
  };
}

export async function resendLeadEmail(input: {
  publicId: string;
  email: string;
}) {
  const response = await apiRequest<ResendLeadEmailResponse>(
    "/leads/resend",
    {
      method: "POST",
      body: JSON.stringify(input),
    }
  );

  return response.data;
}
