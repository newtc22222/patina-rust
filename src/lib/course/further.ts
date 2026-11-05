import type { Lesson } from "@/lib/course/types";

export const furtherLessons: Lesson[] = [
  {
    slug: "patterns",
    number: 13,
    track: "Further",
    minutes: 8,
    title: "if let and while let",
    summary: "Match one shape and move on. Borrow in the pattern, or you will move the value by accident.",
    blocks: [
      {
        type: "p",
        text: "`match` has to name every shape. Often you only care about one. `if let` is that arm, and silence for the rest.",
      },
      {
        type: "code",
        code: `fn main() {
    let found = Some(String::from("ore"));
    if let Some(name) = &found {
        println!("{name}");
    }
    println!("{found:?}");
}`,
        out: 'ore\nSome("ore")',
      },
      {
        type: "p",
        text: "`name` is `&String`. `found` is still the owner, which is why the second print still shows the text. The `&` in the pattern is the whole lesson.",
      },
      {
        type: "callout",
        title: "By value, it moves",
        text: "`if let Some(name) = found` takes the `String` out of the `Option`. After that, `found` is gone, including when the value was `None` — the `Option` itself was moved into the pattern. Match `&found`, or call `as_ref()`, when you only wanted a look.",
      },
      { type: "h", text: "while let takes until it cannot" },
      {
        type: "p",
        text: "`Vec::pop` returns `Option` and, on `Some`, moves that element out. `while let` keeps going until `pop` says `None`.",
      },
      {
        type: "code",
        code: `fn main() {
    let mut stack = vec![String::from("a"), String::from("b")];
    while let Some(item) = stack.pop() {
        println!("{item}");
    }
    println!("{} left", stack.len());
}`,
        out: "b\na\n0 left",
      },
      {
        type: "p",
        text: "`pop` takes from the end, so `b` prints first. Each `item` is an owned `String`. The vector no longer has it. That move is deliberate. The `if let` move usually is not.",
      },
      {
        type: "pick",
        prompt: "Which pattern leaves `found` usable on the next line?",
        a: "if let Some(name) = found {",
        b: "if let Some(name) = &found {",
        answer: "b",
        why: "The first pattern takes ownership of the String. The second borrows it, so found stays the owner.",
      },
    ],
    quiz: [
      {
        id: "patterns-1",
        prompt: "What does if let skip?",
        choices: [
          { id: "a", label: "Every shape you did not name. There is no “missing arm” error." },
          { id: "b", label: "Nothing. It is exhaustive, like match." },
          { id: "c", label: "Only the None case of Result" },
        ],
        answer: "a",
        why: "if let is one pattern plus a quiet else. Use match when every shape needs an answer.",
      },
      {
        id: "patterns-2",
        prompt: "After `while let Some(item) = stack.pop()`, where does each String live?",
        choices: [
          { id: "a", label: "Still in the vector, borrowed" },
          { id: "b", label: "Moved out of the vector into item" },
          { id: "c", label: "Copied, because pop always copies" },
        ],
        answer: "b",
        why: "pop gives you the element by value. A String moves. The slot is gone.",
      },
      {
        id: "patterns-3",
        prompt: "Why write `&found` in `if let Some(name) = &found`?",
        choices: [
          { id: "a", label: "So name is a borrow and found is still the owner afterward" },
          { id: "b", label: "So the String is cloned" },
          { id: "c", label: "So None becomes an error" },
        ],
        answer: "a",
        why: "The reference is what you match. The Option stays put.",
      },
    ],
  },
  {
    slug: "closures",
    number: 14,
    track: "Further",
    minutes: 8,
    title: "Closures",
    summary: "A function with no name, written where you need it, that can use the names around it.",
    blocks: [
      {
        type: "p",
        text: "A closure is a small function you do not bother to name. The `||` is the argument list. The body is an expression, same rule as a function: no semicolon on the last line if you want that value back.",
      },
      {
        type: "code",
        code: `fn main() {
    let bonus = 2;
    let add = |n: i32| n + bonus;
    println!("{}", add(40));
    println!("{bonus}");
}`,
        out: "42\n2",
      },
      {
        type: "p",
        text: "`add` reads `bonus`. It does not take `bonus`. An `i32` would have been copied anyway, but the interesting case is a `String`, which is not `Copy`.",
      },
      { type: "h", text: "move, when the closure must own" },
      {
        type: "code",
        code: `fn main() {
    let label = String::from("score");
    let show = move |n: i32| format!("{label}: {n}");
    println!("{}", show(40));
}`,
        out: "score: 40",
      },
      {
        type: "p",
        text: "`move` moves captured values in. `label` now lives in `show`, so the name `label` is finished. `i32` is still only copied, because it is `Copy`. You want `move` when the closure has to outlive this function. Threads are the usual reason. Until then, leave it off and let the closure borrow.",
      },
      {
        type: "callout",
        title: "How many times it may run",
        text: "A closure that only reads can be called again. A closure that moves a captured `String` out of itself can run once. The compiler names these `Fn`, `FnMut`, and `FnOnce`. You do not need to write those bounds yet. Read the error: it is telling you the closure needed ownership for a single call.",
      },
      {
        type: "pick",
        prompt: "The closure only prints `label`. You did not write `move`. What does it do with `label`?",
        a: "It takes ownership as soon as the closure is created.",
        b: "It borrows `label` for as long as the closure is used.",
        answer: "b",
        why: "Using a name in the body borrows it. move is what turns that into a transfer. A String is moved only if you ask, or if the body itself needs to own it.",
      },
    ],
    quiz: [
      {
        id: "closures-1",
        prompt: "What is `|n: i32| n + 1`?",
        choices: [
          { id: "a", label: "A closure. The value of a call is the body." },
          { id: "b", label: "A macro, because of the vertical bars" },
          { id: "c", label: "A type declaration" },
        ],
        answer: "a",
        why: "The bars are the arguments. The expression after them is what the call returns.",
      },
      {
        id: "closures-2",
        prompt: "A closure is marked `move` and uses a `String` from the enclosing function. After the closure is created:",
        choices: [
          { id: "a", label: "The String has been moved into the closure" },
          { id: "b", label: "The String is cloned automatically" },
          { id: "c", label: "The String stays, because move only affects integers" },
        ],
        answer: "a",
        why: "move transfers ownership of captured values that are not Copy. The old name is done.",
      },
      {
        id: "closures-3",
        prompt: "In the bonus example, why can main still print `bonus` after creating `add`?",
        choices: [
          { id: "a", label: "The closure only reads bonus, so both uses are allowed" },
          { id: "b", label: "Creating a closure always copies every variable" },
          { id: "c", label: "println ignores ownership" },
        ],
        answer: "a",
        why: "A read-only capture is a shared borrow. Reading bonus outside the call is fine. Moving a String in would not be.",
      },
    ],
  },
  {
    slug: "iterators",
    number: 15,
    track: "Further",
    minutes: 9,
    title: "Iterators",
    summary: "Walk a collection without taking it, then build a new one. The chain does no work until you consume it.",
    blocks: [
      {
        type: "p",
        text: "A `for` loop is an iterator in disguise. Three methods decide who owns each element.",
      },
      {
        type: "ul",
        items: [
          "`iter` yields `&T`. The collection keeps ownership.",
          "`iter_mut` yields `&mut T`. One writer, the same borrow rules as anywhere else.",
          "`into_iter` yields `T`. Elements move out. `for word in words` uses this, which is why the earlier lesson wrote `for word in &words`.",
        ],
      },
      {
        type: "code",
        code: `fn main() {
    let words = vec![
        String::from("rust"),
        String::from("ore"),
        String::from("slowly"),
    ];
    let long: Vec<String> = words
        .iter()
        .filter(|word| word.len() > 3)
        .map(|word| word.to_uppercase())
        .collect();
    println!("{long:?}");
    println!("{} kept", words.len());
}`,
        out: '["RUST", "SLOWLY"]\n3 kept',
      },
      {
        type: "p",
        text: "`ore` has length 3, so `filter` skips it. `to_uppercase` allocates a new `String`. Nothing is deleted from `words`. The type on `long` is required: `collect` can build more than one kind of collection, and here you asked for a `Vec`.",
      },
      { type: "h", text: "The chain is lazy" },
      {
        type: "p",
        text: "`filter` and `map` only describe the walk. They do not run until something consumes the iterator: `collect`, a `for` loop, `count`, or `find`. If you never consume it, the closures never run.",
      },
      { type: "h", text: "into_iter spends the collection" },
      {
        type: "code",
        code: `fn main() {
    let words = vec![String::from("ore")];
    let owned: Vec<String> = words.into_iter().collect();
    println!("{owned:?}");
}`,
        caption: "words cannot be used after into_iter",
        out: '["ore"]',
      },
      {
        type: "pick",
        prompt: "You need uppercase copies, and you still need the original vector.",
        a: "words.into_iter().map(|w| w.to_uppercase()).collect()",
        b: "words.iter().map(|w| w.to_uppercase()).collect()",
        answer: "b",
        why: "into_iter moves each String out, so words is finished. iter borrows, and to_uppercase allocates the new text.",
      },
    ],
    quiz: [
      {
        id: "iterators-1",
        prompt: "What does `filter` do to the original vector?",
        choices: [
          { id: "a", label: "Nothing. It only skips elements in the iterator’s recipe." },
          { id: "b", label: "It deletes the short strings from the vector" },
          { id: "c", label: "It sorts the vector" },
        ],
        answer: "a",
        why: "iter borrows. filter decides which borrows are passed on. The Vec is unchanged.",
      },
      {
        id: "iterators-2",
        prompt: "Why does `let long: Vec<String> = …collect()` name the type?",
        choices: [
          { id: "a", label: "collect can build several collections, so the type chooses which" },
          { id: "b", label: "Vec is not a real type" },
          { id: "c", label: "collect only works if you write the word Vec twice" },
        ],
        answer: "a",
        why: "The iterator does not know you wanted a Vec rather than, say, another adapter. The annotation tells collect.",
      },
      {
        id: "iterators-3",
        prompt: "`for item in items` on a `Vec<String>` moves the strings because:",
        choices: [
          { id: "a", label: "for uses into_iter, which yields owned elements" },
          { id: "b", label: "for always clones" },
          { id: "c", label: "Strings implement Copy" },
        ],
        answer: "a",
        why: "IntoIterator for Vec yields T. Loop over &items when the vector must survive.",
      },
    ],
  },
  {
    slug: "maps",
    number: 16,
    track: "Further",
    minutes: 8,
    title: "Hash maps",
    summary: "A key owns its slot. Lookup borrows, and hands back Option, not the value itself.",
    blocks: [
      {
        type: "p",
        text: "A `HashMap` owns its keys and its values. `insert` moves them in. After you insert a `String` key, that particular `String` is gone from your hands. Lookup later uses equal text, not the same variable.",
      },
      {
        type: "code",
        code: `use std::collections::HashMap;

fn main() {
    let mut scores = HashMap::new();
    scores.insert(String::from("ada"), 10);
    scores.insert(String::from("lin"), 7);

    let ada = scores.get("ada");
    println!("{ada:?}");

    scores.entry(String::from("ada")).or_insert(0);
    println!("{}", scores.len());
}`,
        out: "Some(10)\n2",
      },
      {
        type: "p",
        text: "`get` takes a borrow of the key. `&str` is enough for a `String` key. It returns `Option<&i32>`: missing is `None`, and a hit does not remove the entry. `i32` is `Copy`, so you can copy the number out. A `String` value would come back as `&String`. Clone it if you need a second owner. `remove` if you mean to take it.",
      },
      { type: "h", text: "entry does not overwrite" },
      {
        type: "p",
        text: "`entry(…).or_insert(0)` inserts only when the key is absent. `ada` was already there, so the map stays at two entries and the score stays 10. The temporary `String` passed to `entry` is dropped when the key is already present. It is not a second key.",
      },
      {
        type: "code",
        code: `use std::collections::HashMap;

fn main() {
    let mut notes = HashMap::new();
    notes.insert(String::from("a"), String::from("ore"));
    let size = notes.get("a").map(|text| text.len());
    println!("{size:?}");
}`,
        out: "Some(3)",
      },
      {
        type: "callout",
        title: "The value stays put",
        text: "`get` borrows. Printing the length does not move the stored `String`. The map is still the owner when `main` ends.",
      },
    ],
    quiz: [
      {
        id: "maps-1",
        prompt: "What happens to a `String` you pass as a key to `insert`?",
        choices: [
          { id: "a", label: "It is moved into the map" },
          { id: "b", label: "It is copied, and your variable still owns it" },
          { id: "c", label: "It is borrowed for the rest of the program" },
        ],
        answer: "a",
        why: "The map has to own the key. Your name for that String is finished. Build another String, or pass &str, when you only want to look up.",
      },
      {
        id: "maps-2",
        prompt: "`scores.get(\"ada\")` returns:",
        choices: [
          { id: "a", label: "Option<&i32>. None if the key is missing. The entry stays." },
          { id: "b", label: "The i32, removed from the map" },
          { id: "c", label: "true or false" },
        ],
        answer: "a",
        why: "Lookup is a borrow. Absence is Option, the same idea as everywhere else.",
      },
      {
        id: "maps-3",
        prompt: "`entry(key).or_insert(0)` when `key` is already in the map:",
        choices: [
          { id: "a", label: "Leaves the old value. Does not add another entry." },
          { id: "b", label: "Replaces the old value with 0" },
          { id: "c", label: "Panics, because the key exists" },
        ],
        answer: "a",
        why: "or_insert fills a hole. It is not an assignment. Use insert when you mean to replace.",
      },
    ],
  },
  {
    slug: "modules",
    number: 17,
    track: "Further",
    minutes: 8,
    title: "Modules",
    summary: "A crate is split into named rooms. `pub` is the door. Fields stay private until you say otherwise.",
    blocks: [
      {
        type: "p",
        text: "Everything you have written so far lived in one room: `main`. A module is another room in the same crate. Items in that room are private to it unless you mark them `pub`.",
      },
      {
        type: "code",
        code: `mod notes {
    pub struct Note {
        pub title: String,
        minutes: u32,
    }

    impl Note {
        pub fn new(title: &str, minutes: u32) -> Note {
            Note {
                title: title.to_string(),
                minutes,
            }
        }

        pub fn minutes(&self) -> u32 {
            self.minutes
        }
    }
}

use notes::Note;

fn main() {
    let note = Note::new("Ownership", 12);
    println!("{} ({} min)", note.title, note.minutes());
}`,
        out: "Ownership (12 min)",
      },
      {
        type: "p",
        text: "`pub` on the struct lets `main` name the type. It does not publish the fields. `title` is `pub`, so `main` may read it. `minutes` is not, so `main` cannot. `minutes()` can, because the method is inside `notes`. Privacy is how the module keeps a `Note` valid.",
      },
      { type: "h", text: "Files are modules" },
      {
        type: "p",
        text: "In a binary crate, `main.rs` is the root. `mod notes;` there loads `notes.rs` (or `notes/mod.rs`). The inline `mod notes { … }` above is the same privacy rule, written in one place so you can see it. `use notes::Note` lets you skip the prefix. `crate::` starts at the root. `super::` is the parent module.",
      },
      {
        type: "callout",
        title: "The door faces out",
        text: "A child module may use its parent's private items. The parent may not use the child's private items. Privacy restricts outsiders, not the code inside the room.",
      },
      {
        type: "pick",
        prompt: "`pub struct Note` with a private field `minutes`. From `main`, which is allowed?",
        a: "println!(\"{}\", note.minutes);",
        b: "println!(\"{}\", note.minutes());",
        answer: "b",
        why: "A public struct does not make its fields public. The method is pub and lives in the module, so it may read minutes and hand back a copy of the number.",
      },
    ],
    quiz: [
      {
        id: "modules-1",
        prompt: "`pub struct Note { minutes: u32 }` — who can read `minutes` by field name?",
        choices: [
          { id: "a", label: "Code inside the module, not the parent that only has the type" },
          { id: "b", label: "Anyone who can name Note" },
          { id: "c", label: "Only main" },
        ],
        answer: "a",
        why: "pub on the type publishes the name. Each field needs its own pub.",
      },
      {
        id: "modules-2",
        prompt: "What does `mod notes;` in `main.rs` mean?",
        choices: [
          { id: "a", label: "Load the module from notes.rs or notes/mod.rs" },
          { id: "b", label: "Download a crate from the internet" },
          { id: "c", label: "Make every field in the crate public" },
        ],
        answer: "a",
        why: "mod declares a child module. The file is its body. Dependencies are a different step, in Cargo.toml.",
      },
      {
        id: "modules-3",
        prompt: "Why can `Note::minutes` read a private field?",
        choices: [
          { id: "a", label: "The method is defined inside the module that owns the field" },
          { id: "b", label: "Methods ignore privacy" },
          { id: "c", label: "u32 is always public" },
        ],
        answer: "a",
        why: "Privacy is by module. Code in notes can see notes' private fields, then choose what to hand out.",
      },
    ],
  },
  {
    slug: "traits",
    number: 18,
    track: "Further",
    minutes: 9,
    title: "Traits you use",
    summary: "Debug, Clone, and Display. Derive the first two. Write Display. Cloning is a second owner, not a move.",
    blocks: [
      {
        type: "p",
        text: "A trait is a named set of methods. Types promise them with `impl`. You have already depended on traits: `Copy` is why `i32` duplicates, and `Option` is printable because it implements `Debug`. This lesson is the three you will write against every week.",
      },
      {
        type: "code",
        code: `#[derive(Debug, Clone)]
struct Note {
    title: String,
}

fn main() {
    let note = Note {
        title: String::from("ore"),
    };
    let copy = note.clone();
    println!("{note:?}");
    println!("{}", copy.title);
}`,
        out: 'Note { title: "ore" }\nore',
      },
      {
        type: "p",
        text: "`#[derive(Debug)]` writes the `Debug` impl for you, so `:?` can show the fields. `Clone` is explicit. `note.clone()` builds a second `Note` and a second `String`. `note` is still the owner of the first. That is the opposite of `let copy = note`, which would move.",
      },
      { type: "h", text: "Display is the one you write" },
      {
        type: "p",
        text: "There is no single obvious way to show a type to a person, so `Display` is not derived. `{}` uses it. `:?` stays `Debug`.",
      },
      {
        type: "code",
        code: `use std::fmt;

struct Note {
    title: String,
}

impl fmt::Display for Note {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{}", self.title)
    }
}

fn main() {
    let note = Note {
        title: String::from("ore"),
    };
    println!("{note}");
}`,
        out: "ore",
      },
      {
        type: "p",
        text: "`fmt` takes `&self`. Printing borrows the note. It does not move it, and it does not clone it.",
      },
      {
        type: "callout",
        title: "Stop here on purpose",
        text: "Writing your own trait, generic bounds, and trait objects are the next layer of the language. You can read other people's `impl` blocks now. You do not need to design a trait hierarchy to finish this path.",
      },
      {
        type: "pick",
        prompt: "`Note` owns a `String`. You need a second note, and the first must remain.",
        a: "let copy = note;",
        b: "let copy = note.clone();",
        answer: "b",
        why: "Assignment moves the Note, String and all. clone is the explicit second owner. Derive Clone, or the method will not exist.",
      },
      {
        type: "links",
        items: [
          {
            href: "https://doc.rust-lang.org/book/ch06-03-if-let.html",
            label: "The book, if let",
            note: "The same pattern, in the official wording.",
          },
          {
            href: "https://doc.rust-lang.org/book/ch13-02-iterators.html",
            label: "The book, iterators",
            note: "The consuming adapters this lesson only started.",
          },
          {
            href: "https://doc.rust-lang.org/book/ch10-02-traits.html",
            label: "The book, traits",
            note: "When you are ready to write a trait, not only impl one.",
          },
        ],
      },
    ],
    quiz: [
      {
        id: "traits-1",
        prompt: "`println!(\"{note:?}\")` needs which trait?",
        choices: [
          { id: "a", label: "Debug" },
          { id: "b", label: "Display" },
          { id: "c", label: "Copy" },
        ],
        answer: "a",
        why: ":? is Debug. {} is Display. They are different promises.",
      },
      {
        id: "traits-2",
        prompt: "After `let copy = note.clone()` on a `Note` that owns a `String`:",
        choices: [
          { id: "a", label: "Both notes are usable. Each owns its own String." },
          { id: "b", label: "note was moved" },
          { id: "c", label: "Both names share one String, like a borrow" },
        ],
        answer: "a",
        why: "Clone builds new owned data. The original binding is not retired.",
      },
      {
        id: "traits-3",
        prompt: "Why is Display not derived, while Debug usually is?",
        choices: [
          { id: "a", label: "Debug has one obvious dump of the fields. Display is a choice about what a person should read." },
          { id: "b", label: "Display is deprecated" },
          { id: "c", label: "derive cannot see methods" },
        ],
        answer: "a",
        why: "You write fmt so {} shows what you mean. The compiler will not guess.",
      },
    ],
  },
];
