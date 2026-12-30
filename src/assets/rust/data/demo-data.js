/* Inline mirror of assets/data/demo.json so index.html works seamlessly via both ./run.sh AND direct file:// open */
window.RUSTFOLIO_DEMO_DATA = {
  "config": {
    "brandName": "Rustfolio",
    "wordmark": "RUSTFOLIO",
    "handle": "@rustfolio.rs",
    "imageDir": "assets/img/items/",
    "imageMode": "svg",
    "demoQuery": "cargo",
    "demoTargetKey": "item-09-yellow",
    "defaultDuel": ["item-03-yellow", "item-04-crimson"],
    "criteria": [
      { "key": "safety",   "label": "An toàn",      "unit": "/100", "lowerWins": false },
      { "key": "perf",     "label": "Hiệu năng",    "unit": "/100", "lowerWins": false },
      { "key": "overhead", "label": "Chi phí RT",   "unit": "ns",   "lowerWins": true,  "decimals": 1 },
      { "key": "express",  "label": "Độ cô đọng",   "unit": "/100", "lowerWins": false },
      { "key": "mem",      "label": "Khung Stack",  "unit": "B",    "lowerWins": true },
      { "key": "curve",    "label": "Độ khó học",   "unit": "/10",  "lowerWins": true,  "decimals": 1 },
      { "key": "ops",      "label": "Tổ hợp chuẩn", "unit": "hàm",  "lowerWins": false, "specialZeroLabel": "Compile-Time" },
      { "key": "lines",    "label": "Cú pháp gọn",  "unit": "dòng", "lowerWins": true }
    ],
    "specTiles": [
      { "key": "safety",   "label": "An toàn",      "unit": "/100", "icon": "bolt" },
      { "key": "perf",     "label": "Hiệu năng",    "unit": "/100", "icon": "torque" },
      { "key": "overhead", "label": "Chi phí RT",   "unit": "ns",   "icon": "stopwatch", "decimals": 1 },
      { "key": "express",  "label": "Độ cô đọng",   "unit": "/100", "icon": "speed" },
      { "key": "ops",      "label": "Tổ hợp chuẩn", "unit": "hàm",  "icon": "gauge",     "specialZeroLabel": "Compile-Time" },
      { "key": "arch",     "label": "Mô hình",      "unit": "",     "icon": "engine" },
      { "key": "ctrl",     "label": "Kiểm tra",     "unit": "",     "icon": "gear" },
      { "key": "mem",      "label": "Khung Stack",  "unit": "B",    "icon": "weight" },
      { "key": "lines",    "label": "Cú pháp gọn",  "unit": "dòng", "icon": "seal" }
    ],
    "brandColors": {
      "rust foundation": "#dcc590",
      "std alloc": "#c5c8ce",
      "zero-cost": "#e8b838",
      "pattern engine": "#e04850",
      "error model": "#db4248",
      "borrow checker": "#44b371",
      "future core": "#578cff",
      "null-free std": "#c5c8ce",
      "crate engine": "#e8b838",
      "raw systems": "#c9a961",
      "sync primitives": "#d13f47",
      "std collections": "#4f84ff",
      "polymorphism": "#d2d5da",
      "ast meta": "#c9a961",
      "llvm compiler": "#e3b544"
    }
  },
  "battle": [
    "item-01-ivory", "item-02-satin", "item-03-yellow", "item-04-crimson", "item-05-red",
    "item-06-green", "item-07-blue", "item-08-silver", "item-09-yellow", "item-10-black",
    "item-11-ruby", "item-12-sapphire", "item-13-chrome", "item-14-gunmetal", "item-15-gold"
  ],
  "demoRows": [
    { "id": "item-01-ivory-2015",  "k": "item-01-ivory",  "b": "Rust Foundation", "m": "Ownership",    "sn": ["Ownership", "Move"], "y": 2015, "r": [2015, 2026], "o": "CORE",  "pl": "Rust Core · RAII Không GC",          "cat": "Quyền sở hữu",    "arch": "Affine Types",  "ctrl": "Compile-Time", "paint": "#d9d2c0", "tags": ["Zero-Cost", "Không GC", "RAII"],          "safety": 100, "perf": 100, "overhead": 0.0, "express": 90, "mem": 0,  "curve": 7.5, "ops": 0,  "lines": 1 },
    { "id": "item-04-crimson-2015","k": "item-04-crimson","b": "Pattern Engine",  "m": "match",        "sn": ["match", "Exhaustive"],"y": 2015, "r": [2015, 2026], "o": "CORE",  "pl": "Rust Core · Khớp mẫu toàn diện",      "cat": "Điều khiển",      "arch": "Jump Table",    "ctrl": "Exhaustive",   "paint": "#b8141a", "tags": ["Khớp mẫu", "Guard", "Không sót nhánh"],   "safety": 100, "perf": 97,  "overhead": 0.4, "express": 92, "mem": 16, "curve": 3.2, "ops": 12, "lines": 3 },
    { "id": "item-09-yellow-2014", "k": "item-09-yellow", "b": "Crate Engine",    "m": "cargo",        "sn": ["cargo", "CLI"],      "y": 2014, "r": [2014, 2026], "o": "TOOL",  "pl": "Rust Toolchain · Build/Test/Fmt",     "cat": "Quản lý dự án",   "arch": "Cargo.toml",    "ctrl": "Workspace",    "paint": "#d7a205", "tags": ["crates.io", "clippy", "fmt & test"],     "safety": 96,  "perf": 94,  "overhead": 1.2, "express": 98, "mem": 32, "curve": 2.0, "ops": 42, "lines": 1 },
    { "id": "item-03-yellow-2015", "k": "item-03-yellow", "b": "Zero-Cost",       "m": "Iterator",     "sn": ["Iterator", "Lazy"],  "y": 2015, "r": [2015, 2026], "o": "STD",   "pl": "core::iter::Iterator · SIMD Ready",   "cat": "Vòng lặp & Hàm",  "arch": "Lazy Adapter",  "ctrl": "Static Inline","paint": "#d7a205", "tags": ["Zero-Cost", "map/filter", "SIMD"],       "safety": 98,  "perf": 99,  "overhead": 0.2, "express": 96, "mem": 24, "curve": 5.4, "ops": 75, "lines": 1 },
    { "id": "item-07-blue-2019",   "k": "item-07-blue",   "b": "Future Core",     "m": "async/.await", "sn": ["async", ".await"],   "y": 2019, "r": [2019, 2026], "o": "ASYNC", "pl": "core::future::Future · Tokio Ready",  "cat": "Bất đồng bộ",     "arch": "State Machine", "ctrl": "Poll / Pin",   "paint": "#1240c4", "tags": ["Non-Blocking", "Zero-Alloc", "I/O"],      "safety": 95,  "perf": 96,  "overhead": 2.4, "express": 88, "mem": 64, "curve": 7.8, "ops": 28, "lines": 2 }
  ],
  "items": [
    { "id": "item-01-ivory-2015",    "k": "item-01-ivory",    "b": "Rust Foundation", "m": "Ownership",      "sn": ["Ownership", "Move"],   "y": 2015, "r": [2015, 2026], "o": "CORE",  "pl": "Rust Core · RAII Không GC",           "cat": "Quyền sở hữu",   "arch": "Affine Types",  "ctrl": "Compile-Time", "paint": "#d9d2c0", "tags": ["Zero-Cost", "RAII", "Move"],            "safety": 100, "perf": 100, "overhead": 0.0, "express": 90, "mem": 0,  "curve": 7.5, "ops": 0,  "lines": 1 },
    { "id": "item-02-satin-2015",    "k": "item-02-satin",    "b": "Std Alloc",       "m": "Vec<T>",         "sn": ["Vec<T>", "Heap"],      "y": 2015, "r": [2015, 2026], "o": "STD",   "pl": "alloc::vec::Vec · std::vector",       "cat": "Collections",    "arch": "Ptr+Len+Cap",   "ctrl": "Bounds Check", "paint": "#a9abae", "tags": ["Heap", "Liên tiếp", "vec![]"],          "safety": 96,  "perf": 95,  "overhead": 1.1, "express": 95, "mem": 24, "curve": 2.5, "ops": 68, "lines": 1 },
    { "id": "item-03-yellow-2015",   "k": "item-03-yellow",   "b": "Zero-Cost",       "m": "Iterator",       "sn": ["Iterator", "Lazy"],    "y": 2015, "r": [2015, 2026], "o": "STD",   "pl": "core::iter::Iterator · SIMD Ready",   "cat": "Hàm & Iterator", "arch": "Lazy Adapter",  "ctrl": "Static Inline","paint": "#d7a205", "tags": ["Zero-Cost", "map/filter", "SIMD"],      "safety": 98,  "perf": 99,  "overhead": 0.2, "express": 96, "mem": 24, "curve": 5.4, "ops": 75, "lines": 1 },
    { "id": "item-04-crimson-2015",  "k": "item-04-crimson",  "b": "Pattern Engine",  "m": "match",          "sn": ["match", "Exhaustive"], "y": 2015, "r": [2015, 2026], "o": "CORE",  "pl": "Rust Core · Khớp mẫu toàn diện",      "cat": "Điều khiển",     "arch": "Jump Table",    "ctrl": "Exhaustive",   "paint": "#b8141a", "tags": ["Khớp mẫu", "Guard", "Biểu thức"],       "safety": 100, "perf": 97,  "overhead": 0.4, "express": 92, "mem": 16, "curve": 3.2, "ops": 12, "lines": 3 },
    { "id": "item-05-red-2015",      "k": "item-05-red",      "b": "Error Model",     "m": "Result<T, E>",   "sn": ["Result", "Op ?"],      "y": 2015, "r": [2015, 2026], "o": "STD",   "pl": "core::result::Result · std::expected","cat": "Xử lý lỗi",      "arch": "Tagged Enum",   "ctrl": "Must Use",     "paint": "#b5161a", "tags": ["Không Exception", "Toán tử ?", "From"], "safety": 99,  "perf": 98,  "overhead": 0.3, "express": 94, "mem": 16, "curve": 4.2, "ops": 45, "lines": 1 },
    { "id": "item-06-green-2015",    "k": "item-06-green",    "b": "Borrow Checker",  "m": "&mut Borrow",    "sn": ["&mut", "Borrow"],      "y": 2015, "r": [2015, 2026], "o": "CORE",  "pl": "Rust Core · Aliasing XOR Mutability", "cat": "Quyền sở hữu",   "arch": "Non-Lexical",   "ctrl": "Compile-Time", "paint": "#1f6b3f", "tags": ["Độc quyền", "Không Data Race", "0ns"],  "safety": 100, "perf": 100, "overhead": 0.0, "express": 86, "mem": 8,  "curve": 7.8, "ops": 0,  "lines": 1 },
    { "id": "item-07-blue-2019",     "k": "item-07-blue",     "b": "Future Core",     "m": "async/.await",   "sn": ["async", ".await"],     "y": 2019, "r": [2019, 2026], "o": "ASYNC", "pl": "core::future::Future · Tokio Ready",  "cat": "Bất đồng bộ",    "arch": "State Machine", "ctrl": "Poll / Pin",   "paint": "#1240c4", "tags": ["Non-Blocking", "C++20 co_await", "I/O"],"safety": 95,  "perf": 96,  "overhead": 2.4, "express": 88, "mem": 64, "curve": 7.8, "ops": 28, "lines": 2 },
    { "id": "item-08-silver-2015",   "k": "item-08-silver",   "b": "Null-Free Std",   "m": "Option<T>",      "sn": ["Option", "Some/None"], "y": 2015, "r": [2015, 2026], "o": "STD",   "pl": "core::option::Option · Niche Opt",    "cat": "Xử lý lỗi",      "arch": "Null-Ptr Opt",  "ctrl": "Exhaustive",   "paint": "#a7a9ad", "tags": ["Không Null", "Niche 0B", "std::optional"],"safety": 100,"perf": 99,  "overhead": 0.1, "express": 95, "mem": 8,  "curve": 2.4, "ops": 48, "lines": 1 },
    { "id": "item-09-yellow-2014",   "k": "item-09-yellow",   "b": "Crate Engine",    "m": "cargo",          "sn": ["cargo", "CLI"],        "y": 2014, "r": [2014, 2026], "o": "TOOL",  "pl": "Rust Toolchain · Build/Test/Fmt",     "cat": "Quản lý dự án",  "arch": "Cargo.toml",    "ctrl": "Workspace",    "paint": "#d7a205", "tags": ["crates.io", "clippy", "fmt & test"],    "safety": 96,  "perf": 94,  "overhead": 1.2, "express": 98, "mem": 32, "curve": 2.0, "ops": 42, "lines": 1 },
    { "id": "item-10-black-2015",    "k": "item-10-black",    "b": "Raw Systems",     "m": "unsafe / FFI",   "sn": ["unsafe", "FFI"],       "y": 2015, "r": [2015, 2026], "o": "CORE",  "pl": "Rust Core · extern \"C\" & Raw Ptr",  "cat": "Hệ thống thấp",  "arch": "Raw Pointers",  "ctrl": "Manual Audit", "paint": "#3c3c3c", "tags": ["C/C++ ABI", "*const/*mut", "Kernel"],   "safety": 45,  "perf": 100, "overhead": 0.0, "express": 78, "mem": 8,  "curve": 9.2, "ops": 0,  "lines": 2 },
    { "id": "item-11-ruby-2015",     "k": "item-11-ruby",     "b": "Sync Primitives", "m": "Arc<Mutex<T>>",  "sn": ["Arc", "Mutex"],        "y": 2015, "r": [2015, 2026], "o": "STD",   "pl": "std::sync · Lock Bọc Dữ Liệu",        "cat": "Đồng thời",      "arch": "Atomic + Lock", "ctrl": "Send + Sync",  "paint": "#a8141c", "tags": ["Đa luồng", "RAII Guard", "Không Race"], "safety": 99,  "perf": 86,  "overhead": 14.5,"express": 84, "mem": 48, "curve": 6.2, "ops": 24, "lines": 2 },
    { "id": "item-12-sapphire-2015", "k": "item-12-sapphire", "b": "Std Collections", "m": "HashMap<K, V>",  "sn": ["HashMap", "Entry"],    "y": 2015, "r": [2015, 2026], "o": "STD",   "pl": "std::collections · SwissTable",       "cat": "Collections",    "arch": "SwissTable",    "ctrl": "SipHash 1-3",  "paint": "#1c4fd6", "tags": ["O(1)", "Entry API", "Chống HashDoS"],   "safety": 97,  "perf": 92,  "overhead": 8.2, "express": 91, "mem": 48, "curve": 3.4, "ops": 52, "lines": 2 },
    { "id": "item-13-chrome-2015",   "k": "item-13-chrome",   "b": "Polymorphism",    "m": "trait / impl",   "sn": ["trait", "impl"],       "y": 2015, "r": [2015, 2026], "o": "CORE",  "pl": "Rust Core · Monomorphization",        "cat": "Kiểu & Trait",   "arch": "Static & dyn",  "ctrl": "Coherence",    "paint": "#b8bcc2", "tags": ["Zero-Cost", "C++20 concept", "Generic"],"safety": 99,  "perf": 99,  "overhead": 0.0, "express": 93, "mem": 16, "curve": 6.4, "ops": 36, "lines": 3 },
    { "id": "item-14-gunmetal-2015", "k": "item-14-gunmetal", "b": "AST Meta",        "m": "macro_rules!",   "sn": ["macro_rules!", "AST"], "y": 2015, "r": [2015, 2026], "o": "CORE",  "pl": "Rust Core · Hygienic AST Macros",     "cat": "Macro & Attr",   "arch": "TokenTree AST", "ctrl": "Hygienic",     "paint": "#4d5056", "tags": ["#[derive]", "println!", "An toàn AST"], "safety": 94,  "perf": 100, "overhead": 0.0, "express": 89, "mem": 0,  "curve": 8.1, "ops": 18, "lines": 4 },
    { "id": "item-15-gold-2010",     "k": "item-15-gold",     "b": "LLVM Compiler",   "m": "rustc",          "sn": ["rustc", "LLVM"],       "y": 2010, "r": [2010, 2026], "o": "TOOL",  "pl": "Rust Compiler · MIR + LLVM -O3",      "cat": "Biên dịch",      "arch": "MIR -> LLVM",   "ctrl": "Borrow Check", "paint": "#cfa028", "tags": ["Native Binary", "Cross-Compile", "LTO"],"safety": 100, "perf": 100, "overhead": 0.0, "express": 85, "mem": 0,  "curve": 4.0, "ops": 0,  "lines": 1 }
  ]
};
