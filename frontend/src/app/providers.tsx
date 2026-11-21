import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";

import { useGetMeQuery } from "@/modules/auth/authApi";
import { Toaster } from "@/shared/components/ui/sonner";
import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { router } from "./router";
import { store, useAppSelector } from "./store";

// Token varsa istifadəçi məlumatını serverdən yükləyir (səhifə yenilənəndə)
function AuthBootstrap() {
  const token = useAppSelector((s) => s.auth.token);
  useGetMeQuery(undefined, { skip: !token });
  return null;
}

export function Providers() {
  return (
    <Provider store={store}>
      <TooltipProvider>
        <AuthBootstrap />
        <RouterProvider router={router} />
        <Toaster theme="light" richColors position="top-right" />
      </TooltipProvider>
    </Provider>
  );
}
