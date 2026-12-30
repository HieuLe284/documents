/* Rustfolio — Complete Rust Language, Stdlib & CLI Command Encyclopedia (Part 1: Categories 1–6, 68 entries)
 * Integrates 100% of rust.md (including exact C++17/20/23 comparisons) + expanded daily Rust patterns. */
window.RUST_CATEGORIES = [
  { id: "vars",        name: "1. Biến, Hằng & Ép kiểu",      color: "#c9a961" },
  { id: "types",       name: "2. Kiểu dữ liệu",              color: "#e8b838" },
  { id: "ops",         name: "3. Toán tử & Khoảng",          color: "#d49b54" },
  { id: "ownership",   name: "4. Ownership & Lifetime",      color: "#44b371" },
  { id: "control",     name: "5. Điều khiển luồng",          color: "#e04850" },
  { id: "func",        name: "6. Hàm, Closure & Iterator",   color: "#578cff" },
  { id: "typesys",     name: "7. Struct, Enum & Trait",      color: "#c5c8ce" },
  { id: "errors",      name: "8. Xử lý lỗi",                 color: "#db4248" },
  { id: "collections", name: "9. Collections & Con trỏ",     color: "#4f84ff" },
  { id: "concurrency", name: "10. Đồng thời & Async",        color: "#b47aff" },
  { id: "modules",     name: "11. Module, Crate & I/O",      color: "#3fb8a8" },
  { id: "macros",      name: "12. Macro, Attr & Unsafe",     color: "#e67e45" },
  { id: "cargo",       name: "13. rustc, Cargo & Rustup",    color: "#e3b544" }
];

window.RUST_COMMANDS_PART1 = [
  /* ==================== 1. BIẾN, HẰNG SỐ VÀ ÉP KIỂU (12) ==================== */
  {
    id: "let",
    cmd: "let (Biến bất biến)",
    cat: "vars",
    level: "core",
    edition: "Rust Core",
    cpp: "const int x = 5;",
    short: "Khai báo biến mặc định bất biến — sau khi gán giá trị không thể gán đè lại.",
    explain: "Ngược với C++ hay Python, mọi biến trong Rust mặc định đều là bất biến (immutable) để loại bỏ lỗi thay đổi trạng thái ngoài ý muốn. Tuy khác `const` của C++ ở chỗ biến `let` vẫn có thể chuyển quyền sở hữu (move) hoặc bị che khuất (shadow) bằng một lệnh `let` mới.",
    syntax: "let x = 5;",
    flags: [
      ["let x = 5;", "Trình biên dịch tự suy luận kiểu (i32 mặc định cho số nguyên)"],
      ["let _unused = 1;", "Tiền tố gạch dưới _ báo rustc không cảnh báo biến chưa dùng"]
    ],
    example: "fn main() {\n    let port = 8080;\n    // port = 9000; // LỖI biên dịch: cannot assign twice to immutable variable\n    println!(\"Cổng chạy: {port}\");\n}",
    tip: "Hãy luôn bắt đầu bằng `let` không có `mut`, chỉ thêm `mut` khi thực sự cần sửa đổi — code sạch và an toàn hơn hẳn.",
    related: ["let-mut", "shadowing", "const"]
  },
  {
    id: "let-mut",
    cmd: "let mut (Biến khả biến)",
    cat: "vars",
    level: "core",
    edition: "Rust Core",
    cpp: "int x = 5; x = 10;",
    short: "Khai báo biến có thể thay đổi giá trị hoặc sửa đổi nội dung (push, clear...) sau khi khởi tạo.",
    explain: "Thêm từ khóa `mut` sau `let` để khai báo ý định tường minh rằng biến này sẽ bị thay đổi trong tương lai. Việc yêu cầu ghi rõ `mut` giúp người đọc code nhận biết ngay đâu là trạng thái thay đổi.",
    syntax: "let mut x = 5; x = 10;",
    flags: [
      ["let mut x = 5;", "Cho phép gán lại giá trị cùng kiểu cho biến x"],
      ["let mut v = Vec::new();", "Cho phép gọi các hàm sửa đổi nội bộ như v.push(1)"]
    ],
    example: "fn main() {\n    let mut count = 0;\n    count += 1;\n    let mut name = String::from(\"Rust\");\n    name.push_str(\" 2024\");\n    println!(\"{count}: {name}\");\n}",
    tip: "Nếu bạn khai báo `let mut x = 5;` mà không bao giờ thay đổi `x`, `rustc` sẽ nhắc bạn bỏ chữ `mut` thừa đi.",
    related: ["let", "borrow-mut", "shadowing"]
  },
  {
    id: "let-type",
    cmd: "let x: T (Khai báo tường minh kiểu)",
    cat: "vars",
    level: "core",
    edition: "Rust Core",
    cpp: "const int64_t x = 100;",
    short: "Chỉ định rõ kiểu dữ liệu cho biến thay vì để trình biên dịch tự suy luận (type inference).",
    explain: "Rust có hệ thống suy luận kiểu cực mạnh (tương tự `auto` của C++ nhưng thông minh hơn vì nhìn cả cách biến được dùng về sau). Tuy nhiên khi parse chuỗi, gom `collect()` hoặc cần kích thước bit cụ thể (`u8`, `i64`, `f32`), bạn cần ghi rõ `: T`.",
    syntax: "let x: i64 = 100;",
    flags: [
      ["let n: u64 = 1_000_000;", "Cho phép chèn dấu _ vào giữa chữ số để dễ đọc"],
      ["let x = 100_i64;", "Hậu tố kiểu trực tiếp trên literal (i64, u8, f32, usize...)"]
    ],
    example: "fn main() {\n    let id: u64 = 42_000;\n    let ratio: f32 = 0.75;\n    let parsed: i32 = \"128\".parse().expect(\"Số hợp lệ\");\n    println!(\"{id}, {ratio}, {parsed}\");\n}",
    tip: "Với các số lớn như `1_000_000_u64`, viết hậu tố kiểu ngay trên số giúp code gọn mà không bị tràn `i32` mặc định.",
    related: ["let", "int-signed", "turbofish"]
  },
  {
    id: "shadowing",
    cmd: "Shadowing (Khai báo lại let)",
    cat: "vars",
    level: "core",
    edition: "Rust Core",
    cpp: "Không hỗ trợ trong cùng scope (chỉ được ở scope con { ... })",
    short: "Tạo một biến mới trùng tên trong cùng phạm vi, có thể đổi luôn cả kiểu dữ liệu lẫn tính khả biến.",
    explain: "Shadowing KHÔNG phải là gán lại giá trị (`mut`) — nó tạo hẳn một biến mới che khuất biến cũ. Nhờ vậy bạn có thể biến đổi dữ liệu qua nhiều bước (ví dụ `&str` -> `i32`, hoặc từ `mut` về bất biến) mà không phải nghĩ ra tên xấu như `x_str`, `x_trimmed`, `x_num`.",
    syntax: "let x = \"5\"; let x: i32 = x.parse().unwrap();",
    flags: [
      ["Đổi kiểu dữ liệu", "Biến `spaces` có thể từ `&str` đổi thành `usize` trong cùng hàm"],
      ["Đóng băng biến mut", "Sau khi chuẩn bị xong `let mut v`, viết `let v = v;` để khóa bất biến"]
    ],
    example: "fn main() {\n    let input = \"  42  \";\n    let input = input.trim();               // vẫn là &str\n    let input: i32 = input.parse().unwrap(); // đổi sang i32!\n    println!(\"Kết quả nhân đôi: {}\", input * 2);\n}",
    tip: "Kỹ thuật rất hay trong Rust: xây dựng xong dữ liệu với `let mut cfg`, sau đó viết `let cfg = cfg;` để đảm bảo phần code phía sau không vô tình sửa `cfg` nữa.",
    related: ["let", "let-mut", "let-type"]
  },
  {
    id: "const",
    cmd: "const (Hằng số biên dịch)",
    cat: "vars",
    level: "core",
    edition: "Rust Core",
    cpp: "constexpr size_t MAX = 100;",
    short: "Hằng số đánh giá tại thời điểm biên dịch, bắt buộc ghi rõ kiểu và được inline thẳng vào nơi dùng.",
    explain: "`const` có thể đặt ở phạm vi toàn cục, trong module, trong hàm hoặc gắn vào `impl Struct`. Giá trị của nó phải tính được lúc biên dịch (constant expression) và không có địa chỉ bộ nhớ cố định duy nhất.",
    syntax: "const MAX_CONNECTIONS: usize = 100;",
    flags: [
      ["Bắt buộc ghi kiểu", "Không thể bỏ `: usize` như biến `let`"],
      ["Quy ước đặt tên", "Luôn dùng `SCREAMING_SNAKE_CASE` (chữ hoa có gạch dưới)"]
    ],
    example: "const SECONDS_PER_HOUR: u32 = 60 * 60;\nconst APP_VERSION: &str = \"1.4.0\";\n\nfn main() {\n    println!(\"v{APP_VERSION} · timeout = {}s\", SECONDS_PER_HOUR * 2);\n}",
    tip: "Ưu tiên dùng `const` thay vì `static` cho hầu hết các hằng số cấu hình, vì trình biên dịch tối ưu inline rất mạnh.",
    related: ["static", "const-fn", "let"]
  },
  {
    id: "static",
    cmd: "static (Biến tĩnh toàn cục)",
    cat: "vars",
    level: "mid",
    edition: "Rust Core",
    cpp: "static const char* const APP = \"Rust\";",
    short: "Biến toàn cục có địa chỉ bộ nhớ cố định duy nhất, tồn tại suốt vòng đời chương trình ('static).",
    explain: "Khác với `const` (bị sao chép/inline tại mỗi chỗ gọi), `static` nằm ở một ô nhớ cố định duy nhất trong vùng dữ liệu tĩnh của file nhị phân. Mọi biến `static` đều bắt buộc phải an toàn chia sẻ giữa các luồng (cài đặt trait `Sync`).",
    syntax: "static APP_NAME: &str = \"Rustfolio\";",
    flags: [
      ["'static lifetime", "Mọi tham chiếu tới biến static đều có vòng đời `'static`"],
      ["Khởi tạo runtime", "Kết hợp `std::sync::LazyLock` hoặc `OnceLock` để khởi tạo động một lần"]
    ],
    example: "static APP_NAME: &str = \"Rustfolio\";\n\nfn get_name() -> &'static str {\n    APP_NAME\n}\n\nfn main() {\n    println!(\"{}\", get_name());\n}",
    tip: "Khi cần biến toàn cục khởi tạo lúc chạy (ví dụ đọc biến môi trường hay Regex biên dịch 1 lần), hãy dùng `static CFG: LazyLock<Config> = LazyLock::new(...)` (Rust 1.80+).",
    related: ["const", "static-mut", "oncelock-lazylock"]
  },
  {
    id: "static-mut",
    cmd: "static mut (Biến tĩnh khả biến)",
    cat: "vars",
    level: "adv",
    danger: true,
    warn: "RẤT DỄ GÂY DATA RACE & UB: Trong Rust 2024, tạo tham chiếu `&` hay `&mut` tới `static mut` bị cảnh báo lỗi nghiêm trọng. Hãy dùng `AtomicUsize` hoặc `Mutex` thay thế!",
    edition: "Rust Core (Unsafe)",
    cpp: "static uint32_t cnt = 0;",
    short: "Biến toàn cục có thể sửa đổi — mọi thao tác đọc/ghi đều bắt buộc nằm trong khối `unsafe`.",
    explain: "Vì bất kỳ luồng nào cũng có thể đọc và ghi đồng thời vào `static mut`, trình biên dịch không thể chứng minh không xảy ra data race nên bắt buộc lập trình viên tự cam kết qua khối `unsafe`.",
    syntax: "static mut COUNTER: u32 = 0;",
    flags: [
      ["Thay thế an toàn 1", "`static CNT: AtomicU32 = AtomicU32::new(0);` cho bộ đếm số"],
      ["Thay thế an toàn 2", "`static STATE: Mutex<Vec<String>> = Mutex::new(Vec::new());` cho cấu trúc dữ liệu"]
    ],
    example: "use std::sync::atomic::{AtomicU32, Ordering};\n\n// CÁCH CHUẨN AN TOÀN (thay cho static mut):\nstatic REQUESTS: AtomicU32 = AtomicU32::new(0);\n\nfn main() {\n    REQUESTS.fetch_add(1, Ordering::Relaxed);\n    println!(\"Tổng lượt gọi: {}\", REQUESTS.load(Ordering::Relaxed));\n}",
    tip: "Trong 99.9% trường hợp thực tế bạn KHÔNG BAO GIỜ cần `static mut` — `Atomic*`, `Mutex`, `OnceLock` an toàn tuyệt đối mà không cần `unsafe`.",
    related: ["static", "atomic", "unsafe-raw"]
  },
  {
    id: "type-alias",
    cmd: "type (Bí danh kiểu / Type Alias)",
    cat: "vars",
    level: "core",
    edition: "Rust Core",
    cpp: "using Meters = double;",
    short: "Đặt tên ngắn gọn, dễ hiểu thay thế cho một kiểu dữ liệu dài hoặc lặp lại nhiều lần.",
    explain: "Bí danh kiểu không tạo ra một kiểu mới tách biệt (trình biên dịch vẫn coi `Meters` và `f64` là một). Rất phổ biến trong Rust để rút gọn kiểu `Result<T, MyError>` trong toàn bộ module hoặc crate (như `std::io::Result<T>`).",
    syntax: "type Meters = f64;   // hoặc: type AppResult<T> = Result<T, MyError>;",
    flags: [
      ["Rút gọn Generic", "`type BoxError = Box<dyn std::error::Error + Send + Sync>;`"],
      ["Newtype tách biệt", "Nếu muốn trình biên dịch phân biệt `Meters` với `Seconds`, hãy dùng Tuple Struct `struct Meters(f64);`"]
    ],
    example: "type Kilometers = f64;\ntype IoResult<T> = Result<T, std::io::Error>;\n\nfn double_dist(d: Kilometers) -> Kilometers {\n    d * 2.0\n}\n\nfn main() {\n    let d: f64 = 12.5;\n    println!(\"{} km\", double_dist(d)); // f64 và Kilometers dùng lẫn nhau được\n}",
    tip: "Hãy tạo `pub type Result<T> = std::result::Result<T, crate::Error>;` ở gốc crate để chữ ký mọi hàm trong dự án gọn gàng hẳn.",
    related: ["struct-tuple-unit", "result", "assoc-type"]
  },
  {
    id: "as-cast",
    cmd: "as (Ép kiểu tường minh)",
    cat: "vars",
    level: "core",
    danger: true,
    warn: "Cẩn thận mất dữ liệu âm thầm: `300_i32 as u8` sẽ cắt bit thành `44`, còn `-1_i32 as u32` thành `4294967295` mà KHÔNG báo lỗi! Hãy dùng `TryFrom` khi thu hẹp kiểu.",
    edition: "Rust Core",
    cpp: "static_cast<double>(x)",
    short: "Ép kiểu trực tiếp giữa các kiểu nguyên thủy (số, char, enum đơn giản) hoặc con trỏ thô.",
    explain: "Rust tuyệt đối không ép kiểu ngầm (implicit conversion) giữa `i32` và `i64` hay `i32` và `f64` để tránh bug ngầm như trong C/C++. Toán tử `as` cho phép bạn ép kiểu tường minh, nhưng với số nguyên thu hẹp kích thước nó sẽ cắt bỏ các bit cao.",
    syntax: "let y = x as f64;",
    flags: [
      ["Mở rộng an toàn", "`u8 as u32` hay `i32 as f64` (hoặc dùng `f64::from(x)`)"],
      ["Ép kiểu con trỏ", "`&x as *const i32` chuyển tham chiếu sang con trỏ thô cho FFI"],
      ["Đổi tên import", "`use std::io::Result as IoResult;` (một công dụng khác của từ khóa `as`)"]
    ],
    example: "fn main() {\n    let count: usize = 7;\n    let total: usize = 20;\n    let pct = (count as f64 / total as f64) * 100.0;\n    println!(\"Tỷ lệ: {pct:.1}%\");\n}",
    tip: "Quy tắc vàng: dùng `From::from` khi mở rộng kiểu không mất mát, dùng `TryFrom::try_from` khi thu hẹp kiểu, chỉ dùng `as` khi bạn thực sự muốn cắt bit hoặc chia số thực.",
    related: ["from-into", "try-from-into", "use-import"]
  },
  {
    id: "from-into",
    cmd: "From / Into (Chuyển đổi an toàn)",
    cat: "vars",
    level: "mid",
    edition: "core::convert",
    cpp: "Converting constructor / operator T()",
    short: "Cặp trait chuẩn chuyển đổi kiểu 100% không bao giờ lỗi và không mất mát dữ liệu.",
    explain: "Chỉ cần bạn cài đặt `impl From<A> for B`, Rust tự động sinh miễn phí `Into<B>` cho `A`! Nhờ `Into`, các hàm có thể viết tham số `impl Into<String>` để người dùng truyền cả `&str` lẫn `String` cực kỳ tiện lợi.",
    syntax: "let s = String::from(\"hi\"); let n: i64 = 5_i32.into();",
    flags: [
      ["String::from(\"hi\")", "Tạo `String` sở hữu từ chuỗi lát cắt `&str`"],
      ["x.into()", "Chuyển đổi dựa vào kiểu đích đã khai báo ở vế trái hoặc chữ ký hàm"],
      ["Tự động hóa ?", "Toán tử `?` tự gọi `From::from` để chuyển lỗi con thành lỗi chung của hàm"]
    ],
    example: "struct UserId(u64);\n\nimpl From<u64> for UserId {\n    fn from(id: u64) -> Self { Self(id) }\n}\n\nfn main() {\n    let a = UserId::from(101);\n    let b: UserId = 202.into();\n    println!(\"{} & {}\", a.0, b.0);\n}",
    tip: "Luôn cài đặt `From<T>` thay vì tự cài `Into<U>` — thư viện chuẩn đã cài sẵn `Into` tự động cho mọi kiểu có `From`.",
    related: ["try-from-into", "as-cast", "try-op"]
  },
  {
    id: "try-from-into",
    cmd: "TryFrom / TryInto (Chuyển đổi có thể lỗi)",
    cat: "vars",
    level: "mid",
    edition: "core::convert",
    cpp: "Hàm chuyển đổi trả về std::expected<T, Err>",
    short: "Chuyển đổi kiểu có kiểm tra biên nghiêm ngặt, trả về `Result<T, Err>` thay vì cắt bit âm thầm.",
    explain: "Là giải pháp thay thế an toàn hoàn toàn cho toán tử `as` khi chuyển `usize -> u32`, `i32 -> u8` hoặc kiểm tra dữ liệu đầu vào hợp lệ trước khi tạo đối tượng domain.",
    syntax: "let x: Result<u8, _> = u8::try_from(300_i32);",
    flags: [
      ["u8::try_from(300_i32)", "Trả về `Err(TryFromIntError)` thay vì cắt bit thành 44"],
      ["val.try_into()?", "Kết hợp mượt với toán tử `?` để lan truyền lỗi chuyển đổi"]
    ],
    example: "fn main() {\n    let big: i32 = 300;\n    match u8::try_from(big) {\n        Ok(byte) => println!(\"Hợp lệ: {byte}\"),\n        Err(e) => println!(\"Tràn kiểu u8: {e}\"),\n    }\n}",
    tip: "Khi viết code bảo mật hoặc tính toán tài chính/nhúng, bật lint Clippy `cast_possible_truncation` để nhắc thay `as` bằng `try_from`.",
    related: ["from-into", "as-cast", "result"]
  },
  {
    id: "destructuring",
    cmd: "Giải cấu trúc & Ký tự bỏ qua (_ / ..)",
    cat: "vars",
    level: "core",
    edition: "Rust Core",
    cpp: "auto [x, y] = point; (C++17 structured bindings)",
    short: "Tách nhanh các trường của Tuple, Struct, Array hoặc bỏ qua phần không cần bằng `_` và `..`.",
    explain: "Pattern matching trong Rust hoạt động ngay trong câu lệnh `let`, tham số hàm và vòng `for`. Bạn có thể giải cấu trúc nhiều tầng cùng lúc và dùng `..` để bỏ qua mọi trường còn lại.",
    syntax: "let (x, _, z) = (1, 2, 3);   let Point { x, .. } = p;",
    flags: [
      ["_", "Bỏ qua đúng 1 giá trị (không ràng buộc biến, không làm move giá trị nếu dùng trong pattern)"],
      ["..", "Bỏ qua tất cả các trường hoặc phần tử còn lại của struct/tuple/slice"],
      ["Point { x: px, y }", "Đổi tên trường `x` thành biến cục bộ `px` ngay lúc giải cấu trúc"]
    ],
    example: "struct Config { host: String, port: u16, tls: bool }\n\nfn main() {\n    let cfg = Config { host: \"127.0.0.1\".into(), port: 8080, tls: true };\n    let Config { host, port, .. } = cfg;\n    let [first, .., last] = [10, 20, 30, 40];\n    println!(\"{host}:{port} | {first}..{last}\");\n}",
    tip: "Lưu ý khác biệt nhỏ: `let _ = s;` KHÔNG hủy ngay lập tức cũng không di chuyển giá trị, khác với `let _x = s;` (di chuyển `s` vào `_x` rồi hủy cuối scope).",
    related: ["tuple", "struct-named", "match"]
  },

  /* ==================== 2. KIỂU DỮ LIỆU CƠ BẢN VÀ TỔNG HỢP (13) ==================== */
  {
    id: "int-signed",
    cmd: "i8, i16, i32, i64, i128 (Số nguyên có dấu)",
    cat: "types",
    level: "core",
    edition: "Rust Core",
    cpp: "int8_t, int16_t, int32_t, int64_t (__int128)",
    short: "Số nguyên có dấu kích thước bit cố định trên mọi hệ điều hành; mặc định của literal là `i32`.",
    explain: "Không giống `int`/`long` trong C++ có thể thay đổi kích thước giữa Windows và Linux, kiểu số nguyên trong Rust luôn có độ rộng bit cố định rõ ràng ngay trong tên (`i8` đến `i128`).",
    syntax: "let temp: i32 = -42;   let big: i128 = -1_000_000_000_000;",
    flags: [
      ["i8 / i16", "-128..127 (1 byte) và -32,768..32,767 (2 byte)"],
      ["i32 (mặc định)", "Nhanh nhất trên hầu hết CPU, phạm vi ±2.14 tỷ (4 byte)"],
      ["i64 / i128", "Số nguyên 64-bit và 128-bit tích hợp chuẩn (8 & 16 byte)"],
      ["i32::MIN / i32::MAX", "Hằng số biên gắn trực tiếp trên kiểu dữ liệu"]
    ],
    example: "fn main() {\n    let a: i32 = -42;\n    let b: i64 = 9_000_000_000;\n    println!(\"i32 max = {}, abs = {}, b = {b}\", i32::MAX, a.abs());\n}",
    tip: "Rust hỗ trợ nhiều phương thức tiện ích ngay trên số nguyên: `.abs()`, `.pow(3)`, `.clamp(0, 100)`, `.rem_euclid(n)`.",
    related: ["int-unsigned", "isize-usize", "op-arith"]
  },
  {
    id: "int-unsigned",
    cmd: "u8, u16, u32, u64, u128 (Số nguyên không dấu)",
    cat: "types",
    level: "core",
    edition: "Rust Core",
    cpp: "uint8_t, uint16_t, uint32_t, uint64_t (unsigned __int128)",
    short: "Số nguyên không âm kích thước cố định; `u8` là kiểu chuẩn cho từng byte dữ liệu thô.",
    explain: "Trong Rust, dữ liệu nhị phân (tệp tin, gói mạng, bộ đệm UTF-8) luôn dùng lát cắt byte `&[u8]` hoặc `Vec<u8>` thay vì `unsigned char*` như C++.",
    syntax: "let byte: u8 = 255;   let ascii: u8 = b'A';",
    flags: [
      ["b'A'", "Byte literal kiểu `u8` cho ký tự ASCII (giá trị 65)"],
      ["0xff / 0b1010 / 0o755", "Biểu diễn số nguyên hệ thập lục phân, nhị phân và bát phân"],
      ["u32::to_be_bytes()", "Chuyển số sang mảng byte Big-Endian / Little-Endian cực chuẩn cho mạng"]
    ],
    example: "fn main() {\n    let port: u16 = 443;\n    let raw: [u8; 2] = port.to_be_bytes();\n    let flag: u8 = 0b0000_1010;\n    println!(\"port={port}, bytes={raw:?}, flag={flag:#010b}\");\n}",
    tip: "Cẩn thận khi trừ hai số không dấu (`0_u32 - 1`): ở chế độ Debug sẽ `panic!` báo underflow. Hãy dùng `.saturating_sub(1)` để chặn về `0` an toàn.",
    related: ["int-signed", "slice", "op-arith"]
  },
  {
    id: "isize-usize",
    cmd: "isize / usize (Số nguyên theo kiến trúc CPU)",
    cat: "types",
    level: "core",
    edition: "Rust Core",
    cpp: "ptrdiff_t / size_t",
    short: "Số nguyên có độ rộng bằng con trỏ hệ thống (64-bit trên máy 64-bit); `usize` bắt buộc dùng để đánh chỉ số.",
    explain: "Mọi phương thức `.len()` của `Vec`, `String`, mảng và mọi phép truy cập chỉ số `arr[i]` trong Rust đều dùng đúng kiểu `usize` — không thể truyền trực tiếp `i32` vào `arr[i]` mà không chuyển kiểu.",
    syntax: "let idx: usize = 0;   let len: usize = items.len();",
    flags: [
      ["usize", "Không dấu, 8 byte trên 64-bit, dùng cho kích thước bộ nhớ & index mảng"],
      ["isize", "Có dấu, dùng cho độ lệch con trỏ (`ptr.offset(delta)`)"]
    ],
    example: "fn main() {\n    let nums = [10, 20, 30];\n    let idx: usize = 1;\n    println!(\"Phần tử [{idx}] = {}, tổng = {}\", nums[idx], nums.len());\n}",
    tip: "Dùng `nums.get(idx)` trả về `Option<&T>` thay vì `nums[idx]` nếu chỉ số đến từ đầu vào ngoài để tránh crash vượt biên.",
    related: ["array", "slice", "try-from-into"]
  },
  {
    id: "float",
    cmd: "f32 / f64 (Số thực dấu phẩy động)",
    cat: "types",
    level: "core",
    edition: "Rust Core",
    cpp: "float / double",
    short: "Số thực chuẩn IEEE 754 độ chính xác đơn (32-bit) và kép (64-bit); mặc định của literal là `f64`.",
    explain: "Vì chuẩn IEEE 754 có giá trị `NaN` (`NaN != NaN`), `f32`/`f64` chỉ cài đặt `PartialOrd` chứ KHÔNG cài đặt `Ord` hay `Eq`. Vì vậy bạn không thể dùng trực tiếp `f64` làm khóa của `HashMap` hay gọi `vec.sort()` mà dùng `vec.sort_by(f64::total_cmp)`.",
    syntax: "let pi: f64 = 3.14159265;   let half: f32 = 0.5;",
    flags: [
      ["f64::total_cmp", "So sánh thứ tự toàn phần chuẩn IEEE 754 (Rust 1.62+) dùng tốt cho `.sort_by()`"],
      [".sqrt() / .sin() / .round()", "Các hàm toán học được gắn sẵn trực tiếp thành phương thức trên số thực"],
      [".is_nan() / .is_finite()", "Kiểm tra số hợp lệ trong tính toán khoa học"]
    ],
    example: "fn main() {\n    let mut scores = [9.5_f64, 7.2, 8.8];\n    scores.sort_by(f64::total_cmp);\n    println!(\"Sắp xếp: {scores:?} | sqrt(2) = {:.4}\", 2.0_f64.sqrt());\n}",
    tip: "Dùng `vec.sort_by(f64::total_cmp)` thay vì `a.partial_cmp(b).unwrap()` để không bao giờ bị panic khi dữ liệu có `NaN`.",
    related: ["op-cmp", "int-signed", "vec"]
  },
  {
    id: "bool",
    cmd: "bool (Kiểu logic)",
    cat: "types",
    level: "core",
    edition: "Rust Core",
    cpp: "bool",
    short: "Lưu giá trị đúng/sai (`true` hoặc `false`, kích thước 1 byte) — không tự chuyển thành số nguyên.",
    explain: "Khác với C++, Rust cấm viết `if count { ... }` khi `count` là số nguyên — điều kiện bắt buộc phải là biểu thức `bool` (`if count != 0`). Khi cần đổi sang số, dùng `flag as u8` (`true -> 1`, `false -> 0`).",
    syntax: "let is_ready: bool = true;",
    flags: [
      ["flag.then(|| val)", "Trả về `Some(val)` nếu `true`, `None` nếu `false` — cực gọn!"],
      ["flag.then_some(val)", "Phiên bản trả về trực tiếp `Option<T>` không cần closure"]
    ],
    example: "fn main() {\n    let is_admin = true;\n    let badge = is_admin.then_some(\"ADMIN\").unwrap_or(\"USER\");\n    println!(\"Vai trò: {badge} (số = {})\", is_admin as u8);\n}",
    tip: "Phương thức `cond.then(|| ...)` giúp biến các đoạn `if cond { Some(x) } else { None }` dài dòng thành đúng 1 biểu thức cực gọn.",
    related: ["if-expr", "op-logic", "option"]
  },
  {
    id: "char",
    cmd: "char (Ký tự Unicode 4-byte)",
    cat: "types",
    level: "core",
    edition: "Rust Core",
    cpp: "char32_t (KHÔNG phải char 1 byte của C++!)",
    short: "Đại diện cho đúng một Unicode Scalar Value kích thước cố định 4 byte (hỗ trợ đầy đủ tiếng Việt & Emoji).",
    explain: "Đây là điểm khác biệt lớn với C++: `char` của Rust luôn nặng **4 byte** (`U+0000`..`U+10FFFF`) và dùng dấu nháy đơn `'a'`, `'ế'`, `'🦀'`. Nếu bạn cần 1 byte ASCII như `char` C++, hãy dùng `u8` (`b'a'`).",
    syntax: "let c: char = '🦀';   let vn: char = 'ế';",
    flags: [
      ["c.is_alphabetic() / .is_numeric()", "Kiểm tra phân loại ký tự theo chuẩn Unicode đầy đủ"],
      ["c.len_utf8()", "Trả về số byte (1 đến 4) khi mã hóa ký tự này vào chuỗi UTF-8"],
      ["s.chars()", "Duyệt từng ký tự Unicode thật sự của chuỗi `&str`"]
    ],
    example: "fn main() {\n    let crab: char = '🦀';\n    let letter: char = 'đ';\n    println!(\"{crab} ({}B UTF-8), {letter} là chữ cái: {}\", crab.len_utf8(), letter.is_alphabetic());\n}",
    tip: "Nhớ kỹ: trong chuỗi `String`/`&str`, tiếng Việt và emoji chiếm từ 2–4 byte nên `s.len()` là số **byte**, còn `s.chars().count()` mới là số **ký tự**.",
    related: ["str-slice", "string", "int-unsigned"]
  },
  {
    id: "unit",
    cmd: "() (Kiểu đơn vị / Unit)",
    cat: "types",
    level: "core",
    edition: "Rust Core",
    cpp: "void (hoặc std::monostate)",
    short: "Kiểu dữ liệu rỗng nặng 0 byte (ZST), là giá trị trả về mặc định của mọi hàm không có `-> T`.",
    explain: "Khác với `void` của C++ (không thể dùng làm biến hay tham số generic), `()` là một kiểu giá trị thực thụ có đúng một giá trị là `()`. Nhờ đó bạn có thể viết `Result<(), io::Error>` hay `HashMap<Key, ()>` rất tự nhiên mà tốn 0 byte bộ nhớ.",
    syntax: "fn log_msg(m: &str) -> () { println!(\"{m}\"); }",
    flags: [
      ["Result<(), Err>", "Hàm thành công không cần trả dữ liệu (`Ok(())`), chỉ báo lỗi nếu thất bại"],
      ["Zero-Sized Type", "`std::mem::size_of::<()>() == 0` — trình biên dịch tối ưu biến mất hoàn toàn"]
    ],
    example: "fn save_config() -> Result<(), std::io::Error> {\n    std::fs::write(\"app.conf\", \"mode=prod\")?;\n    Ok(())\n}\n\nfn main() {\n    println!(\"Kích thước (): {} byte\", std::mem::size_of::<()>());\n}",
    tip: "Nếu bạn quên bỏ dấu chấm phẩy `;` ở dòng cuối hàm có kiểu trả về `-> i32`, trình biên dịch sẽ báo lỗi `expected i32, found ()` vì câu lệnh kết thúc bằng `;` luôn đánh giá thành `()`!",
    related: ["never", "return-expr", "result"]
  },
  {
    id: "never",
    cmd: "! (Kiểu Never — Không bao giờ trả về)",
    cat: "types",
    level: "mid",
    edition: "Rust Core",
    cpp: "[[noreturn]] void abort_app();",
    short: "Biểu thị biểu thức hoặc hàm không bao giờ kết thúc bình thường — tự động tương thích với mọi kiểu dữ liệu.",
    explain: "Các lệnh như `panic!()`, `return`, `break`, `continue`, `todo!()`, `loop {}` đều có kiểu `!`. Vì chúng không bao giờ trả ra giá trị, Rust cho phép đặt chúng vào bất kỳ nhánh `match` hoặc `if/else` nào mà không gây xung đột kiểu!",
    syntax: "fn fatal(msg: &str) -> ! { panic!(\"{msg}\"); }",
    flags: [
      ["Ép kiểu tự động", "Kiểu `!` tự tương thích với mọi kiểu `T` (ví dụ `let x: i32 = match opt { Some(v) => v, None => return };`)"],
      ["Vòng lặp server", "`fn run_server() -> ! { loop { handle(); } }`"]
    ],
    example: "fn parse_or_skip(s: &str) {\n    for token in s.split_whitespace() {\n        // `continue` có kiểu `!`, nên khớp hoàn hảo với kiểu `i32` của nhánh Ok!\n        let n: i32 = match token.parse() {\n            Ok(v) => v,\n            Err(_) => continue,\n        };\n        println!(\"Số hợp lệ: {n}\");\n    }\n}",
    tip: "Chính nhờ kiểu `!` mà `let Some(x) = opt else { return; };` hoạt động mượt mà và an toàn tuyệt đối.",
    related: ["unit", "let-else", "panic"]
  },
  {
    id: "tuple",
    cmd: "(T1, T2, ...) (Tuple — Bộ giá trị)",
    cat: "types",
    level: "core",
    edition: "Rust Core",
    cpp: "std::tuple<int, double> / std::pair",
    short: "Gom nhiều giá trị có thể khác kiểu với số lượng cố định trên stack; truy cập qua `.0`, `.1`.",
    explain: "Tuple rất tiện khi một hàm cần trả về nhiều kết quả cùng lúc (như `(min, max)` hoặc `(quotient, remainder)`) mà chưa cần định nghĩa cả một `struct` riêng.",
    syntax: "let p: (i32, f64, &str) = (1, 2.5, \"ok\");   let first = p.0;",
    flags: [
      ["p.0, p.1", "Truy cập phần tử theo chỉ số cố định lúc biên dịch"],
      ["let (a, b) = p;", "Giải cấu trúc tuple thành các biến có tên rõ nghĩa"],
      ["(42,)", "Tuple đúng 1 phần tử bắt buộc có dấu phẩy cuối để phân biệt với ngoặc nhóm `(42)`"]
    ],
    example: "fn div_rem(a: i32, b: i32) -> (i32, i32) {\n    (a / b, a % b)\n}\n\nfn main() {\n    let (q, r) = div_rem(17, 5);\n    println!(\"17 / 5 = {q} dư {r}\");\n}",
    tip: "Nếu một bộ dữ liệu có trên 3 phần tử hoặc xuất hiện ở nhiều hàm, hãy chuyển sang `struct` có tên trường để code dễ đọc hơn `.2`, `.3`.",
    related: ["destructuring", "struct-tuple-unit", "array"]
  },
  {
    id: "array",
    cmd: "[T; N] (Mảng kích thước cố định)",
    cat: "types",
    level: "core",
    edition: "Rust Core",
    cpp: "std::array<int, 3>",
    short: "Mảng nằm trực tiếp trên Stack với độ dài cố định lúc biên dịch, luôn kiểm tra vượt biên lúc chạy.",
    explain: "Độ dài `N` là một phần của kiểu dữ liệu (`[i32; 3]` khác kiểu với `[i32; 4]`). Khác với mảng C/C++ dễ gây tràn bộ nhớ (buffer overflow), Rust kiểm tra `index < len` và tự động cắt sang lát cắt `&[T]` khi truyền vào hàm.",
    syntax: "let a: [i32; 3] = [1, 2, 3];   let zeros = [0; 1024];",
    flags: [
      ["[0; 1024]", "Khởi tạo nhanh mảng 1024 phần tử cùng giá trị `0` (yêu cầu kiểu `Copy`)"],
      ["std::array::from_fn(|i| i * 2)", "Khởi tạo mảng theo công thức cho cả kiểu không phải `Copy`"],
      ["a.map(|x| x * 2)", "Biến đổi từng phần tử tạo ra mảng mới cùng độ dài `[T; N]`"]
    ],
    example: "fn main() {\n    let days = [\"T2\", \"T3\", \"T4\", \"T5\", \"T6\"];\n    let buf = [0_u8; 8];\n    let doubled = [1, 2, 3].map(|x| x * 2);\n    println!(\"{} ngày | buf={}B | {doubled:?}\", days.len(), buf.len());\n}",
    tip: "Để hàm nhận được cả mảng `[i32; 3]`, `[i32; 100]` lẫn `Vec<i32>`, hãy khai báo tham số là lát cắt `&[i32]`!",
    related: ["slice", "vec", "isize-usize"]
  },
  {
    id: "slice",
    cmd: "&[T] / &mut [T] (Lát cắt mảng — Slice)",
    cat: "types",
    level: "core",
    edition: "Rust Core",
    cpp: "std::span<const int> / std::span<int> (C++20)",
    short: "Tham chiếu fat pointer (con trỏ + độ dài) nhìn vào một đoạn bộ nhớ liên tiếp mà không sao chép dữ liệu.",
    explain: "Slice là một trong những kiểu quan trọng nhất của Rust: không sở hữu dữ liệu, nặng đúng 2 con trỏ (16 byte trên 64-bit) và tự động nhận cả `&Vec<T>` lẫn `&[T; N]` nhờ cơ chế *Deref coercion*.",
    syntax: "let sub: &[i32] = &arr[1..4];",
    flags: [
      ["&[T] vs &Vec<T>", "Luôn ưu tiên tham số hàm là `&[T]` thay vì `&Vec<T>` để tổng quát hơn"],
      [".chunks(n) / .windows(n)", "Chia lát cắt thành các cụm rời nhau hoặc cửa sổ trượt cực tiện!"],
      [".split_at_mut(mid)", "Tách một `&mut [T]` thành 2 lát cắt khả biến không chồng lấn để sửa song song"]
    ],
    example: "fn sum(nums: &[i32]) -> i32 {\n    nums.iter().sum()\n}\n\nfn main() {\n    let v = vec![10, 20, 30, 40];\n    println!(\"Toàn bộ: {}, đoạn giữa: {}\", sum(&v), sum(&v[1..3]));\n}",
    tip: "Mẹo tối ưu hiệu năng: duyệt slice bằng `.iter()` hoặc `for x in slice` giúp LLVM loại bỏ hoàn toàn kiểm tra vượt biên (bounds check elision) trong vòng lặp!",
    related: ["array", "vec", "str-slice"]
  },
  {
    id: "str-slice",
    cmd: "&str (Lát cắt chuỗi UTF-8)",
    cat: "types",
    level: "core",
    edition: "Rust Core",
    cpp: "std::string_view (C++17)",
    short: "Tham chiếu bất biến tới chuỗi UTF-8 hợp lệ, không tốn cấp phát Heap và không cần ký tự kết thúc `\\0`.",
    explain: "Mọi chuỗi hằng `\"Xin chào\"` đều có kiểu `&'static str`. Khi viết hàm chỉ cần đọc chuỗi, hãy luôn nhận `&str` vì nó chấp nhận cả chuỗi hằng lẫn `&String` mà không copy bất kỳ byte nào.",
    syntax: "let greeting: &str = \"Xin chào Rust!\";",
    flags: [
      ["s.trim() / s.split(',')", "Cắt khoảng trắng, tách chuỗi trả về iterator không cấp phát mới"],
      ["s.starts_with() / s.contains()", "Kiểm tra tiền tố, hậu tố, chuỗi con cực nhanh"],
      ["r#\"chuỗi \"raw\" \\n\"#", "Raw string không cần escape dấu `\\` hay ngoặc kép `\"`"]
    ],
    example: "fn greet(name: &str) {\n    println!(\"Xin chào, {}!\", name.trim());\n}\n\nfn main() {\n    let owned = String::from(\"  Minh  \");\n    greet(\"Lan\");    // truyền &str trực tiếp\n    greet(&owned);   // &String tự động ép thành &str!\n}",
    tip: "Rust không cho phép viết `s[0]` trên chuỗi vì UTF-8 có độ dài byte thay đổi theo ký tự. Hãy dùng `s.chars().nth(0)` hoặc `s.as_bytes()[0]`.",
    related: ["string", "char", "slice"]
  },
  {
    id: "string",
    cmd: "String (Chuỗi sở hữu trên Heap)",
    cat: "types",
    level: "core",
    edition: "alloc::string",
    cpp: "std::string",
    short: "Chuỗi UTF-8 cấp phát trên Heap, có thể nối thêm/sửa đổi động và tự giải phóng khi hết phạm vi.",
    explain: "Bên trong, `String` thực chất chỉ là một `Vec<u8>` được đảm bảo luôn chứa UTF-8 hợp lệ. Dùng `String` khi bạn cần tạo mới, nối chuỗi động hoặc lưu trữ dữ liệu bên trong `struct`.",
    syntax: "let mut s = String::from(\"Hello\"); s.push_str(\", Rust!\");",
    flags: [
      ["String::with_capacity(n)", "Cấp phát trước dung lượng để tránh realloc khi nối nhiều lần"],
      [".push('!') / .push_str(\"...\")", "Nối thêm 1 ký tự `char` hoặc 1 chuỗi `&str` vào cuối"],
      ["format!(\"{a}-{b}\")", "Ghép nhiều biến thành `String` mới sạch hơn toán tử `+` (vốn move vế trái)"]
    ],
    example: "fn main() {\n    let mut msg = String::with_capacity(32);\n    msg.push_str(\"Rust \");\n    msg.push_str(\"2024\");\n    msg.push('!');\n    println!(\"{msg} (len={}, cap={})\", msg.len(), msg.capacity());\n}",
    tip: "Hạn chế dùng `s1 + &s2` vì nó chiếm quyền sở hữu (move) `s1` — hãy dùng `format!(\"{s1}{s2}\")` hoặc `s1.push_str(&s2)` rõ ràng hơn nhiều.",
    related: ["str-slice", "format", "vec"]
  },

  /* ==================== 3. TOÁN TỬ VÀ KHOẢNG GIÁ TRỊ (9) ==================== */
  {
    id: "op-arith",
    cmd: "+ - * / % (Toán tử số học & Chống tràn số)",
    cat: "ops",
    level: "core",
    edition: "Rust Core",
    cpp: "+, -, *, /, %",
    short: "Các phép toán số học cơ bản kèm bộ phương thức kiểm soát tràn số nguyên tường minh.",
    explain: "Trong Rust, tràn số nguyên (integer overflow) KHÔNG phải Undefined Behavior như số có dấu trong C++: ở chế độ Debug nó `panic!` ngay để phát hiện bug, còn ở Release nó quay vòng (two's complement). Để hành vi nhất quán cả Debug lẫn Release, dùng `checked_*`, `saturating_*`, `wrapping_*`.",
    syntax: "let r = 10 % 3;   let safe = a.checked_add(b);",
    flags: [
      ["a.checked_add(b)", "Trả về `Option<T>`: `None` nếu bị tràn số (an toàn nhất!)"],
      ["a.saturating_sub(b)", "Chặn cứng ở biên MIN/MAX (vd: `2_u8.saturating_sub(5) == 0`)"],
      ["a.wrapping_add(b)", "Chủ động quay vòng bit (hay dùng trong hàm băm, mật mã học)"],
      ["a.overflowing_mul(b)", "Trả về `(kết_quả_quay_vòng, cờ_tràn_bool)`"]
    ],
    example: "fn main() {\n    let x: u8 = 250;\n    println!(\"checked    = {:?}\", x.checked_add(10));    // None\n    println!(\"saturating = {}\",   x.saturating_add(10)); // 255\n    println!(\"wrapping   = {}\",   x.wrapping_add(10));   // 4\n}",
    tip: "Trong tính toán tiền tệ, bộ đếm hoặc kiểm tra kích thước gói tin, hãy luôn dùng `checked_*` hoặc `saturating_*` để loại bỏ hoàn toàn bug tràn số.",
    related: ["int-signed", "int-unsigned", "op-assign"]
  },
  {
    id: "op-assign",
    cmd: "+= -= *= /= %= (Gán kết hợp — Không có ++/--)",
    cat: "ops",
    level: "core",
    edition: "Rust Core",
    cpp: "+=, -=, *=, /=, %= (và ++ / --)",
    short: "Tính toán và cập nhật trực tiếp vào biến `mut`; Rust cố tình KHÔNG có toán tử `++` và `--`.",
    explain: "Rust loại bỏ `++i` và `i++` để tránh các biểu thức mơ hồ về thứ tự đánh giá (như `a[i++] = i` gây UB trong C/C++). Ngoài ra phép gán trong Rust luôn trả về `()` chứ không trả về giá trị vừa gán nên loại bỏ luôn lỗi gõ nhầm `if (x = 5)`!",
    syntax: "x += 1;   total *= 2;",
    flags: [
      ["x += 1", "Cách tăng biến chuẩn duy nhất thay cho `++x` / `x++`"],
      ["Trả về ()", "Không thể viết nối `a = b = 5;` — phải gán từng dòng rõ ràng"]
    ],
    example: "fn main() {\n    let mut sum = 0;\n    for i in 1..=5 {\n        sum += i;\n    }\n    println!(\"Tổng 1..=5 = {sum}\");\n}",
    tip: "Tất cả toán tử gán kết hợp đều có thể nạp chồng cho kiểu tự định nghĩa thông qua các trait `std::ops::AddAssign`, `SubAssign`, ...",
    related: ["let-mut", "op-arith", "while"]
  },
  {
    id: "op-cmp",
    cmd: "== != < <= > >= (Toán tử so sánh)",
    cat: "ops",
    level: "core",
    edition: "Rust Core",
    cpp: "==, !=, <, <=, >, >=",
    short: "So sánh hai giá trị cùng kiểu trả về `bool` (dựa trên trait `PartialEq` và `PartialOrd`).",
    explain: "Rust yêu cầu cả hai vế của phép so sánh phải có cùng kiểu (ví dụ không thể viết `1_i32 == 1_u64` nếu không chuyển kiểu) và hỗ trợ so sánh sâu tự động cho `struct`/`enum`/`Vec` chỉ bằng `#[derive(PartialEq, Eq, PartialOrd, Ord)]`.",
    syntax: "let ok = a >= b && name != \"\";",
    flags: [
      ["#[derive(PartialEq, Eq)]", "Tự sinh so sánh `==` và `!=` theo từng trường của struct/enum"],
      [".cmp(&other)", "Trả về `std::cmp::Ordering::{Less, Equal, Greater}` dùng đẹp với `match`"]
    ],
    example: "use std::cmp::Ordering;\n\nfn main() {\n    let (a, b) = (10, 20);\n    match a.cmp(&b) {\n        Ordering::Less    => println!(\"{a} nhỏ hơn {b}\"),\n        Ordering::Equal   => println!(\"Bằng nhau\"),\n        Ordering::Greater => println!(\"{a} lớn hơn {b}\"),\n    }\n}",
    tip: "Rust không hỗ trợ so sánh xâu chuỗi kiểu Python `1 < x < 10` — hãy viết `(1..10).contains(&x)` vừa ngắn vừa đọc như tiếng Anh!",
    related: ["derive", "float", "range-incl"]
  },
  {
    id: "op-logic",
    cmd: "&& || ! (Toán tử logic)",
    cat: "ops",
    level: "core",
    edition: "Rust Core",
    cpp: "&&, ||, !",
    short: "Phép AND, OR có đánh giá đoản mạch (short-circuit) và phủ định NOT trên kiểu `bool`.",
    explain: "Toán tử `&&` dừng ngay nếu vế trái là `false`, còn `||` dừng ngay nếu vế trái là `true` — rất an toàn khi viết `i < v.len() && v[i] > 0`.",
    syntax: "let allowed = is_active && !is_banned || is_admin;",
    flags: [
      ["&& (AND)", "Chỉ đánh giá vế phải khi vế trái là `true`"],
      ["|| (OR)", "Chỉ đánh giá vế phải khi vế trái là `false`"],
      ["! (NOT)", "Đảo giá trị `bool` (`!true == false`)"]
    ],
    example: "fn main() {\n    let nums = [2, 4, 6];\n    let idx = 5;\n    // Nhờ đoản mạch, nums[idx] không bao giờ chạy khi idx >= len\n    if idx < nums.len() && nums[idx] == 6 {\n        println!(\"Tìm thấy!\");\n    } else {\n        println!(\"Bỏ qua an toàn.\");\n    }\n}",
    tip: "Không như C/C++, bạn không cần dùng `&&` để kiểm tra null trước khi truy cập — hãy dùng `Option` và `if let Some(x)`.",
    related: ["bool", "if-expr", "op-bit"]
  },
  {
    id: "op-bit",
    cmd: "& | ^ ! << >> (Toán tử thao tác bit)",
    cat: "ops",
    level: "mid",
    edition: "Rust Core",
    cpp: "&, |, ^, ~, <<, >>",
    short: "Thao tác mức bit tốc độ phần cứng; LƯU Ý Rust dùng `!` để đảo bit thay vì `~` như C++!",
    explain: "Đầy đủ phép AND (`&`), OR (`|`), XOR (`^`), NOT bit (`!`), dịch trái/phải (`<<`, `>>`) và dạng gán kết hợp (`&=`, `|=`, `^=`, `<<=`, `>>=`). Trên số nguyên có dấu `>>` là dịch số học (giữ bit dấu), trên số không dấu là dịch logic (điền `0`).",
    syntax: "let mask = !0_u8 & (1 << 3);",
    flags: [
      ["!x (đảo bit)", "KHÁC C++: Rust dùng `!0_u8` (= `0b1111_1111`) thay cho `~0`"],
      [".count_ones() / .leading_zeros()", "Biên dịch thẳng thành lệnh CPU `POPCNT` / `LZCNT`"],
      [".rotate_left(n) / .swap_bytes()", "Xoay vòng bit & đảo thứ tự byte cho mật mã và giao thức mạng"]
    ],
    example: "fn main() {\n    const READ: u8  = 1 << 0;\n    const WRITE: u8 = 1 << 1;\n    let mut perms = READ | WRITE;\n    perms &= !WRITE; // gỡ cờ WRITE bằng toán tử đảo bit `!`\n    println!(\"perms={perms:#06b}, bits bật={}\", perms.count_ones());\n}",
    tip: "Nếu bạn dịch bit lớn hơn hoặc bằng số bit của kiểu (vd `1_u32 << 32`), Rust sẽ báo lỗi/panic ở Debug; hãy dùng `.checked_shl(n)` hoặc `.wrapping_shl(n)`.",
    related: ["int-unsigned", "op-arith", "op-logic"]
  },
  {
    id: "range-excl",
    cmd: "a..b (Khoảng nửa mở — Exclusive Range)",
    cat: "ops",
    level: "core",
    edition: "core::ops::Range",
    cpp: "std::views::iota(a, b) (C++20)",
    short: "Tạo khoảng giá trị từ `a` đến sát `b` (KHÔNG gồm `b`), dùng cho vòng `for` và cắt lát cắt slice.",
    explain: "Là một struct chuẩn `std::ops::Range` cài đặt sẵn `Iterator`. Cực sạch cho lập chỉ số 0-based như `0..arr.len()`, và có thể đảo ngược bằng `(0..5).rev()` hoặc nhảy bước bằng `(0..10).step_by(2)`.",
    syntax: "for i in 0..5 { ... }   // 0, 1, 2, 3, 4",
    flags: [
      ["(0..5).rev()", "Đếm ngược: 4, 3, 2, 1, 0"],
      ["(0..10).step_by(2)", "Nhảy bước 2: 0, 2, 4, 6, 8"],
      ["(0..10).contains(&x)", "Kiểm tra nhanh `0 <= x && x < 10`"]
    ],
    example: "fn main() {\n    let evens: Vec<i32> = (0..10).step_by(2).collect();\n    let countdown: Vec<i32> = (1..4).rev().collect();\n    println!(\"Chẵn: {evens:?} | Đếm ngược: {countdown:?}\");\n}",
    tip: "Trong vòng lặp, `0..n` kết hợp với `(0..n).rev()` an toàn tuyệt đối với kiểu `usize` — không bao giờ gặp lỗi tràn dưới `i >= 0` khi đếm ngược kiểu C++!",
    related: ["range-incl", "range-open", "for-in"]
  },
  {
    id: "range-incl",
    cmd: "a..=b (Khoảng đóng — Inclusive Range)",
    cat: "ops",
    level: "core",
    edition: "core::ops::RangeInclusive",
    cpp: "for (int i = a; i <= b; ++i)",
    short: "Tạo khoảng từ `a` đến `b` (BAO GỒM cả `b`), dùng cực đẹp trong vòng `for` lẫn nhánh `match`.",
    explain: "Rất tiện khi cần bao gồm giá trị lớn nhất của kiểu dữ liệu (như `0_u8..=255`, không thể viết bằng `0..256` vì tràn `u8`) hoặc kiểm tra ký tự/khoảng điểm trong `match` (`'a'..='z'`, `90..=100`).",
    syntax: "for i in 1..=5 { ... }   // 1, 2, 3, 4, 5",
    flags: [
      ["Trong match", "`match score { 90..=100 => \"A\", 80..=89 => \"B\", _ => \"C\" }`"],
      ["Với ký tự char", "`for c in 'a'..='z' { ... }` duyệt 26 chữ cái tiếng Anh"]
    ],
    example: "fn grade(score: u8) -> &'static str {\n    match score {\n        90..=100 => \"Xuất sắc\",\n        75..=89  => \"Khá\",\n        50..=74  => \"Đạt\",\n        _        => \"Cần cố gắng\",\n    }\n}\n\nfn main() {\n    println!(\"88 điểm: {}\", grade(88));\n}",
    tip: "Trong nhánh `match`, bắt buộc dùng khoảng đóng `..=` (hoặc nửa mở `..` từ Rust 1.80) để thể hiện rõ biên.",
    related: ["range-excl", "match", "matches"]
  },
  {
    id: "range-open",
    cmd: "a.., ..b, ..=b, .. (Khoảng mở & Toàn phần)",
    cat: "ops",
    level: "core",
    edition: "core::ops",
    cpp: "std::span::subspan(a) / begin()..end()",
    short: "Khoảng không giới hạn một hoặc cả hai đầu — dùng để cắt slice siêu gọn hoặc tạo chuỗi đếm vô hạn.",
    explain: "`&v[2..]` lấy từ phần tử thứ 2 đến hết; `&v[..3]` lấy 3 phần tử đầu; `&v[..]` lấy toàn bộ lát cắt; còn `(1..)` là một iterator đếm vô hạn `1, 2, 3...` cực hay khi ghép với `.zip()` hoặc `.take(n)`.",
    syntax: "let tail = &v[2..];   let head = &v[..3];   let all = &v[..];",
    flags: [
      ["(1..).zip(items)", "Đánh số thứ tự bắt đầu từ 1 cho bất kỳ iterator nào!"],
      ["(0..).take(5)", "Lấy 5 phần tử đầu từ dãy số nguyên vô hạn"]
    ],
    example: "fn main() {\n    let v = [10, 20, 30, 40, 50];\n    println!(\"Đầu: {:?} | Đuôi: {:?}\", &v[..2], &v[3..]);\n    for (stt, val) in (1..).zip(&v[..3]) {\n        println!(\"#{stt}: {val}\");\n    }\n}",
    tip: "Dùng `v.get(2..)` trả về `Option<&[T]>` thay vì `&v[2..]` nếu mảng có thể ngắn hơn 2 phần tử.",
    related: ["range-excl", "slice", "iter-combine"]
  },
  {
    id: "turbofish",
    cmd: "::<T> (Toán tử Turbofish)",
    cat: "ops",
    level: "mid",
    edition: "Rust Core",
    cpp: "func<T>(args) (template argument list)",
    short: "Chỉ định tường minh tham số kiểu Generic ngay trên lời gọi hàm hoặc phương thức.",
    explain: "Vì ký tự `<` và `>` dễ nhầm với toán tử so sánh nhỏ hơn/lớn hơn trong biểu thức, Rust dùng cú pháp `::<>` (cộng đồng gọi vui là hình con cá Turbofish!) để báo rõ cho trình biên dịch kiểu dữ liệu cụ thể.",
    syntax: "\"42\".parse::<i32>()   |   iter.collect::<Vec<_>>()",
    flags: [
      ["\"42\".parse::<i32>()", "Parse chuỗi sang đúng `i32` mà không cần khai báo biến trung gian"],
      [".collect::<Vec<_>>()", "Dấu `_` nhờ trình biên dịch tự suy luận kiểu phần tử bên trong `Vec`"],
      ["size_of::<String>()", "Gọi hàm generic kèm kiểu tường minh"]
    ],
    example: "fn main() {\n    let n = \"2026\".parse::<u32>().unwrap();\n    let squares = (1..=4).map(|x| x * x).collect::<Vec<_>>();\n    println!(\"n={n}, squares={squares:?}\");\n}",
    tip: "Bất kỳ khi nào trình biên dịch báo `type annotations needed`, bạn chỉ cần thêm `::<KiểuCầnThiết>` ngay sau tên hàm (ví dụ `.collect::<Vec<_>>()`).",
    related: ["generics", "iter-fold-collect", "let-type"]
  },

  /* ==================== 4. QUYỀN SỞ HỮU, MƯỢN VÀ VÒNG ĐỜI (11) ==================== */
  {
    id: "move",
    cmd: "Move (Chuyển quyền sở hữu: let b = a)",
    cat: "ownership",
    level: "core",
    edition: "Rust Core",
    cpp: "auto b = std::move(a);",
    short: "Mặc định chuyển quyền sở hữu với kiểu quản lý Heap (String, Vec, Box); biến cũ bị vô hiệu hóa ngay lúc biên dịch.",
    explain: "Đây là trái tim của Rust: mỗi giá trị luôn có duy nhất **một chủ sở hữu**. Khi gán `let s2 = s1;` hay truyền `s1` vào hàm theo giá trị, quyền sở hữu được chuyển sang `s2` với chi phí 0ns (chỉ copy con trỏ trên stack), và `rustc` cấm dùng lại `s1` — xóa sổ hoàn toàn lỗi *double free* và *use-after-move* của C++!",
    syntax: "let s1 = String::from(\"hi\"); let s2 = s1; // s1 không còn dùng được",
    flags: [
      ["3 Quy tắc Ownership", "(1) Mỗi giá trị có 1 chủ; (2) Chỉ 1 chủ tại 1 thời điểm; (3) Chủ hết scope thì tự Drop"],
      ["Không muốn move?", "Truyền tham chiếu `&s1` (mượn) hoặc gọi `s1.clone()` (tạo bản sao)"]
    ],
    example: "fn take(text: String) {\n    println!(\"Đã nhận quyền sở hữu: {text}\");\n} // text tự động được giải phóng ở đây\n\nfn main() {\n    let s = String::from(\"Rust\");\n    take(s);\n    // println!(\"{s}\"); // LỖI E0382: borrow of moved value `s`\n}",
    tip: "Nếu bạn gặp lỗi kinh điển `E0382: use of moved value`, hãy tự hỏi: hàm kia có thật sự cần chiếm quyền sở hữu không? Nếu chỉ cần đọc, đổi tham số thành `&T` (hoặc `&str`, `&[T]`).",
    related: ["copy-trait", "clone", "borrow-shared"]
  },
  {
    id: "copy-trait",
    cmd: "Copy (Sao chép bit trên Stack)",
    cat: "ownership",
    level: "core",
    edition: "core::marker::Copy",
    cpp: "TriviallyCopyable (sao chép giá trị mặc định)",
    short: "Trait đánh dấu các kiểu gọn nhẹ trên Stack (i32, f64, bool, char, &T) tự động sao chép bit thay vì Move.",
    explain: "Kiểu cài đặt `Copy` không bao giờ sở hữu tài nguyên Heap (không được có `Drop`). Khi gán `let b = a;`, trình biên dịch chỉ sao chép vài byte stack nên cả `a` và `b` đều tiếp tục dùng bình thường.",
    syntax: "#[derive(Copy, Clone)] struct Point { x: f64, y: f64 }",
    flags: [
      ["Kiểu Copy có sẵn", "Mọi số nguyên/thực, `bool`, `char`, tham chiếu `&T`, tuple/mảng chỉ chứa kiểu `Copy`"],
      ["Không thể Copy", "`String`, `Vec<T>`, `Box<T>`, `&mut T` (vì quản lý Heap hoặc tham chiếu độc quyền)"]
    ],
    example: "#[derive(Debug, Copy, Clone)]\nstruct Point { x: i32, y: i32 }\n\nfn main() {\n    let p1 = Point { x: 3, y: 4 };\n    let p2 = p1; // Copy bit, p1 vẫn sống khỏe!\n    println!(\"p1={p1:?}, p2={p2:?}\");\n}",
    tip: "Chỉ gắn `#[derive(Copy, Clone)]` cho struct nhỏ (thường <= 32 byte); với struct lớn hơn, dùng `Clone` và truyền tham chiếu `&T` để tránh copy ngầm tốn CPU.",
    related: ["move", "clone", "derive"]
  },
  {
    id: "clone",
    cmd: ".clone() (Sao chép sâu tường minh)",
    cat: "ownership",
    level: "core",
    edition: "core::clone::Clone",
    cpp: "Copy constructor (std::string s2 = s1;)",
    short: "Tạo bản sao độc lập (có thể cấp phát Heap mới); Rust bắt buộc gọi tường minh để bạn thấy rõ chi phí.",
    explain: "Trong C++, `std::vector<int> b = a;` âm thầm copy cả triệu phần tử mà nhìn code rất khó nhận ra. Trong Rust, mọi bản sao tốn kém đều hiện rõ qua chữ `.clone()` (riêng `Rc::clone(&a)` / `Arc::clone(&a)` chỉ tăng bộ đếm tham chiếu cực nhẹ).",
    syntax: "let s2 = s1.clone();",
    flags: [
      ["#[derive(Clone)]", "Tự động sinh `.clone()` cho struct/enum nếu mọi trường đều `Clone`"],
      ["Arc::clone(&a)", "Cú pháp khuyên dùng cho `Rc`/`Arc` để báo rõ đây là clone con trỏ nhẹ, không copy dữ liệu"]
    ],
    example: "fn main() {\n    let v1 = vec![1, 2, 3];\n    let mut v2 = v1.clone();\n    v2.push(4);\n    println!(\"v1 = {v1:?} | v2 = {v2:?}\");\n}",
    tip: "Khi mới học Rust, đừng ngại gọi `.clone()` để code chạy đúng trước rồi sau đó mới tối ưu bằng tham chiếu `&T` nếu profiler chỉ ra nút thắt!",
    related: ["move", "copy-trait", "arc"]
  },
  {
    id: "borrow-shared",
    cmd: "&x / &T (Mượn bất biến — Shared Borrow)",
    cat: "ownership",
    level: "core",
    edition: "Rust Core",
    cpp: "const T& r = x;",
    short: "Tạo tham chiếu chỉ đọc; cho phép nhiều `&T` tồn tại đồng thời nhưng cấm sửa dữ liệu gốc khi đang mượn.",
    explain: "Giống như nhiều người cùng đọc chung một cuốn sách: an toàn 100% vì không ai được viết đè lên trang sách trong lúc người khác đang đọc. Tham chiếu trong Rust luôn hợp lệ (không bao giờ null hay dangling).",
    syntax: "let r: &String = &s;   fn print_len(s: &str)",
    flags: [
      ["Nhiều người đọc", "Có thể tạo vô số `&x` cùng lúc trong cùng một phạm vi"],
      ["NLL (Non-Lexical Lifetimes)", "Thời gian mượn tự kết thúc ngay tại dòng dùng cuối cùng của tham chiếu, không cần chờ hết `{}`"]
    ],
    example: "fn count_words(text: &str) -> usize {\n    text.split_whitespace().count()\n}\n\nfn main() {\n    let s = String::from(\"Rust an toàn và nhanh\");\n    let r1 = &s;\n    let r2 = &s; // Hai tham chiếu bất biến cùng lúc -> hợp lệ!\n    println!(\"{r1} ({} từ) | len={}\", count_words(r2), s.len());\n}",
    tip: "Bất kỳ khi nào viết hàm chỉ đọc dữ liệu, hãy mượn bằng `&T` (ưu tiên `&str` thay `&String`, `&[T]` thay `&Vec<T>`).",
    related: ["borrow-mut", "move", "lifetime"]
  },
  {
    id: "borrow-mut",
    cmd: "&mut x / &mut T (Mượn khả biến độc quyền)",
    cat: "ownership",
    level: "core",
    edition: "Rust Core",
    cpp: "T& r = x; (C++ không kiểm tra độc quyền)",
    short: "Tham chiếu độc quyền để sửa đổi dữ liệu — tại một thời điểm chỉ tồn tại duy nhất MỘT `&mut T`.",
    explain: "Định luật vàng **Aliasing XOR Mutability**: bạn có thể có *nhiều* `&T` HOẶC *duy nhất một* `&mut T`, không bao giờ có cả hai cùng lúc! Chính quy tắc đơn giản này loại bỏ cả iterator invalidation (đơn luồng) lẫn data race (đa luồng) ngay lúc biên dịch.",
    syntax: "let r: &mut Vec<i32> = &mut v;   r.push(99);",
    flags: [
      ["Yêu cầu biến gốc mut", "Chỉ có thể mượn `&mut x` nếu biến gốc được khai báo là `let mut x`"],
      ["Tách mượn trường struct", "Borrow checker đủ thông minh cho phép mượn `&mut s.a` và `&mut s.b` cùng lúc!"]
    ],
    example: "fn append_tag(buf: &mut String, tag: &str) {\n    buf.push_str(\" [\");\n    buf.push_str(tag);\n    buf.push(']');\n}\n\nfn main() {\n    let mut title = String::from(\"Rustfolio\");\n    append_tag(&mut title, \"v1.0\");\n    println!(\"{title}\");\n}",
    tip: "Nếu trình biên dịch báo `cannot borrow x as mutable because it is also borrowed as immutable`, hãy thu hẹp đoạn dùng `&x` kết thúc trước khi tạo `&mut x`.",
    related: ["borrow-shared", "let-mut", "deref"]
  },
  {
    id: "deref",
    cmd: "*r (Giải tham chiếu — Dereference)",
    cat: "ownership",
    level: "core",
    edition: "core::ops::Deref",
    cpp: "*ptr += 1;",
    short: "Đi theo tham chiếu hoặc con trỏ thông minh (`Box`, `MutexGuard`, `RefMut`) để đọc/ghi giá trị bên trong.",
    explain: "Khi gọi phương thức bằng dấu chấm `.` (vd `r.len()`), Rust tự động deref (auto-deref) cho bạn. Bạn chỉ cần viết dấu `*` tường minh khi gán giá trị, cộng trừ số, hoặc đọc từ `MutexGuard`/`RefCell`.",
    syntax: "*r += 1;   *guard = new_value;",
    flags: [
      ["Deref coercion", "`&String` tự chuyển thành `&str`, `&Vec<T>` -> `&[T]`, `&Box<T>` -> `&T`"],
      ["Trong iterator", "`.iter()` trả `&T`, dùng `|&x|` hoặc `|&&x|` trong closure để tự động giải tham chiếu"]
    ],
    example: "fn main() {\n    let mut x = 10;\n    let r = &mut x;\n    *r += 5;\n    let boxed = Box::new(100);\n    println!(\"x = {x}, sum = {}\", x + *boxed);\n}",
    tip: "Đừng cố viết `let s = *ref_string;` với kiểu không `Copy` (như `String`) vì bạn không thể lấy trộm quyền sở hữu qua tham chiếu — hãy dùng `.clone()` hoặc `std::mem::take`.",
    related: ["borrow-mut", "box", "mem-utils"]
  },
  {
    id: "drop-fn",
    cmd: "drop(x) (Hủy tài nguyên sớm)",
    cat: "ownership",
    level: "core",
    edition: "core::mem::drop",
    cpp: "Kết thúc scope { ... } / ptr.reset()",
    short: "Giải phóng tài nguyên (đóng file, nhả khóa Mutex, giải phóng RAM) sớm trước khi ra khỏi khối lệnh.",
    explain: "Rust tự động giải phóng mọi biến khi hết scope (RAII), nhưng đôi khi bạn muốn nhả ngay `MutexGuard` trước khi gọi mạng hoặc đóng file trước khi đọc lại nó. `drop(x)` nhận quyền sở hữu `x` rồi kết thúc ngay lập tức!",
    syntax: "drop(guard);   drop(file);",
    flags: [
      ["Không gọi x.drop()", "Rust cấm gọi trực tiếp `x.drop()` để tránh double-free; luôn gọi `drop(x)`"],
      ["Với kiểu Copy", "Gọi `drop(5_i32)` không có tác dụng gì vì số chỉ bị copy vào hàm (Clippy sẽ cảnh báo)"]
    ],
    example: "use std::sync::Mutex;\n\nfn main() {\n    let data = Mutex::new(vec![1, 2]);\n    let mut guard = data.lock().unwrap();\n    guard.push(3);\n    drop(guard); // Nhả khóa Mutex NGAY tại đây trước khi làm việc nặng!\n    println!(\"Đã mở khóa an toàn: {:?}\", data.lock().unwrap());\n}",
    tip: "Mở khóa sớm bằng `drop(guard)` là kỹ thuật cực quan trọng khi viết code đa luồng và `async` để tránh deadlock!",
    related: ["impl-drop", "mutex", "move"]
  },
  {
    id: "lifetime",
    cmd: "'a (Chú thích vòng đời — Lifetime)",
    cat: "ownership",
    level: "mid",
    edition: "Rust Core",
    cpp: "Không có (C++ tự chịu trách nhiệm tránh dangling reference)",
    short: "Khai báo mối liên hệ thời gian sống giữa tham chiếu đầu vào và đầu ra để đảm bảo không bao giờ có con trỏ treo.",
    explain: "Lifetime `'a` KHÔNG làm dữ liệu sống lâu hơn — nó chỉ là nhãn giúp Borrow Checker biết tham chiếu trả về đang mượn từ tham số nào. Nhờ 3 quy tắc *lifetime elision*, bạn chỉ cần viết `'a` khi hàm trả về tham chiếu từ 2 tham số trở lên hoặc khi `struct` giữ tham chiếu.",
    syntax: "fn longest<'a>(x: &'a str, y: &'a str) -> &'a str",
    flags: [
      ["Trong hàm", "Kết quả sống tối đa bằng khoảng giao nhau (ngắn hơn) của các tham chiếu `'a`"],
      ["Trong struct", "`struct View<'a> { slice: &'a str }` — struct không được sống lâu hơn dữ liệu nó mượn"],
      ["'_ (Anonymous)", "Cho phép trình biên dịch tự suy luận lifetime khi ghi kiểu rõ ràng (`fmt::Formatter<'_>`)"]
    ],
    example: "fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let s1 = String::from(\"Rustfolio\");\n    let s2 = \"Rust\";\n    println!(\"Dài hơn: {}\", longest(&s1, s2));\n}",
    tip: "Khi mới học, nếu `struct` giữ tham chiếu `&'a str` khiến code rối rắm, hãy cân nhắc lưu kiểu sở hữu `String` trong struct trước!",
    related: ["lifetime-static", "borrow-shared", "cow"]
  },
  {
    id: "lifetime-static",
    cmd: "'static (Vòng đời tĩnh)",
    cat: "ownership",
    level: "mid",
    edition: "Rust Core",
    cpp: "Static storage duration (chuỗi literal, biến static)",
    short: "Biểu thị tham chiếu sống suốt toàn bộ chương trình (`&'static str`), hoặc ràng buộc kiểu không chứa tham chiếu tạm (`T: 'static`).",
    explain: "Cần phân biệt rõ 2 nghĩa của `'static`: (1) `&'static T` là tham chiếu tới dữ liệu sống mãi (như string literal hay `static`); (2) ràng buộc `T: 'static` (ví dụ trong `thread::spawn`) có nghĩa là kiểu `T` sở hữu hoàn toàn dữ liệu (như `String`, `i32`, `Arc<T>`) chứ KHÔNG nhất thiết phải tồn tại mãi!",
    syntax: "let s: &'static str = \"hello\";   fn spawn<F: Send + 'static>(f: F)",
    flags: [
      ["&'static str", "Mọi chuỗi hằng đặt trong mã nguồn đều mang vòng đời `'static`"],
      ["T: 'static", "Cả `String` và `Vec<i32>` đều thỏa mãn `T: 'static` vì chúng không mượn dữ liệu tạm nào"]
    ],
    example: "fn label(ok: bool) -> &'static str {\n    if ok { \"THÀNH CÔNG\" } else { \"THẤT BẠI\" }\n}\n\nfn main() {\n    println!(\"{}\", label(true));\n}",
    tip: "Khi `thread::spawn` báo đòi `'static`, bạn không cần biến dữ liệu thành `static` — chỉ cần `move` biến sở hữu (`String`/`Arc`) vào closure hoặc dùng `thread::scope`!",
    related: ["lifetime", "static", "thread-spawn"]
  },
  {
    id: "ref-pattern",
    cmd: "ref / ref mut (Mượn bên trong mẫu khớp)",
    cat: "ownership",
    level: "mid",
    edition: "Rust Core",
    cpp: "const auto& / auto& trong structured bindings",
    short: "Ràng buộc biến bên trong `match` / `if let` dưới dạng tham chiếu `&T`/`&mut T` thay vì move mất dữ liệu gốc.",
    explain: "Trong các phiên bản Rust hiện đại, khớp mẫu trên tham chiếu (`match &opt { Some(x) => ... }`) đã tự động tạo `x: &T` (match ergonomics). Tuy nhiên `ref` và `ref mut` vẫn rất hữu ích khi bạn vừa muốn move một trường, vừa chỉ muốn mượn trường khác trong cùng một mẫu khớp.",
    syntax: "if let Some(ref name) = opt { println!(\"{name}\"); }",
    flags: [
      ["ref x", "Tạo `x: &T` bên trong nhánh khớp mà không làm move `opt`"],
      ["ref mut x", "Tạo `x: &mut T` để sửa trực tiếp giá trị nằm bên trong `Option`/`Enum`"]
    ],
    example: "fn main() {\n    let mut name = Some(String::from(\"Rust\"));\n    if let Some(ref mut s) = name {\n        s.push_str(\"acean\");\n    }\n    println!(\"Sau khi sửa tại chỗ: {name:?}\");\n}",
    tip: "Cách viết hiện đại tương đương và gọn hơn với `Option`: `if let Some(s) = name.as_mut() { s.push_str(\"acean\"); }`.",
    related: ["match", "if-let", "borrow-mut"]
  },
  {
    id: "mem-utils",
    cmd: "std::mem::{swap, take, replace}",
    cat: "ownership",
    level: "mid",
    edition: "core::mem",
    cpp: "std::swap / std::exchange",
    short: "Bộ 3 công cụ vàng để hoán đổi hoặc rút quyền sở hữu ra khỏi `&mut T` mà không vi phạm Borrow Checker.",
    explain: "Khi bạn chỉ có `&mut self`, Rust không cho phép bạn move một trường `self.buf` ra ngoài vì sẽ để lại ô nhớ trống. `std::mem::take(&mut self.buf)` giải quyết đẹp đẽ: lấy `self.buf` ra và đặt `Default::default()` (rỗng, 0 cấp phát!) vào thay chỗ ngay lập tức.",
    syntax: "let old = std::mem::take(&mut state.buf);   std::mem::swap(&mut a, &mut b);",
    flags: [
      ["mem::take(&mut x)", "Lấy giá trị cũ của `x` ra và thay bằng `T::default()` (giống `std::exchange(x, {})`)"],
      ["mem::replace(&mut x, new)", "Lấy giá trị cũ của `x` ra và đặt giá trị `new` vào thay thế"],
      ["mem::swap(&mut a, &mut b)", "Đổi chỗ 2 biến an toàn không cần cấp phát tạm"]
    ],
    example: "use std::mem;\n\nfn main() {\n    let mut buf = String::from(\"dữ liệu quan trọng\");\n    let taken = mem::take(&mut buf); // lấy ra không cần clone!\n    println!(\"taken='{taken}', buf='{buf}'\");\n}",
    tip: "Ghi nhớ `std::mem::take` và `std::mem::replace` — đây là bí kíp số 1 để chuyển đổi trạng thái `enum` trong `impl &mut self` mà không phải `.clone()`.",
    related: ["borrow-mut", "deref", "std-traits"]
  },

  /* ==================== 5. CẤU TRÚC ĐIỀU KHIỂN LUỒNG (12) ==================== */
  {
    id: "if-expr",
    cmd: "if / else if / else (Biểu thức rẽ nhánh)",
    cat: "control",
    level: "core",
    edition: "Rust Core",
    cpp: "if (...) {} else {} và toán tử ba ngôi cond ? a : b",
    short: "Điều kiện bắt buộc là `bool` (không cần ngoặc tròn `()`) và trả về giá trị nên thay luôn toán tử `?:`.",
    explain: "Trong Rust, `if` là một **biểu thức** (expression) chứ không chỉ là câu lệnh. Khi gán `let v = if ok { 1 } else { 0 };`, mọi nhánh phải trả về cùng một kiểu dữ liệu và phải có nhánh `else`.",
    syntax: "let v = if ok { 1 } else { 0 };",
    flags: [
      ["Không cần ngoặc ()", "Viết `if x > 0 { ... }` thay vì `if (x > 0) { ... }`"],
      ["Thay toán tử ba ngôi", "Rust không có `?:` vì `if cond { a } else { b }` đã gọn và rõ ràng hơn"]
    ],
    example: "fn main() {\n    let score = 85;\n    let rank = if score >= 90 {\n        \"Xuất sắc\"\n    } else if score >= 75 {\n        \"Khá\"\n    } else {\n        \"Đạt\"\n    };\n    println!(\"Xếp loại: {rank}\");\n}",
    tip: "Nếu bạn có trên 3 nhánh `else if` so sánh cùng một biến, hãy chuyển sang `match` để trình biên dịch kiểm tra sót trường hợp.",
    related: ["match", "if-let", "bool"]
  },
  {
    id: "match",
    cmd: "match (Khớp mẫu toàn diện)",
    cat: "control",
    level: "core",
    edition: "Rust Core",
    cpp: "switch / std::visit",
    short: "Cấu trúc rẽ nhánh mạnh nhất của Rust: bắt buộc bao phủ mọi trường hợp, hỗ trợ gộp `|`, guard `if`, giải cấu trúc và trả về giá trị.",
    explain: "Vượt xa `switch` của C++: `match` không bao giờ tự trôi nhánh (no fallthrough), bóc tách dữ liệu sâu bên trong `enum`/`struct`/`tuple` ngay trong nhánh khớp, và nếu bạn thêm biến thể mới vào `enum`, trình biên dịch sẽ chỉ ra chính xác mọi chỗ `match` cần cập nhật!",
    syntax: "match n { 0 => \"zero\", 1 | 2 => \"few\", x if x > 10 => \"big\", _ => \"other\" }",
    flags: [
      ["1 | 2", "Toán tử OR gộp nhiều mẫu dùng chung một nhánh xử lý"],
      ["x if x > 10", "Match guard — thêm điều kiện `bool` phụ ngay sau mẫu khớp"],
      ["val @ 1..=5", "Toán tử `@` vừa kiểm tra khoảng vừa lưu lại giá trị vào biến `val`"],
      ["_", "Wildcard bắt tất cả các trường hợp còn lại (đặt ở nhánh cuối)"]
    ],
    example: "enum Cmd { Quit, Echo(String), Move { x: i32, y: i32 } }\n\nfn run(c: Cmd) {\n    match c {\n        Cmd::Quit => println!(\"Thoát!\"),\n        Cmd::Echo(msg) => println!(\"In: {msg}\"),\n        Cmd::Move { x, y } if x == 0 && y == 0 => println!(\"Về gốc tọa độ\"),\n        Cmd::Move { x, y } => println!(\"Tới ({x}, {y})\"),\n    }\n}",
    tip: "Hạn chế dùng `_ =>` trên `enum` nội bộ của chính bạn — hãy liệt kê từng biến thể để trình biên dịch báo lỗi ngay khi sau này bạn bổ sung biến thể mới!",
    related: ["enum", "if-let", "let-else"]
  },
  {
    id: "if-let",
    cmd: "if let (Khớp mẫu gọn cho 1 nhánh)",
    cat: "control",
    level: "core",
    edition: "Rust Core",
    cpp: "if (opt) { auto& x = *opt; ... }",
    short: "Cách viết ngắn gọn của `match` khi bạn chỉ quan tâm đúng một biến thể (`Some`, `Ok`, hoặc 1 nhánh `enum`).",
    explain: "Thay vì viết `match opt { Some(x) => { ... }, None => {} }` rườm rà, `if let Some(x) = opt { ... }` diễn đạt thẳng ý định chỉ trong 1 dòng và vẫn có thể nối thêm `else`.",
    syntax: "if let Some(x) = opt { println!(\"{x}\"); }",
    flags: [
      ["if let Ok(v) = res", "Chỉ xử lý khi kết quả thành công, bỏ qua lỗi"],
      ["if let ... else", "Có thể gắn nhánh `else` hoặc nối `else if let`"]
    ],
    example: "fn main() {\n    let env_port: Option<u16> = Some(3000);\n    if let Some(port) = env_port {\n        println!(\"Lắng nghe cổng {port}\");\n    } else {\n        println!(\"Dùng cổng mặc định 8080\");\n    }\n}",
    tip: "Lưu ý chiều gán trong `if let`: mẫu khớp nằm bên **trái** (`Some(x)`), giá trị cần kiểm tra nằm bên **phải** (`= opt`).",
    related: ["match", "let-else", "while-let"]
  },
  {
    id: "let-else",
    cmd: "let ... else (Giải cấu trúc & thoát sớm)",
    cat: "control",
    level: "mid",
    edition: "Rust 1.65+",
    cpp: "if (!opt) return; auto& x = *opt;",
    short: "Trích xuất giá trị vào phạm vi hiện tại nếu khớp mẫu; nhánh `else` bắt buộc phải thoát luồng (`return`/`break`).",
    explain: "Được giới thiệu từ Rust 1.65, `let ... else` loại bỏ hoàn toàn tình trạng lồng ngoặc sâu (rightward drift / pyramid of doom) giống `guard let` của Swift!",
    syntax: "let Some(user) = find_user(id) else { return; };",
    flags: [
      ["Biến ở scope ngoài", "Biến `user` dùng được ngay ở các dòng tiếp theo của hàm không cần thụt lề"],
      ["Nhánh else phân kỳ (!)", "Bắt buộc kết thúc bằng `return`, `break`, `continue` hoặc `panic!()`"]
    ],
    example: "fn process(input: Option<&str>) -> Option<usize> {\n    let Some(text) = input else { return None; };\n    let Ok(num) = text.trim().parse::<usize>() else { return None; };\n    Some(num * 2)\n}\n\nfn main() {\n    println!(\"{:?}\", process(Some(\" 21 \")));\n}",
    tip: "Dùng `let ... else` ở đầu hàm để kiểm tra tiền điều kiện giúp code phẳng, sạch và dễ đọc hơn hẳn `if let` lồng nhau 3–4 tầng.",
    related: ["if-let", "never", "match"]
  },
  {
    id: "loop",
    cmd: "loop (Vòng lặp vô hạn trả giá trị)",
    cat: "control",
    level: "core",
    edition: "Rust Core",
    cpp: "while (true) { ... }",
    short: "Vòng lặp vô hạn tường minh, có thể trả về giá trị ra ngoài thông qua `break value;`.",
    explain: "Khác với `while true` (khiến trình biên dịch vẫn nghĩ điều kiện có thể sai), `loop` cho trình biên dịch biết chắc vòng lặp chỉ kết thúc qua `break` hoặc `return`, nhờ đó phân tích khởi tạo biến và kiểu trả về chính xác 100%.",
    syntax: "let res = loop { if done { break 42; } };",
    flags: [
      ["break value;", "Thoát vòng `loop` và trả về `value` cho biểu thức gán `let res = loop { ... };`"],
      ["Retry pattern", "Rất chuẩn để thử lại kết nối mạng N lần rồi trả kết quả"]
    ],
    example: "fn main() {\n    let mut tries = 0;\n    let result = loop {\n        tries += 1;\n        if tries == 3 {\n            break tries * 10;\n        }\n    };\n    println!(\"Hoàn tất sau {tries} lần -> {result}\");\n}",
    tip: "Luôn dùng `loop {}` thay vì `while true {}` trong Rust — Clippy sẽ khuyến nghị bạn đổi sang `loop`.",
    related: ["break", "while", "loop-label"]
  },
  {
    id: "while",
    cmd: "while (Vòng lặp theo điều kiện)",
    cat: "control",
    level: "core",
    edition: "Rust Core",
    cpp: "while (n > 0) { --n; }",
    short: "Lặp đi lặp lại chừng nào biểu thức điều kiện `bool` còn đúng.",
    explain: "Hoạt động tương tự `while` trong C++ nhưng điều kiện không cần bọc ngoặc tròn `()` và bắt buộc trả về `bool`.",
    syntax: "while n > 0 { n -= 1; }",
    flags: [
      ["Đếm ngược", "Dùng `while` khi điều kiện dừng phụ thuộc vào trạng thái biến đổi động trong thân vòng lặp"]
    ],
    example: "fn main() {\n    let mut n = 3;\n    while n > 0 {\n        println!(\"{n}...\");\n        n -= 1;\n    }\n    println!(\"Phóng!\");\n}",
    tip: "Nếu bạn chỉ duyệt qua một dãy số hay mảng, hãy dùng `for i in 0..n` thay vì `while` để vừa gọn hơn vừa loại bỏ kiểm tra vượt biên.",
    related: ["while-let", "for-in", "loop"]
  },
  {
    id: "while-let",
    cmd: "while let (Vòng lặp theo khớp mẫu)",
    cat: "control",
    level: "core",
    edition: "Rust Core",
    cpp: "while (!stack.empty()) { auto v = stack.back(); stack.pop_back(); }",
    short: "Tiếp tục lặp chừng nào biểu thức còn khớp mẫu (cực tiện cho `stack.pop()`, `rx.recv()`, `iter.next()`).",
    explain: "Vòng lặp dừng ngay khi biểu thức trả về `None` hoặc `Err` (không còn khớp mẫu). Rất tự nhiên khi rút dần phần tử từ `Vec`, `VecDeque`, `BinaryHeap` hoặc nhận tin nhắn từ channel.",
    syntax: "while let Some(top) = stack.pop() { println!(\"{top}\"); }",
    flags: [
      ["while let Some(v) = q.pop_front()", "Xử lý hết hàng đợi BFS cực gọn"],
      ["while let Ok(msg) = rx.recv()", "Nhận liên tục tới khi mọi sender đóng kênh"]
    ],
    example: "fn main() {\n    let mut stack = vec![10, 20, 30];\n    while let Some(top) = stack.pop() {\n        println!(\"Pop: {top}\");\n    }\n}",
    tip: "Với các kiểu đã cài `IntoIterator` (như `rx` của `mpsc`), bạn thậm chí có thể viết gọn hơn nữa: `for msg in rx { ... }`.",
    related: ["if-let", "vec", "mpsc"]
  },
  {
    id: "for-in",
    cmd: "for ... in (Vòng lặp duyệt phần tử)",
    cat: "control",
    level: "core",
    edition: "Rust Core",
    cpp: "for (const auto& x : vec)",
    short: "Duyệt mọi kiểu cài đặt `IntoIterator` (khoảng, mảng, Vec, HashMap, iterator) — Rust không có `for (i=0; i<n; ++i)` kiểu C.",
    explain: "Hãy chú ý cách truyền tập hợp vào `for`: `for x in v` sẽ **move** (tiêu thụ) `v`; `for x in &v` mượn đọc từng `&T`; `for x in &mut v` mượn sửa từng `&mut T`!",
    syntax: "for x in &vec { println!(\"{x}\"); }",
    flags: [
      ["for x in &v", "Mượn đọc (`v.iter()`) — `v` vẫn dùng được sau vòng lặp"],
      ["for x in &mut v", "Mượn sửa tại chỗ (`v.iter_mut()`): `*x *= 2;`"],
      ["for x in v", "Chiếm quyền sở hữu (`v.into_iter()`) — tiêu thụ luôn `v`"],
      ["for (i, x) in v.iter().enumerate()", "Vừa lấy chỉ số `i` vừa lấy phần tử `x`"]
    ],
    example: "fn main() {\n    let mut nums = vec![1, 2, 3];\n    for x in &mut nums {\n        *x *= 10;\n    }\n    for (i, val) in nums.iter().enumerate() {\n        println!(\"[{i}] = {val}\");\n    }\n}",
    tip: "Luôn nhớ dấu `&` trong `for x in &vec` nếu bạn vẫn cần dùng `vec` sau vòng lặp!",
    related: ["range-excl", "iter-create", "iter-combine"]
  },
  {
    id: "break",
    cmd: "break (Thoát vòng lặp / khối lệnh)",
    cat: "control",
    level: "core",
    edition: "Rust Core",
    cpp: "break;",
    short: "Dừng ngay vòng lặp hiện tại (hoặc vòng lặp có nhãn `'outer`) và tùy chọn trả giá trị từ `loop` hoặc khối gắn nhãn.",
    explain: "Từ Rust 1.65, `break 'block val;` thậm chí dùng được để thoát sớm khỏi một khối `{ ... }` bình thường có gắn nhãn — siêu gọn khi cần thoát nhiều lớp điều kiện mà không cần tách hàm phụ.",
    syntax: "break;   |   break 42;   |   break 'outer val;",
    flags: [
      ["break;", "Thoát vòng lặp gần nhất"],
      ["break val;", "Thoát `loop` và trả về giá trị `val`"],
      ["break 'label;", "Thoát thẳng ra khỏi vòng lặp hoặc khối lệnh ngoài có gắn nhãn `'label:`"]
    ],
    example: "fn main() {\n    let found = 'search: {\n        for x in [3, 7, 12, 19] {\n            if x % 4 == 0 { break 'search Some(x); }\n        }\n        None\n    };\n    println!(\"Số chia hết cho 4 đầu tiên: {found:?}\");\n}",
    tip: "Nhãn khối `'block: { ... break 'block res; }` là giải pháp thay thế cực kỳ sạch sẽ và an toàn cho `goto cleanup;` trong C/C++.",
    related: ["loop", "loop-label", "continue"]
  },
  {
    id: "continue",
    cmd: "continue (Bỏ qua lượt lặp hiện tại)",
    cat: "control",
    level: "core",
    edition: "Rust Core",
    cpp: "continue;",
    short: "Nhảy ngay sang lượt lặp kế tiếp của vòng lặp hiện tại hoặc vòng lặp ngoài có gắn nhãn `'outer`.",
    explain: "Giúp giữ thân vòng lặp phẳng bằng cách lọc bỏ sớm các phần tử không hợp lệ thay vì lồng toàn bộ thân vòng lặp trong một khối `if` lớn.",
    syntax: "if x < 0 { continue; }   |   continue 'outer;",
    flags: [
      ["continue;", "Chuyển ngay sang lượt tiếp theo của vòng lặp trong cùng"],
      ["continue 'outer;", "Bỏ qua phần còn lại và nhảy sang lượt tiếp theo của vòng lặp ngoài"]
    ],
    example: "fn main() {\n    for i in 1..=6 {\n        if i % 2 == 0 { continue; }\n        print!(\"{i} \"); // 1 3 5\n    }\n    println!();\n}",
    tip: "Trong chuỗi xử lý dữ liệu dài, kết hợp `.filter()` trên Iterator thường đọc gọn hơn cả vòng `for` có `continue`.",
    related: ["break", "loop-label", "for-in"]
  },
  {
    id: "loop-label",
    cmd: "'label: (Nhãn vòng lặp & Khối lệnh)",
    cat: "control",
    level: "mid",
    edition: "Rust Core",
    cpp: "goto end_outer; (hoặc biến cờ bool found)",
    short: "Gắn nhãn bắt đầu bằng dấu nháy đơn `'outer:` để `break`/`continue` nhảy thẳng ra vòng lặp ngoài an toàn.",
    explain: "Rust không có `goto` nhảy tự do gây rối luồng, thay vào đó cung cấp nhãn cấu trúc `'label:` chỉ cho phép thoát/tiếp tục đúng các vòng lặp hoặc khối lệnh bao quanh.",
    syntax: "'outer: for i in 0..5 { for j in 0..5 { if i * j > 6 { break 'outer; } } }",
    flags: [
      ["Cú pháp nhãn", "Bắt đầu bằng dấu nháy đơn `'` và kết thúc bằng `:`, ví dụ `'rows:`"],
      ["An toàn RAII", "Mọi biến cục bộ trong vòng lặp trong vẫn được tự động chạy `Drop` khi `break 'outer`"]
    ],
    example: "fn main() {\n    'outer: for r in 0..3 {\n        for c in 0..3 {\n            if r == 1 && c == 1 { break 'outer; }\n            println!(\"({r}, {c})\");\n        }\n    }\n}",
    tip: "Đừng nhầm `'outer:` (nhãn vòng lặp) với `'a` (lifetime) — nhãn vòng lặp luôn đi kèm dấu `:` ở đầu vòng lặp hoặc sau `break`/`continue`.",
    related: ["break", "continue", "loop"]
  },
  {
    id: "return-expr",
    cmd: "return / Biểu thức cuối không `;`",
    cat: "control",
    level: "core",
    edition: "Rust Core",
    cpp: "return a + b;",
    short: "Hàm trong Rust tự động trả về giá trị của biểu thức cuối cùng KHÔNG có dấu chấm phẩy `;`; dùng `return` khi cần thoát sớm.",
    explain: "Đây là thói quen quan trọng nhất khi chuyển từ C++ sang Rust: thêm `;` vào cuối một biểu thức sẽ biến nó thành câu lệnh (statement) trả về `()`, bỏ `;` đi thì giá trị của nó trở thành kết quả trả về của khối `{ ... }` hoặc của cả hàm!",
    syntax: "fn add(a: i32, b: i32) -> i32 { a + b }",
    flags: [
      ["Biểu thức cuối không ;", "Chuẩn idiomatic Rust cho giá trị trả về ở cuối hàm hoặc cuối khối `{ ... }`"],
      ["return val;", "Chỉ dùng khi cần thoát sớm giữa hàm (early return)"]
    ],
    example: "fn safe_div(a: f64, b: f64) -> Option<f64> {\n    if b == 0.0 {\n        return None; // thoát sớm cần từ khóa return\n    }\n    Some(a / b)      // dòng cuối KHÔNG có dấu ;\n}",
    tip: "Nếu bạn viết `return a + b;` ở ngay dòng cuối hàm, `cargo clippy` sẽ nhắc nhẹ bỏ `return` và `;` cho gọn chuẩn Rust.",
    related: ["fn-def", "unit", "if-expr"]
  },

  /* ==================== 6. HÀM, CLOSURE VÀ ITERATOR (11) ==================== */
  {
    id: "fn-def",
    cmd: "fn (Khai báo hàm)",
    cat: "func",
    level: "core",
    edition: "Rust Core",
    cpp: "int add(int a, int b) { return a + b; }",
    short: "Định nghĩa hàm với kiểu tham số và kiểu trả về tường minh — không có tham số mặc định hay nạp chồng (overloading).",
    explain: "Rust cố tình không hỗ trợ function overloading theo tham số hay default parameter như C++ để mọi lời gọi hàm đều rõ nghĩa tuyệt đối. Khi cần tùy chọn mở rộng, Rust dùng `Option<T>`, Builder Pattern hoặc `trait`.",
    syntax: "fn add(a: i32, b: i32) -> i32 { a + b }",
    flags: [
      ["Kiểu tham số bắt buộc", "Mọi tham số đều phải ghi rõ `: Type`"],
      ["-> ReturnType", "Có thể bỏ qua nếu hàm trả về `()`"],
      ["Thứ tự định nghĩa", "Không cần file `.h` hay forward declaration như C++ — gọi hàm định nghĩa ở dưới thoải mái!"]
    ],
    example: "fn hypotenuse(a: f64, b: f64) -> f64 {\n    (a * a + b * b).sqrt()\n}\n\nfn main() {\n    println!(\"Cạnh huyền 3-4 = {}\", hypotenuse(3.0, 4.0));\n}",
    tip: "Quy ước đặt tên hàm trong Rust luôn là `snake_case` (chữ thường nối gạch dưới, ví dụ `calculate_distance`).",
    related: ["return-expr", "const-fn", "generics"]
  },
  {
    id: "const-fn",
    cmd: "const fn (Hàm đánh giá lúc biên dịch)",
    cat: "func",
    level: "mid",
    edition: "Rust Core",
    cpp: "constexpr int sq(int x) { return x * x; }",
    short: "Hàm có thể chạy cả ở thời điểm biên dịch (bên trong `const`/`static`) lẫn lúc chạy chương trình (runtime).",
    explain: "Giống `constexpr` trong C++ hiện đại: cho phép bạn tính sẵn bảng tra cứu (lookup table), băm hằng số hoặc khởi tạo `Mutex::new(...)` ngay lúc biên dịch với chi phí runtime = 0ns!",
    syntax: "const fn square(x: i32) -> i32 { x * x }",
    flags: [
      ["const VAL: i32 = square(9);", "Tính sẵn thành hằng `81` ngay trong file nhị phân"],
      ["Hỗ trợ if/while/match", "`const fn` hiện đại hỗ trợ vòng lặp, `match` và mảng cố định (không cấp phát Heap)"]
    ],
    example: "const fn kb(n: usize) -> usize {\n    n * 1024\n}\n\nconst BUF_SIZE: usize = kb(64);\n\nfn main() {\n    println!(\"Bộ đệm tính sẵn: {BUF_SIZE} bytes\");\n}",
    tip: "Gắn `const fn new(...)` cho các hàm khởi tạo đơn giản của `struct` giúp struct của bạn có thể dùng trực tiếp trong biến `const` và `static`!",
    related: ["const", "fn-def", "static"]
  },
  {
    id: "closure",
    cmd: "|args| expr (Hàm ẩn danh — Closure)",
    cat: "func",
    level: "core",
    edition: "Rust Core",
    cpp: "auto inc = [&](int x) { return x + 1; };",
    short: "Hàm vô danh viết giữa cặp gạch đứng `|...|`, tự động suy luận kiểu và tự capture biến từ phạm vi ngoài.",
    explain: "Khác với lambda C++ phải tự khai báo danh sách capture `[&]`/`[=]`, Rust tự động chọn cách capture ít ràng buộc nhất (`&T` nếu chỉ đọc, `&mut T` nếu có sửa, hoặc `move` nếu tiêu thụ biến).",
    syntax: "let inc = |x: i32| x + 1;   // hoặc gọn trong iterator: .map(|x| x * 2)",
    flags: [
      ["|| expr", "Closure không nhận tham số nào"],
      ["|a, b| { ... }", "Thân closure nhiều dòng bọc trong cặp ngoặc nhọn `{}`"],
      ["Suy luận 1 lần", "Kiểu tham số được suy luận từ lần gọi đầu tiên và khóa cố định cho closure đó"]
    ],
    example: "fn main() {\n    let factor = 3;\n    let scale = |x| x * factor; // tự động mượn bất biến &factor\n    println!(\"5 * 3 = {}\", scale(5));\n}",
    tip: "Trong chuỗi iterator, bạn có thể giải cấu trúc tham chiếu ngay ở tham số closure: `.filter(|&&x| x > 0)` hoặc `.map(|(k, v)| ...)`.",
    related: ["move-closure", "fn-traits", "iter-map-filter"]
  },
  {
    id: "move-closure",
    cmd: "move |args| (Closure chiếm quyền sở hữu)",
    cat: "func",
    level: "mid",
    edition: "Rust Core",
    cpp: "auto f = [s = std::move(s)]() { ... };",
    short: "Ép closure chiếm (move) quyền sở hữu mọi biến capture từ ngoài vào bên trong chính nó.",
    explain: "Bắt buộc dùng khi truyền closure sang luồng mới (`thread::spawn(move || ...)`), khối `async move { ... }` hoặc khi trả về một closure ra khỏi hàm — vì biến cục bộ của hàm hiện tại sẽ bị hủy khi hàm kết thúc!",
    syntax: "let handle = std::thread::spawn(move || println!(\"{msg}\"));",
    flags: [
      ["move || ...", "Di chuyển toàn bộ biến được dùng bên trong closure vào thân closure"],
      ["Biến Copy", "Các biến kiểu `Copy` (như `i32`) được sao chép vào closure nên ngoài vẫn dùng tiếp được"]
    ],
    example: "fn make_adder(base: i32) -> impl Fn(i32) -> i32 {\n    move |x| base + x\n}\n\nfn main() {\n    let add_10 = make_adder(10);\n    println!(\"10 + 7 = {}\", add_10(7));\n}",
    tip: "Khi cần `move` một `Arc<T>` vào luồng con nhưng vẫn muốn giữ 1 bản ở luồng chính, hãy `let cloned = Arc::clone(&data);` trước rồi mới viết `move ||`!",
    related: ["closure", "thread-spawn", "arc"]
  },
  {
    id: "fn-ptr",
    cmd: "fn(T) -> R (Con trỏ hàm)",
    cat: "func",
    level: "mid",
    edition: "Rust Core",
    cpp: "int (*op)(int, int) = add;",
    short: "Kiểu con trỏ trỏ tới hàm thường hoặc closure KHÔNG capture biến ngoài; nặng đúng 1 con trỏ (8 byte).",
    explain: "Khác với trait `Fn` (chữ `F` viết hoa), `fn(...)` (chữ `f` viết thường) là kiểu dữ liệu cụ thể, có thể lưu trực tiếp trong mảng/bảng dispatch (`[fn(i32) -> i32; 4]`) và truyền qua C FFI (`extern \"C\" fn(...)`).",
    syntax: "let op: fn(i32, i32) -> i32 = add;",
    flags: [
      ["fn vs Fn", "`fn(...)` là con trỏ hàm cụ thể (không capture); `Fn(...)` là trait chấp nhận mọi closure"],
      ["Cài sẵn cả 3 trait", "Mọi `fn(T) -> R` đều tự động thỏa mãn `Fn`, `FnMut` và `FnOnce`"]
    ],
    example: "fn add(a: i32, b: i32) -> i32 { a + b }\nfn mul(a: i32, b: i32) -> i32 { a * b }\n\nfn main() {\n    let ops: [fn(i32, i32) -> i32; 2] = [add, mul];\n    println!(\"add={}, mul={}\", ops[0](3, 4), ops[1](3, 4));\n}",
    tip: "Khi viết API thư viện, hãy nhận generic `F: Fn(...)` thay vì `fn(...)` để người dùng có thể truyền cả closure có capture biến cục bộ!",
    related: ["fn-traits", "closure", "ffi-extern"]
  },
  {
    id: "fn-traits",
    cmd: "Fn / FnMut / FnOnce (Trait phân loại Closure)",
    cat: "func",
    level: "mid",
    edition: "core::ops",
    cpp: "Template callable / std::function<R(Args...)>",
    short: "Bộ 3 trait mô tả cách một closure sử dụng các biến nó đã capture (đọc, sửa hay tiêu thụ).",
    explain: "Mọi closure đều cài đặt ít nhất `FnOnce` (gọi được ít nhất 1 lần). Nếu không move biến capture ra ngoài, nó cài thêm `FnMut` (gọi nhiều lần & sửa state). Nếu chỉ đọc biến capture, nó cài thêm `Fn` (an toàn gọi đồng thời nhiều lần).",
    syntax: "fn apply<F: Fn(i32) -> i32>(f: F, x: i32) -> i32 { f(x) }",
    flags: [
      ["FnOnce", "Rộng nhất cho người gọi — chấp nhận mọi closure (kể cả closure drop biến bên trong)"],
      ["FnMut", "Cho phép gọi nhiều lần và sửa đổi biến ngoài (vd trong `.map()`, `.for_each()`)"],
      ["Fn", "Chặt nhất — chỉ mượn `&self`, có thể gọi song song từ nhiều luồng cùng lúc"]
    ],
    example: "fn run_twice<F: FnMut()>(mut f: F) {\n    f();\n    f();\n}\n\nfn main() {\n    let mut n = 0;\n    run_twice(|| n += 1);\n    println!(\"Sau 2 lần gọi: n = {n}\");\n}",
    tip: "Khi định nghĩa hàm nhận callback: chọn trait **ít ràng buộc nhất** có thể (`FnOnce` nếu chỉ gọi 1 lần -> `FnMut` nếu gọi lặp -> `Fn` chỉ khi thực sự cần chia sẻ song song).",
    related: ["closure", "fn-ptr", "impl-trait-static"]
  },
  {
    id: "iter-create",
    cmd: ".iter() / .iter_mut() / .into_iter()",
    cat: "func",
    level: "core",
    edition: "core::iter",
    cpp: "cbegin()/cend(), begin()/end(), std::make_move_iterator",
    short: "3 cách khởi tạo Iterator từ tập hợp tương ứng 3 chế độ Ownership: mượn đọc, mượn sửa, hoặc chiếm quyền sở hữu.",
    explain: "Hiểu đúng 3 hàm này giúp bạn làm chủ toàn bộ Iterator trong Rust: `.iter()` trả `&T`, `.iter_mut()` trả `&mut T`, còn `.into_iter()` trả `T` và tiêu thụ luôn tập hợp gốc (không tốn clone!).",
    syntax: "v.iter()   |   v.iter_mut()   |   v.into_iter()",
    flags: [
      [".iter()", "Cho ra `&T` — tập hợp gốc vẫn nguyên vẹn sau khi duyệt"],
      [".iter_mut()", "Cho ra `&mut T` — sửa trực tiếp phần tử tại chỗ"],
      [".into_iter()", "Cho ra `T` (move) — lấy luôn dữ liệu sở hữu, không tốn clone"]
    ],
    example: "fn main() {\n    let mut v = vec![1, 2, 3];\n    v.iter_mut().for_each(|x| *x += 10);\n    let sum: i32 = v.iter().sum();\n    let owned: Vec<String> = v.into_iter().map(|x| format!(\"#{x}\")).collect();\n    println!(\"sum={sum}, owned={owned:?}\");\n}",
    tip: "Nếu bạn duyệt `Vec<i32>` bằng `.iter()` và muốn lấy giá trị `i32` thay vì `&i32`, chỉ cần nối `.copied()` (hoặc `.cloned()` với kiểu `Clone`)!",
    related: ["iter-map-filter", "iter-fold-collect", "for-in"]
  },
  {
    id: "iter-map-filter",
    cmd: ".map() / .filter() / .filter_map() (Lazy Adapters)",
    cat: "func",
    level: "core",
    edition: "core::iter::Iterator",
    cpp: "std::views::transform, std::views::filter (C++20)",
    short: "Biến đổi và lọc phần tử theo kiểu đánh giá lười (lazy, zero-cost) — không tạo mảng trung gian!",
    explain: "Gọi `.map()` hay `.filter()` không chạy ngay mà chỉ tạo ra một struct iterator nhẹ trên stack. Khi bạn nối `.collect()` hoặc `.sum()`, trình biên dịch LLVM hợp nhất toàn bộ chuỗi thành đúng MỘT vòng lặp máy siêu nhanh (thường tự động SIMD).",
    syntax: "v.iter().filter(|&&x| x > 0).map(|&x| x * 2)",
    flags: [
      [".map(|x| ...)", "Ánh xạ từng phần tử sang giá trị hoặc kiểu dữ liệu mới"],
      [".filter(|x| cond)", "Chỉ giữ lại những phần tử làm điều kiện trả về `true`"],
      [".filter_map(|x| Option)", "Gộp lọc + biến đổi trong 1 bước (cực chuẩn cho `s.parse().ok()`)"]
    ],
    example: "fn main() {\n    let raw = [\"10\", \"err\", \"25\", \"-4\"];\n    let nums: Vec<i32> = raw.iter()\n        .filter_map(|s| s.parse::<i32>().ok())\n        .filter(|&n| n > 0)\n        .map(|n| n * 2)\n        .collect();\n    println!(\"{nums:?}\"); // [20, 50]\n}",
    tip: "Đừng quên: nếu bạn viết `v.iter().map(...)` mà không gọi consumer (`.collect()`, `.for_each()`, `.count()`...), nó sẽ không chạy gì cả (rustc sẽ cảnh báo `unused Map`).",
    related: ["iter-create", "iter-fold-collect", "iter-combine"]
  },
  {
    id: "iter-fold-collect",
    cmd: ".fold() / .collect() / .sum() (Thu thập Iterator)",
    cat: "func",
    level: "core",
    edition: "core::iter::Iterator",
    cpp: "std::accumulate / std::ranges::to<std::vector>() (C++23)",
    short: "Kích hoạt thực thi chuỗi Iterator để gộp thành 1 giá trị (`fold`/`sum`) hoặc gom vào bất kỳ cấu trúc nào (`collect`).",
    explain: "`.collect()` là phép màu của hệ thống kiểu Rust: cùng một hàm `.collect()` có thể gom ra `Vec<T>`, `HashSet<T>`, `HashMap<K, V>`, `String` hoặc thậm chí gom `Iterator<Item = Result<T, E>>` thành `Result<Vec<T>, E>` (dừng ngay ở lỗi đầu tiên)!",
    syntax: "let s = v.iter().fold(0, |acc, &x| acc + x);   let out: Vec<_> = it.collect();",
    flags: [
      [".collect::<Vec<_>>()", "Gom vào `Vec` (hoặc `String`, `HashMap`, `HashSet`, `Result<Vec<_>, _>`)"],
      [".fold(init, |acc, x| ...)", "Gấp gọn chuỗi thành 1 giá trị tích lũy bất kỳ"],
      [".sum() / .product() / .count()", "Tính tổng, tích hoặc đếm số phần tử cực nhanh"]
    ],
    example: "fn main() {\n    let inputs = [\"10\", \"20\", \"30\"];\n    // Gom trực tiếp các Result thành Result<Vec<i32>, _>!\n    let parsed: Result<Vec<i32>, _> = inputs.iter().map(|s| s.parse()).collect();\n    let total = parsed.as_ref().map(|v| v.iter().fold(0, |acc, &x| acc + x));\n    println!(\"parsed={parsed:?}, total={total:?}\");\n}",
    tip: "Mẹo cực đỉnh: `.collect::<Result<Vec<_>, _>>()?` tự động ngắt ngay khi gặp phần tử lỗi đầu tiên và lan truyền lỗi đó bằng `?`!",
    related: ["iter-map-filter", "turbofish", "result"]
  },
  {
    id: "iter-combine",
    cmd: ".enumerate() / .zip() / .flat_map() / .chain()",
    cat: "func",
    level: "mid",
    edition: "core::iter::Iterator",
    cpp: "std::views::enumerate, zip, join (C++23)",
    short: "Bộ ghép nối Iterator nâng cao: đánh chỉ số, ghép đôi hai chuỗi, làm phẳng danh sách lồng nhau và nối chuỗi.",
    explain: "Giúp giải quyết hầu hết bài toán xử lý dữ liệu phức tạp mà không cần chỉ số `i`, `j` thủ công dễ lệch biên.",
    syntax: "a.iter().zip(b.iter())   |   nested.iter().flat_map(|row| row.iter())",
    flags: [
      [".enumerate()", "Biến `T` thành `(usize, T)` (chỉ số bắt đầu từ 0)"],
      [".zip(other)", "Ghép từng cặp `(a_i, b_i)`, tự dừng theo chuỗi ngắn hơn"],
      [".flat_map(|x| ...)", "Biến mỗi phần tử thành 1 iterator rồi làm phẳng thành 1 luồng duy nhất"],
      [".take(n) / .skip(n) / .chain(b)", "Lấy `n` phần tử đầu, bỏ `n` đầu, hoặc nối đuôi iterator `b`"]
    ],
    example: "fn main() {\n    let keys = [\"host\", \"port\"];\n    let vals = [\"localhost\", \"8080\"];\n    let pairs: Vec<_> = keys.into_iter().zip(vals).collect();\n    let flat: Vec<i32> = [[1, 2], [3, 4]].into_iter().flatten().collect();\n    println!(\"pairs={pairs:?} | flat={flat:?}\");\n}",
    tip: "Dùng `.flatten()` rất hay khi có một danh sách `Option<T>` hoặc `Result<T, E>` — nó tự động bỏ hết `None`/`Err` và chỉ giữ các giá trị `Some`/`Ok`!",
    related: ["iter-map-filter", "iter-query", "range-open"]
  },
  {
    id: "iter-query",
    cmd: ".any() / .all() / .find() / .position()",
    cat: "func",
    level: "core",
    edition: "core::iter::Iterator",
    cpp: "std::any_of, std::all_of, std::find_if",
    short: "Kiểm tra điều kiện và tìm kiếm có đoản mạch (dừng ngay khi có kết quả) trên mọi Iterator.",
    explain: "Tất cả đều dừng duyệt ngay lập tức ở phần tử đầu tiên thỏa mãn (hoặc vi phạm), tránh duyệt thừa phần còn lại của tập dữ liệu.",
    syntax: "v.iter().any(|&x| x > 10)   |   v.iter().find(|&&x| x == target)",
    flags: [
      [".any(pred)", "Trả về `true` ngay khi gặp phần tử đầu tiên thỏa mãn"],
      [".all(pred)", "Trả về `false` ngay khi gặp phần tử đầu tiên không thỏa mãn"],
      [".find(pred)", "Trả về `Option<Item>` là phần tử đầu tiên khớp điều kiện"],
      [".position(pred)", "Trả về `Option<usize>` là chỉ số của phần tử đầu tiên khớp"]
    ],
    example: "fn main() {\n    let nums = [4, 9, 15, 22];\n    let has_big = nums.iter().any(|&x| x > 20);\n    let first_odd = nums.iter().find(|&&x| x % 2 == 1);\n    let idx = nums.iter().position(|&x| x == 15);\n    println!(\"big={has_big}, odd={first_odd:?}, idx={idx:?}\");\n}",
    tip: "Kết hợp `.min()`, `.max()`, `.max_by_key(|item| item.score)` để tìm phần tử cực trị sạch sẽ chỉ trong 1 dòng.",
    related: ["iter-combine", "option", "closure"]
  }
];
