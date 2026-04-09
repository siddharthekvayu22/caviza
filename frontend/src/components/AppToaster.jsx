import { Toaster } from "react-hot-toast";

const AppToaster = () => {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: "var(--color-card)",
          color: "var(--color-foreground)",
          border: "1px solid var(--color-border)",
        },
        success: {
          iconTheme: {
            primary: "var(--color-primary)",
            secondary: "var(--color-primary-foreground)",
          },
        },
        error: {
          iconTheme: {
            primary: "var(--color-destructive)",
            secondary: "var(--color-background)",
          },
        },
      }}
    />
  );
};

export default AppToaster;