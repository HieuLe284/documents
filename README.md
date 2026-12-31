# Rustfolio — Toàn tập 150 lệnh & cú pháp Rust (Kèm đối chiếu C++)

Trang web tra cứu chuyên sâu toàn bộ các lệnh, cú pháp, kiểu dữ liệu, thư viện chuẩn, Macro, `rustc` và `cargo` của ngôn ngữ **Rust** (tích hợp trọn vẹn 13 chương trong ` rust.md` kèm đối chiếu C++17/20/23 và mở rộng thực chiến), thiết kế giao diện theo phong cách luxury editorial của skill `collector-showcase-web`.

## Nội dung cốt lõi

- **150 mục tra cứu chi tiết chia thành 13 chương** (100% nội dung ` rust.md` + 22 lệnh thư viện chuẩn & Cargo/Rustup thực chiến):
  1. Biến, Hằng số & Ép kiểu (`let`, `let mut`, `let x: T`, Shadowing, `const`, `static`, `static mut`, `type`, `as`, `From/Into`, `TryFrom/TryInto`, giải cấu trúc `_`/`..`)
  2. Kiểu dữ liệu cơ bản & Tổng hợp (`i8..i128`, `u8..u128`, `isize/usize`, `f32/f64`, `bool`, `char`, `()`, `!`, Tuple, `[T; N]`, `&[T]`, `&str`, `String`)
  3. Toán tử & Khoảng giá trị (`+ - * / %` kèm `checked_*`/`saturating_*`/`wrapping_*`, `+=`, so sánh, logic, thao tác bit `!`, `a..b`, `a..=b`, `a..`, Turbofish `::<T>`)
  4. Quyền sở hữu, Mượn & Vòng đời (`Move`, `Copy`, `.clone()`, `&T`, `&mut T`, `*r`, `drop()`, `'a`, `'static`, `ref/ref mut`, `std::mem::{swap, take, replace}`)
  5. Điều khiển luồng (`if/else`, `match`, `if let`, `let ... else`, `loop`, `while`, `while let`, `for ... in`, `break`, `continue`, `'label:`, `return`)
  6. Hàm, Closure & Iterator (`fn`, `const fn`, `|args|`, `move ||`, `fn(T) -> R`, `Fn/FnMut/FnOnce`, `.iter()/.iter_mut()/.into_iter()`, `.map()/.filter()`, `.fold()/.collect()`, `.enumerate()/.zip()/.flat_map()`, `.any()/.all()/.find()`)
  7. Struct, Enum, Impl, Trait & Generics (`struct`, Tuple/Unit Struct, `enum`, `impl`, `self/&self/&mut self/Self`, `trait`, `impl Trait for Type`, `<T>`, `where`, `impl Trait`, `dyn Trait`, `Drop`, `type Item;`, `Default/Display/Debug/Eq/Hash`)
  8. Xử lý lỗi (`Option<T>`, `Result<T, E>`, `?`, `.unwrap()/.expect()`, `.unwrap_or*()`, `.map()/.and_then()`, `panic!`, `.ok_or()/.map_err()`)
  9. Collections & Con trỏ thông minh (`Vec<T>`, `VecDeque<T>`, `HashMap<K, V>`, `BTreeMap<K, V>`, `HashSet/BTreeSet`, `BinaryHeap<T>`, `Box<T>`, `Rc<T>`, `Arc<T>`, `Weak<T>`, `Cell/RefCell`, `Cow<'a, T>`)
  10. Đồng thời & Bất đồng bộ (`thread::spawn`, `thread::scope`, `Mutex<T>`, `RwLock<T>`, `mpsc::channel`, `Atomic* + Ordering`, `Send/Sync`, `async fn`, `.await`, `OnceLock/LazyLock`)
  11. Module, Crate & I/O hệ thống (`mod`, `use`, `pub/pub(crate)/pub(super)`, `crate::/super::/self::`, `pub use`, `std::fs`, `std::io`, `Path/PathBuf`, `std::env`)
  12. Macro, Thuộc tính, Unsafe & FFI (`println!`, `eprintln!`, `format!`, `dbg!`, `assert*!`, `todo!/unreachable!`, `matches!`, `macro_rules!`, `#[derive]`, `#[test]`, `#[cfg]`, `#[allow/warn/deny]`, `unsafe/*const/*mut`, `extern "C"/#[no_mangle]`)
  13. Biên dịch & Quản lý dự án (`rustc`, `cargo new/init`, `cargo check`, `cargo build`, `cargo build --release`, `cargo run`, `cargo test`, `cargo add/remove`, `cargo fmt`, `cargo clippy`, `cargo doc --open`, `cargo clean`, `cargo tree/update`, `cargo bench/install`, `rustup`)
- **Tìm kiếm tiếng Việt không dấu tức thì** (phím tắt `/`), tìm được cả theo tên C++ tương đương (`std::vector`, `std::optional`, `std::expected`...), nút bật/tắt chip **C++ Đối chiếu**, lọc theo mức độ và `⚠ Lệnh cần cẩn trọng`.
- **6 mẫu tệp `.rs` chuẩn production** có thể copy hoặc tải trực tiếp về máy.
- **Xuất bảng tra cứu offline** `rustfolio-cheatsheet.md` chứa toàn bộ 150 lệnh Rust kèm bảng đối chiếu C++.
- **Trọn bộ giao diện `collector-showcase-web`**: WebGL2 720vh Scroll Hero, Live Demo 3 cột tương tác, Tour 3 bước dính màn hình (`330vh`), sách lật trang 3D `#stories` trên nền giấy `#efe8da`, Đấu trường Spec Battle 15 trụ cột + Poster PNG `1080×1350`, Slideshow 6 sắc thái studio, Face ID Dynamic Island + nút mắt ẩn bí mật.

## Cách chạy trên Ubuntu

Không cần cài đặt framework hay `npm`. Một script `src/run.sh` duy nhất quản lý cả hai dự án web (`src/assets/rust` — **Rustfolio** và `src/assets/scripts` — **Shellfolio** cùng các tệp cấu hình/HTML trong `src/config`):

1. **Chạy cả 2 web qua Tailscale (khuyên dùng cho máy ở nhà & điện thoại):**
   ```bash
   chmod +x src/run.sh
   ./src/run.sh --tailscale
   ```
   Cấu hình IP trong `src/config/tailscale.conf` (`100.109.199.118`, chỉ cho phép máy hiện tại, máy ở nhà `100.74.85.115` và điện thoại `100.125.87.1`):
   - Trang chọn 2 web: `http://100.109.199.118:8765/`
   - Web Rust (Rustfolio): `http://100.109.199.118:8765/rust/`
   - Web Scripts (Shellfolio): `http://100.109.199.118:8765/scripts/`

2. **Build cả 2 dự án vào `./build` (`./build/index.html`, `./build/rust` và `./build/scripts`):**
   ```bash
   ./src/run.sh --build
   ```

3. **Chạy riêng từng web (tự động lắng nghe trên IP Tailscale nếu đang bật, hoặc dự phòng `127.0.0.1`):**
   ```bash
   ./src/run.sh --rust
   ./src/run.sh --scripts
   ```

4. **Dọn thư mục `./build` sau khi kiểm tra:**
   ```bash
   ./src/run.sh clean
   ```

### Chạy nền 24/7 qua Tailscale (tùy chọn)

- Nếu Ubuntu đang bật UFW, chỉ mở cổng `8765` trên card `tailscale0` cho đúng máy ở nhà và điện thoại:
  ```bash
  sudo ufw allow in on tailscale0 from 100.74.85.115 to 100.109.199.118 port 8765 proto tcp
  sudo ufw allow in on tailscale0 from 100.125.87.1 to 100.109.199.118 port 8765 proto tcp
  ```
- Để web tự chạy ngầm kể cả khi đóng Terminal, dùng mẫu `src/config/documents-web.service`:
  ```bash
  mkdir -p ~/.config/systemd/user
  cp src/config/documents-web.service ~/.config/systemd/user/
  systemctl --user daemon-reload
  systemctl --user enable --now documents-web.service
  ```
