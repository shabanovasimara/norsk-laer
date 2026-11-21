import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "@/app/store";
import { baseApi } from "@/shared/api/baseApi";
import { logout as logoutAction } from "./authSlice";

export function useAuth() {
  const { token, user } = useAppSelector((s) => s.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const logout = useCallback(() => {
    dispatch(logoutAction());
    dispatch(baseApi.util.resetApiState());
    navigate("/");
  }, [dispatch, navigate]);

  // Qonaq istifadəçini qeydiyyata yönləndirir, sonra eyni səhifəyə qaytarır
  const requireAuth = useCallback(
    (message = "Davam etmək üçün qeydiyyatdan keçin") => {
      if (token) return true;
      toast.info(message);
      const returnTo = location.pathname + location.search;
      navigate(`/register?returnTo=${encodeURIComponent(returnTo)}`);
      return false;
    },
    [token, location, navigate],
  );

  return {
    token,
    user,
    isAuthenticated: Boolean(token),
    isAdmin: user?.role === "admin",
    isLoading: Boolean(token) && !user,
    logout,
    requireAuth,
  };
}
