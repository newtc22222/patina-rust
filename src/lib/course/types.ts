export type OwnerBox = {
  name: string;
  holds: string;
  gone?: boolean;
};

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "code"; code: string; caption?: string; out?: string }
  | {
      type: "pick";
      prompt: string;
      a: string;
      b: string;
      answer: "a" | "b";
      why: string;
    }
  | {
      type: "steps";
      title: string;
      steps: { label: string; code: string; boxes: OwnerBox[] }[];
    }
  | {
      type: "links";
      items: { href: string; label: string; note: string }[];
    };

export type Choice = { id: string; label: string };

export type Question = {
  id: string;
  prompt: string;
  choices: Choice[];
  answer: string;
  why: string;
};

export type Lesson = {
  slug: string;
  number: number;
  track: string;
  minutes: number;
  title: string;
  summary: string;
  blocks: Block[];
  quiz: Question[];
};
