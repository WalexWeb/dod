import { useEffect, useState } from "react";


export interface EditableProgramItem {
  time: string;
  title: string;
  place: string;
  description: string;
}

export interface EditableSpecialization {
  id: string;
  short: string;
  title: string;
  desc: string;
  code: string;
  specialty: string;
}

export interface EditablePhoto {
  src: string;
  cap: string;
}

export interface SiteContent {
  date: string;
  time: string;
  program: EditableProgramItem[];
  specializations: EditableSpecialization[];
  photos: EditablePhoto[];
}

export const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ??
  "";

export function resolveAssetUrl(src: string): string {
  if (!src) return "";
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  return `${API_BASE}${src.startsWith("/") ? src : `/${src}`}`;
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  date: "",
  time: "",
  program: [],
  specializations: [],
  photos: [],
};

function isSiteContent(value: unknown): value is SiteContent {
  if (typeof value !== "object" || value === null) return false;
  const content = value as Record<string, unknown>;
  return (
    typeof content.date === "string" &&
    typeof content.time === "string" &&
    Array.isArray(content.program) &&
    content.program.every(
      (item: unknown) =>
        typeof item === "object" &&
        item !== null &&
        ["time", "title", "place", "description"].every(
          (key) => typeof (item as Record<string, unknown>)[key] === "string",
        ),
    ) &&
    Array.isArray(content.specializations) &&
    content.specializations.every(
      (item: unknown) =>
        typeof item === "object" &&
        item !== null &&
        ["id", "short", "title", "desc", "code", "specialty"].every(
          (key) => typeof (item as Record<string, unknown>)[key] === "string",
        ),
    ) &&
    (typeof content.photos === "undefined" ||
      (Array.isArray(content.photos) &&
        content.photos.every(
          (item: unknown) =>
            typeof item === "object" &&
            item !== null &&
            ["src", "cap"].every(
              (key) => typeof (item as Record<string, unknown>)[key] === "string",
            ),
        )))
  );
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}/api${path}`, {
    ...init,
    headers: {
      ...(init?.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...init?.headers,
    },
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Ошибка запроса: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export async function getSiteContent(): Promise<SiteContent> {
  const content = await request<SiteContent>("/content");
  if (!isSiteContent(content)) {
    throw new Error("Сервер вернул неверный формат настроек сайта.");
  }
  return content;
}

export async function saveSiteContent(content: SiteContent): Promise<SiteContent> {
  return request<SiteContent>("/content", {
    method: "PUT",
    body: JSON.stringify(content),
  });
}

export function useSiteContent(): SiteContent {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);

  useEffect(() => {
    let active = true;
    getSiteContent()
      .then((loaded) => {
        if (active) setContent(loaded);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  return content;
}

export async function getRegistrationNames(): Promise<string[]> {
  return request<string[]>("/registrations");
}

export async function clearRegistrations(): Promise<number> {
  const result = await request<{ deletedCount: number }>("/registrations", {
    method: "DELETE",
  });
  return result.deletedCount;
}

export async function addRegistration(
  name: string,
  participantType: "APPLICANT" | "PARENT" | "TEACHER",
): Promise<void> {
  await request("/registrations", {
    method: "POST",
    body: JSON.stringify({ name, participantType }),
  });
}

export async function uploadPhoto(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("photo", file);
  const result = await request<{ src: string }>("/photos/upload", {
    method: "POST",
    body: formData,
  });
  return result.src;
}

export async function loginAdmin(password: string): Promise<boolean> {
  const result = await request<{ authorized: boolean }>("/admin/login", {
    method: "POST",
    body: JSON.stringify({ password }),
  });
  return result.authorized;
}
