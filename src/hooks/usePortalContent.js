import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  clearSession,
  getDashboard,
  getProfile,
  getSection,
  getStoredSession,
} from "../utils/utility";

export default function usePortalContent(role, kind, slug) {
  const navigate = useNavigate();
  const [session, setSession] = useState(() => getStoredSession());
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const activeSession = getStoredSession();

    if (!activeSession || activeSession.role?.toLowerCase() !== role.toLowerCase()) {
      clearSession();
      navigate("/", { replace: true });
      return;
    }

    let isCancelled = false;

    setSession(activeSession);
    setLoading(true);
    setError("");

    const loadContent = async () => {
      try {
        let response;

        if (kind === "dashboard") {
          response = await getDashboard(role, activeSession.token);
        } else if (kind === "profile") {
          response = await getProfile(role, activeSession.token);
        } else {
          response = await getSection(role, slug, activeSession.token);
        }

        if (!isCancelled) {
          setData(response);
        }
      } catch (requestError) {
        if (isCancelled) {
          return;
        }

        if (requestError.status === 401 || requestError.status === 403) {
          clearSession();
          navigate("/", { replace: true });
          return;
        }

        setError(requestError.message || "Unable to load data.");
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    loadContent();

    return () => {
      isCancelled = true;
    };
  }, [kind, navigate, role, slug]);

  return {
    session,
    data,
    loading,
    error,
  };
}
