import { apiFetch } from "../utils/api";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

/**
 * "Continue with Google" button, shared by the landing page and Login/Signup.
 *  - onError(message)        called when sign-in fails
 *  - onLoading(true/false)   optional, lets a page show "Please wait..."
 *  - maxWidth                widest the button may be (Google allows up to 400)
 *  - hideIfNotConfigured     render nothing when no Client ID is set
 */
function GoogleSignIn({
  onError,
  onLoading,
  maxWidth = 400,
  hideIfNotConfigured = false
}) {
  const navigate = useNavigate();
  const boxRef = useRef(null);
  const [width, setWidth] = useState(240);

  // Google's button needs a pixel width, so measure the container
  useEffect(() => {
    if (boxRef.current) {
      const w = boxRef.current.offsetWidth;
      if (w) setWidth(Math.min(maxWidth, Math.max(200, w)));
    }
  }, [maxWidth]);

  if (!GOOGLE_CLIENT_ID) {
    if (hideIfNotConfigured) return null;

    return (
      <button
        type="button"
        disabled
        title="Add VITE_GOOGLE_CLIENT_ID to frontend/.env to enable Google login"
      >
        <span className="google-icon">G</span>
        Continue with Google
      </button>
    );
  }

  async function handleSuccess(credentialResponse) {
    onError?.("");
    onLoading?.(true);

    try {
      const response = await apiFetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: credentialResponse.credential })
      });

      const data = await response.json();

      if (!response.ok || !data.token) {
        throw new Error(data.message || "Google sign-in failed.");
      }

      sessionStorage.setItem("connectlyToken", data.token);
      if (data.user) {
        sessionStorage.setItem("connectlyUser", JSON.stringify(data.user));
      }

      navigate("/dashboard");
    } catch (error) {
      onError?.(error.message || "Google sign-in failed.");
    } finally {
      onLoading?.(false);
    }
  }

  return (
    <div className="google-login-box" ref={boxRef}>
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <GoogleLogin
          onSuccess={handleSuccess}
          onError={() => onError?.("Google sign-in was cancelled or failed.")}
          text="continue_with"
          shape="pill"
          size="large"
          width={width}
          theme={
            document.documentElement.getAttribute("data-theme") === "dark"
              ? "filled_black"
              : "outline"
          }
        />
      </GoogleOAuthProvider>
    </div>
  );
}

export default GoogleSignIn;
