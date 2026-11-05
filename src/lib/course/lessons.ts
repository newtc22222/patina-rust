import type { Lesson } from "@/lib/course/types";
import { furtherLessons } from "@/lib/course/further";

export const lessons: Lesson[] = [
  {
    slug: "why-rust",
    number: 1,
    track: "Start here",
    minutes: 6,
    title: "Why Rust",
    summary: "What the language is for, and the one rule the rest of the course hangs on.",
    blocks: [
      {
        type: "p",
        text: "Rust is a language for programs that have to be fast and have to stay up. Command-line tools, servers, game engines, pieces of browsers, and the slow corners of other languages. It sits near memory, in the same neighborhood as C and C++, without asking you to call free by hand.",
      },
      {
        type: "p",
        text: "The cost is paid before the program runs. Rust checks a set of rules, and if you break them it refuses to build. That feels strict the first week. It is the point. Those checks turn whole classes of crash — use-after-free, double-free, data races in safe code — into compiler errors instead of bugs you meet at 2 a.m.",
      },
      { type: "h", text: "The one idea" },
      {
        type: "p",
        text: "Every value has a single owner. When that owner ends, the value is freed. Other code can look, but only by borrowing, under rules you will meet in the ownership lessons. Almost every “why won’t this compile?” later in Rust is that idea in a different coat.",
      },
      {
        type: "callout",
        title: "Who this path is for",
        text: "You can already read a little code: variables, functions, if. You have not written Rust. You do not need a compiler installed to start. This site does not run your code. The examples are small enough to reason about, and each lesson ends with a check.",
      },
      {
        type: "ul",
        items: [
          "What a Rust program looks like",
          "Bindings, types, and the two kinds of text",
          "Functions, choices, and loops",
          "Ownership and borrowing, including a picture of a move",
          "Structs, enums, Option, and Result",
          "One small program that uses all of it",
        ],
      },
      {
        type: "callout",
        title: "What Rust does not do",
        text: "It does not stop logic bugs. A program can compile and still compute the wrong number. Safe Rust stops memory unsafety and data races. It is not garbage-collected: ordinary values are freed when their owner ends, not later, and not by you.",
      },
    ],
    quiz: [
      {
        id: "why-rust-1",
        prompt: "Rust refuses some programs before they run. The useful reason is:",
        choices: [
          { id: "a", label: "To keep the syntax looking academic" },
          { id: "b", label: "To turn memory bugs and data races into compile errors" },
          { id: "c", label: "Because a Rust program cannot fail once it is running" },
        ],
        answer: "b",
        why: "Rust programs fail at runtime all the time: a missing file, a bad number. The compiler's strictness is about safety, not about pretending the world is perfect.",
      },
      {
        id: "why-rust-2",
        prompt: "Ownership, in one sentence, means:",
        choices: [
          { id: "a", label: "Every value has one owner, and the value is freed when that owner ends" },
          { id: "b", label: "Every variable is global until the process exits" },
          { id: "c", label: "You write free() yourself, the way you do in C" },
        ],
        answer: "a",
        why: "One owner at a time. Drop is automatic at the end of that owner. You do not call free.",
      },
      {
        id: "why-rust-3",
        prompt: "Which job is the kind of thing Rust is built for?",
        choices: [
          { id: "a", label: "A formula in a spreadsheet" },
          { id: "b", label: "A fast, long-running tool that must not leak or double-free" },
          { id: "c", label: "Picking a font for a poster" },
        ],
        answer: "b",
        why: "Rust can also compile to the web through WebAssembly. The center of the language is still reliable, fast programs.",
      },
    ],
  },
  {
    slug: "hello",
    number: 2,
    track: "Start here",
    minutes: 7,
    title: "A first program",
    summary: "fn main, the println! macro, and what a crate is.",
    blocks: [
      {
        type: "p",
        text: "A Rust program starts in a function named main. Here is a whole program.",
      },
      {
        type: "code",
        caption: "hello.rs",
        code: `fn main() {
    println!("Hello, world!");
}`,
        out: "Hello, world!",
      },
      { type: "h", text: "Read it slowly" },
      {
        type: "ul",
        items: [
          "`fn` starts a function.",
          "`main` is the function a binary runs first.",
          "The braces are the body.",
          "`println!` prints a line. The `!` means it is a macro, not a function. Macros can take a format string.",
          "The line ends with `;`. That makes it a statement: do this.",
        ],
      },
      {
        type: "p",
        text: "Text in double quotes is a string. You can drop a name into that string.",
      },
      {
        type: "code",
        code: `fn main() {
    let name = "Ada";
    println!("Hello, {name}!");
}`,
        out: "Hello, Ada!",
      },
      {
        type: "p",
        text: "The older form still works, and a lot of code uses it: `println!(\"Hello, {}!\", name);`. Putting the name in braces has been stable since Rust 1.58. Prefer it.",
      },
      {
        type: "callout",
        title: "Forgot the bang",
        text: "Write `println` with no `!` and the compiler says it expected a function and found the macro `println`. Functions and macros live apart. The bang is how you call the macro.",
      },
      { type: "h", text: "A crate, in one breath" },
      {
        type: "p",
        text: "A project is a crate. Binary crates have `main`. Library crates are meant to be used by other crates. Cargo is the tool that builds them: `cargo new`, then `cargo run`. You can finish this path without Cargo. When you do install Rust, you install rustup, and rustup gives you both the compiler, rustc, and Cargo.",
      },
      {
        type: "callout",
        title: "You are not behind",
        text: "Do not stop to install a toolchain until a lesson makes you want to try something of your own. Reading still counts.",
      },
    ],
    quiz: [
      {
        id: "hello-1",
        prompt: "What does the ! in println! mark?",
        choices: [
          { id: "a", label: "A macro" },
          { id: "b", label: "A mutable variable" },
          { id: "c", label: "The end of the program" },
        ],
        answer: "a",
        why: "Without the bang you are looking for a function named println, and there isn't one. The print macro is `println!`.",
      },
      {
        id: "hello-2",
        prompt: "Which function does a binary crate run first?",
        choices: [
          { id: "a", label: "start" },
          { id: "b", label: "main" },
          { id: "c", label: "init" },
        ],
        answer: "b",
        why: "`fn main` is the entry point. Library crates do not need one.",
      },
      {
        id: "hello-3",
        prompt: 'What does `let name = "Ada"; println!("Hello, {name}!");` print?',
        choices: [
          { id: "a", label: "Hello, {name}!" },
          { id: "b", label: "Hello, Ada!" },
          { id: "c", label: "Hello, name!" },
        ],
        answer: "b",
        why: "Inside a format string, `{name}` is replaced by the value of that binding.",
      },
    ],
  },
  {
    slug: "bindings",
    number: 3,
    track: "Values",
    minutes: 8,
    title: "Bindings",
    summary: "let, mut, shadowing, and why const is a different tool.",
    blocks: [
      {
        type: "p",
        text: "A binding gives a name to a value. By default you cannot assign through that name again.",
      },
      {
        type: "code",
        code: `fn main() {
    let year = 2026;
    let mut score = 0;
    score = score + 1;
    println!("{year} {score}");
}`,
        out: "2026 1",
      },
      {
        type: "p",
        text: "`year = 2027` would not compile. The compiler says you cannot assign twice to an immutable variable, and it hints that you might want `mut`. Take the hint only when the value really changes. Most names should not.",
      },
      { type: "h", text: "Shadowing is a new name" },
      {
        type: "p",
        text: "You can write `let` again with the same name. That is not mutation. It is a new binding that hides the old one, and the new one may have a different type.",
      },
      {
        type: "code",
        code: `fn main() {
    let spaces = "   ";
    let spaces = spaces.len();
    println!("{spaces}");
}`,
        out: "3",
      },
      {
        type: "p",
        text: "The first `spaces` is text. The second is a number, the length. This is handy at the top of a function, when you parse an input and then only want the parsed form. It is a bad habit in the middle of a long function, where a reader can no longer tell which `spaces` you mean.",
      },
      { type: "h", text: "const is different" },
      {
        type: "code",
        code: `const MAX_MINUTES: u32 = 180;

fn main() {
    println!("{MAX_MINUTES}");
}`,
        out: "180",
      },
      {
        type: "ul",
        items: [
          "`const` needs a type. `u32` is an unsigned 32-bit integer.",
          "The value must be known at compile time. No reading a file. No “whatever the user typed.”",
          "The name is conventionally `SCREAMING_SNAKE`.",
        ],
      },
      {
        type: "callout",
        title: "mut belongs to the binding",
        text: "`let mut score` means this name can be used to change the value. It is not a different kind of integer. Pass the value somewhere else and the new binding decides its own `mut`.",
      },
    ],
    quiz: [
      {
        id: "bindings-1",
        prompt: "Why does `let year = 2026; year = 2027;` fail?",
        choices: [
          { id: "a", label: "Integers cannot change in Rust" },
          { id: "b", label: "Bindings are immutable unless you wrote mut" },
          { id: "c", label: "year is a const" },
        ],
        answer: "b",
        why: "Add `mut` and the assignment is legal. The type was never the problem.",
      },
      {
        id: "bindings-2",
        prompt: "What is shadowing?",
        choices: [
          { id: "a", label: "Changing a value in place" },
          { id: "b", label: "A new let with the same name, hiding the previous binding" },
          { id: "c", label: "A warning you are required to fix" },
        ],
        answer: "b",
        why: "The new binding can even have a different type. Plain assignment cannot do that.",
      },
      {
        id: "bindings-3",
        prompt: "Which declaration is legal?",
        choices: [
          { id: "a", label: "const MAX = 10;" },
          { id: "b", label: "const MAX: u32 = 10;" },
          { id: "c", label: "let mut const MAX = 10;" },
        ],
        answer: "b",
        why: "Constants require a type and a compile-time value. They are not written with `let`.",
      },
    ],
  },
  {
    slug: "types",
    number: 4,
    track: "Values",
    minutes: 9,
    title: "Types, and two kinds of text",
    summary: "Scalars, inference, and the split between String and &str.",
    blocks: [
      {
        type: "p",
        text: "Rust is statically typed. The compiler knows the type of every value. It will often infer it, so you write types where they matter — function signatures, constants, and the places inference gives up — not on every `let`.",
      },
      { type: "h", text: "The scalars" },
      {
        type: "ul",
        items: [
          "Integers: `i32` is the default when the compiler must guess. `u32`, `i64`, and `usize` are common too. `usize` is pointer-sized, and indexing uses it.",
          "Floats: `f64` is the default. Reach for `f32` when you are tight on space.",
          "`bool` is `true` or `false`. Rust will not treat `0` as false.",
          "`char` is one Unicode scalar value, in single quotes: `'A'`. It is not a byte, and it is not a one-letter string.",
        ],
      },
      {
        type: "code",
        code: `fn main() {
    let n: i32 = 42;
    let pi = 3.14;
    let ok = true;
    let letter = 'R';
    println!("{n} {pi} {ok} {letter}");
}`,
        out: "42 3.14 true R",
      },
      { type: "h", text: "Two kinds of text" },
      {
        type: "p",
        text: "This split confuses everyone, so it gets its own section. They are not two spellings of the same thing.",
      },
      {
        type: "ul",
        items: [
          "`&str` (said “string slice”) is borrowed text. Literals like `\"Patina\"` have type `&str`. You can read them. You cannot grow them.",
          "`String` is an owned, growable buffer. You use it when you are building text.",
        ],
      },
      {
        type: "code",
        code: `fn main() {
    let title: &str = "Patina";
    let mut owned = String::from("Patina");
    owned.push_str(" course");
    println!("{title}");
    println!("{owned}");
}`,
        out: "Patina\nPatina course",
      },
      {
        type: "p",
        text: "Borrow an owned `String` as `&str` with `&owned`. Turn borrowed text into an owned `String` with `.to_string()` or `String::from(...)`. You will see both constantly. Neither one is “the real string.” One owns the buffer. The other is a view.",
      },
      {
        type: "callout",
        title: "Quotes matter",
        text: "`\"A\"` is a `&str`. `'A'` is a `char`. Mixing them is a type error, not a style nit.",
      },
      {
        type: "callout",
        title: "A rule of thumb",
        text: "Take `&str` when a function only needs to read text. Use `String` when the function must own the text or change it. Lesson 8 shows why `&str` is the more welcoming parameter.",
      },
    ],
    quiz: [
      {
        id: "types-1",
        prompt: 'What is the type of the literal "ore"?',
        choices: [
          { id: "a", label: "char" },
          { id: "b", label: "String" },
          { id: "c", label: "&str" },
        ],
        answer: "c",
        why: "Literals are borrowed string slices. `String::from(\"ore\")` is how you ask for an owned `String`.",
      },
      {
        id: "types-2",
        prompt: "Which type do you reach for when you need to append text?",
        choices: [
          { id: "a", label: "&str" },
          { id: "b", label: "String" },
          { id: "c", label: "char" },
        ],
        answer: "b",
        why: "`&str` does not grow. `String` has `push` and `push_str`.",
      },
      {
        id: "types-3",
        prompt: "What is usize for?",
        choices: [
          { id: "a", label: "Text" },
          { id: "b", label: "Sizes and indexes" },
          { id: "c", label: "Only negative numbers" },
        ],
        answer: "b",
        why: "Collection lengths and indexes are `usize`. It is unsigned and pointer-sized. It cannot be negative.",
      },
    ],
  },
  {
    slug: "flow",
    number: 5,
    track: "Values",
    minutes: 8,
    title: "Choices and loops",
    summary: "if as an expression, and the three ways to repeat.",
    blocks: [
      {
        type: "p",
        text: "`if` does not use parentheses. It does need a `bool`. A number is not a condition.",
      },
      {
        type: "code",
        code: `fn main() {
    let score = 12;
    if score > 10 {
        println!("high");
    } else {
        println!("low");
    }
}`,
        out: "high",
      },
      {
        type: "p",
        text: "`if` is an expression. It produces a value, so both branches must have the same type.",
      },
      {
        type: "code",
        code: `fn main() {
    let score = 12;
    let label = if score > 10 { "high" } else { "low" };
    println!("{label}");
}`,
        out: "high",
      },
      { type: "h", text: "Three ways to repeat" },
      {
        type: "code",
        code: `fn main() {
    for i in 1..=3 {
        println!("{i}");
    }
}`,
        out: "1\n2\n3",
      },
      {
        type: "p",
        text: "`loop` repeats until you `break`. `while` repeats while a condition stays true. `for` walks a range or a collection. `1..3` is 1 and 2. `1..=3` includes 3. The `=` is the difference between “up to” and “through.” Forgetting it is the most common off-by-one in beginner Rust.",
      },
      {
        type: "p",
        text: "`loop` can break with a value. That is how you write “keep going until I have the thing.”",
      },
      {
        type: "code",
        code: `fn main() {
    let mut n = 0;
    let found = loop {
        n += 1;
        if n == 4 {
            break n * 10;
        }
    };
    println!("{found}");
}`,
        out: "40",
      },
      {
        type: "callout",
        title: "Branches must agree",
        text: "`let n = if ready { 1 } else { \"no\" };` fails with mismatched types. A number and text are not the same type, so that `if` has nothing it can be. Fix the branches, or use an enum when you truly need both shapes. That enum is lesson 10.",
      },
    ],
    quiz: [
      {
        id: "flow-1",
        prompt: "What values does `for i in 1..3` visit?",
        choices: [
          { id: "a", label: "1, 2, and 3" },
          { id: "b", label: "1 and 2" },
          { id: "c", label: "0, 1, and 2" },
        ],
        answer: "b",
        why: "`..` excludes the end. `1..=3` is the form that includes 3.",
      },
      {
        id: "flow-2",
        prompt: "Why can you write `let label = if score > 10 { \"high\" } else { \"low\" };`?",
        choices: [
          { id: "a", label: "if is an expression, and both branches are &str" },
          { id: "b", label: "Rust ignores the types of branches" },
          { id: "c", label: "label is always a bool" },
        ],
        answer: "a",
        why: "If one branch were a number, the compiler would reject the `if`. The value of the expression has to be one type.",
      },
      {
        id: "flow-3",
        prompt: "A loop that breaks with a value — what does the loop expression equal?",
        choices: [
          { id: "a", label: "Always the unit value ()" },
          { id: "b", label: "The value you passed to break" },
          { id: "c", label: "The number of iterations" },
        ],
        answer: "b",
        why: "`break n * 10` makes the whole loop evaluate to that value, which is why it can sit on the right of `let`.",
      },
    ],
  },
  {
    slug: "functions",
    number: 6,
    track: "Values",
    minutes: 7,
    title: "Functions",
    summary: "Signatures, the last expression, and the unit type.",
    blocks: [
      {
        type: "p",
        text: "Functions declare the type of every parameter and the type they return. Inference does not fill those in. The signature is a boundary. Readers should not have to guess it, and the compiler will not either.",
      },
      {
        type: "code",
        code: `fn double(n: i32) -> i32 {
    n * 2
}

fn main() {
    println!("{}", double(21));
}`,
        out: "42",
      },
      {
        type: "p",
        text: "There is no semicolon after `n * 2`. That is the return value. The last expression in a block is the value of the block. Add a semicolon and the line becomes a statement whose value is `()`, the unit type: no meaningful value.",
      },
      {
        type: "code",
        code: `fn greet(name: &str) -> String {
    format!("Hello, {name}")
}

fn main() {
    let line = greet("Ada");
    println!("{line}");
}`,
        out: "Hello, Ada!",
      },
      {
        type: "p",
        text: "`format!` is the cousin of `println!` that gives you a `String` instead of printing. `greet` takes `&str`, so a literal works without building a `String` first. You can `return` early. You rarely need `return` on the last line.",
      },
      {
        type: "callout",
        title: "Statements and expressions",
        text: "A statement does something and ends in `;`. An expression has a value. `if`, `loop`, and blocks are expressions. The habit to build: the last line of a function is the value, with no semicolon.",
      },
      {
        type: "callout",
        title: "() is a real type",
        text: "A function with no `->` returns `()`. If the compiler expected `()` and found an integer, you probably left a semicolon off — or added one on the value you meant to return.",
      },
    ],
    quiz: [
      {
        id: "functions-1",
        prompt: "In `fn double(n: i32) -> i32 { n * 2 }`, what does the missing semicolon do?",
        choices: [
          { id: "a", label: "It returns n * 2" },
          { id: "b", label: "It returns nothing" },
          { id: "c", label: "It prints n * 2" },
        ],
        answer: "a",
        why: "No semicolon means “this expression is the value of the block.”",
      },
      {
        id: "functions-2",
        prompt: "Why must parameters have their types written out?",
        choices: [
          { id: "a", label: "Rust does not infer types on a function signature" },
          { id: "b", label: "Only numbers need types" },
          { id: "c", label: "mut replaces the type" },
        ],
        answer: "a",
        why: "Inference works inside the body. The signature is the contract, and you write it.",
      },
      {
        id: "functions-3",
        prompt: "Adding a semicolon after `n * 2` in a function that returns i32 causes:",
        choices: [
          { id: "a", label: "A type error, because the block now yields ()" },
          { id: "b", label: "Faster code" },
          { id: "c", label: "A warning, and the integer is still returned" },
        ],
        answer: "a",
        why: "`()` and `i32` are different types. The semicolon is the bug.",
      },
    ],
  },
  {
    slug: "ownership",
    number: 7,
    track: "Ownership",
    minutes: 12,
    title: "Ownership",
    summary: "Moves, copies, and the moment a name stops working.",
    blocks: [
      {
        type: "p",
        text: "Three rules. They are the whole model.",
      },
      {
        type: "ul",
        items: [
          "Each value has one owner.",
          "There is only one owner at a time.",
          "When the owner goes out of scope, the value is dropped. Freed.",
        ],
      },
      {
        type: "p",
        text: "Integers are just bits. Copying them is cheap and safe, so assignment copies. Both names stay usable.",
      },
      {
        type: "code",
        code: `fn main() {
    let x = 5;
    let y = x;
    println!("{x} {y}");
}`,
        out: "5 5",
      },
      {
        type: "p",
        text: "A `String` owns a buffer on the heap. If assignment copied only the pointer, two owners would both free that buffer. Rust refuses. Assignment moves. The old name is retired.",
      },
      {
        type: "code",
        code: `fn main() {
    let a = String::from("ore");
    let b = a;
    println!("{b}");
}`,
        out: "ore",
      },
      {
        type: "p",
        text: "`println!(\"{a}\")` after that move does not compile. The compiler calls it a use of a moved value. `a` gave the `String` to `b`. There is nothing left under the name `a`.",
      },
      {
        type: "steps",
        title: "Watch the move",
        steps: [
          {
            label: "a owns the buffer",
            code: `let a = String::from("ore");`,
            boxes: [{ name: "a", holds: 'String · "ore"' }],
          },
          {
            label: "The move retires a",
            code: `let a = String::from("ore");
let b = a;`,
            boxes: [
              { name: "a", holds: "moved", gone: true },
              { name: "b", holds: 'String · "ore"' },
            ],
          },
          {
            label: "End of main drops whoever still owns it",
            code: `fn main() {
    let a = String::from("ore");
    let b = a;
    println!("{b}");
}`,
            boxes: [
              { name: "a", holds: "moved earlier", gone: true },
              { name: "b", holds: "dropped · buffer freed", gone: true },
            ],
          },
        ],
      },
      {
        type: "p",
        text: "Passing a `String` into a function is the same move. The parameter becomes the owner. When the function returns, that owner ends and the `String` is dropped — unless the function gives it back.",
      },
      {
        type: "code",
        code: `fn consume(s: String) {
    println!("{s}");
}

fn main() {
    let name = String::from("ore");
    consume(name);
}`,
        out: "ore",
      },
      {
        type: "callout",
        title: "Copy versus move",
        text: "Types that are plain bits implement the `Copy` trait: integers, floats, `bool`, `char`, and shared references. They are copied on assignment. `String`, `Vec`, and almost every struct you write are moved. If you need to keep a `String` and also hand one off, clone it on purpose with `.clone()`. That copies the heap buffer. The compiler makes you ask.",
      },
      {
        type: "pick",
        prompt: "Which program compiles?",
        a: `fn main() {
    let a = String::from("ore");
    let b = a;
    println!("{a}");
}`,
        b: `fn main() {
    let a = String::from("ore");
    let b = a.clone();
    println!("{a} {b}");
}`,
        answer: "b",
        why: "A moves the `String` into `b`, then tries to use `a`. B clones, so `a` and `b` each own a buffer. The print is `ore ore`.",
      },
    ],
    quiz: [
      {
        id: "ownership-1",
        prompt: "After `let b = a;` where `a` is a String, which name owns the text?",
        choices: [
          { id: "a", label: "Both" },
          { id: "b", label: "Only b" },
          { id: "c", label: "Only a" },
        ],
        answer: "b",
        why: "`String` moves. The name `a` is no longer valid.",
      },
      {
        id: "ownership-2",
        prompt: "Why does `let y = x;` keep working when `x` is an i32?",
        choices: [
          { id: "a", label: "Integers are Copy, so the bits are copied" },
          { id: "b", label: "Integers live for the whole process" },
          { id: "c", label: "let always clones the heap" },
        ],
        answer: "a",
        why: "`Copy` is a trait on types that are safe to duplicate bitwise. It is not a hidden clone of every value.",
      },
      {
        id: "ownership-3",
        prompt: "A function takes `s: String` and does not return it. After the call, the caller:",
        choices: [
          { id: "a", label: "Can still use that binding" },
          { id: "b", label: "Must not use it; ownership moved into the function" },
          { id: "c", label: "Must call free on it" },
        ],
        answer: "b",
        why: "The parameter became the owner, then dropped when the function ended. The caller's name is retired.",
      },
    ],
  },
  {
    slug: "borrows",
    number: 8,
    track: "Ownership",
    minutes: 12,
    title: "Borrows",
    summary: "Shared and exclusive references, and when a borrow actually ends.",
    blocks: [
      {
        type: "p",
        text: "Moving is often more than you meant. If a function only needs to look, it should borrow. A borrow is a reference: `&` for shared, `&mut` for exclusive.",
      },
      {
        type: "code",
        code: `fn length(s: &str) -> usize {
    s.len()
}

fn main() {
    let name = String::from("ore");
    let n = length(&name);
    println!("{name} is {n} bytes");
}`,
        out: "ore is 3 bytes",
      },
      {
        type: "p",
        text: "`length` never owns `name`. The `&` in the call creates a shared borrow, and that borrow ends when `length` returns. Taking `&str` rather than `&String` is the better signature: `&name` coerces to `&str`, and a literal `\"ore\"` is already `&str`. Callers are not forced to give the string away.",
      },
      { type: "h", text: "The borrow rules" },
      {
        type: "ul",
        items: [
          "Any number of shared borrows (`&T`) may exist at once. Readers don't interfere.",
          "Or exactly one exclusive borrow (`&mut T`). One writer.",
          "Not both at once. A reader does not overlap a writer.",
        ],
      },
      {
        type: "p",
        text: "A borrow lasts as long as you use it, not blindly until the closing brace. After the last use, you can borrow a different way. Order of lines matters.",
      },
      {
        type: "code",
        caption: "The shared borrow is finished before the writer starts",
        code: `fn main() {
    let mut s = String::from("hi");
    let r1 = &s;
    println!("{r1}");
    let r2 = &mut s;
    r2.push('!');
    println!("{s}");
}`,
        out: "hi\nhi!",
      },
      {
        type: "pick",
        prompt: "Which program compiles?",
        a: `fn main() {
    let mut s = String::from("yo");
    let r1 = &s;
    let r2 = &mut s;
    println!("{r1} {r2}");
}`,
        b: `fn main() {
    let mut s = String::from("yo");
    let r1 = &s;
    println!("{r1}");
    let r2 = &mut s;
    println!("{r2}");
}`,
        answer: "b",
        why: "In A, `r1` is still used in the print after `r2` is created, so a shared borrow and an exclusive borrow overlap. In B, `r1` is last used before `r2` exists. Both prints show `yo`.",
      },
      { type: "h", text: "What you cannot do" },
      {
        type: "ul",
        items: [
          "Change a value through a shared borrow. `&T` is read-only.",
          "Move the owned value while a borrow of it exists. The owner has to stay put so the reference stays valid.",
          "Return a reference to a local variable. The owner would be gone, and the caller would hold a dangling pointer.",
        ],
      },
      {
        type: "code",
        caption: "Does not compile",
        code: `fn dangling() -> &String {
    let s = String::from("nope");
    &s
}`,
      },
      {
        type: "callout",
        title: "Dangling is a compile error",
        text: "That function tries to hand back a reference to `s`, which is dropped when the function ends. Return an owned `String` instead, or borrow from an argument the caller still holds. A signature like `fn first<'a>(s: &'a str) -> &'a str` says the output lives no longer than the input. The `'a` is a lifetime: a name for that relationship. You can read a lot of Rust before you write many of those yourself. Inside a function body, the compiler infers them.",
      },
      { type: "h", text: "Slices" },
      {
        type: "p",
        text: "A slice is a borrow of a contiguous range. `&str` is already a slice of text. Arrays have slices too.",
      },
      {
        type: "code",
        code: `fn main() {
    let nums = [10, 20, 30, 40];
    let mid: &[i32] = &nums[1..3];
    println!("{mid:?}");
}`,
        out: "[20, 30]",
      },
      {
        type: "callout",
        title: "String indexes are bytes",
        text: "`&line[0..6]` takes bytes, not characters. Slicing through the middle of a multi-byte character panics at runtime. `len()` on a `&str` is also bytes, which is why `\"ore\"` is 3 and `\"é\"` is not length 1. Prefer `split` and `chars` until you know the text is ASCII.",
      },
    ],
    quiz: [
      {
        id: "borrows-1",
        prompt: "A function only reads text. The most welcoming parameter type is:",
        choices: [
          { id: "a", label: "String" },
          { id: "b", label: "&str" },
          { id: "c", label: "char" },
        ],
        answer: "b",
        why: "`&str` accepts both literals and `&some_string`. Taking `String` forces every caller to give up ownership.",
      },
      {
        id: "borrows-2",
        prompt: "Which overlap is illegal?",
        choices: [
          { id: "a", label: "Two shared borrows, both only reading" },
          { id: "b", label: "One exclusive borrow, after the shared borrows are finished" },
          { id: "c", label: "A shared borrow and an exclusive borrow in use at the same time" },
        ],
        answer: "c",
        why: "Many readers, or one writer. The compiler rejects the overlap, not the idea of borrowing.",
      },
      {
        id: "borrows-3",
        prompt: "Why can't a function return a reference to a String it created as a local?",
        choices: [
          { id: "a", label: "References are slower than owned values" },
          { id: "b", label: "The owner would be dropped, so the reference would dangle" },
          { id: "c", label: "String cannot be borrowed at all" },
        ],
        answer: "b",
        why: "The caller would hold a pointer to freed memory. Safe Rust makes that unrepresentable. Return the `String` itself.",
      },
    ],
  },
  {
    slug: "structs",
    number: 9,
    track: "Data",
    minutes: 9,
    title: "Structs",
    summary: "Named fields, methods, and Debug.",
    blocks: [
      {
        type: "p",
        text: "A struct names a group of fields. It is how you stop passing five loose arguments that only make sense together.",
      },
      {
        type: "code",
        code: `struct Note {
    title: String,
    minutes: u32,
}

fn main() {
    let note = Note {
        title: String::from("Ownership"),
        minutes: 12,
    };
    println!("{}", note.title);
}`,
        out: "Ownership",
      },
      {
        type: "p",
        text: "`Note` owns its title. When `note` is dropped, the `String` inside it is dropped too. Structs follow the same rules as everything else. Passing `note` to a function moves the whole value, fields included.",
      },
      { type: "h", text: "Methods" },
      {
        type: "p",
        text: "`impl` attaches functions to the type. The first parameter decides the borrow.",
      },
      {
        type: "ul",
        items: [
          "`&self` borrows the struct so you can read it. This is most methods.",
          "`&mut self` borrows it exclusively, because the method changes fields.",
          "`self` takes ownership. Use it when the method consumes the value and turns it into something else.",
        ],
      },
      {
        type: "code",
        code: `impl Note {
    fn new(title: &str, minutes: u32) -> Self {
        Self {
            title: title.to_string(),
            minutes,
        }
    }

    fn label(&self) -> String {
        format!("{} ({} min)", self.title, self.minutes)
    }
}`,
      },
      {
        type: "p",
        text: "`new` is only a convention, not a keyword. `Self` means the type you are implementing. `minutes,` with no colon is field init shorthand: the local and the field share a name, so you need not write `minutes: minutes`.",
      },
      {
        type: "p",
        text: "To print a whole struct while you are learning, derive `Debug` and use `{:?}`.",
      },
      {
        type: "code",
        code: `#[derive(Debug)]
struct Note {
    title: String,
    minutes: u32,
}

fn main() {
    let note = Note {
        title: String::from("Ownership"),
        minutes: 12,
    };
    println!("{note:?}");
}`,
        out: 'Note { title: "Ownership", minutes: 12 }',
      },
      {
        type: "callout",
        title: "Derive writes the boring part",
        text: "`#[derive(Debug)]` generates the code that prints fields. You will also see `Clone`, so `.clone()` works, and `PartialEq`, so `==` works. Derive them when you want that behavior. Cloning a huge buffer should stay a decision, not a reflex.",
      },
    ],
    quiz: [
      {
        id: "structs-1",
        prompt: "What does &self mean on a method?",
        choices: [
          { id: "a", label: "The method borrows the struct, and the owner stays put" },
          { id: "b", label: "The method takes ownership and drops it" },
          { id: "c", label: "The method copies every field" },
        ],
        answer: "a",
        why: "`&self` is a shared borrow of the receiver. Use `&mut self` only when the method changes fields. Use `self` only when it should consume the value.",
      },
      {
        id: "structs-2",
        prompt: "When is the shorthand `Note { title, minutes }` legal?",
        choices: [
          { id: "a", label: "Always, for any variables in scope" },
          { id: "b", label: "When locals have the same names as the fields" },
          { id: "c", label: "Only inside main" },
        ],
        answer: "b",
        why: "`minutes,` means `minutes: minutes`. If the names differ, write the field out.",
      },
      {
        id: "structs-3",
        prompt: "When a Note that owns a String is dropped, what happens to the title?",
        choices: [
          { id: "a", label: "It leaks until the process exits" },
          { id: "b", label: "It is dropped too, because the struct owned it" },
          { id: "c", label: "It silently becomes a &str" },
        ],
        answer: "b",
        why: "Drop walks owned fields. That is why you still do not call free.",
      },
    ],
  },
  {
    slug: "enums",
    number: 10,
    track: "Data",
    minutes: 10,
    title: "Enums and Option",
    summary: "One of several shapes, match, and a world without null.",
    blocks: [
      {
        type: "p",
        text: "A struct says “all of these fields.” An enum says “exactly one of these shapes.” That is how Rust represents variants without null, and without a status stuffed into a string.",
      },
      {
        type: "code",
        code: `enum Status {
    Draft,
    Published { readers: u32 },
    Archived(String),
}

fn describe(status: &Status) -> String {
    match status {
        Status::Draft => "not yet".to_string(),
        Status::Published { readers } => {
            format!("{readers} readers")
        }
        Status::Archived(reason) => {
            format!("shelved: {reason}")
        }
    }
}`,
      },
      {
        type: "p",
        text: "`match` is exhaustive. Leave out `Archived` and the compiler names the missing arm. A forgotten branch is a compile error, not a silent fall-through. That is the feature people miss when they go back to languages where the forgotten case is a production bug.",
      },
      {
        type: "p",
        text: "`if let` is the short form when you care about one shape.",
      },
      {
        type: "code",
        code: `fn main() {
    let status = Status::Published { readers: 40 };
    if let Status::Published { readers } = status {
        println!("{readers}");
    }
}`,
        out: "40",
      },
      { type: "h", text: "Option" },
      {
        type: "p",
        text: "Rust has no null. Absence is a type: `Option<T>`, an enum in the standard library with two variants, `Some(value)` and `None`.",
      },
      {
        type: "code",
        code: `fn first_word(text: &str) -> Option<&str> {
    text.split_whitespace().next()
}

fn main() {
    match first_word("learn rust") {
        Some(word) => println!("{word}"),
        None => println!("empty"),
    }
}`,
        out: "learn",
      },
      {
        type: "p",
        text: "`next` on an iterator returns `Option`. An empty string yields `None`. You say what happens, or you pass the `Option` on to your caller. Ignoring it is a type error. That is the design.",
      },
      {
        type: "callout",
        title: "Null was a missing case",
        text: "In many languages any reference might be null, and you find out at runtime. In Rust a `String` is a string. A value that might be missing has type `Option<String>`, and `match` or `if let` makes the `None` visible.",
      },
      {
        type: "callout",
        title: "unwrap is a panic button",
        text: "`opt.unwrap()` returns the inner value, or crashes the thread on `None`. Fine in a throwaway experiment when you just proved it is `Some`. A bad habit on real input. Prefer `match`, `if let`, or `unwrap_or`.",
      },
    ],
    quiz: [
      {
        id: "enums-1",
        prompt: "Why must match list every variant?",
        choices: [
          { id: "a", label: "The compiler checks that every shape is handled" },
          { id: "b", label: "Rust sorts the arms alphabetically" },
          { id: "c", label: "An enum can only have one variant" },
        ],
        answer: "a",
        why: "Add a variant later and every match you forgot becomes a compile error. That is what you want.",
      },
      {
        id: "enums-2",
        prompt: "What does Option<T> replace?",
        choices: [
          { id: "a", label: "Loops" },
          { id: "b", label: "Null, for a value that might be missing" },
          { id: "c", label: "String" },
        ],
        answer: "b",
        why: "`Some(value)` or `None`. The type itself documents absence, so callers cannot forget it.",
      },
      {
        id: "enums-3",
        prompt: 'The body of `if let Some(word) = first_word("")` runs when:',
        choices: [
          { id: "a", label: "The string is empty" },
          { id: "b", label: "first_word returned Some" },
          { id: "c", label: "Always" },
        ],
        answer: "b",
        why: "`if let` enters only when the pattern matches. An empty string makes `first_word` return `None`, and the body is skipped.",
      },
    ],
  },
  {
    slug: "results",
    number: 11,
    track: "Data",
    minutes: 9,
    title: "Result and ?",
    summary: "Recoverable failure, and the operator that returns early.",
    blocks: [
      {
        type: "p",
        text: "Recoverable failure is `Result<T, E>`. Same shape of idea as `Option`, with a payload on the bad path: `Ok(value)` or `Err(error)`.",
      },
      {
        type: "code",
        code: `fn parse_minutes(text: &str) -> Result<u32, String> {
    match text.parse::<u32>() {
        Ok(n) => Ok(n),
        Err(_) => Err(format!("not a number: {text}")),
    }
}`,
      },
      {
        type: "p",
        text: "`parse` already returns a `Result`. It needs to know the target type, so `::<u32>` — the turbofish — tells it. The error type from the standard library is detailed. This function translates any failure into a `String` a person can read. The `_` means the original error value is unused.",
      },
      { type: "h", text: "The question mark" },
      {
        type: "p",
        text: "`?` means: if this is `Err`, return it from the current function now; if it is `Ok`, unwrap the value and keep going. It only works in a function that returns `Result` or `Option`.",
      },
      {
        type: "code",
        code: `fn pair(a: &str, b: &str) -> Result<(u32, u32), String> {
    let x = parse_minutes(a)?;
    let y = parse_minutes(b)?;
    Ok((x, y))
}

fn main() {
    match pair("12", "nope") {
        Ok((x, y)) => println!("{x} {y}"),
        Err(message) => println!("{message}"),
    }
}`,
        out: "not a number: nope",
      },
      {
        type: "p",
        text: "`main` itself may return a `Result`. Then `?` works in `main`, and an error prints as the process fails.",
      },
      {
        type: "code",
        code: `fn main() -> Result<(), String> {
    let n = parse_minutes("12")?;
    println!("{n}");
    Ok(())
}`,
        out: "12",
      },
      {
        type: "callout",
        title: "panic is for bugs",
        text: "`panic!`, `unwrap` on bad input, and indexing off the end of a collection crash the thread. Use them for “this is a bug if we got here.” Use `Result` for “the world handed us something we cannot use.” Library code almost always returns `Result`. A binary decides, at the edge, whether to exit.",
      },
      {
        type: "callout",
        title: "When ? will not compile",
        text: "`?` needs a function whose error type matches, or a conversion through the `From` trait. If the compiler says `?` can only be used in a function that returns `Result` or `Option`, the signature has nowhere to put the failure. Change the return type, or handle it right there with `match`.",
      },
    ],
    quiz: [
      {
        id: "results-1",
        prompt: "What does ? do when it sees Err?",
        choices: [
          { id: "a", label: "Turns the error into Ok" },
          { id: "b", label: "Returns that error from the current function" },
          { id: "c", label: "Always panics" },
        ],
        answer: "b",
        why: "On `Ok`, `?` gives you the inner value and continues. On `Err`, it returns early with that error.",
      },
      {
        id: "results-2",
        prompt: "A person typed letters where you wanted a number. The fitting tool is:",
        choices: [
          { id: "a", label: "Result, returned to the caller" },
          { id: "b", label: "panic! inside the parser" },
          { id: "c", label: "A global mutable string" },
        ],
        answer: "a",
        why: "Bad input is recoverable. Reserve panics for broken assumptions in your own code.",
      },
      {
        id: "results-3",
        prompt: "Why would you write `fn main() -> Result<(), String>`?",
        choices: [
          { id: "a", label: "So you can skip error handling entirely" },
          { id: "b", label: "So ? is legal in main" },
          { id: "c", label: "So the String is printed as ordinary output" },
        ],
        answer: "b",
        why: "`Ok(())` at the end means success. A returned `Err` fails the process. The useful part for you is that `?` now has somewhere to go.",
      },
    ],
  },
  {
    slug: "together",
    number: 12,
    track: "Data",
    minutes: 12,
    title: "Vectors, then one program",
    summary: "Vec, iteration, and a word counter that uses the whole path.",
    blocks: [
      {
        type: "p",
        text: "A `Vec<T>` is a growable list that owns its elements. Build one with `Vec::new()` and `push`, or with the `vec!` macro.",
      },
      {
        type: "code",
        code: `fn main() {
    let mut words = Vec::new();
    words.push(String::from("rust"));
    words.push(String::from("ore"));
    println!("{}", words.len());
}`,
        out: "2",
      },
      {
        type: "p",
        text: "How you iterate decides whether you move the elements out.",
      },
      {
        type: "ul",
        items: [
          "`for word in words` moves each `String` out. The vector cannot be used afterward.",
          "`for word in &words` borrows each element. The vector keeps them.",
          "`for word in &mut words` borrows each one exclusively, so you can change it.",
        ],
      },
      {
        type: "code",
        code: `fn main() {
    let words = vec![
        String::from("rust"),
        String::from("ore"),
    ];
    for word in &words {
        println!("{word}");
    }
    println!("{} still here", words.len());
}`,
        out: "rust\nore\n2 still here",
      },
      {
        type: "callout",
        title: "Indexing can panic",
        text: "`words[0]` panics if the vector is empty. `words.get(0)` returns `Option<&T>`, which makes “not there” a value you handle. Prefer `get` when the index came from outside the program.",
      },
      { type: "h", text: "One program" },
      {
        type: "p",
        text: "Count the words in a line, and shout the first one. Every piece is something you have already met.",
      },
      {
        type: "code",
        code: `fn count_words(text: &str) -> usize {
    text.split_whitespace().count()
}

fn shout(word: &str) -> String {
    word.to_uppercase()
}

fn main() {
    let line = "learn rust slowly";
    let n = count_words(line);
    let first = line.split_whitespace().next();
    let shown = match first {
        Some(word) => shout(word),
        None => String::from("(none)"),
    };
    println!("{n} words, first is {shown}");
}`,
        out: "3 words, first is LEARN",
      },
      { type: "h", text: "Walk the ownership" },
      {
        type: "ul",
        items: [
          "`line` is a `&str` literal. `count_words` borrows it. Nothing is moved.",
          "`split_whitespace` yields `&str` slices that point into `line`. `count` consumes the iterator, not the line.",
          "`next` returns `Option<&str>`. Empty input is `None`, and the match says so.",
          "`to_uppercase` builds a new `String`. It cannot modify `word`, because `word` is only a shared `&str`.",
          "`shown` owns that new `String` and is dropped at the end of `main`.",
        ],
      },
      {
        type: "callout",
        title: "You can extend this",
        text: "Return a `Result` when the line is empty, instead of printing `(none)`. Skip words shorter than three letters. Once Rust is installed, read a line with `std::io`. The ownership model will not change when you do. You already have it.",
      },
      {
        type: "p",
        text: "The next six lessons stay on this path: one pattern, closures, iterators, hash maps, modules, and the traits you already depend on. The ownership rules do not get replaced. They show up inside those tools. When you want a compiler grading you, rustlings is the pressure.",
      },
      {
        type: "links",
        items: [
          {
            href: "https://doc.rust-lang.org/book/",
            label: "The Rust Programming Language",
            note: "The official book. Chapters 1–8 overlap the first half. Closures, iterators, and traits continue in chapters 10 and 13.",
          },
          {
            href: "https://doc.rust-lang.org/rust-by-example/",
            label: "Rust by Example",
            note: "Short programs, one idea each, when you want more patterns.",
          },
          {
            href: "https://github.com/rust-lang/rustlings",
            label: "rustlings",
            note: "Small exercises the compiler grades. Do these next.",
          },
        ],
      },
    ],
    quiz: [
      {
        id: "together-1",
        prompt: "Why write `for word in &words` instead of `for word in words`?",
        choices: [
          { id: "a", label: "So each word is copied as an integer" },
          { id: "b", label: "So the vector keeps ownership of its strings" },
          { id: "c", label: "So the loop runs backwards" },
        ],
        answer: "b",
        why: "Iterating by value moves the elements out. A shared borrow leaves them in the vector.",
      },
      {
        id: "together-2",
        prompt: "`words.get(0)` differs from `words[0]` because:",
        choices: [
          { id: "a", label: "get returns Option, and indexing panics if the slot is missing" },
          { id: "b", label: "get only works on strings" },
          { id: "c", label: "They do the same thing" },
        ],
        answer: "a",
        why: "A panic is for a bug. `Option` is for “maybe.” Outside data should take the `Option` path.",
      },
      {
        id: "together-3",
        prompt: "Why does shout return String instead of &str?",
        choices: [
          { id: "a", label: "The uppercase text is a new buffer, so the function must own it to hand it back" },
          { id: "b", label: "&str cannot be printed" },
          { id: "c", label: "String is always faster" },
        ],
        answer: "a",
        why: "You cannot return a borrow of a local uppercase buffer. The owner would end with the function. Return the `String`.",
      },
    ],
  },
  ...furtherLessons,
];

export function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function getLesson(slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function tracks(): { name: string; lessons: Lesson[] }[] {
  const order: string[] = [];
  const grouped = new Map<string, Lesson[]>();
  for (const lesson of lessons) {
    const list = grouped.get(lesson.track);
    if (list) list.push(lesson);
    else {
      order.push(lesson.track);
      grouped.set(lesson.track, [lesson]);
    }
  }
  return order.map((name) => ({ name, lessons: grouped.get(name) ?? [] }));
}

export function neighbors(slug: string): { prev?: Lesson; next?: Lesson } {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  return {
    prev: index > 0 ? lessons[index - 1] : undefined,
    next: index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : undefined,
  };
}

export function resumeLesson(done: string[], last: string | null): Lesson | null {
  if (last) {
    const current = lessons.find((lesson) => lesson.slug === last);
    if (current && !done.includes(current.slug)) return current;
  }
  return lessons.find((lesson) => !done.includes(lesson.slug)) ?? null;
}
