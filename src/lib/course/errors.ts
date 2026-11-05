export type ErrorFigure = "moved" | "shared" | "two-mut" | "not-mut";

export type CompilerNote = {
  code: string;
  title: string;
  message: string;
  owns: string;
  fix: string;
  broken: string;
  fixed: string;
  figure: ErrorFigure;
};

export const compilerNotes: CompilerNote[] = [
  {
    code: "E0382",
    title: "Use of a moved value",
    message: "error[E0382]: use of moved value: `s`",
    owns: "`t` is the owner. `s` is the old name, and it no longer holds the `String`.",
    fix: "Use `t`. If both names only need to look, borrow with `&s` before any move. `clone` makes a second owner, and it copies the text.",
    broken: 'let s = String::from("ore");\nlet t = s;\nlet u = s;',
    fixed: 'let s = String::from("ore");\nlet t = &s;\nlet u = &s;',
    figure: "moved",
  },
  {
    code: "E0502",
    title: "A writer arrived while a reader remains",
    message: "error[E0502]: cannot borrow `s` as mutable because it is also borrowed as immutable",
    owns: "`s` still owns the `String`. `r` is borrowing it. `push_str` needs `&mut s` while that borrow is still in use.",
    fix: "Use `r` before the push. The shared borrow ends at its last use, and then one writer may go.",
    broken: 'let mut s = String::from("ore");\nlet r = &s;\ns.push_str("!");\nprintln!("{r}");',
    fixed: 'let mut s = String::from("ore");\nlet r = &s;\nprintln!("{r}");\ns.push_str("!");',
    figure: "shared",
  },
  {
    code: "E0499",
    title: "Two writers at once",
    message: "error[E0499]: cannot borrow `s` as mutable more than once at a time",
    owns: "`s` owns the `String`. `&mut` is exclusive, so `a` already is that borrow. `b` would be a second writer at the same time.",
    fix: "Finish with `a`, then make `b`. Two `&mut` borrows of one value cannot overlap.",
    broken: 'let mut s = String::from("ore");\nlet a = &mut s;\nlet b = &mut s;\na.push_str("!");\nb.push_str("!");',
    fixed: 'let mut s = String::from("ore");\nlet a = &mut s;\na.push_str("!");\nlet b = &mut s;\nb.push_str("!");',
    figure: "two-mut",
  },
  {
    code: "E0596",
    title: "A writer from a binding without mut",
    message: "error[E0596]: cannot borrow `s` as mutable, as it is not declared as mutable",
    owns: "`s` owns the `String`. `push_str` asks for `&mut s`. The binding has no `mut`, so this owner cannot lend a writer.",
    fix: "Write `let mut s` when this binding should be allowed to change the value. Do not add `mut` only to quiet the note.",
    broken: 'let s = String::from("ore");\ns.push_str("!");',
    fixed: 'let mut s = String::from("ore");\ns.push_str("!");',
    figure: "not-mut",
  },
];
