export type Message = { role: "user" | "assistant"; text: string };

export type Photo = { id: string; name: string; size: number; url: string };

export type Draft = {
  story: string;
  time: string;
  location: string;
  role: string;
  name: string;
  contact: string;
  photos: Photo[];
  messages: Message[];
  source: "chat" | "form";
};

export type Complaint = {
  tenantId?: string;
  assignee?: string;
  reference: string;
  code: string;
  draft: Draft;
  status:
    | "Diterima"
    | "Perlu dilengkapi"
    | "Sedang diperiksa"
    | "Dalam tindak lanjut"
    | "Ditutup";
  request?: { id: string; questions: string[]; answered: boolean; cancelled?: boolean };
  responses?: {
    requestId: string;
    questions: string[];
    answers: string[];
    date: string;
  }[];
  audit?: { title: string; date: string; actor: string; note: string }[];
  supplements?: { time: string; location: string; date: string }[];
  events: { title: string; date: string; detail: string }[];
};

export type StaffAction =
  | { kind: "review"; note: string }
  | { kind: "request"; questions: string[]; note: string }
  | { kind: "status"; status: Complaint["status"]; note: string };
