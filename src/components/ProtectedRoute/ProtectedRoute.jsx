import { useEffect, useRef } from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({
  isLoggedIn,
  isAuthChecked,
  onUnauthorized,
  children,
}) {
  const wasLoggedIn = useRef(false);
  const shouldRedirect = isAuthChecked && !isLoggedIn;

  useEffect(() => {
    if (isLoggedIn) {
      wasLoggedIn.current = true;
    }
  }, [isLoggedIn]);

  useEffect(() => {
    if (shouldRedirect && !wasLoggedIn.current) {
      onUnauthorized();
    }
  }, [shouldRedirect, onUnauthorized]);

  if (!isAuthChecked) {
    return null;
  }

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
