export const PRICING: Record<string, { label: string; price: number; type: "basic" | "standard" | "premium" }> = {
  Review: {
    label: "SOP Review",
    price: 500,
    type: "basic",
  },
  Editing: {
    label: "SOP Editing",
    price: 1200,
    type: "standard",
  },
  Writing: {
    label: "SOP Writing",
    price: 2500,
    type: "premium",
  },
};

export const getPriceNPR = (serviceType: string): number => {
  return PRICING[serviceType]?.price || 0;
};

// Khalti accepts amounts in Paisa (1 NPR = 100 Paisa)
export const getPricePaisa = (serviceType: string): number => {
  return getPriceNPR(serviceType) * 100;
};
