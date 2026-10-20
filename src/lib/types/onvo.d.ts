declare global {
  interface Window {
    onvo?: {
      pay: (config: {
        publicKey: string;
        paymentIntentId: string;
        paymentType: "one_time" | "subscription";
        customerId?: string;
        subscriptionId?: string;
        locale?: "es" | "en";
        manualSubmit?: boolean;
        onSuccess?: (data: unknown) => void;
        onError?: (data: unknown) => void;
      }) => {
        render: (containerSelector: string) => void;
        submitPayment?: () => void;
      };
    };
  }
}

export {};
