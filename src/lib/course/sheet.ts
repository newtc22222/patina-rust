export type SheetRow = { name: string; means: string };

export const bindingRows: SheetRow[] = [
  { name: "let x = 1;", means: "Immutable binding. Assignment later is an error." },
  { name: "let mut y = 1;", means: "This name may be assigned or mutated through." },
  { name: "let x = x + 1;", means: "Shadow. A new binding. The type may change." },
  { name: "const N: u32 = 1;", means: "Compile-time value. The type is required." },
];

export const textRows: SheetRow[] = [
  { name: '"ore"', means: "A &str literal. Borrowed. Cannot grow." },
  { name: "String::from(\"ore\")", means: "An owned, growable buffer." },
  { name: "&owned", means: "Borrow a String as &str, if the function only reads." },
  { name: ".to_string()", means: "Make an owned String from borrowed text." },
  { name: "'R'", means: "A char. One Unicode scalar. Not a string." },
];

export const ownerRows: SheetRow[] = [
  { name: "One owner", means: "Every value has a single owner at a time." },
  { name: "Move", means: "Assigning a String retires the old name." },
  { name: "Copy", means: "i32, bool, char, and &T are copied instead." },
  { name: "Clone", means: ".clone() when you truly need a second String." },
  { name: "Drop", means: "The owner ending frees what it still owns." },
];

export const borrowRows: SheetRow[] = [
  { name: "&T", means: "Shared borrow. Any number of readers." },
  { name: "&mut T", means: "Exclusive borrow. One writer. No readers beside it." },
  { name: "Last use", means: "A borrow ends when you stop using it, then you may borrow differently." },
  { name: "&str param", means: "Accepts literals and borrowed Strings." },
  { name: "No dangling", means: "You cannot return a reference to a local." },
];

export const errorRows: SheetRow[] = [
  { name: "Option<T>", means: "Some(v) or None. Missing is not null." },
  { name: "Result<T, E>", means: "Ok(v) or Err(e). Recoverable failure." },
  { name: "?", means: "Return the Err (or None). Keep going on Ok (or Some)." },
  { name: "unwrap", means: "Panic on None or Err. For bugs, not for user input." },
  { name: "match", means: "Exhaustive. The compiler lists any arm you skip." },
];

export const compilerRows: SheetRow[] = [
  {
    name: "cannot assign twice to immutable variable",
    means: "The binding was not mut. Add mut, or stop assigning.",
  },
  {
    name: "use of moved value",
    means: "Ownership already transferred. Borrow, clone, or use the new owner.",
  },
  {
    name: "cannot borrow as mutable",
    means: "A shared borrow is still in use, or another writer already exists.",
  },
  {
    name: "mismatched types",
    means: "Two if branches, or a value and its expected type, disagree.",
  },
  {
    name: "expected function, found macro",
    means: "You called println without the !.",
  },
  {
    name: "? operator cannot be used here",
    means: "The function does not return Result or Option, so the error has nowhere to go.",
  },
];

export const furtherRows: SheetRow[] = [
  { name: "if let Some(n) = &v", means: "One pattern. The & keeps ownership. Without it, a String moves out." },
  { name: "while let Some(x) = pop()", means: "Take owned items until the Option is None." },
  { name: "|n| n + 1", means: "A closure. It borrows captured names unless you write move." },
  { name: ".iter()", means: "Borrow each element. The collection stays." },
  { name: ".into_iter()", means: "Move each element out. for item in vec uses this." },
  { name: ".collect()", means: "Run the iterator into a collection. Name the type if it cannot be inferred." },
  { name: "map.get(key)", means: "Option<&V>. Does not remove the entry." },
  { name: "pub struct", means: "The type is visible. Fields stay private until each one is pub." },
  { name: "#[derive(Debug, Clone)]", means: ":? for Debug. .clone() for a second owner." },
  { name: "{}", means: "Display. You write the impl. {:?} is Debug." },
];
