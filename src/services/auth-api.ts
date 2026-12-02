import { getApiBaseUrl } from "@/services/auth-core.ts";
import { sessionClient } from "@/services/session-client.ts";
import { platformLoginUrl } from "@/utils/platform.ts";

/**
 * End the browser session and send the visitor to the platform login.
 * Login, signup, and onboarding live on the platform, not this site.
 */
export const logout = async (): Promise<void> => {
  try {
    const response = await sessionClient.request(
      `${getApiBaseUrl()}/api/v1/auth/sessions/current`,
      {
        method: "DELETE",
        headers: { Accept: "application/json" },
      },
    );

    if (!response.ok) {
      console.warn(
        "Logout request failed, clearing local session state anyway",
      );
    }
  } catch (error) {
    console.error("Logout error:", error);
  } finally {
    sessionClient.clear();
    window.location.assign(platformLoginUrl);
  }
};
