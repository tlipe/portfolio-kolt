type VisitResponse = {
  projectId: string;
  total: number;
};

const storageKey = (projectId: string) => `portfolio:visits:${projectId}`;

const readLocalCount = (projectId: string) => {
  if (typeof window === "undefined") {
    return 0;
  }
  const raw = window.localStorage.getItem(storageKey(projectId));
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : 0;
};

const writeLocalCount = (projectId: string, value: number) => {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(storageKey(projectId), String(value));
};

export const registerProjectVisit = async (projectId: string) => {
  const fallback = readLocalCount(projectId) + 1;
  writeLocalCount(projectId, fallback);

  try {
    const response = await fetch("/api/visits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId })
    });
    if (!response.ok) {
      return fallback;
    }
    const data = (await response.json()) as VisitResponse;
    writeLocalCount(projectId, data.total);
    return data.total;
  } catch {
    return fallback;
  }
};

export const getProjectVisits = async (projectId: string) => {
  try {
    const response = await fetch(`/api/visits?projectId=${projectId}`);
    if (!response.ok) {
      return readLocalCount(projectId);
    }
    const data = (await response.json()) as VisitResponse;
    writeLocalCount(projectId, data.total);
    return data.total;
  } catch {
    return readLocalCount(projectId);
  }
};
