#!/usr/bin/env bash
set -euo pipefail
umask 022

SRC_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
ROOT_DIR="$(cd -- "$SRC_DIR/.." && pwd -P)"
BUILD_DIR="$ROOT_DIR/build"
CONFIG_DIR="config"
PORT="${PORT:-8765}"
HOST="${HOST:-127.0.0.1}"

TARGET=""
TARGET_BUILD_DIR=""
PROJECT_NAME=""
ENTRY_HTML=""
FAVICON_FILE=""
ICON_192_FILE=""
BRAND_CONFIG_FILE=""
ASSET_SRC_DIR=""
EXTRA_REQUIRED_FILES=()
EXTRA_JS_FILES=()
LAST_ASSET_COUNT=0

usage() {
    cat <<'EOF'
Cách dùng: ./src/run.sh <tùy chọn>

Các tùy chọn:
  --rust            Kiểm tra, đóng gói Rustfolio vào ./build/rust và khởi chạy HTTP server
  --scripts         Kiểm tra, đóng gói Shellfolio vào ./build/scripts và khởi chạy HTTP server
  --build           Kiểm tra và đóng gói cả 2 dự án (Rustfolio & Shellfolio) vào ./build
  clean, --clean    Xóa toàn bộ thư mục ./build
  help, -h, --help  Hiển thị hướng dẫn này

Biến môi trường (áp dụng cho --rust và --scripts):
  PORT              Cổng máy chủ (1-65535, mặc định: 8765)
  HOST              Địa chỉ lắng nghe (mặc định: 127.0.0.1)

Ví dụ:
  ./src/run.sh --build
  ./src/run.sh --rust
  PORT=9000 ./src/run.sh --scripts
  HOST=0.0.0.0 PORT=8080 ./src/run.sh --rust
  ./src/run.sh clean
EOF
}

error() {
    echo "LỖI: $*" >&2
    exit 1
}

warn() {
    echo "CẢNH BÁO: $*" >&2
}

usage_error() {
    echo "LỖI: $*" >&2
    echo >&2
    usage >&2
    exit 1
}

func() {
    printf '%s\n' "$*" >/dev/null
}

require_python3() {
    if ! command -v python3 >/dev/null 2>&1; then
        error "Cần python3 để chạy máy chủ HTTP cục bộ (cài đặt: sudo apt-get install -y python3)"
    fi
}

func "Environment validation"
validate_port() {
    local port="$1"
    if [[ ! "$port" =~ ^[1-9][0-9]{0,4}$ ]] || (( port < 1 || port > 65535 )); then
        error "Cổng không hợp lệ: '$port' (cần số nguyên từ 1 đến 65535)"
    fi
}

validate_host() {
    local host="$1"
    if [[ -z "$host" || "$host" == -* || "$host" =~ [[:space:]] ]]; then
        error "Địa chỉ host không hợp lệ: '$host'"
    fi
}

func "Target configuration"
configure_target() {
    local target_name="$1"

    TARGET="$target_name"
    TARGET_BUILD_DIR=""
    PROJECT_NAME=""
    ENTRY_HTML=""
    FAVICON_FILE=""
    ICON_192_FILE=""
    BRAND_CONFIG_FILE=""
    ASSET_SRC_DIR=""
    EXTRA_REQUIRED_FILES=()
    EXTRA_JS_FILES=()

    case "$TARGET" in
        rust)
            TARGET_BUILD_DIR="$BUILD_DIR/rust"
            PROJECT_NAME="Rustfolio"
            ENTRY_HTML="$CONFIG_DIR/index.html"
            FAVICON_FILE="$CONFIG_DIR/favicon.svg"
            ICON_192_FILE="$CONFIG_DIR/icon-192.svg"
            BRAND_CONFIG_FILE="$CONFIG_DIR/brand.config.json"
            ASSET_SRC_DIR="assets/rust"
            EXTRA_REQUIRED_FILES=(
                "assets/rust/data/commands-part3.js"
                "assets/rust/img/apple/badge-download-rs.svg"
            )
            EXTRA_JS_FILES=(
                "assets/rust/data/commands-part3.js"
            )
            ;;
        scripts)
            TARGET_BUILD_DIR="$BUILD_DIR/scripts"
            PROJECT_NAME="Shellfolio"
            ENTRY_HTML="$CONFIG_DIR/index-scripts.html"
            FAVICON_FILE="$CONFIG_DIR/favicon-scripts.svg"
            ICON_192_FILE="$CONFIG_DIR/icon-192-scripts.svg"
            BRAND_CONFIG_FILE="$CONFIG_DIR/brand-scripts.config.json"
            ASSET_SRC_DIR="assets/scripts"
            EXTRA_REQUIRED_FILES=(
                "assets/scripts/img/apple/badge-download-sh.svg"
            )
            EXTRA_JS_FILES=()
            ;;
        *)
            error "Dự án không hợp lệ: '$TARGET'"
            ;;
    esac
}

func "Validation and build staging"
clean_build_dir() {
    if [[ -z "$ROOT_DIR" || "$ROOT_DIR" == "/" || "$BUILD_DIR" != "$ROOT_DIR/build" ]]; then
        error "Đường dẫn thư mục build không hợp lệ: $BUILD_DIR"
    fi
    rm -rf "$BUILD_DIR"
}

clean_target_build_dir() {
    if [[ "$TARGET" != "rust" && "$TARGET" != "scripts" ]]; then
        error "Dự án không hợp lệ: '$TARGET'"
    fi
    if [[ -z "$ROOT_DIR" || "$ROOT_DIR" == "/" || "$TARGET_BUILD_DIR" != "$BUILD_DIR/$TARGET" ]]; then
        error "Đường dẫn thư mục build dự án không hợp lệ: $TARGET_BUILD_DIR"
    fi
    rm -rf "$TARGET_BUILD_DIR"
}

clean_project() {
    clean_build_dir
    echo "Đã dọn thư mục $BUILD_DIR"
}

verify_required_files() {
    local rel_path
    local required_files=(
        "$ENTRY_HTML"
        "$FAVICON_FILE"
        "$ICON_192_FILE"
        "$BRAND_CONFIG_FILE"
        "$ASSET_SRC_DIR/css/base.css"
        "$ASSET_SRC_DIR/css/signature.css"
        "$ASSET_SRC_DIR/css/site.css"
        "$ASSET_SRC_DIR/css/v5.css"
        "$ASSET_SRC_DIR/css/phones.css"
        "$ASSET_SRC_DIR/css/archive.css"
        "$ASSET_SRC_DIR/js/studio-textures.js"
        "$ASSET_SRC_DIR/js/signature.js"
        "$ASSET_SRC_DIR/js/site.js"
        "$ASSET_SRC_DIR/js/v5.js"
        "$ASSET_SRC_DIR/js/archive.js"
        "$ASSET_SRC_DIR/data/demo.json"
        "$ASSET_SRC_DIR/data/demo-data.js"
        "$ASSET_SRC_DIR/data/commands-part1.js"
        "$ASSET_SRC_DIR/data/commands-part2.js"
        "$ASSET_SRC_DIR/seq/plate-01.svg"
        "$ASSET_SRC_DIR/seq/plate-03.svg"
        "$ASSET_SRC_DIR/seq/en/garage-home.svg"
    )

    if [[ ${#EXTRA_REQUIRED_FILES[@]} -gt 0 ]]; then
        required_files+=("${EXTRA_REQUIRED_FILES[@]}")
    fi

    [[ -d "$SRC_DIR/$CONFIG_DIR" ]] || error "Thiếu thư mục cấu hình bắt buộc: src/$CONFIG_DIR"
    [[ -d "$SRC_DIR/$ASSET_SRC_DIR" ]] || error "Thiếu thư mục tài nguyên bắt buộc: src/$ASSET_SRC_DIR"

    for rel_path in "${required_files[@]}"; do
        [[ -f "$SRC_DIR/$rel_path" ]] || error "Thiếu tệp bắt buộc: src/$rel_path"
    done
}

verify_js_syntax() {
    local js_file
    local js_files=(
        "$ASSET_SRC_DIR/js/studio-textures.js"
        "$ASSET_SRC_DIR/js/signature.js"
        "$ASSET_SRC_DIR/js/site.js"
        "$ASSET_SRC_DIR/js/v5.js"
        "$ASSET_SRC_DIR/js/archive.js"
        "$ASSET_SRC_DIR/data/demo-data.js"
        "$ASSET_SRC_DIR/data/commands-part1.js"
        "$ASSET_SRC_DIR/data/commands-part2.js"
    )

    if [[ ${#EXTRA_JS_FILES[@]} -gt 0 ]]; then
        js_files+=("${EXTRA_JS_FILES[@]}")
    fi

    if ! command -v node >/dev/null 2>&1; then
        warn "Không tìm thấy node, bỏ qua kiểm tra cú pháp JS"
        return 0
    fi

    for js_file in "${js_files[@]}"; do
        node --check "$SRC_DIR/$js_file"
    done
    echo "    Kiểm tra cú pháp JS thành công (${#js_files[@]} tệp, node --check)"
}

verify_json_files() {
    local demo_json="$ASSET_SRC_DIR/data/demo.json"

    if ! command -v python3 >/dev/null 2>&1; then
        warn "Không tìm thấy python3, bỏ qua kiểm tra JSON"
        return 0
    fi

    python3 -m json.tool "$SRC_DIR/$demo_json" >/dev/null
    python3 -m json.tool "$SRC_DIR/$BRAND_CONFIG_FILE" >/dev/null
    echo "    Kiểm tra JSON thành công (src/$demo_json & src/$BRAND_CONFIG_FILE)"
}

verify_target() {
    verify_required_files
    verify_js_syntax
    verify_json_files
}

stage_target() {
    local asset_count

    clean_target_build_dir
    mkdir -p "$TARGET_BUILD_DIR"

    cp -- "$SRC_DIR/$ENTRY_HTML" "$TARGET_BUILD_DIR/index.html"
    cp -- "$SRC_DIR/$FAVICON_FILE" "$TARGET_BUILD_DIR/favicon.svg"
    cp -- "$SRC_DIR/$ICON_192_FILE" "$TARGET_BUILD_DIR/icon-192.svg"
    cp -R -- "$SRC_DIR/$ASSET_SRC_DIR" "$TARGET_BUILD_DIR/assets"

    asset_count="$(find "$TARGET_BUILD_DIR" -type f | wc -l | tr -d ' ')"
    LAST_ASSET_COUNT="$asset_count"
    echo "    Đã đóng gói $asset_count tệp vào $TARGET_BUILD_DIR ($PROJECT_NAME)"
}

func "Local HTTP server"
serve_target() {
    echo "==> [3/3] Khởi chạy máy chủ web $PROJECT_NAME..."
    echo "    Thư mục: $TARGET_BUILD_DIR"
    echo "    URL: http://$HOST:$PORT/"
    echo "    Nhấn Ctrl+C để dừng."

    exec python3 - "$TARGET_BUILD_DIR" "$HOST" "$PORT" <<'PY'
import functools
import http.server
import mimetypes
import sys

directory, host, port = sys.argv[1], sys.argv[2], int(sys.argv[3])
mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("application/json", ".json")

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

handler = functools.partial(QuietHandler, directory=directory)
http.server.ThreadingHTTPServer.allow_reuse_address = True
with http.server.ThreadingHTTPServer((host, port), handler) as httpd:
    httpd.serve_forever()
PY
}

func "[MAIN] Main workflow"
build_all() {
    local rust_count scripts_count

    configure_target "rust"
    echo "==> [1/3] Kiểm tra cấu trúc tệp dự án $PROJECT_NAME..."
    verify_target

    configure_target "scripts"
    echo "==> [2/3] Kiểm tra cấu trúc tệp dự án $PROJECT_NAME..."
    verify_target

    echo "==> [3/3] Đóng gói cả 2 dự án vào ./build..."
    clean_build_dir
    mkdir -p "$BUILD_DIR"

    configure_target "rust"
    stage_target
    rust_count="$LAST_ASSET_COUNT"

    configure_target "scripts"
    stage_target
    scripts_count="$LAST_ASSET_COUNT"

    echo "==> Hoàn tất đóng gói cả 2 dự án:"
    echo "    - Rustfolio  : $BUILD_DIR/rust ($rust_count tệp)"
    echo "    - Shellfolio : $BUILD_DIR/scripts ($scripts_count tệp)"
}

run_target() {
    local target_name="$1"

    validate_port "$PORT"
    validate_host "$HOST"
    require_python3

    configure_target "$target_name"
    echo "==> [1/3] Kiểm tra cấu trúc tệp dự án $PROJECT_NAME..."
    verify_target

    echo "==> [2/3] Đóng gói bản sản xuất $PROJECT_NAME vào ./build/$TARGET..."
    stage_target

    serve_target
}

main() {
    if [[ $# -eq 0 ]]; then
        usage_error "Cần truyền đúng 1 tùy chọn (--rust, --scripts, --build, clean hoặc help)"
    fi

    if [[ $# -gt 1 ]]; then
        usage_error "Chỉ chấp nhận đúng 1 tham số (nhận được $# tham số)"
    fi

    case "$1" in
        --rust)
            run_target "rust"
            ;;
        --scripts)
            run_target "scripts"
            ;;
        --build)
            build_all
            ;;
        clean|--clean)
            clean_project
            ;;
        help|-h|--help)
            usage
            ;;
        *)
            usage_error "Tùy chọn không hợp lệ: '$1'"
            ;;
    esac
}

main "$@"
