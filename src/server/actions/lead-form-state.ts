export type LeadFormValues = {
  name: string;
  phone: string;
  email: string;
  enquiryType: string;
  plot: string;
  visitDate: string;
  message: string;
  consent: boolean;
};

export type LeadFormState = {
  status: "idle" | "error";
  message: string;
  fieldErrors: Record<string, string>;
  values: LeadFormValues;
};

export function createInitialLeadFormState(
  initialIntent: string,
  initialPlot: string,
): LeadFormState {
  return {
    status: "idle",
    message: "",
    fieldErrors: {},
    values: {
      name: "",
      phone: "",
      email: "",
      enquiryType: initialIntent,
      plot: initialPlot,
      visitDate: "",
      message: "",
      consent: false,
    },
  };
}
