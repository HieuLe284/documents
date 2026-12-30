/* Rustfolio — Complete Rust Encyclopedia (Part 2: Categories 7–10, 44 entries) */
window.RUST_COMMANDS_PART2 = [
  /* ==================== 7. STRUCT, ENUM, IMPL, TRAIT VÀ GENERICS (14) ==================== */
  {
    id: "struct-named",
    cmd: "struct Name { ... } (Cấu trúc có tên)",
    cat: "typesys",
    level: "core",
    edition: "Rust Core",
    cpp: "struct Point { double x; double y; };",
    short: "Định nghĩa kiểu dữ liệu gồm các trường có tên rõ ràng — Rust ưu tiên Composition + Trait thay vì kế thừa Class.",
    explain: "Mọi trường của `struct` mặc định đều riêng tư bên ngoài module. Hỗ trợ viết tắt khởi tạo (*field init shorthand*) khi tên biến trùng tên trường và sao chép phần còn lại bằng `..other` (*struct update syntax*).",
    syntax: "struct Point { x: f64, y: f64 }",
    flags: [
      ["Point { x, y }", "Viết tắt khi biến cục bộ cùng tên với trường của struct"],
      ["Point { x: 1.0, ..p1 }", "Tạo struct mới kế thừa toàn bộ các trường còn lại từ `p1`"]
    ],
    example: "#[derive(Debug, Clone)]\nstruct User { name: String, active: bool }\n\nfn main() {\n    let u1 = User { name: \"An\".into(), active: true };\n    let u2 = User { name: \"Bình\".into(), ..u1 };\n    println!(\"{u2:?}\");\n}",
    tip: "Quy ước đặt tên: tên `struct` dùng `UpperCamelCase`, tên trường dùng `snake_case`. Gắn `#[derive(Debug)]` cho hầu hết struct để dễ in gỡ lỗi.",
    related: ["struct-tuple-unit", "impl", "derive"]
  },
  {
    id: "struct-tuple-unit",
    cmd: "struct T(U); / struct U; (Tuple & Unit Struct)",
    cat: "typesys",
    level: "core",
    edition: "Rust Core",
    cpp: "Strong typedef struct / empty tag struct Marker {};",
    short: "Tuple struct tạo kiểu mới (Newtype Pattern) an toàn lúc biên dịch; Unit struct nặng 0 byte dùng làm nhãn/marker.",
    explain: "Khác với `type Meters = f64` (vẫn cho cộng nhầm `Meters + Seconds`), `struct Meters(f64);` tạo ra một kiểu riêng biệt 100% mà chi phí bộ nhớ vẫn bằng đúng `f64` (zero-cost)! Unit struct `struct Marker;` nặng 0 byte dùng làm thẻ trạng thái cho Trait hoặc Type-State pattern.",
    syntax: "struct Color(u8, u8, u8);   struct Marker;",
    flags: [
      ["Newtype pattern", "`struct UserId(u64);` ngăn truyền nhầm `OrderId` vào hàm nhận `UserId`"],
      ["Unit struct", "`struct Verified;` chiếm 0 byte, chỉ tồn tại ở hệ thống kiểu lúc biên dịch"]
    ],
    example: "struct Meters(f64);\nstruct Seconds(f64);\n\nfn speed(d: Meters, t: Seconds) -> f64 {\n    d.0 / t.0\n}\n\nfn main() {\n    println!(\"{:.1} m/s\", speed(Meters(100.0), Seconds(9.58)));\n}",
    tip: "Dùng Newtype `struct MyWrapper(ExternalType);` còn giúp bạn vượt qua luật *orphan rule* để cài thêm Trait ngoài cho kiểu thư viện chuẩn!",
    related: ["struct-named", "type-alias", "tuple"]
  },
  {
    id: "enum",
    cmd: "enum (Kiểu liệt kê đại số — Tagged Union)",
    cat: "typesys",
    level: "core",
    edition: "Rust Core",
    cpp: "std::variant<Quit, Move, std::string> (C++17) / enum class",
    short: "Mỗi biến thể (variant) có thể mang dữ liệu cấu trúc riêng biệt — mạnh hơn `enum class` và an toàn hơn `union` C++.",
    explain: "`enum` kết hợp với `match` là vũ khí mô hình hóa trạng thái đỉnh cao của Rust (*Make illegal states unrepresentable*). `Option<T>` và `Result<T, E>` cũng chính là `enum` bình thường của thư viện chuẩn!",
    syntax: "enum Msg { Quit, Move { x: i32, y: i32 }, Text(String) }",
    flags: [
      ["Unit / Tuple / Struct variant", "Một `enum` có thể trộn cả 3 kiểu biến thể cùng lúc"],
      ["#[repr(u8)]", "Ép kích thước bộ nhớ cụ thể cho enum kiểu C khi giao tiếp FFI hoặc nhị phân"]
    ],
    example: "enum State {\n    Idle,\n    Running { pid: u32 },\n    Failed(String),\n}\n\nfn main() {\n    let s = State::Running { pid: 4096 };\n    if let State::Running { pid } = s {\n        println!(\"Tiến trình đang chạy: PID {pid}\");\n    }\n}",
    tip: "Nếu một biến thể của `enum` lớn hơn nhiều so với các biến thể khác (ví dụ 200 byte vs 8 byte), bọc nó trong `Box<LargeData>` để cả `enum` luôn gọn nhẹ.",
    related: ["match", "option", "result"]
  },
  {
    id: "impl",
    cmd: "impl (Khối cài đặt phương thức)",
    cat: "typesys",
    level: "core",
    edition: "Rust Core",
    cpp: "Member functions & static member functions trong class/struct",
    short: "Định nghĩa phương thức (có `self`) và hàm liên kết (không có `self`, như `Type::new()`) cho `struct` hoặc `enum`.",
    explain: "Rust tách rời dữ liệu (`struct`/`enum`) với hành vi (`impl`). Bạn có thể viết nhiều khối `impl` cho cùng một kiểu — ví dụ tách các hàm liên quan hoặc đặt điều kiện generic riêng cho từng khối `impl`.",
    syntax: "impl Point { fn new(x: f64, y: f64) -> Self { Self { x, y } } }",
    flags: [
      ["Type::new(...)", "Hàm liên kết không nhận `self` — quy ước làm constructor trong Rust"],
      ["obj.method()", "Phương thức có `self`/`&self`/`&mut self`, gọi bằng toán tử chấm `.`"]
    ],
    example: "struct Rect { w: u32, h: u32 }\n\nimpl Rect {\n    fn new(w: u32, h: u32) -> Self { Self { w, h } }\n    fn area(&self) -> u32 { self.w * self.h }\n    fn scale(&mut self, k: u32) { self.w *= k; self.h *= k; }\n}\n\nfn main() {\n    let mut r = Rect::new(4, 5);\n    r.scale(2);\n    println!(\"Diện tích: {}\", r.area());\n}",
    tip: "Rust không có từ khóa `new` đặc biệt như C++ — `Type::new(...)` chỉ là một quy ước hàm liên kết bình thường, rất rõ ràng và linh hoạt.",
    related: ["self-param", "struct-named", "impl-trait-for"]
  },
  {
    id: "self-param",
    cmd: "self / &self / &mut self / Self",
    cat: "typesys",
    level: "core",
    edition: "Rust Core",
    cpp: "*this, const method, non-const method, tên class hiện tại",
    short: "Quy định phương thức mượn đọc (`&self`), mượn sửa (`&mut self`) hay tiêu thụ (`self`) đối tượng; `Self` là kiểu hiện tại.",
    explain: "Bốn dạng này là chìa khóa đọc hiểu API Rust: `&self` chỉ đọc (giống `const` method C++), `&mut self` sửa đổi tại chỗ, còn `self` (không có `&`) chiếm luôn quyền sở hữu đối tượng (thường dùng cho Builder `.build(self)` hoặc chuyển đổi `.into_bytes(self)`).",
    syntax: "fn len(&self) -> usize   |   fn clear(&mut self)   |   fn build(self) -> App",
    flags: [
      ["&self", "Viết tắt của `self: &Self` — chỉ đọc, an toàn gọi nhiều lần"],
      ["&mut self", "Viết tắt của `self: &mut Self` — sửa trạng thái nội bộ"],
      ["self", "Viết tắt của `self: Self` — tiêu thụ đối tượng, cấm dùng tiếp sau khi gọi"],
      ["Self (S viết hoa)", "Bí danh cho chính kiểu `struct`/`enum` đang đứng trong khối `impl` hoặc `trait`"]
    ],
    example: "struct Builder { name: String }\n\nimpl Builder {\n    fn with_name(mut self, n: &str) -> Self { self.name = n.into(); self }\n    fn build(self) -> String { format!(\"App<{}>\", self.name) }\n}\n\nfn main() {\n    let app = Builder { name: String::new() }.with_name(\"Rustfolio\").build();\n    println!(\"{app}\");\n}",
    tip: "Phương thức nhận `self` (tiêu thụ) cực mạnh để đảm bảo một tài nguyên (như kết nối mạng đã đóng) không bao giờ bị gọi nhầm lần thứ 2!",
    related: ["impl", "move", "borrow-mut"]
  },
  {
    id: "trait",
    cmd: "trait (Giao diện hành vi)",
    cat: "typesys",
    level: "core",
    edition: "Rust Core",
    cpp: "Abstract class (pure virtual) / C++20 concept",
    short: "Định nghĩa tập hành vi chung mà bất kỳ kiểu nào cũng có thể cài đặt — có thể cung cấp sẵn thân hàm mặc định.",
    explain: "Trait vừa đóng vai trò như Interface/Abstract Class để tạo đa hình, vừa đóng vai trò như C++20 Concept để ràng buộc Generics. Mọi tính năng lõi của Rust (`Iterator`, `Clone`, `Display`, `Add`, `Send`) đều là `trait`.",
    syntax: "trait Draw { fn draw(&self); fn label(&self) -> &str { \"shape\" } }",
    flags: [
      ["Hàm mặc định", "Trait có thể cài sẵn thân hàm gọi lại các hàm bắt buộc khác (như 70+ hàm của `Iterator` dựa vào đúng `next()`)"],
      ["Supertrait", "`trait Printable: Display + Debug {}` yêu cầu kiểu phải cài sẵn `Display` và `Debug`"]
    ],
    example: "trait Area {\n    fn area(&self) -> f64;\n    fn describe(&self) -> String {\n        format!(\"Diện tích = {:.2}\", self.area())\n    }\n}\n\nstruct Circle(f64);\nimpl Area for Circle {\n    fn area(&self) -> f64 { std::f64::consts::PI * self.0 * self.0 }\n}",
    tip: "Lưu ý nhỏ: để gọi phương thức của một `trait` (ví dụ `std::io::Write`), bạn cần `use std::io::Write;` vào phạm vi hiện tại.",
    related: ["impl-trait-for", "impl-trait-static", "dyn-trait"]
  },
  {
    id: "impl-trait-for",
    cmd: "impl Trait for Type (Cài đặt Trait cho kiểu)",
    cat: "typesys",
    level: "core",
    edition: "Rust Core",
    cpp: "class Point : public Draw { void draw() const override; };",
    short: "Gắn hành vi của một `Trait` cho một `Type` — kể cả kiểu có sẵn của thư viện chuẩn (như `i32`, `String`)!",
    explain: "Khác với kế thừa OOP trong C++, bạn có thể cài thêm Trait của riêng mình cho kiểu có sẵn như `impl MyTrait for String` mà không cần sửa mã nguồn `String`. Quy tắc duy nhất (*orphan rule*): ít nhất Trait hoặc Type phải được định nghĩa trong crate hiện tại của bạn.",
    syntax: "impl std::fmt::Display for Point { fn fmt(&self, f: &mut Formatter<'_>) -> Result { ... } }",
    flags: [
      ["Blanket impl", "`impl<T: Display> Summary for T { ... }` cài tự động cho mọi kiểu thỏa mãn `Display`"],
      ["Orphan rule", "Ngăn 2 thư viện ngoài cùng cài 1 trait ngoài cho 1 kiểu ngoài gây xung đột"]
    ],
    example: "use std::fmt;\n\nstruct Point { x: i32, y: i32 }\n\nimpl fmt::Display for Point {\n    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {\n        write!(f, \"({}, {})\", self.x, self.y)\n    }\n}\n\nfn main() { println!(\"Tọa độ: {}\", Point { x: 3, y: 7 }); }",
    tip: "Cài `Display` cho kiểu của bạn tự động cho bạn miễn phí phương thức `.to_string()` nhờ blanket impl của thư viện chuẩn!",
    related: ["trait", "std-traits", "generics"]
  },
  {
    id: "generics",
    cmd: "<T> (Kiểu tổng quát — Generics)",
    cat: "typesys",
    level: "core",
    edition: "Rust Core",
    cpp: "template <typename T>",
    short: "Viết hàm, struct, enum tổng quát chạy với mọi kiểu dữ liệu mà không tốn chi phí runtime (Monomorphization).",
    explain: "Lúc biên dịch, `rustc` tự sinh mã máy tối ưu riêng cho từng kiểu cụ thể bạn sử dụng (ví dụ `Vec<i32>`, `Vec<String>`), nhanh y hệt viết tay từng bản riêng. Ngoài kiểu `<T>`, Rust còn hỗ trợ *Const Generics* `<const N: usize>` cho mảng cố định!",
    syntax: "struct Pair<T> { a: T, b: T }   |   fn first<T>(slice: &[T]) -> Option<&T>",
    flags: [
      ["<T, U>", "Nhiều tham số kiểu trên cùng 1 hàm hoặc struct"],
      ["<const N: usize>", "Const generics: `fn sum<const N: usize>(a: [i32; N]) -> i32`"]
    ],
    example: "fn largest<T: PartialOrd>(items: &[T]) -> Option<&T> {\n    let mut best = items.first()?;\n    for item in &items[1..] {\n        if item > best { best = item; }\n    }\n    Some(best)\n}\n\nfn main() {\n    println!(\"Max: {:?}\", largest(&[10, 42, 7, 35]));\n}",
    tip: "Khác với template C++ báo lỗi dài hàng trăm dòng lúc gọi hàm, Rust kiểm tra ràng buộc Generic ngay tại định nghĩa hàm!",
    related: ["trait-bounds", "turbofish", "impl-trait-static"]
  },
  {
    id: "trait-bounds",
    cmd: "T: Trait / where (Ràng buộc Trait)",
    cat: "typesys",
    level: "mid",
    edition: "Rust Core",
    cpp: "template <typename T> requires Displayable<T> (C++20)",
    short: "Yêu cầu kiểu tổng quát `T` phải hỗ trợ các hành vi cụ thể (`Clone`, `Display`, `Ord`...) ngay lúc định nghĩa hàm.",
    explain: "Bạn có thể gộp nhiều ràng buộc bằng dấu `+` (`T: Debug + Clone`). Khi có nhiều tham số generic dài, dùng mệnh đề `where` ngay trước dấu `{` giúp chữ ký hàm sáng rõ dễ đọc hơn hẳn.",
    syntax: "fn show<T>(x: &T) where T: std::fmt::Display + Clone { println!(\"{x}\"); }",
    flags: [
      ["T: A + B", "Kiểu `T` phải cài đặt đồng thời cả trait `A` lẫn trait `B`"],
      ["where clause", "Đưa các ràng buộc dài xuống dòng riêng cho chữ ký hàm gọn gàng"],
      ["T: ?Sized", "Nới lỏng ràng buộc mặc định `Sized` để nhận cả kiểu không rõ kích thước như `str`, `[T]`"]
    ],
    example: "use std::fmt::{Debug, Display};\n\nfn report<K, V>(key: &K, val: &V)\nwhere\n    K: Display,\n    V: Debug,\n{\n    println!(\"{key} => {val:?}\");\n}",
    tip: "Chỉ yêu cầu đúng những trait bạn thực sự cần dùng trong thân hàm — yêu cầu thừa `Clone` hay `Debug` sẽ khiến hàm khó tái sử dụng hơn.",
    related: ["generics", "impl-trait-static", "trait"]
  },
  {
    id: "impl-trait-static",
    cmd: "impl Trait (Đa hình tĩnh — Static Dispatch)",
    cat: "typesys",
    level: "mid",
    edition: "Rust Core",
    cpp: "void render(const Draw auto& item) (C++20)",
    short: "Cú pháp gọn của Generic ràng buộc Trait (0 chi phí vtable), và giúp hàm trả về Iterator/Closure ẩn kiểu siêu gọn.",
    explain: "Ở vị trí tham số (`item: &impl Display`), nó tương đương viết tắt của `<T: Display>(item: &T)`. Ở vị trí kiểu trả về (`-> impl Iterator<Item = i32>`), nó giấu đi kiểu thật cực dài của chuỗi iterator mà vẫn giữ 100% tốc độ static dispatch!",
    syntax: "fn make_evens(n: i32) -> impl Iterator<Item = i32> { (0..n).filter(|x| x % 2 == 0) }",
    flags: [
      ["Vị trí tham số", "`fn log(msg: impl AsRef<str>)` — gọn nhẹ, biên dịch monomorphization"],
      ["Vị trí trả về (RPIT)", "Trả về 1 kiểu cụ thể duy nhất thỏa Trait mà không cần `Box<dyn ...>`"]
    ],
    example: "fn even_numbers(limit: i32) -> impl Iterator<Item = i32> {\n    (0..=limit).filter(|x| x % 2 == 0)\n}\n\nfn main() {\n    let list: Vec<i32> = even_numbers(10).collect();\n    println!(\"Số chẵn: {list:?}\");\n}",
    tip: "Nếu một hàm có thể trả về **2 kiểu khác nhau** tùy nhánh `if/else` (vd `Circle` hoặc `Rect`), bạn không thể dùng `-> impl Draw` mà phải dùng `enum` hoặc `-> Box<dyn Draw>`.",
    related: ["dyn-trait", "trait-bounds", "generics"]
  },
  {
    id: "dyn-trait",
    cmd: "dyn Trait (Đa hình động — Trait Object)",
    cat: "typesys",
    level: "mid",
    edition: "Rust Core",
    cpp: "std::vector<std::unique_ptr<Draw>> (virtual + vtable)",
    short: "Con trỏ đa hình gồm (con trỏ dữ liệu + vtable), cho phép lưu nhiều kiểu khác nhau trong cùng một `Vec` hoặc biến.",
    explain: "Vì mỗi kiểu cài đặt Trait có kích thước bộ nhớ khác nhau, `dyn Trait` luôn phải nằm sau một con trỏ như `&dyn Trait`, `Box<dyn Trait>` hoặc `Arc<dyn Trait>`. Đánh đổi một bước tra vtable cực nhỏ để lấy sự linh hoạt runtime và giảm kích thước file nhị phân.",
    syntax: "let shapes: Vec<Box<dyn Draw>> = vec![Box::new(Circle), Box::new(Square)];",
    flags: [
      ["Box<dyn Error>", "Cực kỳ hữu ích cho hàm `main()` để dấu `?` nhận mọi loại lỗi khác nhau!"],
      ["&dyn Trait", "Đa hình động không tốn cấp phát Heap khi chỉ cần mượn tạm"],
      ["Dyn-compatible", "Trait dùng được với `dyn` không được có phương thức generic hoặc trả về `Self`"]
    ],
    example: "trait Speak { fn speak(&self) -> &str; }\nstruct Dog; impl Speak for Dog { fn speak(&self) -> &str { \"Gâu\" } }\nstruct Cat; impl Speak for Cat { fn speak(&self) -> &str { \"Meo\" } }\n\nfn main() {\n    let pets: Vec<Box<dyn Speak>> = vec![Box::new(Dog), Box::new(Cat)];\n    for p in &pets { println!(\"{}\", p.speak()); }\n}",
    tip: "Khi số lượng biến thể là cố định và biết trước (như AST, thông điệp mạng), dùng `enum` luôn nhanh hơn và tối ưu bộ nhớ hơn `Box<dyn Trait>`!",
    related: ["impl-trait-static", "box", "enum"]
  },
  {
    id: "impl-drop",
    cmd: "impl Drop for T (Hàm hủy RAII — Destructor)",
    cat: "typesys",
    level: "mid",
    edition: "core::ops::Drop",
    cpp: "~File() { ... }",
    short: "Tự động chạy mã dọn dẹp (đóng socket, xóa file tạm, nhả khóa) khi giá trị ra khỏi phạm vi.",
    explain: "Rust áp dụng RAII triệt để giống C++: mọi tài nguyên đều được giải phóng theo thứ tự ngược lại lúc khởi tạo ngay khi biến hết scope, kể cả khi xảy ra `return` sớm hay `panic` unwind!",
    syntax: "impl Drop for TempFile { fn drop(&mut self) { let _ = std::fs::remove_file(&self.path); } }",
    flags: [
      ["Chạy tự động", "Trình biên dịch tự chèn lời gọi `Drop::drop` tại mọi điểm thoát scope"],
      ["Không được panic trong drop", "Tránh `panic!` bên trong `drop()` vì có thể gây `abort` ngay nếu đang unwind"]
    ],
    example: "struct Guard(&'static str);\n\nimpl Drop for Guard {\n    fn drop(&mut self) {\n        println!(\"[DROP] Tự động dọn tài nguyên: {}\", self.0);\n    }\n}\n\nfn main() {\n    let _g = Guard(\"db-connection\");\n    println!(\"Đang làm việc...\");\n} // _g tự động chạy drop() tại đây!",
    tip: "Chú ý bẫy nhỏ: `let _ = Guard(\"x\");` hủy NGAY LẬP TỨC, còn `let _g = Guard(\"x\");` giữ tài nguyên sống đến hết khối `{}`!",
    related: ["drop-fn", "move", "mutex"]
  },
  {
    id: "assoc-type",
    cmd: "type Item; (Kiểu liên kết trong Trait)",
    cat: "typesys",
    level: "adv",
    edition: "Rust Core",
    cpp: "using value_type = T; trong class/type_traits",
    short: "Khai báo kiểu đầu ra gắn duy nhất với mỗi cài đặt `impl Trait for Type`, giúp chữ ký hàm gọn hơn thêm `<T>`.",
    explain: "Ví dụ kinh điển là `trait Iterator { type Item; fn next(&mut self) -> Option<Self::Item>; }`. Vì mỗi kiểu iterator chỉ sinh ra ĐÚNG MỘT loại phần tử `Item`, dùng Associated Type giúp người gọi viết `I: Iterator<Item = u8>` gọn hơn nhiều so với `Iterator<T>`.",
    syntax: "trait Parser { type Output; fn parse(&self, s: &str) -> Self::Output; }",
    flags: [
      ["Associated Type", "Chọn khi mỗi `Type` chỉ có 1 cách cài đặt duy nhất cho Trait đó (như `Iterator`, `Deref`)"],
      ["Generic Trait<T>", "Chọn khi 1 `Type` cần cài nhiều lần với kiểu khác nhau (như `From<i32>` và `From<&str>`)"]
    ],
    example: "trait Container {\n    type Item;\n    fn first(&self) -> Option<&Self::Item>;\n}\n\nimpl<T> Container for Vec<T> {\n    type Item = T;\n    fn first(&self) -> Option<&T> { self.as_slice().first() }\n}",
    tip: "Quy tắc chọn nhanh: kiểu là **đầu vào** thay đổi theo ngữ cảnh -> Generic `Trait<In>`; kiểu là **đầu ra** duy nhất của kiểu -> Associated `type Out;`.",
    related: ["trait", "type-alias", "generics"]
  },
  {
    id: "std-traits",
    cmd: "Default / Display / Debug / PartialEq / Hash",
    cat: "typesys",
    level: "core",
    edition: "core::fmt / default / cmp",
    cpp: "Default constructor, operator<<, operator==, std::hash",
    short: "Bộ 5 trait nền tảng của hệ sinh thái Rust giúp kiểu của bạn tương thích ngay với `println!`, `HashMap`, `..Default::default()`.",
    explain: "Hầu hết các trait này đều có thể sinh tự động chỉ bằng 1 dòng `#[derive(...)]` (ngoại trừ `Display` cần tự viết để kiểm soát cách hiển thị đẹp cho người dùng cuối).",
    syntax: "#[derive(Debug, Default, Clone, PartialEq, Eq, Hash)]",
    flags: [
      ["Debug ({:?}, {:#?})", "Định dạng cho lập trình viên gỡ lỗi (`{:#?}` in thụt lề nhiều dòng đẹp)"],
      ["Display ({})", "Định dạng thân thiện cho người dùng cuối (cần tự cài `impl Display`)"],
      ["Default", "Cung cấp giá trị mặc định chuẩn, kết hợp đẹp với `Config { port: 9000, ..Default::default() }`"],
      ["Eq + Hash", "Bắt buộc để một `struct`/`enum` làm khóa (Key) trong `HashMap`/`HashSet`"]
    ],
    example: "#[derive(Debug, Default)]\nstruct ServerCfg { host: String, port: u16, workers: usize }\n\nfn main() {\n    let cfg = ServerCfg { port: 8080, ..Default::default() };\n    println!(\"{cfg:#?}\");\n}",
    tip: "Nếu tạo kiểu thư viện công khai, hãy luôn derive ít nhất `Debug`, `Clone`, `PartialEq` khi hợp lý để người dùng crate của bạn dễ test và debug.",
    related: ["derive", "impl-trait-for", "hashmap"]
  },

  /* ==================== 8. XỬ LÝ LỖI (8) ==================== */
  {
    id: "option",
    cmd: "Option<T> (Some / None — Không có Null)",
    cat: "errors",
    level: "core",
    edition: "core::option",
    cpp: "std::optional<T> (C++17) / thay thế hoàn toàn nullptr",
    short: "Biểu diễn giá trị có thể có (`Some(T)`) hoặc vắng mặt (`None`) một cách bắt buộc kiểm tra lúc biên dịch.",
    explain: "Rust xóa sổ hoàn toàn `null`/`nullptr`! Khi một hàm có thể không tìm thấy kết quả (như `vec.get(i)`, `map.get(k)`), nó trả về `Option<T>`. Đặc biệt, nhờ tối ưu *niche optimization*, `Option<&T>` và `Option<Box<T>>` nặng ĐÚNG 8 byte (0 byte phụ thêm)!",
    syntax: "let found: Option<i32> = Some(42);   // hoặc None",
    flags: [
      [".is_some() / .is_none()", "Kiểm tra nhanh trạng thái mà không tiêu thụ giá trị"],
      [".as_ref() / .as_mut()", "Chuyển `&Option<T>` thành `Option<&T>` để xử lý mà không move `T`"],
      [".take()", "Lấy giá trị ra khỏi `&mut Option<T>` và để lại `None` tại chỗ"]
    ],
    example: "fn find_even(nums: &[i32]) -> Option<i32> {\n    nums.iter().copied().find(|x| x % 2 == 0)\n}\n\nfn main() {\n    match find_even(&[1, 3, 8, 9]) {\n        Some(n) => println!(\"Số chẵn đầu tiên: {n}\"),\n        None    => println!(\"Không có số chẵn nào\"),\n    }\n}",
    tip: "Kích thước `size_of::<Option<&str>>() == size_of::<&str>()` vì trình biên dịch tận dụng địa chỉ `0x0` để biểu diễn `None`!",
    related: ["result", "unwrap-or", "if-let"]
  },
  {
    id: "result",
    cmd: "Result<T, E> (Ok / Err — Xử lý lỗi chuẩn)",
    cat: "errors",
    level: "core",
    edition: "core::result",
    cpp: "std::expected<T, E> (C++23) / error code / exception",
    short: "Cơ chế xử lý mọi lỗi có thể phục hồi trong Rust (không dùng `try/catch` exception) — trình biên dịch cảnh báo nếu bạn lờ đi.",
    explain: "Vì mọi khả năng thất bại đều nằm lộ thiên ngay trong chữ ký trả về `Result<T, E>`, bạn luôn biết chính xác dòng code nào có thể lỗi và lỗi thuộc loại gì. Nhờ gắn `#[must_use]`, quên xử lý `Result` sẽ bị `rustc` nhắc nhở ngay lập tức.",
    syntax: "fn parse_port(s: &str) -> Result<u16, std::num::ParseIntError> { s.parse() }",
    flags: [
      ["Ok(val) / Err(e)", "Hai biến thể duy nhất: thành công chứa `T` hoặc thất bại chứa `E`"],
      [".ok()", "Chuyển `Result<T, E>` thành `Option<T>` (bỏ qua thông tin lỗi)"],
      [".is_ok() / .is_err()", "Kiểm tra kết quả thành công hay thất bại"]
    ],
    example: "fn divide(a: f64, b: f64) -> Result<f64, String> {\n    if b == 0.0 {\n        Err(\"Không thể chia cho 0\".into())\n    } else {\n        Ok(a / b)\n    }\n}\n\nfn main() {\n    println!(\"{:?} | {:?}\", divide(10.0, 2.0), divide(10.0, 0.0));\n}",
    tip: "Với ứng dụng thực tế lớn, cộng đồng Rust thường dùng crate `thiserror` cho thư viện (tạo enum lỗi đẹp) và `anyhow` cho ứng dụng CLI/server.",
    related: ["try-op", "option", "ok-or-map-err"]
  },
  {
    id: "try-op",
    cmd: "? (Toán tử lan truyền lỗi — Try Operator)",
    cat: "errors",
    level: "core",
    edition: "Rust Core",
    cpp: "Không có (phải viết tay: if (!res) return std::unexpected(res.error());)",
    short: "Nếu `Ok(v)`/`Some(v)` thì lấy ngay `v`; nếu `Err(e)`/`None` thì lập tức `return` lỗi cho hàm gọi (tự chuyển kiểu qua `From`).",
    explain: "Toán tử `?` biến code xử lý lỗi của Rust trở nên ngắn gọn hơn cả `try/catch` mà vẫn minh bạch 100% từng điểm thoát! Thậm chí hàm `fn main() -> Result<(), Box<dyn std::error::Error>>` cũng dùng được `?` ngay từ dòng đầu tiên.",
    syntax: "let content = std::fs::read_to_string(\"config.toml\")?;",
    flags: [
      ["Tự gọi From::from", "Nếu hàm trả `AppError` có cài `From<io::Error>`, dấu `?` tự động bọc `io::Error` sang `AppError`"],
      ["Dùng được với Option", "Bên trong hàm trả `Option<T>`, dấu `?` thoát sớm `None` siêu gọn"]
    ],
    example: "use std::error::Error;\nuse std::fs;\n\nfn read_port(path: &str) -> Result<u16, Box<dyn Error>> {\n    let text = fs::read_to_string(path)?; // nếu lỗi IO -> thoát sớm\n    let port = text.trim().parse::<u16>()?; // nếu lỗi parse -> thoát sớm\n    Ok(port)\n}",
    tip: "Nếu bạn dùng `?` trong `fn main()` và bị báo lỗi, hãy đổi chữ ký thành `fn main() -> Result<(), Box<dyn std::error::Error>>` rồi thêm `Ok(())` ở cuối!",
    related: ["result", "from-into", "ok-or-map-err"]
  },
  {
    id: "unwrap-expect",
    cmd: ".unwrap() / .expect() (Lấy giá trị cưỡng bức)",
    cat: "errors",
    level: "core",
    danger: true,
    warn: "Cẩn thận trong Production: nếu giá trị là `None` hoặc `Err`, `.unwrap()` và `.expect()` sẽ gọi `panic!` làm sập luồng/chương trình ngay lập tức!",
    edition: "core::option / result",
    cpp: "opt.value() (ném std::bad_optional_access nếu rỗng)",
    short: "Bóc trực tiếp giá trị bên trong `Some`/`Ok`, hoặc `panic!` ngay nếu gặp `None`/`Err`.",
    explain: "Rất tiện khi viết prototype nhanh, unit test, hoặc khi bạn có thể chứng minh chắc chắn 100% không thể lỗi (vd hằng số Regex đã biết hợp lệ). Luôn ưu tiên `.expect(\"lý do rõ ràng\")` thay vì `.unwrap()` để log lỗi dễ chẩn đoán hơn.",
    syntax: "let n = \"42\".parse::<i32>().expect(\"Hằng số phải là số nguyên\");",
    flags: [
      [".unwrap()", "Bóc giá trị hoặc panic với thông báo mặc định"],
      [".expect(\"msg\")", "Bóc giá trị hoặc panic kèm thông điệp mô tả bất biến bị vi phạm"],
      [".unwrap_err()", "Ngược lại: bóc lỗi trong unit test khi bạn kỳ vọng hàm PHẢI trả `Err`"]
    ],
    example: "fn main() {\n    let port: u16 = \"8080\".parse().expect(\"Cổng mặc định luôn hợp lệ\");\n    println!(\"Port = {port}\");\n}",
    tip: "Trong mã production, hãy thay `.unwrap()` bằng `?`, `.unwrap_or(...)`, `if let`, hoặc `let ... else` để ứng dụng không bao giờ crash bất ngờ.",
    related: ["unwrap-or", "try-op", "panic"]
  },
  {
    id: "unwrap-or",
    cmd: ".unwrap_or() / .unwrap_or_else() / .unwrap_or_default()",
    cat: "errors",
    level: "core",
    edition: "core::option / result",
    cpp: "opt.value_or(default_val)",
    short: "Lấy giá trị bên trong `Option`/`Result` một cách an toàn tuyệt đối (KHÔNG bao giờ panic) bằng giá trị dự phòng.",
    explain: "Dùng `.unwrap_or(val)` cho giá trị đơn giản có sẵn (số, `&str`); dùng `.unwrap_or_else(|| compute())` khi giá trị dự phòng tốn chi phí tạo (như cấp phát `String`, gọi hàm) vì closure chỉ chạy khi thật sự gặp `None`/`Err`!",
    syntax: "let port = env_port.unwrap_or(8080);   let s = opt.unwrap_or_else(|| String::from(\"guest\"));",
    flags: [
      [".unwrap_or(val)", "Luôn đánh giá `val` trước — phù hợp cho hằng số rẻ tiền"],
      [".unwrap_or_else(|| ...)", "Đánh giá lười (lazy) — chỉ tính khi gặp `None`/`Err`"],
      [".unwrap_or_default()", "Trả về `T::default()` (0, false, chuỗi rỗng, Vec rỗng)"]
    ],
    example: "fn main() {\n    let user_port: Option<u16> = None;\n    let port = user_port.unwrap_or(8080);\n    let name: Option<String> = None;\n    let display = name.unwrap_or_else(|| format!(\"guest-{port}\"));\n    println!(\"{display} @ :{port}\");\n}",
    tip: "Clippy sẽ nhắc bạn đổi `.unwrap_or(String::from(...))` thành `.unwrap_or_else(|| ...)` để tránh cấp phát thừa trên Heap khi không cần!",
    related: ["option", "unwrap-expect", "map-and-then"]
  },
  {
    id: "map-and-then",
    cmd: ".map() / .and_then() (Combinator chuỗi an toàn)",
    cat: "errors",
    level: "mid",
    edition: "core::option / result",
    cpp: "opt.transform(...) / opt.and_then(...) (C++23)",
    short: "Biến đổi giá trị bên trong `Option`/`Result` theo dây chuyền gọn gàng, tự giữ nguyên `None`/`Err` nếu gặp lỗi giữa chừng.",
    explain: "Sự khác biệt cốt lõi: dùng `.map()` khi hàm biến đổi trả về `U` bình thường; dùng `.and_then()` (flatMap) khi hàm biến đổi bản thân nó lại trả về `Option<U>` hoặc `Result<U, E>` để tránh lồng `Option<Option<U>>`!",
    syntax: "opt.map(|s| s.trim()).and_then(|s| s.parse::<i32>().ok())",
    flags: [
      [".map(|v| ...)", "`Option<T> -> Option<U>` hoặc `Result<T, E> -> Result<U, E>`"],
      [".and_then(|v| ...)", "Nối tiếp bước cũng có thể trả `None`/`Err` mà không lồng vỏ"],
      [".or_else(|e| ...)", "Thử phương án dự phòng nếu bước trước trả về `None`/`Err`"]
    ],
    example: "fn parse_double(raw: Option<&str>) -> Option<i32> {\n    raw.map(str::trim)\n       .and_then(|s| s.parse::<i32>().ok())\n       .map(|n| n * 2)\n}\n\nfn main() {\n    println!(\"{:?} | {:?}\", parse_double(Some(\" 21 \")), parse_double(Some(\"abc\")));\n}",
    tip: "Nếu chuỗi combinator dài trên 3–4 bước hoặc cần trộn nhiều biến khác nhau, viết thành hàm với toán tử `?` thường dễ đọc hơn.",
    related: ["option", "result", "ok-or-map-err"]
  },
  {
    id: "panic",
    cmd: "panic! (Lỗi nghiêm trọng không thể phục hồi)",
    cat: "errors",
    level: "core",
    danger: true,
    warn: "Dừng ngay luồng hiện tại (hoặc cả tiến trình nếu cấu hình `panic = \"abort\"` trong Cargo.toml). Chỉ dùng cho lỗi lập trình/vi phạm bất biến, KHÔNG dùng cho lỗi nhập liệu hay mạng!",
    edition: "core::panic",
    cpp: "std::abort() / throw std::logic_error(...)",
    short: "Dừng ngay chương trình kèm vị trí file/dòng và thông báo lỗi khi trạng thái hệ thống bị phá vỡ không thể tiếp tục.",
    explain: "Mặc định `panic!` sẽ *unwind* ngược ngăn xếp (gọi `Drop` dọn dẹp sạch tài nguyên trước khi dừng luồng). Đặt biến môi trường `RUST_BACKTRACE=1` khi chạy để xem toàn bộ dấu vết ngăn xếp (stack trace).",
    syntax: "panic!(\"Trạng thái bất hợp lệ: {state:?}\");",
    flags: [
      ["RUST_BACKTRACE=1", "In chi tiết stack trace khi chạy `RUST_BACKTRACE=1 cargo run`"],
      ["panic = \"abort\"", "Cấu hình trong `[profile.release]` để bỏ mã unwind giúp file nhị phân nhỏ hơn"]
    ],
    example: "fn set_percentage(p: u8) {\n    if p > 100 {\n        panic!(\"Phần trăm phải trong 0..=100, nhận được: {p}\");\n    }\n    println!(\"Đã đặt: {p}%\");\n}",
    tip: "Quy tắc phân định trong Rust: lỗi có thể dự đoán (file không tồn tại, mạng rớt, user nhập sai) -> dùng `Result`; lỗi bug logic không thể xảy ra -> dùng `panic!` hoặc `assert!`.",
    related: ["result", "assert", "todo-unreachable"]
  },
  {
    id: "ok-or-map-err",
    cmd: ".ok_or() / .ok_or_else() / .map_err()",
    cat: "errors",
    level: "mid",
    edition: "core::option / result",
    cpp: "Bọc std::optional thành std::expected / transform_error (C++23)",
    short: "Cầu nối chuyển `Option<T>` sang `Result<T, E>` (`.ok_or`) và gắn thêm ngữ cảnh cho lỗi (`.map_err`).",
    explain: "Cực kỳ thường dùng khi kết hợp hàm trả về `Option` (như `map.get(k)`) vào bên trong một hàm đang dùng toán tử `?` trả về `Result`!",
    syntax: "let val = map.get(k).ok_or(\"Thiếu khóa\")?;   fs::read(p).map_err(|e| format!(\"{p}: {e}\"))?;",
    flags: [
      [".ok_or(err)", "Chuyển `Some(v) -> Ok(v)` và `None -> Err(err)`"],
      [".ok_or_else(|| ...)", "Phiên bản lazy chỉ tạo đối tượng lỗi khi thực sự gặp `None`"],
      [".map_err(|e| ...)", "Biến đổi kiểu lỗi `E1 -> E2` hoặc chèn thêm thông tin ngữ cảnh vào lỗi"]
    ],
    example: "use std::collections::HashMap;\n\nfn get_port(cfg: &HashMap<&str, &str>) -> Result<u16, String> {\n    let raw = cfg.get(\"port\").ok_or_else(|| \"Thiếu cấu hình 'port'\".to_string())?;\n    raw.parse::<u16>().map_err(|e| format!(\"Port '{raw}' không hợp lệ: {e}\"))\n}",
    tip: "Nhờ `.ok_or_else()` và `.map_err()`, bạn không bao giờ phải phá vỡ mạch dùng toán tử `?` sạch đẹp trong hàm.",
    related: ["option", "result", "try-op"]
  },

  /* ==================== 9. CẤU TRÚC DỮ LIỆU TIÊU CHUẨN & CON TRỎ THÔNG MINH (12) ==================== */
  {
    id: "vec",
    cmd: "Vec<T> / vec![] (Mảng động trên Heap)",
    cat: "collections",
    level: "core",
    edition: "alloc::vec",
    cpp: "std::vector<T>",
    short: "Cấu trúc dữ liệu dùng nhiều nhất trong Rust: mảng lưu liên tiếp trên Heap, tự mở rộng dung lượng O(1) trung bình.",
    explain: "Trên Stack, `Vec<T>` chỉ gồm đúng 3 trường: `(ptr, len, capacity)` (24 byte trên 64-bit). Khởi tạo nhanh bằng macro `vec![1, 2, 3]` hoặc `Vec::with_capacity(n)` để tránh cấp phát lại nhiều lần.",
    syntax: "let mut v = vec![1, 2, 3];   v.push(4);   let last = v.pop();",
    flags: [
      ["Vec::with_capacity(n)", "Cấp phát trước đúng dung lượng khi biết số phần tử"],
      [".push(x) / .pop()", "Thêm cuối O(1) / lấy ra cuối trả `Option<T>`"],
      [".retain(|x| cond)", "Giữ lại các phần tử thỏa mãn điều kiện ngay tại chỗ không tạo mảng mới"],
      [".dedup() / .sort() / .swap_remove(i)", "Lọc trùng liên tiếp, sắp xếp, xóa O(1) bằng hoán đổi cuối"]
    ],
    example: "fn main() {\n    let mut v = vec![5, 2, 8, 2, 1];\n    v.sort();\n    v.dedup();\n    v.retain(|&x| x >= 2);\n    println!(\"Kết quả: {v:?}\"); // [2, 5, 8]\n}",
    tip: "Khi cần xóa phần tử ở giữa mà không quan tâm thứ tự, dùng `v.swap_remove(i)` đạt tốc độ `O(1)` thay vì `v.remove(i)` tốn `O(n)`!",
    related: ["slice", "array", "vecdeque"]
  },
  {
    id: "vecdeque",
    cmd: "VecDeque<T> (Hàng đợi hai đầu — Ring Buffer)",
    cat: "collections",
    level: "mid",
    edition: "std::collections",
    cpp: "std::deque<T>",
    short: "Hàng đợi vòng trên Heap cho phép thêm và xóa `O(1)` ở CẢ hai đầu (chuẩn cho hàng đợi FIFO và duyệt BFS).",
    explain: "Nếu bạn dùng `Vec::remove(0)` để làm hàng đợi, mỗi lần lấy ra phải dịch toàn bộ mảng tốn `O(n)`. `VecDeque` dùng bộ đệm vòng nên cả `push_back`, `pop_front`, `push_front`, `pop_back` đều `O(1)`!",
    syntax: "use std::collections::VecDeque; let mut q = VecDeque::from([1, 2]); q.pop_front();",
    flags: [
      [".push_back(x) / .pop_front()", "Mô hình hàng đợi FIFO kinh điển (BFS, task queue)"],
      [".push_front(x) / .pop_back()", "Thêm đầu, rút cuối đều `O(1)`"],
      [".make_contiguous()", "Sắp thẳng bộ đệm vòng về một lát cắt `&mut [T]` liên tục khi cần"]
    ],
    example: "use std::collections::VecDeque;\n\nfn main() {\n    let mut queue = VecDeque::from([\"task-1\", \"task-2\"]);\n    queue.push_back(\"task-3\");\n    while let Some(job) = queue.pop_front() {\n        println!(\"Đang xử lý: {job}\");\n    }\n}",
    tip: "Hàng đợi có giới hạn kích thước trượt (sliding window): khi `q.len() == MAX`, gọi `q.pop_front()` rồi `q.push_back(item)` — cực nhanh và 0 cấp phát thêm!",
    related: ["vec", "binaryheap", "while-let"]
  },
  {
    id: "hashmap",
    cmd: "HashMap<K, V> (Bảng băm khóa-giá trị)",
    cat: "collections",
    level: "core",
    edition: "std::collections",
    cpp: "std::unordered_map<K, V>",
    short: "Bảng băm SwissTable tra cứu trung bình `O(1)` có sẵn SipHash chống tấn công HashDoS và Entry API siêu tiện.",
    explain: "API `.entry(key)` là điểm sáng vượt trội so với `std::unordered_map` C++: chỉ băm khóa ĐÚNG MỘT LẦN để kiểm tra và cập nhật/chèn giá trị (ví dụ đếm tần suất từ trong 1 dòng).",
    syntax: "let mut m = HashMap::new(); *m.entry(word).or_insert(0) += 1;",
    flags: [
      [".insert(k, v)", "Chèn hoặc ghi đè, trả về `Option<V>` là giá trị cũ nếu có"],
      [".get(&k)", "Tra cứu trả về `Option<&V>` (nhận cả `&str` khi khóa là `String` nhờ `Borrow`!)"],
      [".entry(k).or_insert(v)", "Nếu chưa có khóa thì chèn `v`, trả về `&mut V` để sửa trực tiếp"]
    ],
    example: "use std::collections::HashMap;\n\nfn main() {\n    let mut freq: HashMap<&str, usize> = HashMap::new();\n    for w in \"rust nhanh rust an toan\".split_whitespace() {\n        *freq.entry(w).or_insert(0) += 1;\n    }\n    println!(\"{freq:?}\");\n}",
    tip: "Thứ tự duyệt phần tử của `HashMap` là ngẫu nhiên theo seed bảo mật mỗi lần chạy. Nếu cần thứ tự khóa cố định, hãy dùng `BTreeMap`!",
    related: ["btreemap", "hashset-btreeset", "std-traits"]
  },
  {
    id: "btreemap",
    cmd: "BTreeMap<K, V> (Từ điển có thứ tự B-Tree)",
    cat: "collections",
    level: "mid",
    edition: "std::collections",
    cpp: "std::map<K, V> (cây đỏ-đen)",
    short: "Từ điển luôn giữ các khóa sắp xếp tăng dần (`Ord`), tra cứu `O(log n)` và tối ưu CPU cache vượt trội hơn cây đỏ-đen.",
    explain: "Vì mỗi nút B-Tree chứa nhiều khóa liên tiếp trong bộ nhớ thay vì cấp phát rời rạc từng nút như `std::map` C++, `BTreeMap` vừa tiết kiệm RAM vừa hỗ trợ truy vấn khoảng `.range(a..=b)` cực nhanh.",
    syntax: "use std::collections::BTreeMap; let mut m = BTreeMap::new(); m.insert(2, \"b\");",
    flags: [
      [".range(a..=b)", "Duyệt mọi cặp khóa-giá trị nằm trong khoảng `[a, b]` theo thứ tự tăng dần"],
      [".first_key_value() / .last_key_value()", "Lấy ngay phần tử nhỏ nhất hoặc lớn nhất trong từ điển"]
    ],
    example: "use std::collections::BTreeMap;\n\nfn main() {\n    let mut scores = BTreeMap::from([(95, \"An\"), (72, \"Bình\"), (88, \"Chi\")]);\n    for (s, name) in scores.range(80..=100) {\n        println!(\"{name}: {s} điểm\");\n    }\n}",
    tip: "Dùng `BTreeMap` bất kỳ khi nào bạn cần in báo cáo/JSON theo thứ tự khóa ổn định, tìm khóa nhỏ nhất/lớn nhất, hoặc truy vấn theo khoảng.",
    related: ["hashmap", "hashset-btreeset", "range-incl"]
  },
  {
    id: "hashset-btreeset",
    cmd: "HashSet<T> / BTreeSet<T> (Tập hợp duy nhất)",
    cat: "collections",
    level: "core",
    edition: "std::collections",
    cpp: "std::unordered_set<T> / std::set<T>",
    short: "Lưu tập các phần tử không trùng lặp kèm sẵn các phép toán tập hợp: hợp, giao, hiệu, hiệu đối xứng.",
    explain: "Bên trong thực chất là `HashMap<T, ()>` và `BTreeMap<T, ()>` (giá trị `()` nặng 0 byte!). Hỗ trợ cả các toán tử `&` (giao), `|` (hợp), `-` (hiệu), `^` (hiệu đối xứng).",
    syntax: "let a = HashSet::from([1, 2, 3]); let common: Vec<_> = a.intersection(&b).collect();",
    flags: [
      [".insert(x) -> bool", "Trả về `true` nếu chèn mới thành công, `false` nếu `x` đã tồn tại"],
      [".contains(&x)", "Kiểm tra tồn tại `O(1)` (`HashSet`) hoặc `O(log n)` (`BTreeSet`)"],
      [".union / .intersection / .difference", "Các phép toán tập hợp dạng iterator lazy không cấp phát thừa"]
    ],
    example: "use std::collections::HashSet;\n\nfn main() {\n    let a = HashSet::from([\"rust\", \"cpp\", \"go\"]);\n    let b = HashSet::from([\"rust\", \"zig\"]);\n    let both: Vec<_> = a.intersection(&b).collect();\n    println!(\"Điểm chung: {both:?}\");\n}",
    tip: "Muốn lọc trùng một mảng mà vẫn giữ thứ tự xuất hiện ban đầu: dùng `let mut seen = HashSet::new(); v.retain(|x| seen.insert(x.clone()));`!",
    related: ["hashmap", "btreemap", "vec"]
  },
  {
    id: "binaryheap",
    cmd: "BinaryHeap<T> (Hàng đợi ưu tiên — Max-Heap)",
    cat: "collections",
    level: "mid",
    edition: "std::collections",
    cpp: "std::priority_queue<T>",
    short: "Cấu trúc Max-Heap luôn rút ra phần tử lớn nhất trong `O(log n)` — bọc `std::cmp::Reverse<T>` để biến thành Min-Heap.",
    explain: "Rất phổ biến trong thuật toán đồ thị (Dijkstra, A*, Prim), lập lịch tác vụ ưu tiên và tìm Top-K phần tử lớn nhất/nhỏ nhất.",
    syntax: "let mut h = BinaryHeap::new(); h.push(5); let max = h.pop();",
    flags: [
      [".push(x) / .pop()", "Thêm `O(log n)` / rút phần tử lớn nhất trả `Option<T>`"],
      [".peek()", "Xem phần tử lớn nhất `Option<&T>` trong `O(1)` không xóa"],
      ["Reverse(val)", "Bọc `std::cmp::Reverse<T>` để biến `BinaryHeap` thành **Min-Heap** chuẩn cho Dijkstra"]
    ],
    example: "use std::cmp::Reverse;\nuse std::collections::BinaryHeap;\n\nfn main() {\n    let mut min_heap = BinaryHeap::from([Reverse(30), Reverse(10), Reverse(20)]);\n    while let Some(Reverse(v)) = min_heap.pop() {\n        print!(\"{v} \"); // 10 20 30\n    }\n    println!();\n}",
    tip: "Lưu ý nhỏ: duyệt `for x in &heap` KHÔNG theo thứ tự sắp xếp — phải dùng `while let Some(x) = heap.pop()` hoặc `.into_sorted_vec()`!",
    related: ["vecdeque", "btreemap", "while-let"]
  },
  {
    id: "box",
    cmd: "Box<T> (Con trỏ sở hữu duy nhất trên Heap)",
    cat: "collections",
    level: "core",
    edition: "alloc::boxed",
    cpp: "std::unique_ptr<T> (nhưng Box<T> KHÔNG bao giờ null!)",
    short: "Đưa một giá trị lên Heap với quyền sở hữu duy nhất — dùng cho kiểu đệ quy (Linked List, Tree) hoặc bọc `dyn Trait`.",
    explain: "Nặng đúng 1 con trỏ (8 byte), tự giải phóng khi hết scope (0 chi phí phụ thêm so với con trỏ thô). Khi chuyển quyền sở hữu một struct lớn (ví dụ 4KB), bọc `Box<T>` giúp thao tác move chỉ copy 8 byte thay vì 4KB trên stack.",
    syntax: "let b = Box::new(42);   enum List { Cons(i32, Box<List>), Nil }",
    flags: [
      ["Kiểu đệ quy", "Bắt buộc dùng `Box<Node>` trong định nghĩa cây/danh sách liên kết để có kích thước cố định"],
      ["Box<dyn Trait>", "Bọc Trait Object đa hình động có kích thước khác nhau"],
      ["Box<[T]>", "Lát cắt sở hữu gọn hơn `Vec<T>` (16 byte thay vì 24 byte vì không lưu `capacity`)"]
    ],
    example: "enum Tree {\n    Leaf(i32),\n    Node(Box<Tree>, Box<Tree>),\n}\n\nfn sum(t: &Tree) -> i32 {\n    match t {\n        Tree::Leaf(v) => *v,\n        Tree::Node(l, r) => sum(l) + sum(r),\n    }\n}",
    tip: "Khi cần biểu thị con trỏ Heap có thể rỗng như `std::unique_ptr` null của C++, dùng `Option<Box<T>>` — vẫn nặng đúng 8 byte nhờ niche optimization!",
    related: ["rc", "arc", "dyn-trait"]
  },
  {
    id: "rc",
    cmd: "Rc<T> (Đếm tham chiếu đơn luồng)",
    cat: "collections",
    level: "mid",
    edition: "alloc::rc",
    cpp: "Không có chuẩn (nhẹ hơn std::shared_ptr vì không dùng bộ đếm atomic)",
    short: "Chia sẻ quyền sở hữu bất biến cho nhiều chủ trong CÙNG MỘT LUỒNG — tự giải phóng khi số tham chiếu về 0.",
    explain: "`Rc` viết tắt của *Reference Counted*. Nhanh hơn `Arc` vì tăng/giảm bộ đếm bằng phép cộng CPU thường không cần đồng bộ nguyên tử. Trình biên dịch CẤM gửi `Rc<T>` sang luồng khác (không cài `Send`/`Sync`) nên không thể gây lỗi race!",
    syntax: "let a = Rc::new(String::from(\"shared\")); let b = Rc::clone(&a);",
    flags: [
      ["Rc::clone(&a)", "Chỉ tăng bộ đếm tham chiếu trong O(1), KHÔNG sao chép dữ liệu bên trong"],
      ["Rc::strong_count(&a)", "Xem hiện có bao nhiêu chủ đang giữ tham chiếu mạnh tới dữ liệu"],
      ["Rc<RefCell<T>>", "Cặp bài trùng đơn luồng cho phép nhiều chủ vừa chia sẻ vừa sửa dữ liệu (đồ thị, cây GUI)"]
    ],
    example: "use std::rc::Rc;\n\nfn main() {\n    let cfg = Rc::new(String::from(\"theme=obsidian\"));\n    let view_a = Rc::clone(&cfg);\n    let view_b = Rc::clone(&cfg);\n    println!(\"{view_a} | {view_b} | count={}\", Rc::strong_count(&cfg));\n}",
    tip: "Luôn viết `Rc::clone(&a)` thay vì `a.clone()` để đồng đội đọc code thấy ngay đây là tăng bộ đếm rẻ tiền chứ không phải deep-copy!",
    related: ["arc", "weak", "cell-refcell"]
  },
  {
    id: "arc",
    cmd: "Arc<T> (Đếm tham chiếu đa luồng — Atomic)",
    cat: "collections",
    level: "mid",
    edition: "alloc::sync",
    cpp: "std::shared_ptr<const T>",
    short: "*Atomic Reference Counted* — chia sẻ quyền sở hữu an toàn giữa nhiều luồng hoặc tác vụ async.",
    explain: "Là phiên bản thread-safe của `Rc<T>` sử dụng bộ đếm nguyên tử. Chỉ riêng `Arc<T>` cho phép nhiều luồng đọc chung `T` cực nhanh không cần khóa; nếu cần ghi chung, kết hợp thành `Arc<Mutex<T>>` hoặc `Arc<RwLock<T>>`.",
    syntax: "let shared = Arc::new(data); let clone = Arc::clone(&shared);",
    flags: [
      ["Arc<T>", "Nhiều luồng cùng đọc cấu hình/cache bất biến mà 0 tốn khóa Mutex"],
      ["Arc<Mutex<T>>", "Nhiều luồng cùng sở hữu và sửa đổi an toàn trạng thái dùng chung"],
      ["Arc::make_mut(&mut a)", "Tự động copy-on-write chỉ khi bộ đếm > 1"]
    ],
    example: "use std::sync::Arc;\nuse std::thread;\n\nfn main() {\n    let dict = Arc::new(vec![\"rust\", \"cargo\", \"rustc\"]);\n    let d2 = Arc::clone(&dict);\n    let h = thread::spawn(move || println!(\"Luồng con thấy {} mục\", d2.len()));\n    h.join().unwrap();\n    println!(\"Luồng chính vẫn dùng: {dict:?}\");\n}",
    tip: "Nếu bạn chỉ chia sẻ dữ liệu cục bộ cho vài luồng chạy xong trong cùng một hàm, hãy dùng `std::thread::scope` thay vì `Arc` để tránh luôn chi phí Heap!",
    related: ["rc", "mutex", "thread-scope"]
  },
  {
    id: "weak",
    cmd: "Weak<T> (Tham chiếu yếu phá vòng lặp)",
    cat: "collections",
    level: "adv",
    edition: "alloc::rc / sync",
    cpp: "std::weak_ptr<T> (.lock())",
    short: "Tham chiếu không tăng bộ đếm sở hữu, dùng để phá vòng tham chiếu (như nút Con trỏ ngược lên Cha) tránh rò rỉ bộ nhớ.",
    explain: "Vì `Weak<T>` không giữ dữ liệu sống, mỗi lần muốn truy cập bạn phải gọi `.upgrade()` trả về `Option<Rc<T>>` (hoặc `Option<Arc<T>>`) — nếu chủ gốc đã bị hủy thì nhận `None` an toàn tuyệt đối.",
    syntax: "let w = Rc::downgrade(&strong);   if let Some(s) = w.upgrade() { ... }",
    flags: [
      ["Rc::downgrade(&a)", "Tạo tham chiếu yếu `Weak<T>` từ `Rc<T>` (tương tự `Arc::downgrade`)"],
      ["w.upgrade()", "Nâng cấp tạm lên `Option<Rc<T>>` để dùng an toàn nếu dữ liệu còn tồn tại"]
    ],
    example: "use std::rc::Rc;\n\nfn main() {\n    let owner = Rc::new(String::from(\"Node Cha\"));\n    let weak = Rc::downgrade(&owner);\n    println!(\"Còn sống: {:?}\", weak.upgrade());\n    drop(owner);\n    println!(\"Sau khi hủy cha: {:?}\", weak.upgrade()); // None!\n}",
    tip: "Trong cấu trúc cây 2 chiều: Cha giữ `Rc<Con>` (sở hữu), còn Con chỉ giữ `Weak<Cha>` để đảm bảo cây tự giải phóng sạch 100% khi Cha bị hủy.",
    related: ["rc", "arc", "drop-fn"]
  },
  {
    id: "cell-refcell",
    cmd: "Cell<T> / RefCell<T> (Khả biến nội tại đơn luồng)",
    cat: "collections",
    level: "adv",
    edition: "core::cell",
    cpp: "Từ khóa mutable trên trường thành viên của class",
    short: "Cho phép sửa đổi dữ liệu ngay cả khi chỉ có tham chiếu `&T` (đơn luồng) bằng cách chuyển luật mượn sang kiểm tra lúc chạy.",
    explain: "`Cell<T>` dành cho kiểu `Copy` (chỉ có `.get()`/`.set()`, 0 chi phí, không bao giờ panic). `RefCell<T>` dành cho mọi kiểu, cấp phát `.borrow()` (`&T`) và `.borrow_mut()` (`&mut T`), sẽ `panic!` nếu vi phạm luật mượn cùng lúc lúc chạy.",
    syntax: "let c = RefCell::new(vec![1]); c.borrow_mut().push(2);",
    flags: [
      ["Cell<T>", "Dùng cho số, `bool`, cờ đếm nội bộ — không tạo tham chiếu nên 0 nguy cơ panic"],
      ["RefCell<T>", "Dùng cho `Vec`/`String`/cache trong đơn luồng; dùng `.try_borrow_mut()` để tránh panic"]
    ],
    example: "use std::cell::{Cell, RefCell};\n\nfn main() {\n    let hits = Cell::new(0_u32);\n    hits.set(hits.get() + 1);\n    let logs = RefCell::new(Vec::new());\n    logs.borrow_mut().push(\"init\");\n    println!(\"hits={}, logs={:?}\", hits.get(), logs.borrow());\n}",
    tip: "Chỉ dùng `Cell`/`RefCell` trong đơn luồng (ví dụ cache nội bộ, mock test, đồ thị). Ở đa luồng, bộ đôi tương đương là `Atomic*` và `Mutex`/`RwLock`.",
    related: ["rc", "mutex", "atomic"]
  },
  {
    id: "cow",
    cmd: "Cow<'a, T> (Copy-on-Write — Chỉ cấp phát khi sửa)",
    cat: "collections",
    level: "adv",
    edition: "alloc::borrow",
    cpp: "Không có chuẩn trong STL (tự cài Copy-on-Write)",
    short: "Enum thông minh giữ tham chiếu mượn (`Borrowed`) để tiết kiệm 0 cấp phát, chỉ tự động clone sang sở hữu (`Owned`) khi thật sự cần sửa.",
    explain: "Siêu hữu ích cho các hàm xử lý chuỗi như thoát ký tự HTML, chuẩn hóa đường dẫn hoặc xử lý cấu hình: nếu 95% chuỗi đầu vào đã sạch sẵn, `Cow::Borrowed(s)` trả về thẳng với 0 byte Heap!",
    syntax: "let mut s: Cow<str> = Cow::Borrowed(\"clean\"); s.to_mut().push('!');",
    flags: [
      ["Cow::Borrowed(r)", "Giữ tham chiếu `&str` / `&[T]` — 0 cấp phát bộ nhớ"],
      ["Cow::Owned(v)", "Giữ giá trị sở hữu `String` / `Vec<T>` khi đã chỉnh sửa"],
      [".to_mut()", "Nếu đang `Borrowed` sẽ tự clone thành `Owned` rồi trả `&mut`"]
    ],
    example: "use std::borrow::Cow;\n\nfn remove_spaces(input: &str) -> Cow<'_, str> {\n    if input.contains(' ') {\n        Cow::Owned(input.replace(' ', \"\"))\n    } else {\n        Cow::Borrowed(input) // 0 cấp phát Heap!\n    }\n}",
    tip: "Trong API hiệu năng cao, trả về `Cow<'a, str>` vừa thân thiện như `&str` vừa linh hoạt như `String` mà không lãng phí malloc.",
    related: ["str-slice", "string", "lifetime"]
  },

  /* ==================== 10. ĐỒNG THỜI VÀ BẤT ĐỒNG BỘ (10) ==================== */
  {
    id: "thread-spawn",
    cmd: "std::thread::spawn + .join() (Luồng hệ điều hành)",
    cat: "concurrency",
    level: "core",
    edition: "std::thread",
    cpp: "std::thread t(...); t.join();",
    short: "Khởi chạy luồng OS độc lập với `move ||`; `.join()` chờ luồng kết thúc và nhận lại kết quả `Result<T, ...>`.",
    explain: "Nhờ 2 trait `Send` và `Sync` kiểm tra lúc biên dịch, Rust mang lại **Fearless Concurrency** — bạn không thể vô tình chia sẻ con trỏ không an toàn sang luồng khác mà trình biên dịch không phát hiện!",
    syntax: "let h = std::thread::spawn(move || 21 * 2); let val = h.join().unwrap();",
    flags: [
      ["move ||", "Bắt buộc chuyển quyền sở hữu dữ liệu (hoặc `Arc`) vào luồng con vì yêu cầu `'static`"],
      ["h.join()", "Đợi luồng chạy xong, trả về `Ok(giá_trị)` hoặc `Err` nếu luồng con bị `panic!`"],
      ["thread::available_parallelism()", "Lấy số lõi CPU khả dụng để tạo thread pool tối ưu"]
    ],
    example: "use std::thread;\n\nfn main() {\n    let nums = vec![10, 20, 30];\n    let handle = thread::spawn(move || nums.iter().sum::<i32>());\n    let total = handle.join().expect(\"Luồng con không panic\");\n    println!(\"Tổng tính ở luồng khác: {total}\");\n}",
    tip: "Nếu bạn không muốn bọc `Arc` chỉ để đọc biến cục bộ từ luồng con, hãy dùng `std::thread::scope` bên cạnh!",
    related: ["thread-scope", "arc", "send-sync"]
  },
  {
    id: "thread-scope",
    cmd: "std::thread::scope (Luồng theo phạm vi — Tự động Join)",
    cat: "concurrency",
    level: "mid",
    edition: "std::thread (Rust 1.63+)",
    cpp: "std::jthread (C++20, tự động join khi thoát scope)",
    short: "Tự động `.join()` mọi luồng con trước khi thoát khối `scope`, cho phép mượn trực tiếp biến cục bộ `&x` mà KHÔNG cần `Arc` hay `'static`!",
    explain: "Một trong những API đẹp nhất của Rust hiện đại: vì trình biên dịch đảm bảo 100% mọi luồng sinh ra từ `s.spawn(...)` đều kết thúc trước khi `thread::scope` trả về, chúng được phép mượn thẳng dữ liệu trên stack của hàm cha an toàn tuyệt đối!",
    syntax: "std::thread::scope(|s| { s.spawn(|| println!(\"{local}\")); });",
    flags: [
      ["Không cần Arc", "Mượn trực tiếp `&data` hoặc các phần không chồng lấn `&mut chunk` trên stack"],
      ["Tự động join", "Không bao giờ quên `.join()` làm rò rỉ luồng nền"]
    ],
    example: "use std::thread;\n\nfn main() {\n    let mut data = [1, 2, 3, 4, 5, 6];\n    let (left, right) = data.split_at_mut(3);\n    thread::scope(|s| {\n        s.spawn(|| left.iter_mut().for_each(|x| *x *= 2));\n        s.spawn(|| right.iter_mut().for_each(|x| *x *= 10));\n    });\n    println!(\"Sau xử lý song song: {data:?}\");\n}",
    tip: "Ưu tiên dùng `thread::scope` cho mọi bài toán chia nhỏ tính toán song song (fork-join) trước khi nghĩ tới `Arc`!",
    related: ["thread-spawn", "slice", "mpsc"]
  },
  {
    id: "mutex",
    cmd: "Mutex<T> (Khóa loại trừ tương hỗ bọc dữ liệu)",
    cat: "concurrency",
    level: "core",
    edition: "std::sync",
    cpp: "std::mutex + std::lock_guard (nhưng C++ tách rời khóa khỏi dữ liệu!)",
    short: "Bọc trực tiếp dữ liệu `T` BÊN TRONG khóa — không thể truy cập `T` nếu chưa gọi `.lock()`, và tự mở khóa khi guard hết scope.",
    explain: "Điểm thiên tài của `Mutex<T>` so với `std::mutex` C++: trong C++ bạn hoàn toàn có thể quên khóa mutex mà vẫn đọc/ghi biến chung gây data race. Trong Rust, dữ liệu bị nhốt trong `Mutex<T>` nên trình biên dịch ÉP bạn phải gọi `.lock()` mới lấy được `MutexGuard<T>`!",
    syntax: "let m = Mutex::new(0); *m.lock().unwrap() += 1;",
    flags: [
      [".lock()", "Trả về `Result<MutexGuard<T>, PoisonError>` (lỗi Poison chỉ xảy ra nếu luồng giữ khóa bị panic)"],
      [".try_lock()", "Thử lấy khóa không chặn (non-blocking), trả về lỗi ngay nếu đang bận"],
      ["Tự mở khóa", "Khóa tự nhả khi `MutexGuard` ra khỏi scope hoặc gọi `drop(guard)`"]
    ],
    example: "use std::sync::Mutex;\nuse std::thread;\n\nfn main() {\n    let counter = Mutex::new(0_i32);\n    thread::scope(|s| {\n        for _ in 0..4 {\n            s.spawn(|| { *counter.lock().unwrap() += 1; });\n        }\n    });\n    println!(\"Tổng đếm an toàn: {}\", *counter.lock().unwrap());\n}",
    tip: "Tránh giữ `std::sync::MutexGuard` vượt qua điểm `.await` trong hàm `async` (dễ deadlock executor); hãy nhả khóa bằng `drop(guard)` trước `.await` hoặc dùng `tokio::sync::Mutex`.",
    related: ["rwlock", "arc", "drop-fn"]
  },
  {
    id: "rwlock",
    cmd: "RwLock<T> (Khóa đọc-ghi — Reader-Writer Lock)",
    cat: "concurrency",
    level: "mid",
    edition: "std::sync",
    cpp: "std::shared_mutex + shared_lock / unique_lock (C++17)",
    short: "Cho phép NHIỀU luồng đọc song song (`.read()`) HOẶC DUY NHẤT một luồng ghi độc quyền (`.write()`).",
    explain: "Ánh xạ trực tiếp luật mượn `&T` / `&mut T` lên môi trường đa luồng runtime! Rất hiệu quả cho bộ nhớ đệm (cache) hay cấu hình mà tỷ lệ đọc lớn hơn ghi nhiều lần (ví dụ 95% đọc, 5% ghi).",
    syntax: "let r = rw.read().unwrap();   let mut w = rw.write().unwrap();",
    flags: [
      [".read()", "Nhiều luồng có thể giữ `RwLockReadGuard` cùng một lúc"],
      [".write()", "Đợi tất cả luồng đọc xong rồi cấp quyền ghi độc quyền `RwLockWriteGuard`"]
    ],
    example: "use std::sync::RwLock;\n\nfn main() {\n    let cache = RwLock::new(String::from(\"v1\"));\n    { let r1 = cache.read().unwrap(); let r2 = cache.read().unwrap(); println!(\"{r1} & {r2}\"); }\n    *cache.write().unwrap() = String::from(\"v2\");\n    println!(\"Mới: {}\", cache.read().unwrap());\n}",
    tip: "Cẩn thận: ĐỪNG gọi `.write()` trong cùng một luồng đang giữ `.read()` — sẽ bị deadlock ngay lập tức! Hãy bọc đoạn `.read()` trong `{ ... }` hoặc `drop(r)` trước.",
    related: ["mutex", "arc", "oncelock-lazylock"]
  },
  {
    id: "mpsc",
    cmd: "mpsc::channel() (Kênh truyền thông điệp)",
    cat: "concurrency",
    level: "mid",
    edition: "std::sync::mpsc",
    cpp: "Không có chuẩn trong STL (phải tự kết hợp queue + mutex + condvar)",
    short: "Kênh *Multi-Producer, Single-Consumer* truyền dữ liệu giữa các luồng bằng cách chuyển quyền sở hữu (không chia sẻ khóa).",
    explain: "Triết lý nổi tiếng: *Đừng giao tiếp bằng cách chia sẻ bộ nhớ; hãy chia sẻ bộ nhớ bằng cách giao tiếp.* Khi gọi `tx.send(msg)`, `msg` bị move sang luồng nhận nên không thể bị luồng gửi vô tình sửa tiếp!",
    syntax: "let (tx, rx) = std::sync::mpsc::channel(); tx.send(42)?; let v = rx.recv()?;",
    flags: [
      ["tx.clone()", "Nhân bản đầu gửi cho nhiều luồng cùng đẩy dữ liệu về 1 đầu nhận `rx`"],
      ["mpsc::sync_channel(cap)", "Kênh có giới hạn dung lượng (bounded) tạo áp suất ngược (backpressure)"],
      ["for msg in rx", "Tự lặp nhận từng thông điệp cho đến khi tất cả `tx` đã bị drop"]
    ],
    example: "use std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    for id in 1..=3 {\n        let tx_i = tx.clone();\n        thread::spawn(move || { let _ = tx_i.send(format!(\"Xong việc #{id}\")); });\n    }\n    drop(tx); // BẮT BUỘC drop bản gốc để vòng for rx biết khi nào kết thúc!\n    for msg in rx { println!(\"{msg}\"); }\n}",
    tip: "Lỗi kinh điển cần nhớ: nếu bạn clone `tx` cho các worker rồi duyệt `for msg in rx`, PHẢI gọi `drop(tx)` ở luồng chính nếu không `rx` sẽ chờ mãi mãi!",
    related: ["thread-spawn", "while-let", "drop-fn"]
  },
  {
    id: "atomic",
    cmd: "AtomicUsize / AtomicBool + Ordering (Nguyên tử Lock-Free)",
    cat: "concurrency",
    level: "adv",
    edition: "core::sync::atomic",
    cpp: "std::atomic<size_t>, std::memory_order_relaxed / acq_rel",
    short: "Thao tác đọc/ghi/cộng nguyên tử ở cấp phần cứng không cần khóa Mutex, dùng mô hình `Ordering` chuẩn C++11/C++20.",
    explain: "Cực nhanh cho bộ đếm thống kê (`AtomicUsize`), cờ báo dừng vòng lặp (`AtomicBool`) và các cấu trúc dữ liệu không khóa (lock-free).",
    syntax: "cnt.fetch_add(1, Ordering::Relaxed);   stop.store(true, Ordering::Release);",
    flags: [
      ["Ordering::Relaxed", "Chỉ đảm bảo tính nguyên tử (đủ cho bộ đếm thống kê độc lập)"],
      ["Acquire / Release", "Đồng bộ thứ tự bộ nhớ giữa luồng ghi (Release) và luồng đọc (Acquire)"],
      ["Ordering::SeqCst", "Chặt nhất & dễ tư duy nhất (tuần tự toàn cục) — chọn khi không chắc chắn"]
    ],
    example: "use std::sync::atomic::{AtomicBool, AtomicUsize, Ordering};\n\nstatic SHUTDOWN: AtomicBool = AtomicBool::new(false);\nstatic HITS: AtomicUsize = AtomicUsize::new(0);\n\nfn main() {\n    HITS.fetch_add(1, Ordering::Relaxed);\n    SHUTDOWN.store(true, Ordering::Release);\n    println!(\"hits={}, stop={}\", HITS.load(Ordering::Relaxed), SHUTDOWN.load(Ordering::Acquire));\n}",
    tip: "Khi dùng `Atomic*` cho biến toàn cục, không cần `unsafe` như `static mut` — đây là cách chuẩn để tạo cờ tín hiệu và bộ đếm toàn chương trình.",
    related: ["static-mut", "mutex", "send-sync"]
  },
  {
    id: "send-sync",
    cmd: "Send / Sync (Trait đánh dấu an toàn luồng)",
    cat: "concurrency",
    level: "adv",
    edition: "core::marker",
    cpp: "Không có (lập trình viên C++ tự kiểm soát thread-safety bằng tài liệu)",
    short: "Hai marker trait tự động (auto traits) giúp `rustc` chứng minh an toàn đa luồng 100% lúc biên dịch.",
    explain: "`T: Send` nghĩa là an toàn khi **chuyển quyền sở hữu** `T` sang luồng khác. `T: Sync` nghĩa là an toàn khi **chia sẻ tham chiếu** `&T` cho nhiều luồng cùng lúc (tương đương `&T: Send`). Mọi struct chỉ chứa trường `Send`/`Sync` đều tự động được cài sẵn!",
    syntax: "fn dispatch<T: Send + 'static>(job: T) { std::thread::spawn(move || drop(job)); }",
    flags: [
      ["Kiểu KHÔNG Send/Sync", "`Rc<T>` (đếm không atomic), raw pointers `*const T`/`*mut T`"],
      ["Send nhưng KHÔNG Sync", "`Cell<T>`, `RefCell<T>` (di chuyển sang luồng khác được, nhưng không chia sẻ `&` cùng lúc)"],
      ["Cả Send + Sync", "Số nguyên thủy, `String`, `Vec<T>`, `Arc<T>`, `Mutex<T>`, `Atomic*`"]
    ],
    example: "fn assert_thread_safe<T: Send + Sync>() {}\n\nfn main() {\n    assert_thread_safe::<String>();\n    assert_thread_safe::<std::sync::Arc<std::sync::Mutex<i32>>>();\n    println!(\"Kiểm chứng an toàn luồng lúc biên dịch thành công!\");\n}",
    tip: "Mẹo kiểm tra cực hay: viết một hàm rỗng `fn assert_send<T: Send>() {}` trong unit test để đảm bảo struct cốt lõi của bạn không vô tình mất `Send` sau khi refactor!",
    related: ["thread-spawn", "arc", "rc"]
  },
  {
    id: "async-fn",
    cmd: "async fn / async { ... } (Hàm bất đồng bộ)",
    cat: "concurrency",
    level: "mid",
    edition: "Rust 2018+ / core::future",
    cpp: "C++20 Coroutines (co_await / co_return)",
    short: "Định nghĩa hàm/khối bất đồng bộ trả về `impl Future<Output = T>` đánh giá lười (không tự chạy cho đến khi `.await`).",
    explain: "Khác với Promise của JavaScript hay Goroutine của Go, `Future` trong Rust không tự cấp phát Heap hay chạy ngầm khi vừa gọi hàm — trình biên dịch biến hàm `async fn` thành một *state machine* siêu nhỏ gọn, rồi runtime (như `tokio`, `smol`, `embassy`) sẽ *poll* nó chạy hàng trăm nghìn kết nối I/O chỉ trên vài luồng OS!",
    syntax: "async fn fetch_data(url: &str) -> Result<String, Err> { ... }",
    flags: [
      ["async fn foo() -> T", "Thực chất trả về `impl Future<Output = T>`"],
      ["async move { ... }", "Khối async chiếm quyền sở hữu các biến cục bộ để đưa vào `tokio::spawn`"],
      ["Cần Async Runtime", "Thư viện chuẩn chỉ cung cấp trait `Future`; dự án mạng thực tế thường dùng crate `tokio`"]
    ],
    example: "async fn compute(x: i32) -> i32 {\n    x * 2\n}\n\nasync fn pipeline() -> i32 {\n    let a = compute(10).await;\n    let b = compute(a + 1).await;\n    b\n}",
    tip: "KHÔNG gọi các lệnh chặn CPU/OS lâu (như `std::thread::sleep` hay `std::fs::read` nặng) trực tiếp trong `async fn` — hãy dùng bản bất đồng bộ của runtime hoặc `spawn_blocking`!",
    related: ["await-op", "move-closure", "send-sync"]
  },
  {
    id: "await-op",
    cmd: ".await (Chờ tác vụ bất đồng bộ)",
    cat: "concurrency",
    level: "mid",
    edition: "Rust 1.39+",
    cpp: "auto data = co_await fetch(); (C++20)",
    short: "Toán tử hậu tố tạm nhường luồng OS cho tác vụ khác trong lúc đợi `Future` hoàn tất — nối siêu mượt với dấu `?`.",
    explain: "Thiết kế đặt `.await` ở dạng hậu tố (thay vì tiền tố `await expr` như JS/Python/C++) giúp bạn viết chuỗi thẳng một mạch từ trái sang phải cực kỳ tự nhiên: `client.get(url).send().await?.text().await?`!",
    syntax: "let body = fetch_url(url).await?;",
    flags: [
      ["expr.await?", "Chờ Future xong rồi lập tức lan truyền lỗi nếu trả về `Err`"],
      ["Chỉ trong async", "Chỉ dùng được bên trong `async fn` hoặc khối `async { ... }`"]
    ],
    example: "async fn load_profile(id: u64) -> Result<String, &'static str> {\n    if id == 0 { return Err(\"ID không hợp lệ\"); }\n    Ok(format!(\"User#{id}\"))\n}\n\nasync fn handler() -> Result<(), &'static str> {\n    let profile = load_profile(7).await?;\n    println!(\"Đã tải: {profile}\");\n    Ok(())\n}",
    tip: "Khi muốn chạy nhiều `Future` **đồng thời** thay vì tuần tự từng `.await` một, hãy dùng `tokio::join!(f1, f2)` hoặc `futures::join!`.",
    related: ["async-fn", "try-op", "result"]
  },
  {
    id: "oncelock-lazylock",
    cmd: "OnceLock<T> / LazyLock<T> (Khởi tạo toàn cục 1 lần an toàn)",
    cat: "concurrency",
    level: "mid",
    edition: "std::sync (Rust 1.70 / 1.80+)",
    cpp: "std::call_once / function-local static (C++11 thread-safe)",
    short: "Giải pháp chuẩn của thư viện chuẩn thay thế `lazy_static!`/`once_cell` và `static mut` để khởi tạo giá trị toàn cục an toàn đa luồng.",
    explain: "`LazyLock<T>` tự động chạy hàm khởi tạo đúng 1 lần duy nhất ở lần đầu tiên biến `static` được đọc (hỗ trợ cả `HashMap`, `String`, đọc `std::env`), còn `OnceLock<T>` cho phép nạp giá trị 1 lần từ tham số lúc chạy (ví dụ trong `main()`).",
    syntax: "static CFG: LazyLock<String> = LazyLock::new(|| std::env::var(\"APP\").unwrap_or_default());",
    flags: [
      ["LazyLock::new(|| ...)", "Tự động khởi tạo lười ngay lần truy cập đầu tiên (Rust 1.80+)"],
      ["OnceLock::new()", "Chờ nạp bằng `.set(val)` hoặc `.get_or_init(|| ...)` (Rust 1.70+)"]
    ],
    example: "use std::collections::HashMap;\nuse std::sync::LazyLock;\n\nstatic CODES: LazyLock<HashMap<u16, &'static str>> = LazyLock::new(|| {\n    HashMap::from([(200, \"OK\"), (404, \"Not Found\"), (500, \"Server Error\")])\n});\n\nfn main() {\n    println!(\"HTTP 200 = {}\", CODES[&200]);\n}",
    tip: "Từ Rust 1.80 trở đi bạn không cần cài thêm crate `lazy_static` hay `once_cell` nữa — `std::sync::LazyLock` đã tích hợp sẵn ngay trong `std`!",
    related: ["static", "static-mut", "rwlock"]
  }
];
