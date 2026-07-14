import { useEffect, useState } from "react";
import { getProjectVisits, registerProjectVisit } from "@/scripts/visits";

export const useProjectVisits = (projectId: string) => {
  const [visits, setVisits] = useState(0);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      const count = await getProjectVisits(projectId);
      if (mounted) {
        setVisits(count);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [projectId]);

  const register = async () => {
    const count = await registerProjectVisit(projectId);
    setVisits(count);
  };

  return { visits, register };
};
