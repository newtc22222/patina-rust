export type Term = {
  slug: string;
  name: string;
  body: string;
};

export const terms: Term[] = [
  {
    slug: "binding",
    name: "Binding",
    body: "A name tied to a value with `let`. Immutable unless you wrote `mut`. Not the same thing as the value's owner, though for a local variable they usually start as the same.",
  },
  {
    slug: "borrow",
    name: "Borrow",
    body: "Temporary access to a value you do not own. Shared (`&T`) or exclusive (`&mut T`). Many readers, or one writer, never both at once.",
  },
  {
    slug: "copy",
    name: "Copy",
    body: "A trait for types that are safe to duplicate bitwise: integers, floats, `bool`, `char`, shared references. Assignment copies them. `String` is not `Copy`.",
  },
  {
    slug: "crate",
    name: "Crate",
    body: "A compilation unit: one package Cargo builds. A binary crate has `main`. A library crate is used by other crates.",
  },
  {
    slug: "drop",
    name: "Drop",
    body: "The automatic cleanup when an owner ends. Owned memory is freed here. You do not call `free`, and you do not wait for a garbage collector.",
  },
  {
    slug: "enum",
    name: "Enum",
    body: "A type that is exactly one of several shapes. `Option` and `Result` are enums. `match` has to handle every shape.",
  },
  {
    slug: "expression",
    name: "Expression",
    body: "Code that produces a value. `if`, `loop`, and blocks are expressions. The last expression in a function, with no semicolon, is the return value.",
  },
  {
    slug: "lifetime",
    name: "Lifetime",
    body: "A name, like `'a`, for how long a reference is valid. Usually inferred. You write one when a signature returns a reference tied to an input.",
  },
  {
    slug: "macro",
    name: "Macro",
    body: "Code that writes code, called with `!`. `println!`, `format!`, and `vec!` are macros. They are not functions, which is why the bang is required.",
  },
  {
    slug: "match",
    name: "match",
    body: "A branch on the shape of a value. It is exhaustive: every variant, or a wildcard you chose on purpose. Missing arms are compile errors.",
  },
  {
    slug: "move",
    name: "Move",
    body: "Transfer of ownership. After `let b = a` for a `String`, only `b` is valid. The heap buffer is not cloned unless you call `.clone()`.",
  },
  {
    slug: "mut",
    name: "mut",
    body: "A property of a binding, not of the type. `let mut` can be assigned or mutated through. A new binding decides its own `mut`.",
  },
  {
    slug: "option",
    name: "Option",
    body: "`Some(value)` or `None`. Rust's replacement for null. A `String` is always a string; a maybe-string is `Option<String>`.",
  },
  {
    slug: "owner",
    name: "Owner",
    body: "The single place responsible for a value. When the owner ends or moves the value away, the previous name cannot use it.",
  },
  {
    slug: "result",
    name: "Result",
    body: "`Ok(value)` or `Err(error)`. Recoverable failure. `?` returns the `Err` early and unwraps the `Ok`.",
  },
  {
    slug: "shadowing",
    name: "Shadowing",
    body: "A new `let` with the same name as an older binding. The new one hides the old one and may have a different type. Not mutation.",
  },
  {
    slug: "slice",
    name: "Slice",
    body: "A borrowed view of a contiguous sequence. `&str` is a text slice. `&[i32]` is a slice of integers. Slicing a `String` by byte index must land on a character boundary.",
  },
  {
    slug: "string",
    name: "String",
    body: "An owned, growable text buffer. Build it, append to it, and hand it off by move. Borrow it as `&str` when a function only needs to read.",
  },
  {
    slug: "str",
    name: "&str",
    body: "A borrowed string slice. Literals have this type. The friendliest parameter for “some text, I will only look.”",
  },
  {
    slug: "trait",
    name: "Trait",
    body: "A named set of methods a type can promise. `Copy` is why integers duplicate. `Debug` is `:?`, `Display` is `{}`, and `Clone` is an explicit second owner. This path uses those. It does not ask you to design your own trait.",
  },
  {
    slug: "turbofish",
    name: "Turbofish",
    body: "The `::<>` syntax that states a generic type when inference cannot. `text.parse::<u32>()` is “parse this as a `u32`.”",
  },
  {
    slug: "vec",
    name: "Vec",
    body: "A growable owned list, `Vec<T>`. Iterating by value moves the elements. Iterating with `&` borrows them. `get` returns `Option`; indexing can panic.",
  },
  {
    slug: "closure",
    name: "Closure",
    body: "A function written inline, with no name. `|n| n + 1` reads names from the surrounding scope by borrowing them, unless you write `move`, which transfers the captured values in.",
  },
  {
    slug: "iterator",
    name: "Iterator",
    body: "A walk over a sequence. `iter` borrows, `into_iter` moves. `map` and `filter` describe the walk and do nothing until `collect`, a loop, or something else consumes it.",
  },
  {
    slug: "hash-map",
    name: "HashMap",
    body: "An owned table of keys to values. `insert` moves a `String` key in. `get` borrows the key and returns `Option<&V>`, so a miss is `None` and a hit does not remove the entry.",
  },
  {
    slug: "module",
    name: "Module",
    body: "A named room inside a crate. Items are private to that room unless marked `pub`. `pub` on a struct publishes the type, not its fields. `mod notes;` in `main.rs` loads `notes.rs`.",
  },
];
