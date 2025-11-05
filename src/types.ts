export type DeployOpenResponse = {
  id: string;
  projectId: string;
  missing_hashes: string[];
  preview_url?: string;
};

export type PresignResponse = {
  url: string;
  headers?: Record<string, string>;
};

export type WhoAmI = { user: { id: string; email: string; name?: string } };

