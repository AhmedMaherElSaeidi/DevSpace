import { useEffect, useState } from "react";
import { fetchProfile } from "../services/profile.js";

export function useProfile() {
  const [state, setState] = useState({ profile: null, failed: false });

  useEffect(() => {
    fetchProfile()
      .then((profile) => setState({ profile, failed: false }))
      .catch((error) => {
        console.error(error);
        setState({ profile: null, failed: true });
      });
  }, []);

  return state;
}
