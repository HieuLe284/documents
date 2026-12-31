#!/usr/bin/env bash
set -euo pipefail
umask 022

SRC_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
ROOT_DIR="$(cd -- "$SRC_DIR/.." && pwd -P)"
BUILD_DIR="$ROOT_DIR/build"
CONFIG_DIR="config"
TAILSCALE_CONF="$SRC_DIR/$CONFIG_DIR/tailscale.conf"
PORTAL_HTML="$CONFIG_DIR/index-portal.html"

TAILSCALE_HOST="100.109.199.118"
TAILSCALE_PORT="8765"
TAILSCALE_ALLOWED_IPS="127.0.0.1,::1,100.109.199.118,100.74.85.115,100.125.87.1"

ENV_HOST="${HOST:-}"
ENV_PORT="${PORT:-}"
ENV_ALLOWED_IPS_SET=0
ENV_ALLOWED_IPS=""
if [[ ${ALLOWED_IPS+x} ]]; then
    ENV_ALLOWED_IPS_SET=1
    ENV_ALLOWED_IPS="$ALLOWED_IPS"
fi

HOST=""
PORT=""
ALLOWED_IPS=""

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
  --tailscale       Đóng gói cổng Hub + cả 2 dự án vào ./build và mở server trên IP Tailscale
  --build           Kiểm tra và đóng gói cổng Hub + cả 2 dự án vào ./build (không chạy server)
  clean, --clean    Xóa toàn bộ thư mục ./build
  help, -h, --help  Hiển thị hướng dẫn này

Cấu hình mặc định:
  Tệp src/config/tailscale.conf định nghĩa TAILSCALE_HOST, TAILSCALE_PORT và TAILSCALE_ALLOWED_IPS.
  Với --rust / --scripts: tự động dùng IP Tailscale nếu đang hoạt động, ngược lại dự phòng 127.0.0.1.
  Với --tailscale: yêu cầu IP Tailscale đang hoạt động (trừ khi ghi đè bằng biến HOST).

Biến môi trường ghi đè (ưu tiên cao hơn src/config/tailscale.conf):
  HOST              Địa chỉ lắng nghe (mặc định theo tailscale.conf)
  PORT              Cổng máy chủ (1-65535, mặc định: 8765)
  ALLOWED_IPS       Danh sách IP được phép truy cập, phân tách bởi dấu phẩy (rỗng = cho phép tất cả)

Ví dụ:
  ./src/run.sh --tailscale
  ./src/run.sh --build
  ./src/run.sh --rust
  PORT=9000 ./src/run.sh --scripts
  HOST=127.0.0.1 ./src/run.sh --tailscale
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

func "Tailscale configuration and environment validation"
trim_ws() {
    local text="$1"
    text="${text#"${text%%[![:space:]]*}"}"
    text="${text%"${text##*[![:space:]]}"}"
    printf '%s\n' "$text"
}

strip_quotes() {
    local text="$1"
    if [[ ${#text} -ge 2 ]]; then
        if [[ "${text:0:1}" == '"' && "${text: -1}" == '"' ]]; then
            text="${text:1:${#text}-2}"
        elif [[ "${text:0:1}" == "'" && "${text: -1}" == "'" ]]; then
            text="${text:1:${#text}-2}"
        fi
    fi
    printf '%s\n' "$text"
}

load_tailscale_config() {
    local key="" value=""

    if [[ -f "$TAILSCALE_CONF" ]]; then
        while IFS='=' read -r key value || [[ -n "$key" || -n "$value" ]]; do
            key="${key%$'\r'}"
            value="${value%$'\r'}"
            key="$(trim_ws "$key")"
            if [[ -z "$key" || "$key" == \#* ]]; then
                continue
            fi
            value="$(trim_ws "$value")"
            value="$(strip_quotes "$value")"
            case "$key" in
                TAILSCALE_HOST) TAILSCALE_HOST="$value" ;;
                TAILSCALE_PORT) TAILSCALE_PORT="$value" ;;
                TAILSCALE_ALLOWED_IPS) TAILSCALE_ALLOWED_IPS="$value" ;;
                *) warn "Bỏ qua khóa không hỗ trợ trong src/$CONFIG_DIR/tailscale.conf: '$key'" ;;
            esac
        done < "$TAILSCALE_CONF"
    fi

    if [[ -n "$ENV_PORT" ]]; then
        PORT="$ENV_PORT"
    else
        PORT="$TAILSCALE_PORT"
    fi

    if [[ "$ENV_ALLOWED_IPS_SET" -eq 1 ]]; then
        ALLOWED_IPS="$ENV_ALLOWED_IPS"
    else
        ALLOWED_IPS="$TAILSCALE_ALLOWED_IPS"
    fi
}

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

validate_allowed_ips() {
    local raw="$1"
    local cleaned="${raw//[[:space:]]/}"
    local item
    local -a parts=() normalized=()

    if [[ -z "$cleaned" ]]; then
        ALLOWED_IPS=""
        return 0
    fi

    if [[ ! "$cleaned" =~ ^[0-9a-fA-F.:,]+$ ]]; then
        error "Danh sách ALLOWED_IPS không hợp lệ: '$raw'"
    fi

    IFS=',' read -r -a parts <<< "$cleaned"
    if [[ ${#parts[@]} -gt 0 ]]; then
        for item in "${parts[@]}"; do
            [[ -n "$item" ]] || continue
            normalized+=("$item")
        done
    fi

    if [[ ${#normalized[@]} -eq 0 ]]; then
        error "Danh sách ALLOWED_IPS không hợp lệ: '$raw'"
    fi

    ALLOWED_IPS=""
    for item in "${normalized[@]}"; do
        if [[ -n "$ALLOWED_IPS" ]]; then
            ALLOWED_IPS+=",$item"
        else
            ALLOWED_IPS="$item"
        fi
    done
}

is_local_ip_available() {
    local ip="$1"
    local addrs=""

    if command -v ip >/dev/null 2>&1; then
        if [[ "$ip" == *:* ]]; then
            addrs="$(ip -6 -o addr show 2>/dev/null || true)"
        else
            addrs="$(ip -4 -o addr show 2>/dev/null || true)"
        fi
        [[ "$addrs" == *" $ip/"* ]]
        return
    fi

    if command -v tailscale >/dev/null 2>&1; then
        addrs="$(tailscale ip -4 2>/dev/null || true)"
        printf '%s\n' "$addrs" | grep -Fx -- "$ip" >/dev/null
        return
    fi

    return 0
}

resolve_bind_host() {
    local strict="$1"

    if [[ -n "$ENV_HOST" ]]; then
        HOST="$ENV_HOST"
        return 0
    fi

    validate_host "$TAILSCALE_HOST"

    if [[ "$strict" -eq 1 ]]; then
        if ! is_local_ip_available "$TAILSCALE_HOST"; then
            error "IP Tailscale $TAILSCALE_HOST chưa hoạt động trên máy hiện tại (kiểm tra 'tailscale status', chạy 'sudo tailscale up', hoặc cập nhật src/$CONFIG_DIR/tailscale.conf)"
        fi
        HOST="$TAILSCALE_HOST"
        return 0
    fi

    if is_local_ip_available "$TAILSCALE_HOST"; then
        HOST="$TAILSCALE_HOST"
    else
        warn "IP Tailscale $TAILSCALE_HOST chưa hoạt động trên máy hiện tại, chuyển sang 127.0.0.1"
        HOST="127.0.0.1"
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
                "assets/scripts/data/commands-part3.js"
                "assets/scripts/img/apple/badge-download-sh.svg"
            )
            EXTRA_JS_FILES=(
                "assets/scripts/data/commands-part3.js"
            )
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
serve_directory() {
    local serve_dir="$1" label="$2" mode="$3"
    local allowed_display="tất cả (không giới hạn)"

    if [[ -n "$ALLOWED_IPS" ]]; then
        allowed_display="$ALLOWED_IPS"
    fi

    if [[ "$mode" == "tailscale" ]]; then
        echo "==> Khởi chạy máy chủ web $label (Tailscale)..."
        echo "    Thư mục     : $serve_dir"
        echo "    Portal      : http://$HOST:$PORT/"
        echo "    Rustfolio   : http://$HOST:$PORT/rust/"
        echo "    Shellfolio  : http://$HOST:$PORT/scripts/"
        echo "    IP cho phép : $allowed_display"
        echo "    Nhấn Ctrl+C để dừng."
    else
        echo "==> [3/3] Khởi chạy máy chủ web $label..."
        echo "    Thư mục     : $serve_dir"
        echo "    URL         : http://$HOST:$PORT/"
        echo "    IP cho phép : $allowed_display"
        echo "    Nhấn Ctrl+C để dừng."
    fi

    exec python3 - "$serve_dir" "$HOST" "$PORT" "$ALLOWED_IPS" <<'PY'
import functools
import http.server
import mimetypes
import socket
import sys

directory, host, port = sys.argv[1], sys.argv[2], int(sys.argv[3])
allowed_raw = sys.argv[4].strip() if len(sys.argv) > 4 else ""
allowed_ips = {ip.strip() for ip in allowed_raw.split(",") if ip.strip()}

mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("application/json", ".json")


def normalize_ip(ip):
    if ip.startswith("::ffff:"):
        return ip[7:]
    return ip


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def _client_allowed(self):
        if not allowed_ips:
            return True
        return normalize_ip(self.client_address[0]) in allowed_ips

    def _send_forbidden(self, send_body=True):
        client_ip = normalize_ip(self.client_address[0])
        body = f"403 Forbidden: IP {client_ip} không được phép truy cập.\n".encode("utf-8")
        self.send_response(403)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if send_body:
            self.wfile.write(body)

    def do_GET(self):
        if not self._client_allowed():
            self._send_forbidden(send_body=True)
            return
        super().do_GET()

    def do_HEAD(self):
        if not self._client_allowed():
            self._send_forbidden(send_body=False)
            return
        super().do_HEAD()

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


handler = functools.partial(QuietHandler, directory=directory)
if ":" in host:
    http.server.ThreadingHTTPServer.address_family = socket.AF_INET6
http.server.ThreadingHTTPServer.allow_reuse_address = True

with http.server.ThreadingHTTPServer((host, port), handler) as httpd:
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
PY
}

func "[MAIN] Main workflow"
build_all() {
    local rust_count scripts_count

    [[ -f "$SRC_DIR/$PORTAL_HTML" ]] || error "Thiếu tệp bắt buộc: src/$PORTAL_HTML"

    configure_target "rust"
    echo "==> [1/3] Kiểm tra cấu trúc tệp dự án $PROJECT_NAME..."
    verify_target

    configure_target "scripts"
    echo "==> [2/3] Kiểm tra cấu trúc tệp dự án $PROJECT_NAME..."
    verify_target

    echo "==> [3/3] Đóng gói cổng Hub và cả 2 dự án vào ./build..."
    clean_build_dir
    mkdir -p "$BUILD_DIR"

    configure_target "rust"
    stage_target
    rust_count="$LAST_ASSET_COUNT"

    configure_target "scripts"
    stage_target
    scripts_count="$LAST_ASSET_COUNT"

    cp -- "$SRC_DIR/$PORTAL_HTML" "$BUILD_DIR/index.html"

    echo "==> Hoàn tất đóng gói:"
    echo "    - Portal     : $BUILD_DIR/index.html"
    echo "    - Rustfolio  : $BUILD_DIR/rust ($rust_count tệp)"
    echo "    - Shellfolio : $BUILD_DIR/scripts ($scripts_count tệp)"
}

run_target() {
    local target_name="$1"

    load_tailscale_config
    resolve_bind_host 0
    validate_host "$HOST"
    validate_port "$PORT"
    validate_allowed_ips "$ALLOWED_IPS"
    require_python3

    configure_target "$target_name"
    echo "==> [1/3] Kiểm tra cấu trúc tệp dự án $PROJECT_NAME..."
    verify_target

    echo "==> [2/3] Đóng gói bản sản xuất $PROJECT_NAME vào ./build/$TARGET..."
    stage_target

    serve_directory "$TARGET_BUILD_DIR" "$PROJECT_NAME" "single"
}

run_tailscale() {
    load_tailscale_config
    resolve_bind_host 1
    validate_host "$HOST"
    validate_port "$PORT"
    validate_allowed_ips "$ALLOWED_IPS"
    require_python3

    build_all
    serve_directory "$BUILD_DIR" "Documents Hub" "tailscale"
}

main() {
    if [[ $# -eq 0 ]]; then
        usage_error "Cần truyền đúng 1 tùy chọn (--rust, --scripts, --tailscale, --build, clean hoặc help)"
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
        --tailscale)
            run_tailscale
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
