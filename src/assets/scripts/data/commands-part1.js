/* Shellfolio Ubuntu .sh Commands Encyclopedia — Categories & Part 1 (66 commands across Categories 1–6) */
window.SHELL_CATEGORIES = [
  { id: "structure", name: "Cấu trúc .sh & Biến",   color: "#d9d2c0" },
  { id: "control",   name: "Điều khiển & Vòng lặp", color: "#d7a205" },
  { id: "io",        name: "Nhập/Xuất & Pipe",      color: "#1240c4" },
  { id: "files",     name: "Tệp & Thư mục",         color: "#a7a9ad" },
  { id: "text",      name: "Văn bản & Regex",       color: "#c4141b" },
  { id: "perms",     name: "Quyền & Người dùng",    color: "#1f6b3f" },
  { id: "process",   name: "Tiến trình & Tác vụ",   color: "#b5161a" },
  { id: "system",    name: "Hệ thống & Cron",       color: "#a9abae" },
  { id: "network",   name: "Mạng, SSH & API",       color: "#1442b8" },
  { id: "archive",   name: "Nén & Mã hóa",          color: "#9b1015" },
  { id: "apt",       name: "Gói Ubuntu (APT)",      color: "#c8961e" },
  { id: "debug",     name: "Debug & Thực thi",      color: "#c9a961" },
  { id: "terminal",  name: "Terminal & Phiên",      color: "#dcc590" },
  { id: "hardware",  name: "Ổ đĩa & Phần cứng",     color: "#d15b38" },
  { id: "binary",    name: "Nhị phân & Nâng cao",   color: "#6a9eff" }
];

window.SHELL_COMMANDS_PART1 = [
  /* ===================== 1. CẤU TRÚC .SH & BIẾN ===================== */
  {
    id: "shebang",
    cmd: "#!/usr/bin/env bash",
    cat: "structure",
    level: "core",
    shell: "Kernel Header",
    short: "Dòng đầu tiên của mọi file .sh, báo cho Ubuntu dùng trình thông dịch nào.",
    explain: "Khi bạn chạy ./script.sh, nhân Linux đọc 2 ký tự #! ở dòng 1 để biết phải mở file bằng Bash hay Dash (/bin/sh). Trên Ubuntu, /bin/sh trỏ tới Dash (nhẹ nhưng thiếu mảng, [[ ]]), nên script hiện đại luôn ưu tiên #!/usr/bin/env bash.",
    syntax: "#!/usr/bin/env bash  (hoặc #!/bin/sh cho POSIX thuần)",
    flags: [
      ["#!/usr/bin/env bash", "Tìm bash theo PATH — tương thích tốt nhất trên mọi máy Ubuntu/Linux"],
      ["#!/bin/bash", "Gọi thẳng đường dẫn cố định /bin/bash"],
      ["#!/bin/sh", "Chạy bằng Dash (POSIX chuẩn) trên Ubuntu — nhanh nhưng không có tính năng Bash"]
    ],
    example: "#!/usr/bin/env bash\nset -euo pipefail\n\necho \"Đang chạy với: $BASH_VERSION\"",
    tip: "Tuyệt đối không để dòng trống hoặc BOM trước dòng #!. Nếu sửa file trên Windows, hãy chạy sed -i 's/\\r$//' script.sh để xóa ký tự xuống dòng CRLF.",
    related: ["set-strict", "chmod", "source"]
  },
  {
    id: "set-strict",
    cmd: "set -euo pipefail",
    cat: "structure",
    level: "core",
    shell: "Bash Built-in",
    short: "Bật chế độ nghiêm ngặt: dừng ngay khi có lệnh lỗi hoặc dùng biến chưa khai báo.",
    explain: "Mặc định nếu một lệnh giữa script thất bại, Bash vẫn chạy tiếp và có thể gây hậu quả nghiêm trọng (ví dụ cd lỗi rồi chạy rm). Bộ ba -e -u -o pipefail giúp script dừng ngay lập tức khi có sự cố.",
    syntax: "set -euo pipefail",
    flags: [
      ["-e (errexit)", "Thoát script ngay khi bất kỳ lệnh nào trả về mã lỗi khác 0"],
      ["-u (nounset)", "Báo lỗi ngay nếu bạn gõ nhầm hoặc dùng biến chưa được khai báo"],
      ["-o pipefail", "Nếu lệnh đứng trước dấu | bị lỗi, cả đường ống pipe được tính là lỗi"],
      ["-x (xtrace)", "In từng lệnh ra màn hình trước khi chạy — cực hữu ích khi debug"]
    ],
    example: "#!/usr/bin/env bash\nset -euo pipefail\n\n# Nếu lệnh curl lỗi, script dừng ngay chứ không chạy tiếp\ncurl -fsSL https://example.com/app.tar.gz -o app.tar.gz\n# Cho phép 1 lệnh có thể trả về khác 0:\ngrep -q \"ready\" app.log || true",
    tip: "Khi dùng set -e mà một lệnh được phép thất bại (như grep không tìm thấy dòng nào), hãy thêm || true ở cuối lệnh đó.",
    related: ["shebang", "trap", "bash-x"]
  },
  {
    id: "variables",
    cmd: "VAR=\"value\"",
    cat: "structure",
    level: "core",
    shell: "Bash / POSIX",
    short: "Khai báo và sử dụng biến trong file .sh (chú ý không có dấu cách quanh dấu =).",
    explain: "Trong Shell, gán biến KHÔNG ĐƯỢC có khoảng trắng hai bên dấu =. Khi lấy giá trị biến, hãy luôn bọc trong dấu ngoặc kép \"$VAR\" để tránh bị tách chuỗi khi giá trị có khoảng trắng.",
    syntax: "TEN_BIEN=\"gia tri\"  &&  echo \"$TEN_BIEN\"",
    flags: [
      ["\"$VAR\"", "Ngoặc kép: thay thế giá trị biến và giữ nguyên khoảng trắng bên trong"],
      ["'$VAR'", "Ngoặc đơn: giữ nguyên văn chữ $VAR, không thay thế biến"],
      ["$(cmd)", "Command substitution: lấy kết quả output của lệnh gán vào biến"]
    ],
    example: "APP_NAME=\"my-service\"\nTODAY=\"$(date +%Y-%m-%d)\"\nBACKUP_FILE=\"/tmp/${APP_NAME}_${TODAY}.tar.gz\"\necho \"Sẽ lưu tại: $BACKUP_FILE\"",
    tip: "Gõ VAR = 1 sẽ báo lỗi 'VAR: command not found'! Luôn viết dính liền VAR=1 và luôn bọc \"$VAR\" khi dùng.",
    related: ["param-expansion", "local", "readonly", "export"]
  },
  {
    id: "special-vars",
    cmd: "$0 $1 $@ $# $? $$",
    cat: "structure",
    level: "core",
    shell: "Bash / POSIX",
    short: "Các biến đặc biệt lấy tham số truyền vào script, mã thoát và PID tiến trình.",
    explain: "Khi bạn chạy ./deploy.sh prod 8080, Shell tự động gán các biến đặc biệt này để script đọc tham số đầu vào, kiểm tra số lượng tham số hoặc kiểm tra lệnh trước vừa thành công hay thất bại.",
    syntax: "$0 (tên script) | $1..$9 (tham số) | \"$@\" (tất cả) | $? (exit code)",
    flags: [
      ["$0", "Tên hoặc đường dẫn file .sh đang chạy"],
      ["$1, $2, ...", "Tham số thứ 1, thứ 2 truyền vào khi gọi script"],
      ["\"$@\"", "Toàn bộ tham số giữ nguyên từng phần tử có khoảng trắng (ưu tiên dùng thay $*)"],
      ["$#", "Tổng số lượng tham số đã truyền vào"],
      ["$?", "Mã kết thúc của lệnh ngay trước đó (0 = thành công, khác 0 = lỗi)"],
      ["$$", "PID (Process ID) của chính script đang chạy — hay dùng tạo tên file tạm"]
    ],
    example: "#!/usr/bin/env bash\necho \"Script: $0 | Số tham số: $#\"\nif [[ $# -lt 1 ]]; then\n  echo \"Cách dùng: $0 <ten_moi_truong>\"\n  exit 1\nfi\nfor arg in \"$@\"; do\n  echo \"Nhận tham số: $arg\"\ndone",
    tip: "Luôn dùng \"$@\" (có ngoặc kép) khi truyền tiếp tham số sang lệnh khác; đừng dùng $* vì nó gộp tất cả thành một chuỗi duy nhất.",
    related: ["shift", "getopts", "exit"]
  },
  {
    id: "param-expansion",
    cmd: "${var:-default}",
    cat: "structure",
    level: "mid",
    shell: "Bash / POSIX",
    short: "Biến đổi chuỗi, gán giá trị mặc định, cắt đuôi file ngay trong Bash không cần sed/awk.",
    explain: "Parameter Expansion là vũ khí cực nhanh của Bash cho phép đặt giá trị mặc định khi biến rỗng, đo độ dài chuỗi, cắt phần mở rộng tên file hoặc thay thế ký tự mà không tốn công gọi tiến trình ngoài.",
    syntax: "${var:-mac_dinh} | ${#var} | ${var%.ext} | ${var//cu/moi}",
    flags: [
      ["${var:-def}", "Nếu var chưa gán hoặc rỗng, trả về def (không đổi biến gốc)"],
      ["${var:?lỗi}", "Nếu var rỗng, in thông báo lỗi và dừng script ngay"],
      ["${#var}", "Trả về độ dài (số ký tự) của chuỗi var"],
      ["${path##*/}", "Lấy tên file từ đường dẫn đầy đủ (tương đương basename)"],
      ["${file%.*}", "Bỏ phần đuôi mở rộng cuối cùng (vd: app.tar.gz -> app.tar)"],
      ["${str//a/b}", "Thay mọi chữ a thành b (Bash)"]
    ],
    example: "PORT=\"${PORT:-8080}\"                # Mặc định 8080 nếu chưa có\nDB_URL=\"${DB_URL:?Thiếu biến DB_URL}\" # Bắt buộc phải có\nFILE=\"/var/log/nginx/access.log\"\necho \"Tên file: ${FILE##*/}\"        # access.log\necho \"Không đuôi: ${FILE%.*}\"       # /var/log/nginx/access",
    tip: "Dùng ${PORT:-8080} giúp script của bạn vừa có giá trị mặc định dễ dùng, vừa cho phép ghi đè linh hoạt bằng PORT=9000 ./run.sh.",
    related: ["variables", "basename", "sed"]
  },
  {
    id: "export",
    cmd: "export",
    cat: "structure",
    level: "core",
    shell: "Bash / POSIX",
    short: "Xuất biến thành biến môi trường để các lệnh con (child process) đọc được.",
    explain: "Biến thường trong .sh chỉ sống trong chính script đó. Khi bạn gọi một chương trình khác (như python3, docker, node, hoặc script .sh khác), bạn cần export để chương trình con nhìn thấy biến.",
    syntax: "export TEN_BIEN=\"gia_tri\"",
    flags: [
      ["export VAR=val", "Vừa gán giá trị vừa xuất ra môi trường con"],
      ["export -p", "Liệt kê toàn bộ các biến môi trường đang được export"],
      ["export -n VAR", "Bỏ trạng thái export nhưng vẫn giữ biến trong shell hiện tại"]
    ],
    example: "# Nạp toàn bộ file .env rồi tự động export cho app Node/Python\nset -a\nsource .env\nset +a\n\nexport DEBIAN_FRONTEND=noninteractive\nsudo -E apt-get install -y nginx",
    tip: "Cặp lệnh set -a; source .env; set +a là mẹo kinh điển để nạp file .env thành biến môi trường mà không cần ghi chữ export ở từng dòng.",
    related: ["env", "source", "unset"]
  },
  {
    id: "local",
    cmd: "local",
    cat: "structure",
    level: "core",
    shell: "Bash Built-in",
    short: "Khai báo biến cục bộ chỉ tồn tại bên trong một hàm (function).",
    explain: "Mặc định mọi biến trong Bash đều là biến toàn cục (global), kể cả khi khai báo bên trong hàm! Dùng local giúp tránh việc hàm này vô tình ghi đè biến trùng tên của hàm khác.",
    syntax: "local ten_bien=\"gia_tri\"",
    flags: [
      ["local var=val", "Tạo biến chỉ sống trong phạm vi hàm hiện tại"],
      ["local -r var=val", "Biến cục bộ chỉ đọc (readonly)"],
      ["local -i num=0", "Biến cục bộ kiểu số nguyên"]
    ],
    example: "backup_dir() {\n  local src=\"$1\"\n  local stamp\n  stamp=\"$(date +%Y%m%d)\"\n  echo \"Sao lưu $src ngày $stamp\"\n}",
    tip: "Nếu dùng set -e, hãy tách local out và out=\"$(cmd)\" thành 2 dòng riêng! Vì lệnh local luôn trả về 0 nên nó sẽ nuốt mất mã lỗi của $(cmd) nếu viết chung một dòng.",
    related: ["function", "declare", "readonly"]
  },
  {
    id: "readonly",
    cmd: "readonly",
    cat: "structure",
    level: "mid",
    shell: "Bash / POSIX",
    short: "Đặt biến thành hằng số không thể bị thay đổi hay xóa trong suốt thời gian chạy.",
    explain: "Các đường dẫn quan trọng (như thư mục gốc, phiên bản, cấu hình) nên khai báo readonly để chắc chắn không đoạn code nào bên dưới vô tình gán sai giá trị.",
    syntax: "readonly TEN_HANG=\"gia_tri\"",
    flags: [
      ["readonly VAR=val", "Khai báo hằng số (tương đương declare -r)"],
      ["readonly -f func", "Khóa hàm không cho định nghĩa lại"],
      ["readonly -p", "In danh sách toàn bộ hằng số hiện có"]
    ],
    example: "readonly SCRIPT_DIR=\"$(cd \"$(dirname \"${BASH_SOURCE[0]}\")\" && pwd)\"\nreadonly LOG_FILE=\"/var/log/my-app.log\"\n# Dòng dưới sẽ báo lỗi ngay nếu cố ghi đè:\n# LOG_FILE=\"/tmp/khac.log\"",
    tip: "Thói quen tốt: hằng số readonly luôn viết HOA_GACH_DUOI, biến cục bộ viết thường.",
    related: ["variables", "local", "declare"]
  },
  {
    id: "declare",
    cmd: "declare",
    cat: "structure",
    level: "mid",
    shell: "Bash Built-in",
    short: "Khai báo biến có kiểu: mảng thường, mảng kết hợp (dictionary), số nguyên, chữ hoa/thường.",
    explain: "declare mở khóa các cấu trúc dữ liệu mạnh mẽ của Bash 4+ như mảng kết hợp (key-value map giống dict trong Python), biến số nguyên tự động tính toán, hoặc tự chuyển chữ thường/hoa.",
    syntax: "declare -a arr=() | declare -A map=() | declare -i count=0",
    flags: [
      ["-a", "Khai báo mảng chỉ số (Indexed Array: 0, 1, 2...)"],
      ["-A", "Khai báo mảng kết hợp (Associative Array / Hash Map)"],
      ["-i", "Ép kiểu số nguyên (cộng trừ trực tiếp không cần $(()))"],
      ["-r", "Chỉ đọc (giống readonly)"],
      ["-l / -u", "Tự động chuyển giá trị sang chữ thường (-l) hoặc CHỮ HOA (-u)"]
    ],
    example: "# Mảng kết hợp lưu port theo tên service\ndeclare -A PORTS=(\n  [nginx]=80\n  [api]=8080\n  [postgres]=5432\n)\nfor svc in \"${!PORTS[@]}\"; do\n  echo \"$svc chạy cổng ${PORTS[$svc]}\"\ndone",
    tip: "Khi dùng mảng trong Bash: lấy mọi giá trị dùng \"${arr[@]}\", lấy mọi khóa (key) thêm dấu chấm than \"${!arr[@]}\", đếm số phần tử thêm dấu thăng \"${#arr[@]}\".",
    related: ["local", "readonly", "for-loop"]
  },
  {
    id: "unset",
    cmd: "unset",
    cat: "structure",
    level: "core",
    shell: "Bash / POSIX",
    short: "Xóa hoàn toàn một biến, phần tử mảng hoặc hàm khỏi bộ nhớ shell.",
    explain: "Khác với gán VAR=\"\" (biến vẫn tồn tại nhưng rỗng), unset xóa hẳn biến khỏi môi trường. Thường dùng để xóa mật khẩu/token sau khi sử dụng xong trong script.",
    syntax: "unset TEN_BIEN",
    flags: [
      ["-v", "Chỉ định rõ là xóa biến (mặc định)"],
      ["-f", "Chỉ định rõ là xóa hàm (function)"]
    ],
    example: "read -rsp \"Nhập mật khẩu DB: \" DB_PASS\necho\nPGPASSWORD=\"$DB_PASS\" pg_dump mydb > dump.sql\nunset DB_PASS  # Xóa ngay khỏi bộ nhớ",
    tip: "Đừng thêm dấu $ trước tên biến khi unset: viết unset MY_VAR (đúng), không viết unset $MY_VAR (sai).",
    related: ["variables", "export", "read"]
  },
  {
    id: "shift",
    cmd: "shift",
    cat: "structure",
    level: "mid",
    shell: "Bash / POSIX",
    short: "Dịch các tham số $2 thành $1, $3 thành $2... để duyệt cờ dòng lệnh thủ công.",
    explain: "Mỗi lần gọi shift, tham số đầu tiên ($1) bị bỏ đi và các tham số sau dồn lên 1 vị trí. Đây là nền tảng để viết bộ phân tích cờ dài như --port 8080 --verbose trong Bash.",
    syntax: "shift [so_buoc]",
    flags: [
      ["shift", "Dịch sang trái 1 tham số (mặc định)"],
      ["shift 2", "Dịch sang trái 2 tham số (hay dùng sau khi đọc cặp --flag value)"]
    ],
    example: "while [[ $# -gt 0 ]]; do\n  case \"$1\" in\n    --port) PORT=\"$2\"; shift 2 ;;\n    --verbose) VERBOSE=1; shift ;;\n    *) echo \"Tham số lạ: $1\"; exit 1 ;;\n  esac\ndone",
    tip: "Luôn kiểm tra [[ $# -ge 2 ]] trước khi chạy shift 2 nếu bạn bật set -e, tránh lỗi khi người dùng quên truyền giá trị sau --port.",
    related: ["special-vars", "case", "getopts"]
  },
  {
    id: "source",
    cmd: "source (hoặc .)",
    cat: "structure",
    level: "core",
    shell: "Bash / POSIX",
    short: "Nạp và chạy một file .sh khác NGAY TRONG tiến trình shell hiện tại.",
    explain: "Nếu bạn chạy ./lib.sh, nó mở một shell con riêng và mọi biến bên trong mất sạch khi chạy xong. Dùng source ./lib.sh (hoặc dấu chấm . ./lib.sh) sẽ nạp toàn bộ biến và hàm vào script chính để tái sử dụng.",
    syntax: "source ./utils.sh   (POSIX: . ./utils.sh)",
    flags: [
      ["source file.sh", "Cú pháp dễ đọc của Bash"],
      [". ./file.sh", "Cú pháp chuẩn POSIX hoạt động cả trên /bin/sh (Dash)"]
    ],
    example: "SCRIPT_DIR=\"$(cd \"$(dirname \"${BASH_SOURCE[0]}\")\" && pwd)\"\nsource \"$SCRIPT_DIR/lib/colors.sh\"\nsource \"$SCRIPT_DIR/.env\"\n\nlog_info \"Đã nạp thư viện thành công!\"",
    tip: "Luôn kết hợp source với đường dẫn tuyệt đối \"$SCRIPT_DIR/...\" để script chạy đúng dù bạn đứng ở bất kỳ thư mục nào.",
    related: ["export", "shebang", "function"]
  },
  {
    id: "trap",
    cmd: "trap",
    cat: "structure",
    level: "mid",
    shell: "Bash / POSIX",
    short: "Bắt tín hiệu (Ctrl+C, EXIT, ERR) để tự động dọn dẹp file tạm khi script dừng.",
    explain: "trap giống như khối finally trong các ngôn ngữ lập trình. Dù script chạy xong bình thường, gặp lỗi hay bị người dùng nhấn Ctrl+C giữa chừng, hàm đăng ký trong trap vẫn chắc chắn được chạy để xóa thư mục tạm hoặc nhả khóa.",
    syntax: "trap 'lenh_hoac_ham' EXIT INT TERM ERR",
    flags: [
      ["EXIT", "Chạy mỗi khi script kết thúc (dù thành công hay lỗi)"],
      ["INT", "Bắt tín hiệu SIGINT khi người dùng nhấn Ctrl+C"],
      ["TERM", "Bắt tín hiệu SIGTERM khi hệ thống hoặc systemd dừng script"],
      ["ERR", "Chạy ngay khi một lệnh trả về mã lỗi khác 0 (chỉ có trong Bash)"]
    ],
    example: "TMP_DIR=\"$(mktemp -d)\"\ncleanup() {\n  rm -rf \"$TMP_DIR\"\n  echo \"Đã dọn dẹp thư mục tạm.\"\n}\ntrap cleanup EXIT INT TERM\n\n# Làm việc thoải mái trong $TMP_DIR...",
    tip: "Dùng ngoặc đơn 'cleanup' hoặc gọi tên hàm thay vì nối chuỗi trực tiếp để tránh biến bị mở rộng quá sớm lúc khai báo trap.",
    related: ["mktemp", "set-strict", "kill", "exit"]
  },
  {
    id: "exit",
    cmd: "exit",
    cat: "structure",
    level: "core",
    shell: "Bash / POSIX",
    short: "Kết thúc toàn bộ script ngay lập tức và trả về mã trạng thái (0 = thành công).",
    explain: "Trong thế giới Linux/Ubuntu, quy ước vàng là exit 0 nghĩa là thành công, còn 1 đến 255 là thất bại. Các công cụ CI/CD, Cron và toán tử && dựa hoàn toàn vào mã exit này để biết script có chạy ổn không.",
    syntax: "exit [ma_0_den_255]",
    flags: [
      ["exit 0", "Kết thúc thành công"],
      ["exit 1", "Lỗi chung (tham số sai, thiếu file, thao tác thất bại)"],
      ["exit 2", "Lỗi cú pháp / sai cách dùng lệnh (thường dùng cho CLI)"]
    ],
    example: "if [[ $EUID -ne 0 ]]; then\n  echo \"Lỗi: Hãy chạy script bằng sudo!\" >&2\n  exit 1\nfi\necho \"Hoàn tất cài đặt.\"\nexit 0",
    tip: "Đừng bao giờ dùng exit bên trong file được gọi bằng source, vì nó sẽ đóng luôn cả cửa sổ Terminal của bạn! Hãy dùng return cho hàm và file source.",
    related: ["return", "special-vars", "set-strict"]
  },
  {
    id: "return",
    cmd: "return",
    cat: "structure",
    level: "core",
    shell: "Bash / POSIX",
    short: "Thoát khỏi một hàm (function) và trả về mã trạng thái 0–255.",
    explain: "Khác với Python/JS, return trong Bash chỉ trả về mã trạng thái số nguyên (0 = đúng/thành công, khác 0 = sai/lỗi). Nếu muốn hàm trả về một chuỗi kết quả, hãy dùng echo bên trong hàm và hứng bằng $(ten_ham).",
    syntax: "return [0..255]",
    flags: [
      ["return 0", "Báo hàm thành công (dùng được trực tiếp trong if ten_ham; then)"],
      ["return 1", "Báo hàm thất bại mà không tắt cả script"]
    ],
    example: "is_installed() {\n  command -v \"$1\" >/dev/null 2>&1 && return 0 || return 1\n}\n\nif is_installed docker; then\n  echo \"Docker đã sẵn sàng\"\nfi",
    tip: "Hàm trả chuỗi: get_ip() { hostname -I | awk '{print $1}'; }; IP=\"$(get_ip)\". Hàm kiểm tra đúng/sai: dùng return 0 / return 1.",
    related: ["function", "exit", "command-v"]
  },

  /* ===================== 2. ĐIỀU KHIỂN LUỒNG & VÒNG LẶP ===================== */
  {
    id: "if-else",
    cmd: "if / elif / else / fi",
    cat: "control",
    level: "core",
    shell: "Bash / POSIX",
    short: "Cấu trúc rẽ nhánh điều kiện chuẩn trong mọi file .sh.",
    explain: "Khối if trong Shell kiểm tra mã thoát (exit code) của lệnh đứng sau nó: nếu lệnh trả về 0 thì vào nhánh then, khác 0 thì qua elif hoặc else. Kết thúc khối bằng từ khóa fi (viết ngược của if).",
    syntax: "if [[ dieu_kien ]]; then ... elif ...; then ... else ... fi",
    flags: [
      ["then ... fi", "Bắt buộc có then sau điều kiện và đóng bằng fi"],
      ["elif", "Viết tắt của else if để kiểm tra thêm nhánh"],
      ["if cmd; then", "Có thể kiểm tra trực tiếp bất kỳ lệnh nào (vd: if grep -q ...)"]
    ],
    example: "if [[ -f \"config.env\" ]]; then\n  echo \"Tìm thấy file cấu hình\"\nelif [[ -f \"config.example\" ]]; then\n  cp config.example config.env\nelse\n  echo \"Thiếu cấu hình!\" >&2\n  exit 1\nfi",
    tip: "Dấu chấm phẩy ; trước then chỉ cần khi viết chung 1 dòng. Bạn có thể bỏ [[ ]] khi kiểm tra kết quả 1 lệnh: if ping -c1 1.1.1.1 >/dev/null; then ...",
    related: ["test-brackets", "case", "short-circuit"]
  },
  {
    id: "test-brackets",
    cmd: "[[ ... ]] vs [ ... ]",
    cat: "control",
    level: "core",
    shell: "Bash / POSIX",
    short: "Biểu thức kiểm tra file, thư mục, so sánh chuỗi và so sánh số.",
    explain: "Trong Bash, hãy ưu tiên dùng ngoặc vuông kép [[ ... ]] vì nó an toàn hơn: không lỗi khi biến rỗng, hỗ trợ &&, ||, khớp wildcard (*), và regex (=~). Chỉ dùng ngoặc vuông đơn [ ... ] khi viết script #!/bin/sh thuần POSIX.",
    syntax: "[[ -f \"$file\" && \"$env\" == \"prod\" ]]",
    flags: [
      ["-f / -d / -e", "Kiểm tra là file thường (-f), thư mục (-d), hay tồn tại (-e)"],
      ["-r / -w / -x", "Kiểm tra file có quyền đọc, ghi, thực thi hay không"],
      ["-z / -n", "Chuỗi rỗng (-z) hay chuỗi khác rỗng (-n)"],
      ["== / != / =~", "So sánh chuỗi bằng, khác, hoặc khớp Regex (=~)"],
      ["-eq -ne -lt -gt -le -ge", "So sánh SỐ NGUYÊN (bằng, khác, nhỏ hơn, lớn hơn...)"]
    ],
    example: "FILE=\"/etc/nginx/nginx.conf\"\nif [[ -f \"$FILE\" && -r \"$FILE\" ]]; then\n  echo \"File hợp lệ\"\nfi\n\nVERSION=\"v2.4.1\"\nif [[ \"$VERSION\" =~ ^v[0-9]+\\.[0-9]+ ]]; then\n  echo \"Đúng định dạng SemVer\"\nfi",
    tip: "QUAN TRỌNG: Phải luôn có khoảng trắng ngay bên trong dấu ngoặc: [[ -f \"$f\" ]] (đúng), [[-f \"$f\"]] (LỖI). So sánh số dùng -gt/-lt chứ không dùng >/< (vốn so sánh thứ tự chữ cái).",
    related: ["if-else", "arithmetic", "case"]
  },
  {
    id: "case",
    cmd: "case ... esac",
    cat: "control",
    level: "core",
    shell: "Bash / POSIX",
    short: "Rẽ nhánh nhiều lựa chọn sạch đẹp (giống switch-case), hỗ trợ wildcard.",
    explain: "Khi cần kiểm tra một biến với nhiều giá trị (như subcommand start|stop|restart hoặc phân loại đuôi file *.tar.gz|*.zip), case gọn và dễ đọc hơn hẳn nhiều câu elif nối tiếp.",
    syntax: "case \"$var\" in mau1|mau2) lenh ;; *) mac_dinh ;; esac",
    flags: [
      ["a|b)", "Khớp một trong nhiều mẫu (ngăn bởi dấu |)"],
      [";;", "Kết thúc một nhánh (tương đương break)"],
      ["*)", "Nhánh mặc định khi không khớp mẫu nào ở trên"]
    ],
    example: "ACTION=\"${1:-help}\"\ncase \"$ACTION\" in\n  start)   sudo systemctl start myapp ;;\n  stop)    sudo systemctl stop myapp ;;\n  restart|reload) sudo systemctl restart myapp ;;\n  *)       echo \"Dùng: $0 {start|stop|restart}\"; exit 1 ;;\nesac",
    tip: "Kết thúc khối là esac (viết ngược của case). Đừng quên hai dấu chấm phẩy ;; ở cuối mỗi nhánh.",
    related: ["if-else", "shift", "getopts"]
  },
  {
    id: "for-loop",
    cmd: "for ... in ... do ... done",
    cat: "control",
    level: "core",
    shell: "Bash / POSIX",
    short: "Vòng lặp duyệt qua danh sách file, mảng, khoảng số hoặc kiểu C.",
    explain: "Vòng lặp for rất mạnh để xử lý hàng loạt tệp tin (vd: mọi file *.log), duyệt mảng, hoặc chạy lặp N lần với cú pháp {1..10} hoặc ((i=0; i<10; i++)).",
    syntax: "for f in *.sh; do ...; done   |   for ((i=1; i<=5; i++)); do ...; done",
    flags: [
      ["for f in *.log", "Duyệt mọi file khớp glob — an toàn cả với tên có khoảng trắng"],
      ["for i in {1..10..2}", "Lặp từ 1 đến 10, bước nhảy 2 (Bash)"],
      ["for ((i=0; i<N; i++))", "Vòng lặp kiểu C khi giới hạn N là một biến"]
    ],
    example: "# Kiểm tra cú pháp toàn bộ file .sh trong thư mục\nshopt -s nullglob\nfor script in scripts/*.sh; do\n  echo \"Kiểm tra: $script\"\n  bash -n \"$script\"\ndone",
    tip: "KHÔNG viết for f in $(ls) vì sẽ vỡ nếu tên file có dấu cách! Luôn dùng glob trực tiếp: for f in *.txt và bật shopt -s nullglob để tránh lặp chuỗi '*.txt' khi thư mục trống.",
    related: ["while-loop", "break-continue", "declare"]
  },
  {
    id: "while-loop",
    cmd: "while ... do ... done",
    cat: "control",
    level: "core",
    shell: "Bash / POSIX",
    short: "Lặp liên tục khi điều kiện còn đúng — đặc biệt dùng đọc file từng dòng.",
    explain: "Trong script Ubuntu, while có 2 công dụng kinh điển: (1) đọc file văn bản/CSV từng dòng một cách an toàn tuyệt đối bằng while IFS= read -r line, và (2) lặp chờ dịch vụ khởi động xong.",
    syntax: "while IFS= read -r line; do ...; done < file.txt",
    flags: [
      ["IFS=", "Giữ nguyên khoảng trắng đầu/cuối mỗi dòng khi đọc"],
      ["read -r", "Không hiểu nhầm dấu gạch chéo ngược \\ là ký tự thoát"],
      ["while true", "Vòng lặp vô hạn (kết hợp sleep để theo dõi trạng thái)"]
    ],
    example: "# Đọc danh sách server từng dòng từ file hosts.txt\nwhile IFS= read -r host || [[ -n \"$host\" ]]; do\n  [[ -z \"$host\" || \"$host\" == \\#* ]] && continue\n  echo \"Đang ping $host...\"\n  ping -c 1 -W 2 \"$host\" >/dev/null && echo \"OK\" || echo \"FAIL\"\ndone < hosts.txt",
    tip: "Thêm || [[ -n \"$host\" ]] giúp không bị bỏ sót dòng cuối cùng nếu file không có ký tự xuống dòng ở cuối.",
    related: ["read", "until-loop", "break-continue"]
  },
  {
    id: "until-loop",
    cmd: "until ... do ... done",
    cat: "control",
    level: "mid",
    shell: "Bash / POSIX",
    short: "Lặp ngược với while: cứ chạy lặp cho đến KHI điều kiện trở thành đúng (exit 0).",
    explain: "Rất trực quan khi viết logic chờ đợi (polling), ví dụ: chờ cổng 5432 của PostgreSQL mở lên, hoặc chờ API trả về HTTP 200 trước khi chạy bước deploy tiếp theo.",
    syntax: "until lenh_kiem_tra; do sleep 2; done",
    flags: [
      ["until cmd", "Chạy thân vòng lặp miễn là cmd còn trả về mã lỗi khác 0"]
    ],
    example: "echo \"Chờ API khởi động trên cổng 8080...\"\nRETRY=0\nuntil curl -fsS http://127.0.0.1:8080/health >/dev/null 2>&1; do\n  ((RETRY++))\n  [[ $RETRY -ge 15 ]] && { echo \"Quá thời gian chờ!\"; exit 1; }\n  sleep 2\ndone\necho \"API đã sẵn sàng!\"",
    tip: "Luôn thêm biến đếm giới hạn (max retry) trong until/while để tránh script treo vĩnh viễn nếu dịch vụ lỗi.",
    related: ["while-loop", "sleep", "curl", "timeout"]
  },
  {
    id: "break-continue",
    cmd: "break / continue",
    cat: "control",
    level: "core",
    shell: "Bash / POSIX",
    short: "Thoát hẳn vòng lặp (break) hoặc nhảy sang lượt lặp kế tiếp (continue).",
    explain: "Giúp điều khiển luồng sạch sẽ trong for/while/until: dùng continue để bỏ qua dòng comment/trống khi đọc file, dùng break để dừng ngay khi tìm thấy mục tiêu.",
    syntax: "break [so_cap_vong_lap]  |  continue [so_cap_vong_lap]",
    flags: [
      ["break", "Dừng vòng lặp hiện tại ngay lập tức"],
      ["break 2", "Thoát cùng lúc 2 vòng lặp lồng nhau"],
      ["continue", "Bỏ qua phần còn lại của lượt hiện tại, sang lượt tiếp theo"]
    ],
    example: "for f in /var/log/*.log; do\n  [[ ! -s \"$f\" ]] && continue   # Bỏ qua file rỗng 0 byte\n  echo \"Xử lý $f\"\n  grep -q \"FATAL\" \"$f\" && { echo \"Gặp lỗi FATAL ở $f!\"; break; }\ndone",
    tip: "Kiểm tra điều kiện loại trừ sớm rồi continue (guard clause) giúp thân vòng lặp không bị thụt lề quá sâu.",
    related: ["for-loop", "while-loop"]
  },
  {
    id: "function",
    cmd: "function / ten_ham()",
    cat: "control",
    level: "core",
    shell: "Bash / POSIX",
    short: "Đóng gói khối lệnh thành hàm tái sử dụng giúp file .sh sạch và dễ bảo trì.",
    explain: "Chia script dài thành các hàm nhỏ (như log(), check_deps(), backup(), main()) giúp đọc cực dễ, tránh lặp code và dùng biến local an toàn. Trong hàm, tham số vẫn truy cập qua $1, $2, \"$@\".",
    syntax: "ten_ham() { local x=\"$1\"; ... }",
    flags: [
      ["name() { ...; }", "Cú pháp chuẩn chạy được trên cả Bash lẫn POSIX /bin/sh"],
      ["main \"$@\"", "Đặt hàm main() ở cuối script để chạy rõ ràng theo thứ tự"]
    ],
    example: "log() {\n  printf '[%s] %s\\n' \"$(date '+%H:%M:%S')\" \"$*\"\n}\n\nmain() {\n  log \"Bắt đầu tác vụ cho: ${1:-default}\"\n}\n\nmain \"$@\"",
    tip: "Hãy khai báo các hàm trước rồi gọi main \"$@\" ở dòng cuối cùng của file .sh — đây là chuẩn kiến trúc sạch nhất cho script Bash.",
    related: ["local", "return", "source"]
  },
  {
    id: "arithmetic",
    cmd: "(( ... )) & $(( ... ))",
    cat: "control",
    level: "core",
    shell: "Bash / POSIX",
    short: "Tính toán số nguyên, tăng giảm biến đếm và so sánh số kiểu C.",
    explain: "$((a + b)) dùng để tính ra một giá trị số nguyên rồi gán vào biến hoặc in ra. (( ... )) (Bash) dùng để thực thi phép tính/tăng biến hoặc kiểm tra điều kiện số học ngay trong if/while.",
    syntax: "SUM=$((a + b * 2))  |  (( count += 1 ))",
    flags: [
      ["$((expr))", "Mở rộng thành kết quả số nguyên (chuẩn POSIX)"],
      ["(( expr ))", "Thực hiện tính toán; trả exit 0 nếu khác 0, trả 1 nếu kết quả bằng 0"],
      ["+ - * / % **", "Cộng, trừ, nhân, chia nguyên, chia dư, lũy thừa (Bash)"]
    ],
    example: "TOTAL=0\nfor n in 10 20 30; do\n  TOTAL=$((TOTAL + n))\ndone\necho \"Tổng = $TOTAL\"\n\nif (( TOTAL >= 50 )); then\n  echo \"Đạt ngưỡng 50\"\nfi",
    tip: "CẨN THẬN với set -e: khi count=0, lệnh ((count++)) trả về 0 (nghĩa là false -> exit code 1) làm script dừng đột ngột! Hãy viết count=$((count + 1)) hoặc ((++count)) cho an toàn tuyệt đối.",
    related: ["test-brackets", "awk", "bc"]
  },
  {
    id: "short-circuit",
    cmd: "&&  ||  ;",
    cat: "control",
    level: "core",
    shell: "Bash / POSIX",
    short: "Nối chuỗi lệnh theo điều kiện thành công (&&), thất bại (||) hoặc tuần tự (;).",
    explain: "Toán tử logic điều khiển mạch thực thi cực gọn trên 1 dòng: cmd1 && cmd2 chỉ chạy cmd2 nếu cmd1 thành công; cmd1 || cmd2 chỉ chạy cmd2 nếu cmd1 thất bại; cmd1 ; cmd2 chạy lần lượt bất chấp kết quả.",
    syntax: "cmd1 && cmd2 || fallback_cmd",
    flags: [
      ["&&", "AND: chỉ chạy vế phải khi vế trái exit 0 (thành công)"],
      ["||", "OR: chỉ chạy vế phải khi vế trái exit != 0 (thất bại)"],
      [";", "Chạy xong vế trái rồi luôn chạy tiếp vế phải"]
    ],
    example: "mkdir -p build && cd build\ncommand -v jq >/dev/null || { echo \"Chưa cài jq!\"; exit 1; }\nsudo apt update && sudo apt install -y curl git",
    tip: "Cảnh giác bẫy A && B || C: nếu A đúng nhưng B thất bại thì C VẪN chạy! Khi logic phức tạp hơn 1 bước, hãy dùng if/else cho chắc chắn.",
    related: ["if-else", "exit", "set-strict"]
  },
  {
    id: "select",
    cmd: "select",
    cat: "control",
    level: "mid",
    shell: "Bash Built-in",
    short: "Tạo menu tương tác đánh số 1, 2, 3... trong Terminal chỉ với 4 dòng code.",
    explain: "Khi làm script quản trị nội bộ muốn người dùng chọn môi trường (Dev / Staging / Prod) mà không cần nhớ cờ dòng lệnh, select tự động in danh sách đánh số và chờ nhập phím số.",
    syntax: "PS3=\"Chọn số: \"; select opt in A B C; do ...; break; done",
    flags: [
      ["PS3", "Biến đặt dòng nhắc nhập lựa chọn cho menu select"],
      ["$REPLY", "Chứa nguyên văn số/chuỗi người dùng vừa gõ"]
    ],
    example: "PS3=\"Chọn môi trường deploy: \"\nselect env in \"dev\" \"staging\" \"production\" \"Thoát\"; do\n  case \"$env\" in\n    dev|staging|production) echo \"Deploy lên $env\"; break ;;\n    \"Thoát\") exit 0 ;;\n    *) echo \"Lựa chọn không hợp lệ!\" ;;\n  esac\ndone",
    tip: "Luôn có lệnh break bên trong select khi chọn đúng, nếu không menu sẽ lặp hỏi mãi mãi.",
    related: ["case", "read"]
  },

  /* ===================== 3. NHẬP / XUẤT, PIPE & CHUYỂN HƯỚNG ===================== */
  {
    id: "echo",
    cmd: "echo",
    cat: "io",
    level: "core",
    shell: "Bash / POSIX",
    short: "In văn bản hoặc giá trị biến ra màn hình chuẩn (stdout).",
    explain: "Lệnh hiển thị phổ biến nhất trong mọi script để in log tiến độ hoặc đẩy chuỗi vào đường ống pipe. Dùng cờ -e để hiển thị màu ANSI hoặc ký tự xuống dòng \\n.",
    syntax: "echo [tuy_chon] \"noi dung\"",
    flags: [
      ["-n", "Không tự động xuống dòng ở cuối"],
      ["-e", "Diễn giải các mã escape như \\n (xuống dòng), \\t (tab), \\033[32m (màu xanh)"]
    ],
    example: "echo \"Bắt đầu sao lưu hệ thống...\"\necho -e \"\\033[32m[OK]\\033[0m Hoàn tất bước 1\"\necho \"Lỗi nghiêm trọng!\" >&2   # In ra stderr",
    tip: "Khi in biến bất kỳ từ người dùng (có thể bắt đầu bằng -n hoặc chứa \\), hãy dùng printf '%s\\n' \"$var\" thay cho echo để 100% chuẩn xác.",
    related: ["printf", "redirection", "tee"]
  },
  {
    id: "printf",
    cmd: "printf",
    cat: "io",
    level: "core",
    shell: "Bash / POSIX",
    short: "In định dạng chuẩn xác (căn cột, số thập phân, an toàn tuyệt đối với chuỗi bất kỳ).",
    explain: "printf hoạt động giống hệt printf trong C: không tự thêm xuống dòng (bạn chủ động ghi \\n), căn lề bảng cực đẹp và hoạt động đồng nhất 100% trên mọi hệ điều hành Linux/Ubuntu.",
    syntax: "printf \"dinh_dang\\n\" gia_tri1 gia_tri2",
    flags: [
      ["%s", "In chuỗi ký tự an toàn (không bao giờ diễn giải cờ -e hay escape)"],
      ["%d / %.2f", "In số nguyên / số thập phân 2 chữ số"],
      ["%-20s", "Căn trái trong khung rộng 20 ký tự để vẽ bảng CLI"],
      ["-v var", "Ghi kết quả trực tiếp vào biến var thay vì in ra màn hình (Bash)"]
    ],
    example: "printf \"%-16s %-10s %8s\\n\" \"DỊCH VỤ\" \"TRẠNG THÁI\" \"RAM\"\nprintf \"%-16s %-10s %6.1f MB\\n\" \"nginx\" \"ACTIVE\" 14.25\nprintf \"%-16s %-10s %6.1f MB\\n\" \"postgresql\" \"ACTIVE\" 128.4",
    tip: "Luôn đặt format string ở tham số đầu tiên: printf '%s\\n' \"$user_input\" (đúng), tránh viết printf \"$user_input\" (lỗi nếu chuỗi chứa dấu %).",
    related: ["echo", "paste-column", "awk"]
  },
  {
    id: "read",
    cmd: "read",
    cat: "io",
    level: "core",
    shell: "Bash Built-in",
    short: "Đọc dữ liệu nhập từ bàn phím người dùng hoặc đọc từng dòng từ file/pipe.",
    explain: "Dùng để hỏi xác nhận (y/n), nhập mật khẩu ẩn ký tự (-s), đặt thời gian chờ (-t), hoặc tách từng cột dữ liệu theo dấu phân cách IFS.",
    syntax: "read -rp \"Câu hỏi: \" BIEN",
    flags: [
      ["-r", "Luôn dùng! Ngăn không cho dấu \\ làm biến dạng chuỗi đọc vào"],
      ["-p \"...\"", "Hiển thị dòng nhắc ngay trên cùng một dòng (Bash)"],
      ["-s", "Ẩn ký tự khi gõ (dùng nhập mật khẩu, API key)"],
      ["-t 10", "Tự động thoát nếu người dùng không nhập sau 10 giây"],
      ["-n 1", "Chỉ đọc đúng 1 phím duy nhất (không cần nhấn Enter)"],
      ["-a arr", "Tách dòng đọc được thành các phần tử của mảng arr"]
    ],
    example: "read -rp \"Bạn chắc chắn muốn deploy production? [y/N]: \" ans\n[[ \"${ans,,}\" == \"y\" ]] || { echo \"Đã hủy.\"; exit 0; }\n\nread -rsp \"Nhập token bí mật: \" TOKEN; echo",
    tip: "Khi tách chuỗi bằng dấu phẩy: IFS=',' read -r name port host <<< \"web,8080,10.0.0.1\".",
    related: ["while-loop", "herestring", "unset"]
  },
  {
    id: "pipe",
    cmd: "| (Pipe)",
    cat: "io",
    level: "core",
    shell: "Bash / POSIX",
    short: "Nối đầu ra (stdout) của lệnh trước làm đầu vào (stdin) cho lệnh sau.",
    explain: "Pipe là linh hồn của triết lý Unix: kết hợp nhiều lệnh nhỏ làm 1 việc thật giỏi thành dây chuyền xử lý dữ liệu siêu mạnh mà không cần tạo file trung gian.",
    syntax: "lenh_1 | lenh_2 | lenh_3",
    flags: [
      ["|", "Chỉ truyền stdout (kênh 1) sang lệnh kế tiếp"],
      ["|&", "Truyền cả stdout và stderr (kênh 1 + 2) sang lệnh kế tiếp (Bash)"]
    ],
    example: "# Top 5 IP gửi nhiều request nhất trong log Nginx\nawk '{print $1}' /var/log/nginx/access.log \\\n  | sort \\\n  | uniq -c \\\n  | sort -nr \\\n  | head -n 5",
    tip: "Bật set -o pipefail ở đầu script để đảm bảo nếu lệnh đầu tiên trong chuỗi pipe gặp lỗi thì toàn bộ chuỗi báo lỗi.",
    related: ["redirection", "tee", "xargs", "set-strict"]
  },
  {
    id: "redirection",
    cmd: ">  >>  2>&1  /dev/null",
    cat: "io",
    level: "core",
    shell: "Bash / POSIX",
    short: "Chuyển hướng kết quả (stdout) và thông báo lỗi (stderr) ra file hoặc hố đen.",
    explain: "Mọi lệnh Linux có 3 luồng: 0 (stdin - đầu vào), 1 (stdout - kết quả bình thường), 2 (stderr - lỗi). Bạn có thể ghi đè file (>), ghi nối tiếp (>>), gộp cả lỗi và kết quả (2>&1), hoặc ẩn hoàn toàn vào /dev/null.",
    syntax: "cmd > out.log 2>&1  |  cmd >> app.log  |  cmd >/dev/null 2>&1",
    flags: [
      ["> file", "Ghi đè toàn bộ nội dung file (xóa nội dung cũ nếu có)"],
      [">> file", "Ghi nối thêm vào cuối file (dùng cho file log)"],
      ["2> err.log", "Chỉ ghi riêng thông báo lỗi (stderr) vào err.log"],
      ["2>&1", "Gộp stderr (2) vào cùng nơi stdout (1) đang trỏ tới"],
      ["&> file", "Cách viết ngắn của > file 2>&1 trong Bash"],
      [">/dev/null 2>&1", "Im lặng hoàn toàn — bỏ mọi output và lỗi"]
    ],
    example: "# Chạy backup và ghi toàn bộ log + lỗi vào file theo ngày\n./backup.sh >> /var/log/backup.log 2>&1\n\n# Kiểm tra gói đã cài mà không in gì ra màn hình\nif command -v git >/dev/null 2>&1; then\n  echo \"Đã có Git\"\nfi",
    tip: "Thứ tự RẤT quan trọng: cmd > file 2>&1 (ĐÚNG: gộp 2 vào file), còn cmd 2>&1 > file (SAI: lỗi vẫn bay ra màn hình!).",
    related: ["pipe", "tee", "exec", "heredoc"]
  },
  {
    id: "cat",
    cmd: "cat",
    cat: "io",
    level: "core",
    shell: "GNU Coreutils",
    short: "Đọc, nối nhiều tệp văn bản hoặc kết hợp Here-Doc để tạo file cấu hình.",
    explain: "Tên đầy đủ là concatenate (ghép nối). Trong script .sh, cat hay dùng nhất để ghép nhiều file cấu hình hoặc kết hợp với <<'EOF' để sinh file Nginx/systemd/docker-compose cực gọn.",
    syntax: "cat [tuy_chon] file1 [file2...]",
    flags: [
      ["-n", "Đánh số thứ tự từng dòng khi in"],
      ["-A", "Hiển thị cả ký tự ẩn (Tab là ^I, cuối dòng Windows là ^M$)"],
      ["-s", "Gộp nhiều dòng trống liên tiếp thành 1 dòng trống"]
    ],
    example: "# Tạo file service systemd tự động từ script .sh\ncat <<'EOF' | sudo tee /etc/systemd/system/myapp.service >/dev/null\n[Unit]\nDescription=My Ubuntu Service\n[Service]\nExecStart=/usr/local/bin/myapp\nRestart=always\nEOF",
    tip: "Tránh 'Useless Use of Cat': thay vì viết cat file.txt | grep foo, hãy viết thẳng grep foo file.txt sẽ nhanh hơn.",
    related: ["heredoc", "tee", "head-tail"]
  },
  {
    id: "tee",
    cmd: "tee",
    cat: "io",
    level: "core",
    shell: "GNU Coreutils",
    short: "Vừa hiển thị kết quả ra màn hình, vừa ghi đồng thời vào file (hỗ trợ ghi file cần sudo).",
    explain: "Giống ống chữ T trong ngành nước: chia dòng dữ liệu làm hai — 1 nhánh ra màn hình Terminal để bạn theo dõi trực tiếp, 1 nhánh ghi lưu vào file log. Ngoài ra sudo tee là cách chuẩn nhất để ghi vào file hệ thống như /etc/...",
    syntax: "cmd | tee [-a] output.log",
    flags: [
      ["-a", "Append: ghi nối thêm vào cuối file thay vì ghi đè"],
      ["sudo tee /etc/...", "Khắc phục lỗi 'Permission denied' khi dùng sudo echo > /etc/..."]
    ],
    example: "# Vừa xem tiến độ build vừa lưu log\n./build.sh 2>&1 | tee -a build.log\n\n# Ghi dòng cấu hình vào /etc/hosts bằng sudo tee\necho \"127.0.0.1 myapp.local\" | sudo tee -a /etc/hosts >/dev/null",
    tip: "Chạy sudo echo \"abc\" > /etc/file sẽ BỊ LỖI quyền vì dấu > do shell thường mở trước khi sudo chạy. Hãy luôn dùng echo \"abc\" | sudo tee /etc/file.",
    related: ["redirection", "cat", "sudo"]
  },
  {
    id: "heredoc",
    cmd: "<< 'EOF' (Here-Doc)",
    cat: "io",
    level: "core",
    shell: "Bash / POSIX",
    short: "Viết khối văn bản nhiều dòng ngay trong file .sh (tạo file config, in hướng dẫn, chạy SQL).",
    explain: "Thay vì viết hàng chục dòng echo liên tiếp, Here-Document cho phép bạn nhúng nguyên một khối văn bản nhiều dòng vào script. Bọc 'EOF' trong ngoặc đơn để giữ nguyên văn $BIEN, bỏ ngoặc đơn nếu muốn tự điền biến.",
    syntax: "cat <<'EOF' > file.conf\n...\nEOF",
    flags: [
      ["<<EOF", "Tự động thay thế $VAR và $(cmd) bên trong khối văn bản"],
      ["<<'EOF'", "Giữ nguyên văn 100%, không thay thế biến (an toàn cho Nginx/code)"],
      ["<<-'EOF'", "Cho phép thụt lề khối văn bản bằng phím Tab cho đẹp trong hàm"]
    ],
    example: "usage() {\n  cat <<EOF\nCách dùng: $0 [tuy_chon]\n  -e <env>    Môi trường (dev|prod)\n  -h          Hiển thị trợ giúp\nEOF\n}",
    tip: "Dòng đóng EOF phải đứng sát lề trái (không có khoảng trắng phía trước), trừ khi bạn dùng <<-'EOF' với ký tự Tab.",
    related: ["herestring", "cat", "tee"]
  },
  {
    id: "herestring",
    cmd: "<<< (Here-String)",
    cat: "io",
    level: "mid",
    shell: "Bash Built-in",
    short: "Đẩy nhanh một chuỗi biến vào stdin của lệnh mà không cần dùng echo ... |.",
    explain: "Here-String gọn hơn, nhanh hơn và đặc biệt không tạo subshell như pipe — giúp các biến bạn gán bằng read vẫn giữ được giá trị sau khi lệnh kết thúc!",
    syntax: "lenh <<< \"$chuoi\"",
    flags: [
      ["cmd <<< \"$var\"", "Truyền giá trị biến làm stdin cho cmd kèm 1 ký tự xuống dòng"]
    ],
    example: "# Tách chuỗi thành 3 biến ngay trong shell hiện tại\nLINE=\"ubuntu:24.04:noble\"\nIFS=':' read -r distro ver codename <<< \"$LINE\"\necho \"$distro bản $ver ($codename)\"\n\n# Kiểm tra chuỗi bằng grep không cần echo\ngrep -q \"noble\" <<< \"$LINE\" && echo \"Đúng Ubuntu 24.04!\"",
    tip: "Nếu viết echo \"a b\" | read x y thì x và y sẽ bị RỖNG sau dấu pipe vì chạy trong subshell! Đổi sang read x y <<< \"a b\" sẽ chạy chuẩn 100%.",
    related: ["read", "heredoc", "proc-sub"]
  },
  {
    id: "proc-sub",
    cmd: "<(cmd) (Process Substitution)",
    cat: "io",
    level: "adv",
    shell: "Bash Built-in",
    short: "Biến output của một lệnh thành một tệp ảo để truyền vào lệnh cần tham số file (như diff).",
    explain: "Nhiều lệnh (như diff, comm, paste) đòi hỏi 2 tên file đầu vào. Thay vì lưu ra 2 file tạm rồi xóa, <(cmd) tạo sẵn một đường ống /dev/fd/63 như file thật.",
    syntax: "diff <(cmd1) <(cmd2)",
    flags: [
      ["<(cmd)", "Biến output của cmd thành file chỉ đọc"],
      [">(cmd)", "Biến input của cmd thành file để ghi vào (vd: tee >(gzip > a.gz))"]
    ],
    example: "# So sánh danh sách gói cài đặt giữa 2 máy mà không tạo file tạm\ndiff -u <(sort local-pkgs.txt) <(ssh srv 'dpkg --get-selections' | sort)\n\n# Tránh lỗi subshell khi đọc kết quả find vào vòng while\nwhile IFS= read -r -d '' f; do\n  ((COUNT++))\ndone < <(find . -name '*.sh' -print0)\necho \"Tổng số file .sh: $COUNT\"",
    tip: "Mẹo vàng: dùng done < <(find ...) thay cho find ... | while ... giúp biến đếm bên trong vòng lặp không bị mất giá trị khi thoát vòng lặp!",
    related: ["diff", "while-loop", "herestring"]
  },
  {
    id: "xargs",
    cmd: "xargs",
    cat: "io",
    level: "mid",
    shell: "GNU Findutils",
    short: "Nhận danh sách từ stdin và gom thành tham số chạy lệnh khác (hỗ trợ chạy đa luồng -P).",
    explain: "Một số lệnh như rm, chmod, cp không đọc tên file từ pipe. xargs nhận danh sách từ find/grep rồi truyền làm tham số cho các lệnh đó, thậm chí chạy song song nhiều nhân CPU bằng -P.",
    syntax: "find . -name '*.tmp' -print0 | xargs -0 -r rm -f",
    flags: [
      ["-0", "Tách phần tử bằng ký tự NULL (ghép đôi với find -print0 — an toàn tuyệt đối với dấu cách)"],
      ["-r", "Không chạy lệnh nếu đầu vào rỗng (tránh lỗi xóa nhầm/báo lỗi vô ích)"],
      ["-P N", "Chạy song song tối đa N tiến trình cùng lúc (tăng tốc cực mạnh)"],
      ["-n K", "Mỗi lần gọi lệnh chỉ truyền tối đa K tham số"],
      ["-I {}", "Đặt vị trí chèn từng phần tử bằng ký hiệu {}"]
    ],
    example: "# Nén song song 4 file log cùng lúc tận dụng đa nhân CPU\nfind /var/log/myapp -name '*.log' -mtime +1 -print0 \\\n  | xargs -0 -r -P 4 -n 1 gzip -9",
    tip: "Luôn ghép cặp find ... -print0 | xargs -0 -r để tên file chứa dấu cách, ngoặc đơn hay xuống dòng không bao giờ làm hỏng script.",
    related: ["find", "pipe", "wait"]
  },
  {
    id: "exec",
    cmd: "exec",
    cat: "io",
    level: "adv",
    shell: "Bash / POSIX",
    short: "Thay thế tiến trình shell bằng lệnh khác (dùng trong Docker entrypoint) hoặc chuyển hướng toàn script.",
    explain: "exec có 2 công dụng cực hay trong Ubuntu: (1) exec app sẽ thay thế tiến trình bash bằng app để app nhận tín hiệu dừng SIGTERM trực tiếp, và (2) exec > >(tee log) ghi log tự động cho toàn bộ script phía dưới.",
    syntax: "exec /usr/bin/myapp \"$@\"   |   exec > >(tee -a run.log) 2>&1",
    flags: [
      ["exec cmd", "Thay thế PID hiện tại bằng cmd (tiết kiệm RAM, truyền đúng tín hiệu OS)"],
      ["exec > file 2>&1", "Mọi lệnh echo/lỗi từ dòng này trở đi tự động ghi vào file"]
    ],
    example: "# Ghi log toàn bộ script tự động ra vừa màn hình vừa file\nexec > >(tee -a /var/log/deploy.log) 2>&1\necho \"Dòng này tự động được lưu log!\"\n\n# Ở cuối Docker entrypoint.sh:\nexec nginx -g 'daemon off;'",
    tip: "Mọi dòng code viết SAU exec cmd sẽ không bao giờ được chạy vì tiến trình Bash đã biến thành cmd.",
    related: ["redirection", "tee", "trap"]
  },

  /* ===================== 4. TỆP & THƯ MỤC ===================== */
  {
    id: "cd-pwd",
    cmd: "cd / pwd",
    cat: "files",
    level: "core",
    shell: "Bash / POSIX",
    short: "Di chuyển thư mục làm việc (cd) và in đường dẫn thư mục hiện tại (pwd).",
    explain: "Trong script .sh, luôn cẩn thận khi dùng cd vì nếu thư mục đích không tồn tại mà không dừng, các lệnh sau sẽ chạy nhầm chỗ. Chuẩn nhất là lấy SCRIPT_DIR từ chính vị trí file .sh.",
    syntax: "cd /duong/dan || exit 1   |   pwd -P",
    flags: [
      ["cd -", "Quay lại ngay thư mục vừa đứng trước đó"],
      ["cd ~ / cd", "Về thư mục cá nhân $HOME của người dùng"],
      ["pwd -P", "In đường dẫn vật lý thật (giải quyết hết symlink)"],
      ["pushd / popd", "Chuyển thư mục có nhớ ngăn xếp để quay về dễ dàng"]
    ],
    example: "# Lấy đúng thư mục chứa file .sh hiện tại (kể cả khi gọi từ nơi khác)\nSCRIPT_DIR=\"$(cd -- \"$(dirname -- \"${BASH_SOURCE[0]}\")\" && pwd -P)\"\ncd \"$SCRIPT_DIR\" || exit 1\necho \"Đang đứng tại: $(pwd)\"",
    tip: "Nếu chỉ cần chạy 1–2 lệnh trong thư mục khác mà không muốn đổi thư mục của cả script, hãy bọc trong subshell: (cd build && make).",
    related: ["basename", "realpath", "ls"]
  },
  {
    id: "ls",
    cmd: "ls",
    cat: "files",
    level: "core",
    shell: "GNU Coreutils",
    short: "Liệt kê tệp và thư mục kèm quyền hạn, dung lượng và ngày sửa.",
    explain: "Lệnh quen thuộc nhất khi thao tác tay trên Ubuntu để kiểm tra thư mục, quyền thực thi (+x) và kích thước file. Lưu ý: dùng ls để xem cho người đọc, còn để lặp trong script hãy dùng glob (*) hoặc find.",
    syntax: "ls -lah [thu_muc]",
    flags: [
      ["-l", "Hiển thị chi tiết (quyền rwx, chủ sở hữu, kích thước, ngày sửa)"],
      ["-a", "Hiện cả file ẩn bắt đầu bằng dấu chấm (như .env, .bashrc)"],
      ["-h", "Dung lượng dễ đọc cho người (KB, MB, GB)"],
      ["-t / -r", "Sắp xếp theo thời gian mới nhất (-t), đảo ngược (-r)"],
      ["-S", "Sắp xếp theo dung lượng từ lớn đến nhỏ"]
    ],
    example: "# Xem tất cả file trong thư mục, file mới sửa nằm dưới cùng\nls -lahtr /var/log/nginx\n\n# Kiểm tra nhanh quyền của file script\nls -l deploy.sh",
    tip: "Trong file .sh, KHÔNG parse kết quả của ls (như for f in $(ls)). Hãy dùng for f in dir/* hoặc find.",
    related: ["find", "stat", "tree", "chmod"]
  },
  {
    id: "mkdir",
    cmd: "mkdir",
    cat: "files",
    level: "core",
    shell: "GNU Coreutils",
    short: "Tạo thư mục mới (luôn dùng -p trong .sh để tránh lỗi khi thư mục đã tồn tại).",
    explain: "Trong script tự động hóa, mkdir -p vừa tự tạo các thư mục cha còn thiếu, vừa KHÔNG báo lỗi nếu thư mục đã có sẵn — đảm bảo script chạy đi chạy lại nhiều lần vẫn mượt (idempotent).",
    syntax: "mkdir -p [-m 755] duong/dan/thu/muc",
    flags: [
      ["-p", "Tạo luôn thư mục cha nếu chưa có & không báo lỗi nếu đã tồn tại"],
      ["-m 700", "Gán luôn quyền bảo mật ngay lúc tạo thư mục"],
      ["-v", "In thông báo mỗi khi tạo xong một thư mục"]
    ],
    example: "mkdir -p build/{bin,logs,tmp}\nmkdir -p -m 700 \"$HOME/.ssh\"",
    tip: "Tận dụng brace expansion mkdir -p app/{src,tests,config} để tạo cấu trúc nhiều thư mục con trong 1 lệnh.",
    related: ["mktemp", "rm", "chmod"]
  },
  {
    id: "cp",
    cmd: "cp",
    cat: "files",
    level: "core",
    shell: "GNU Coreutils",
    short: "Sao chép tệp hoặc toàn bộ cây thư mục (giữ nguyên quyền và thời gian với -a).",
    explain: "Dùng để sao lưu file cấu hình trước khi sửa, hoặc sao chép sản phẩm build. Cờ -a (archive) cực quan trọng trong script vì nó sao chép đệ quy và giữ nguyên toàn bộ quyền, symlink, timestamp.",
    syntax: "cp -a nguon dich",
    flags: [
      ["-r / -R", "Sao chép đệ quy cả thư mục và nội dung bên trong"],
      ["-a", "Archive: tương đương -dR --preserve=all (giữ nguyên quyền, symlink, ngày)"],
      ["-u", "Chỉ copy nếu file nguồn mới hơn file đích"],
      ["-v", "Hiển thị danh sách từng file đang được copy"],
      ["-f", "Ghi đè ép buộc nếu file đích không cho ghi"]
    ],
    example: "# Tạo bản sao lưu cấu hình kèm ngày tháng trước khi sửa\ncp -a /etc/nginx/nginx.conf \"/etc/nginx/nginx.conf.bak.$(date +%F)\"\n\n# Copy toàn bộ thư mục build\ncp -a ./dist/. /var/www/html/",
    tip: "Thêm /. ở cuối thư mục nguồn (./dist/.) giúp copy mọi file kể cả file ẩn (.htaccess) vào thẳng thư mục đích mà không tạo lồng thêm 1 cấp thư mục.",
    related: ["rsync", "mv", "rm"]
  },
  {
    id: "mv",
    cmd: "mv",
    cat: "files",
    level: "core",
    shell: "GNU Coreutils",
    short: "Di chuyển hoặc đổi tên tệp/thư mục — hỗ trợ thay thế file nguyên tử (atomic).",
    explain: "Ngoài việc đổi tên/di chuyển, mv trên cùng một phân vùng đĩa là thao tác nguyên tử (atomic): viết dữ liệu vào file.tmp trước rồi mv file.tmp file.conf giúp không bao giờ sinh ra file hỏng nửa chừng khi mất điện.",
    syntax: "mv [-f|-n|-v] nguon dich",
    flags: [
      ["-f", "Ghi đè không hỏi xác nhận"],
      ["-n", "Không ghi đè nếu file đích đã tồn tại"],
      ["-v", "In ra file vừa di chuyển/đổi tên"]
    ],
    example: "# Ghi file cấu hình an toàn (atomic write)\njq '.version = \"2.0\"' config.json > config.json.tmp\nmv -f config.json.tmp config.json",
    tip: "Không bao giờ vừa đọc vừa ghi đè cùng 1 file bằng dấu > (như sort a.txt > a.txt sẽ làm file TRẮNG TINH!). Luôn ghi ra file .tmp rồi mv vào file gốc.",
    related: ["cp", "mktemp", "rm"]
  },
  {
    id: "rm",
    cmd: "rm",
    cat: "files",
    level: "core",
    danger: true,
    warn: "Cẩn trọng tối đa: rm xóa vĩnh viễn không qua Thùng rác! Trong .sh, nếu biến $DIR bị rỗng mà viết rm -rf \"$DIR\"/* sẽ thành rm -rf /* phá hủy toàn bộ hệ thống!",
    shell: "GNU Coreutils",
    short: "Xóa tệp hoặc thư mục vĩnh viễn (cần đặc biệt cẩn thận khi dùng biến trong .sh).",
    explain: "Dùng để dọn dẹp thư mục build hoặc file tạm. Trong script .sh, luôn kết hợp set -u hoặc cú pháp an toàn \"${DIR:?}\" để chắc chắn biến không bao giờ rỗng trước khi gọi rm -rf.",
    syntax: "rm -rf \"${TARGET_DIR:?}\"",
    flags: [
      ["-f", "Force: không hỏi và không báo lỗi nếu file không tồn tại"],
      ["-r", "Recursive: xóa đệ quy cả thư mục và toàn bộ file con"],
      ["-v", "In tên từng file đã xóa"],
      ["--one-file-system", "Ngăn xóa lan sang ổ đĩa/mount point khác"]
    ],
    example: "# Cách viết AN TOÀN trong file .sh:\nBUILD_DIR=\"./build\"\nrm -rf \"${BUILD_DIR:?Biến BUILD_DIR rỗng!}\"\n\n# Xóa file tạm riêng lẻ\nrm -f /tmp/my-app-*.pid",
    tip: "Quy tắc sinh tử: KHÔNG BAO GIỜ viết rm -rf $VAR/* mà không kiểm tra! Luôn viết rm -rf \"${VAR:?}/\" hoặc dùng mktemp -d.",
    related: ["mktemp", "trap", "find"]
  },
  {
    id: "touch",
    cmd: "touch",
    cat: "files",
    level: "core",
    shell: "GNU Coreutils",
    short: "Tạo file rỗng mới hoặc cập nhật thời gian sửa đổi (timestamp) của file sẵn có.",
    explain: "Rất hay dùng trong .sh để tạo file đánh dấu (flag/lock file), đảm bảo file log tồn tại trước khi gọi tail -f hoặc kiểm tra quyền ghi vào một thư mục.",
    syntax: "touch file.log",
    flags: [
      ["-c", "Chỉ cập nhật thời gian nếu file đã có, không tạo file mới"],
      ["-d \"2026-01-01\"", "Đặt thời gian sửa đổi cụ thể cho file (hữu ích khi test find -mtime)"]
    ],
    example: "mkdir -p /var/log/myapp\ntouch /var/log/myapp/app.log\nchmod 640 /var/log/myapp/app.log",
    tip: "Cần làm rỗng (xóa nội dung nhưng giữ nguyên file và quyền)? Dùng : > app.log hoặc truncate -s 0 app.log.",
    related: ["mkdir", "stat", "chmod"]
  },
  {
    id: "ln",
    cmd: "ln -s",
    cat: "files",
    level: "mid",
    shell: "GNU Coreutils",
    short: "Tạo liên kết mềm (symlink) để chuyển đổi phiên bản deploy hoặc cài lệnh vào PATH.",
    explain: "Symlink giống như lối tắt siêu linh hoạt. Chiến lược deploy Zero-Downtime trên Ubuntu thường giải nén bản mới vào releases/v2 rồi dùng ln -sfn trỏ current -> releases/v2 trong tích tắc.",
    syntax: "ln -sfn /duong/dan/that /duong/dan/symlink",
    flags: [
      ["-s", "Tạo symbolic link (liên kết mềm — dùng 99% trường hợp)"],
      ["-f", "Ghi đè nếu symlink đích đã tồn tại"],
      ["-n", "Quan trọng! Không đi vào bên trong nếu đích đang là symlink trỏ tới thư mục"]
    ],
    example: "# Bật site Nginx trên Ubuntu\nsudo ln -sfn /etc/nginx/sites-available/app.conf /etc/nginx/sites-enabled/app.conf\n\n# Chuyển bản release hiện hành tức thì\nln -sfn /srv/app/releases/20261229 /srv/app/current",
    tip: "Nhớ bộ 3 chữ vàng ln -sfn và luôn dùng đường dẫn tuyệt đối cho đích để symlink không bị gãy khi di chuyển.",
    related: ["realpath", "ls", "rsync"]
  },
  {
    id: "find",
    cmd: "find",
    cat: "files",
    level: "core",
    shell: "GNU Findutils",
    short: "Tìm kiếm tệp/thư mục theo tên, dung lượng, ngày sửa, quyền hạn và thực thi lệnh lên kết quả.",
    explain: "Công cụ tìm kiếm toàn năng nhất trên Ubuntu. Dùng cực nhiều trong script để dọn log cũ hơn 14 ngày, tìm mọi file .sh để cấp quyền +x, hoặc quét các file lớn bất thường chiếm ổ cứng.",
    syntax: "find <thu_muc> [dieu_kien] [hanh_dong]",
    flags: [
      ["-type f / -type d", "Chỉ tìm tệp thường (-type f) hoặc thư mục (-type d)"],
      ["-name '*.sh' / -iname", "Khớp tên file (-iname không phân biệt hoa/thường)"],
      ["-mtime +14", "Tìm file sửa đổi cũ hơn 14 ngày (-mtime -1: trong 24h qua)"],
      ["-size +100M", "Tìm file nặng trên 100 MB"],
      ["-maxdepth 2", "Giới hạn độ sâu thư mục quét"],
      ["-delete", "Xóa trực tiếp các file tìm thấy (nên chạy thử không có -delete trước!)"],
      ["-exec cmd {} +", "Chạy lệnh lên các file tìm thấy (nhanh và an toàn tên có dấu cách)"]
    ],
    example: "# Xóa bản backup cũ hơn 14 ngày\nfind /var/backups/db -type f -name '*.tar.gz' -mtime +14 -delete\n\n# Cấp quyền thực thi cho mọi file .sh trong scripts/\nfind ./scripts -type f -name '*.sh' -exec chmod +x {} +",
    tip: "Luôn chạy find mà CHƯA có -delete để kiểm tra danh sách trước. Và đặt -delete ở vị trí CUỐI CÙNG của câu lệnh!",
    related: ["xargs", "grep", "ls", "du"]
  },
  {
    id: "realpath",
    cmd: "realpath / readlink -f",
    cat: "files",
    level: "mid",
    shell: "GNU Coreutils",
    short: "Chuyển đường dẫn tương đối (../app) hoặc symlink thành đường dẫn tuyệt đối chuẩn hóa.",
    explain: "Giúp script luôn biết chính xác vị trí thực sự của một tệp trên ổ đĩa, tránh nhầm lẫn khi script được gọi thông qua symlink trong /usr/local/bin.",
    syntax: "realpath ./relative/path",
    flags: [
      ["realpath file", "Trả về đường dẫn tuyệt đối đầy đủ (sẵn có trên mọi Ubuntu mới)"],
      ["readlink -f file", "Tương đương realpath, tương thích ngược cả Linux rất cũ"],
      ["--relative-to=DIR", "Tính đường dẫn tương đối so với thư mục DIR"]
    ],
    example: "SCRIPT_PATH=\"$(realpath \"${BASH_SOURCE[0]}\")\"\nSCRIPT_DIR=\"$(dirname \"$SCRIPT_PATH\")\"\necho \"Đường dẫn thật của script: $SCRIPT_PATH\"",
    tip: "Dùng realpath \"${BASH_SOURCE[0]}\" đặc biệt hữu ích nếu bạn tạo symlink của script vào /usr/local/bin để chạy từ bất cứ đâu.",
    related: ["dirname", "basename", "ln", "cd-pwd"]
  },
  {
    id: "basename",
    cmd: "basename / dirname",
    cat: "files",
    level: "core",
    shell: "GNU Coreutils",
    short: "Tách lấy tên tệp (basename) hoặc đường dẫn thư mục chứa tệp (dirname).",
    explain: "Hai công cụ cắt ghép đường dẫn cơ bản trong mọi file .sh: dirname lấy thư mục cha, basename lấy tên file cuối cùng (có thể cắt luôn đuôi mở rộng).",
    syntax: "basename /a/b/app.sh .sh   |   dirname /a/b/app.sh",
    flags: [
      ["basename path [suffix]", "Trả về tên file, tùy chọn cắt bỏ đuôi suffix (vd: .tar.gz)"],
      ["dirname path", "Trả về đường dẫn thư mục chứa file đó"]
    ],
    example: "FULL=\"/var/backups/database.sql.gz\"\necho \"Thư mục: $(dirname \"$FULL\")\"         # /var/backups\necho \"Tên file: $(basename \"$FULL\")\"       # database.sql.gz\necho \"Bỏ đuôi: $(basename \"$FULL\" .gz)\"    # database.sql",
    tip: "Nếu chạy trong vòng lặp hàng nghìn file, dùng Parameter Expansion ${FULL##*/} và ${FULL%/*} sẽ nhanh gấp trăm lần vì không phải mở tiến trình ngoài.",
    related: ["realpath", "param-expansion", "cd-pwd"]
  },
  {
    id: "mktemp",
    cmd: "mktemp",
    cat: "files",
    level: "mid",
    shell: "GNU Coreutils",
    short: "Tạo tệp tạm hoặc thư mục tạm có tên ngẫu nhiên duy nhất, an toàn tuyệt đối.",
    explain: "Tuyệt đối KHÔNG tự đặt tên cố định như /tmp/temp.txt trong script vì hai lần chạy song song sẽ đè lên nhau và gây lỗ hổng bảo mật symlink. mktemp tự tạo tên duy nhất với quyền 600/700.",
    syntax: "TMP_FILE=\"$(mktemp)\"   |   TMP_DIR=\"$(mktemp -d)\"",
    flags: [
      ["-d", "Tạo thư mục tạm thay vì tệp tạm"],
      ["-t prefix.XXXXXX", "Đặt tiền tố dễ nhận diện trong /tmp (XXXXXX là ký tự ngẫu nhiên)"]
    ],
    example: "TMP_DIR=\"$(mktemp -d -t deploy.XXXXXX)\"\ntrap 'rm -rf \"$TMP_DIR\"' EXIT\n\ncurl -fsSL https://example.com/pkg.tgz -o \"$TMP_DIR/pkg.tgz\"\ntar -xzf \"$TMP_DIR/pkg.tgz\" -C \"$TMP_DIR\"",
    tip: "Luôn ghép cặp mktemp với trap 'rm -rf \"$TMP_DIR\"' EXIT để không bao giờ để lại rác trong /tmp.",
    related: ["trap", "rm", "mkdir"]
  },
  {
    id: "stat",
    cmd: "stat / file",
    cat: "files",
    level: "mid",
    shell: "GNU Coreutils",
    short: "Lấy thông tin siêu dữ liệu chính xác của tệp: kích thước byte, quyền số, ngày sửa, loại file.",
    explain: "Trong script, đừng cố cắt cột từ ls -l để lấy kích thước hay quyền file! stat -c trả về đúng con số sạch sẽ để tính toán ngay, còn lệnh file nhận diện đúng định dạng thực (ELF, PNG, UTF-8, CRLF) bất kể đuôi tên.",
    syntax: "stat -c '%s' file.bin   |   file script.sh",
    flags: [
      ["stat -c '%s'", "Lấy chính xác dung lượng theo byte"],
      ["stat -c '%a'", "Lấy quyền dạng số bát phân (vd: 755, 644)"],
      ["stat -c '%Y'", "Lấy thời điểm sửa cuối dạng Unix timestamp (giây)"],
      ["file -b --mime-type", "Trả về chuẩn MIME type của tệp (vd: application/gzip)"]
    ],
    example: "SIZE=$(stat -c '%s' backup.tar.gz)\nif (( SIZE < 1024 )); then\n  echo \"Cảnh báo: file backup nhỏ bất thường ($SIZE bytes)!\" >&2\nfi\nfile deploy.sh   # Kiểm tra xem có bị dính CRLF Windows không",
    tip: "Chạy file script.sh: nếu thấy dòng 'with CRLF line terminators', file bị lưu kiểu Windows và sẽ lỗi khi chạy trên Ubuntu!",
    related: ["ls", "du", "chmod"]
  },
  {
    id: "du-df",
    cmd: "du / df",
    cat: "files",
    level: "core",
    shell: "GNU Coreutils",
    short: "Kiểm tra dung lượng thư mục (du) và không gian đĩa trống toàn hệ thống (df).",
    explain: "Cặp lệnh không thể thiếu trong script giám sát máy chủ Ubuntu: df kiểm tra phân vùng đĩa có sắp đầy không (vd > 85% thì gửi cảnh báo), còn du tìm ra thư mục nào đang ngốn dung lượng nhất.",
    syntax: "df -h   |   du -sh /var/log/*",
    flags: [
      ["df -h", "Xem dung lượng trống/đã dùng của các ổ đĩa theo GB/MB"],
      ["df --output=pcent /", "Lấy đúng phần trăm đã dùng của ổ gốc / cho script cảnh báo"],
      ["du -sh *", "Tính tổng dung lượng từng mục trong thư mục hiện tại"],
      ["du -h --max-depth=1", "Xem dung lượng từng thư mục con cấp 1"]
    ],
    example: "# Cảnh báo trong script nếu phân vùng / vượt 85%\nUSAGE=$(df --output=pcent / | tail -n 1 | tr -dc '0-9')\nif (( USAGE >= 85 )); then\n  echo \"CẢNH BÁO: Ổ đĩa đã đầy ${USAGE}%!\"\nfi\n\n# Top 10 thư mục nặng nhất trong /var\ndu -hx --max-depth=1 /var | sort -hr | head -n 10",
    tip: "Cờ -x trong du -hx giúp không quét lan sang các ổ đĩa mount khác.",
    related: ["lsblk-mount", "sort-uniq", "find"]
  },
  {
    id: "rsync",
    cmd: "rsync",
    cat: "files",
    level: "core",
    shell: "Ubuntu / Delta Sync",
    short: "Đồng bộ tệp nội bộ hoặc qua SSH siêu nhanh — chỉ truyền phần dữ liệu thay đổi.",
    explain: "Vua của các tác vụ backup và deploy trên Ubuntu. Khác với cp/scp chép lại toàn bộ từ đầu, rsync so sánh sai khác (delta) nên lần chạy sau chỉ mất vài giây, đồng thời hỗ trợ bỏ qua thư mục (--exclude) và chạy thử (--dry-run).",
    syntax: "rsync -avz --delete --exclude='node_modules' src/ user@host:/srv/app/",
    flags: [
      ["-a", "Archive: giữ nguyên thư mục con, symlink, quyền hạn, timestamp"],
      ["-v / -P", "Hiển thị chi tiết (-v) và thanh tiến độ + tiếp tục khi đứt mạng (-P)"],
      ["-z", "Nén dữ liệu khi truyền qua mạng"],
      ["--delete", "Xóa ở đích những file đã bị xóa ở nguồn (đồng bộ gương 1:1)"],
      ["--dry-run (-n)", "Chạy thử để xem trước những file nào sẽ thay đổi — cực an toàn!"],
      ["--exclude='...'", "Bỏ qua file/thư mục không muốn đồng bộ (.git, .env, build)"]
    ],
    example: "rsync -avzP --delete \\\n  --exclude='.git' --exclude='.env' \\\n  ./dist/ ubuntu@10.0.1.20:/var/www/app/",
    tip: "Chú ý dấu gạch chéo / cuối thư mục nguồn: ./dist/ copy NỘI DUNG bên trong dist vào đích; ./dist (không có /) tạo thêm thư mục con dist/ ở đích!",
    related: ["scp", "ssh", "cp", "tar"]
  },

  /* ===================== 5. XỬ LÝ VĂN BẢN & REGEX ===================== */
  {
    id: "grep",
    cmd: "grep",
    cat: "text",
    level: "core",
    shell: "GNU / POSIX",
    short: "Tìm kiếm chuỗi hoặc biểu thức chính quy (Regex) trong tệp và đầu ra pipe cực nhanh.",
    explain: "Một trong 3 trụ cột xử lý văn bản (cùng sed và awk). Trong script .sh, grep vừa dùng để lọc log tìm lỗi, vừa dùng với cờ -q để kiểm tra xem chuỗi có tồn tại hay không trong câu lệnh if.",
    syntax: "grep -rnE 'mau_regex' duong/dan",
    flags: [
      ["-i", "Không phân biệt chữ HOA / chữ thường"],
      ["-r / -n", "Tìm đệ quy trong thư mục (-r) và hiện số dòng (-n)"],
      ["-E", "Bật Extended Regex (hỗ trợ |, +, ?, () mà không cần gạch chéo)"],
      ["-v", "Đảo ngược: lấy các dòng KHÔNG khớp mẫu (hay dùng lọc bỏ comment)"],
      ["-q", "Im lặng: không in gì, chỉ trả exit code 0/1 cho câu lệnh if"],
      ["-o", "Chỉ in đúng phần chuỗi khớp thay vì cả dòng"],
      ["-C 3", "Hiển thị thêm 3 dòng ngữ cảnh trước và sau dòng tìm thấy"]
    ],
    example: "# Kiểm tra nhanh trong if với -q\nif grep -qE '^PermitRootLogin\\s+yes' /etc/ssh/sshd_config; then\n  echo \"Cảnh báo: Root SSH đang mở!\"\nfi\n\n# Lọc bỏ dòng trống và dòng comment #\ngrep -vE '^\\s*(#|$)' /etc/nginx/nginx.conf",
    tip: "Tìm chuỗi cố định không phải Regex (như địa chỉ IP 192.168.1.1 có dấu chấm)? Dùng grep -F để chạy nhanh hơn và không sợ dấu chấm khớp nhầm ký tự bất kỳ.",
    related: ["awk", "sed", "find", "pipe"]
  },
  {
    id: "sed",
    cmd: "sed",
    cat: "text",
    level: "core",
    shell: "GNU Stream Editor",
    short: "Biên tập văn bản tự động theo dòng: tìm & thay thế, xóa dòng, sửa file cấu hình trực tiếp.",
    explain: "Trong script Ubuntu, sed là công cụ số 1 để tự động chỉnh sửa file cấu hình (.conf, .env, .yaml) mà không cần mở trình soạn thảo bằng tay.",
    syntax: "sed -i 's/cu/moi/g' file.conf",
    flags: [
      ["s/a/b/g", "Thay thế mọi lần xuất hiện của a thành b trên mỗi dòng"],
      ["-i / -i.bak", "Sửa trực tiếp lên file gốc (-i.bak tạo thêm file sao lưu .bak)"],
      ["-E", "Dùng Extended Regex dễ đọc hơn"],
      ["-n '10,20p'", "Chỉ in từ dòng 10 đến dòng 20"],
      ["'/mau/d'", "Xóa toàn bộ các dòng khớp với mẫu"]
    ],
    example: "# Thay đổi cổng trong file cấu hình (dùng dấu | làm phân cách khi có dấu /)\nsed -i.bak 's|^PORT=.*|PORT=9090|' .env\n\n# Xóa ký tự xuống dòng Windows (CRLF) khỏi file .sh\nsed -i 's/\\r$//' deploy.sh\n\n# In đúng từ dòng 5 đến 15 của file log\nsed -n '5,15p' app.log",
    tip: "Khi chuỗi cần thay có chứa đường dẫn /var/www/..., đừng dùng s/// mà hãy đổi sang dấu phân cách khác như s|/var/www|/srv/app|g cho dễ đọc!",
    related: ["awk", "grep", "tr"]
  },
  {
    id: "awk",
    cmd: "awk",
    cat: "text",
    level: "mid",
    shell: "GNU / POSIX",
    short: "Ngôn ngữ xử lý văn bản theo cột, lọc theo điều kiện và tính tổng/trung bình dữ liệu.",
    explain: "awk tự động tách từng dòng thành các cột $1, $2, $3... ($NF là cột cuối cùng). Bạn có thể lọc cột theo điều kiện số học và cộng dồn kết quả trong khối END chỉ với 1 dòng lệnh.",
    syntax: "awk -F',' 'dieu_kien { hanh_dong }' file.csv",
    flags: [
      ["-F ','", "Chọn ký tự phân cách cột (mặc định là khoảng trắng/tab)"],
      ["$1, $2, $NF", "Cột 1, cột 2, và cột cuối cùng của dòng ($0 là cả dòng)"],
      ["NR", "Số thứ tự dòng hiện tại (NR > 1 để bỏ dòng tiêu đề CSV)"],
      ["-v k=\"$VAR\"", "Truyền biến của Bash vào trong chương trình awk an toàn"],
      ["BEGIN{} / END{}", "Chạy 1 lần trước khi đọc file / sau khi đọc xong để in tổng"]
    ],
    example: "# Tính tổng dung lượng cột thứ 3 của file CSV (bỏ dòng tiêu đề)\nawk -F',' 'NR>1 { sum += $3 } END { printf \"Tổng: %.2f MB\\n\", sum }' report.csv\n\n# Lấy danh sách user có UID >= 1000 trên Ubuntu\nawk -F':' '$3 >= 1000 && $1 != \"nobody\" { print $1, $6 }' /etc/passwd",
    tip: "Luôn bọc đoạn mã awk trong ngoặc đơn '...' để Bash không hiểu nhầm $1, $2 thành tham số của script!",
    related: ["grep", "sed", "cut", "sort-uniq"]
  },
  {
    id: "cut",
    cmd: "cut",
    cat: "text",
    level: "core",
    shell: "GNU Coreutils",
    short: "Cắt nhanh một hoặc nhiều cột đơn giản theo ký tự phân cách cố định.",
    explain: "Nhẹ và cực dễ nhớ hơn awk khi dữ liệu tách bằng đúng 1 ký tự cố định như dấu hai chấm (:), dấu phẩy (,) hoặc dấu bằng (=).",
    syntax: "cut -d':' -f1,3 /etc/passwd",
    flags: [
      ["-d ':'", "Ký tự phân cách cột (delimiter)"],
      ["-f 1,3 / -f 2-", "Chọn cột số 1 và 3, hoặc từ cột 2 đến hết dòng"],
      ["-c 1-10", "Cắt theo vị trí ký tự từ 1 đến 10"]
    ],
    example: "# Lấy giá trị sau dấu = đầu tiên (kể cả khi giá trị có chứa dấu =)\ngrep '^DATABASE_URL=' .env | cut -d'=' -f2-\n\n# Liệt kê toàn bộ tên tài khoản hệ thống\ncut -d':' -f1 /etc/passwd",
    tip: "cut chỉ hợp khi dấu phân cách là 1 ký tự đơn chính xác; nếu cột cách nhau bằng nhiều khoảng trắng không đều, hãy dùng awk thay cho cut.",
    related: ["awk", "tr", "paste"]
  },
  {
    id: "sort-uniq",
    cmd: "sort / uniq",
    cat: "text",
    level: "core",
    shell: "GNU Coreutils",
    short: "Sắp xếp dòng theo chữ/số/dung lượng (sort) và lọc trùng/đếm tần suất (uniq).",
    explain: "Bộ đôi không thể tách rời khi phân tích log trong .sh. Nhớ nguyên tắc: uniq chỉ gom các dòng trùng NẰM CẠNH NHAU, nên gần như luôn phải chạy sort trước uniq.",
    syntax: "sort file.txt | uniq -c | sort -nr",
    flags: [
      ["sort -n / -h", "Sắp xếp theo giá trị số (-n) hoặc dung lượng KB/MB/GB (-h)"],
      ["sort -r / -u", "Đảo ngược giảm dần (-r) / tự lọc bỏ dòng trùng (-u)"],
      ["sort -k2,2", "Sắp xếp dựa trên cột thứ 2"],
      ["sort -V", "Sắp xếp đúng thứ tự phiên bản (v1.2 đứng trước v1.10!)"],
      ["uniq -c", "Đếm số lần xuất hiện của mỗi dòng"],
      ["uniq -d", "Chỉ hiển thị các dòng bị lặp lại"]
    ],
    example: "# Tìm các phiên bản mới nhất đúng chuẩn SemVer\nprintf 'v1.9\\nv1.12\\nv1.2\\n' | sort -V | tail -n 1\n\n# Đếm số lỗi theo mã HTTP trong access.log\nawk '{print $9}' /var/log/nginx/access.log | sort | uniq -c | sort -nr",
    tip: "Dùng LC_ALL=C sort khi sắp xếp file lớn hàng triệu dòng — tốc độ có thể tăng gấp 5–10 lần!",
    related: ["awk", "wc", "head-tail"]
  },
  {
    id: "wc",
    cmd: "wc",
    cat: "text",
    level: "core",
    shell: "GNU Coreutils",
    short: "Đếm số dòng (-l), số từ (-w) hoặc số byte (-c) của tệp hoặc luồng pipe.",
    explain: "Word Count: trong script .sh, cờ -l (đếm dòng) được dùng liên tục để đếm số lượng file tìm được, số tiến trình đang chạy, hoặc số lỗi xuất hiện trong log.",
    syntax: "wc -l file.txt   |   cmd | wc -l",
    flags: [
      ["-l", "Đếm số dòng (phổ biến nhất)"],
      ["-w", "Đếm số từ"],
      ["-c / -m", "Đếm số byte (-c) hoặc số ký tự UTF-8 (-m)"]
    ],
    example: "# Đếm số dòng lỗi ERROR trong log hôm nay\nERR_COUNT=$(grep -c 'ERROR' /var/log/app.log || true)\necho \"Phát hiện $ERR_COUNT dòng lỗi\"\n\n# Đếm số file .sh trong dự án\nSH_COUNT=$(find . -name '*.sh' | wc -l)\necho \"Có $SH_COUNT script\"",
    tip: "Truyền file qua stdin (wc -l < file.txt) giúp chỉ trả về đúng con số mà không dính tên file phía sau.",
    related: ["grep", "sort-uniq", "head-tail"]
  },
  {
    id: "head-tail",
    cmd: "head / tail",
    cat: "text",
    level: "core",
    shell: "GNU Coreutils",
    short: "Xem N dòng đầu (head), N dòng cuối (tail) hoặc theo dõi log trực tiếp theo thời gian thực (tail -f).",
    explain: "Cực kỳ hữu ích khi đọc file log hàng gigabyte mà không làm treo máy, hoặc cắt bỏ dòng tiêu đề CSV bằng tail -n +2.",
    syntax: "head -n 20 file   |   tail -n 50 -f /var/log/syslog",
    flags: [
      ["-n 20", "Lấy đúng 20 dòng đầu (head) hoặc cuối (tail)"],
      ["tail -n +2", "In từ dòng thứ 2 đến hết (mẹo bỏ nhanh dòng tiêu đề bảng!)"],
      ["tail -f / -F", "Theo dõi log ghi mới theo thời gian thực (-F chịu được cả logrotate)"]
    ],
    example: "# Theo dõi log hệ thống theo thời gian thực và lọc chữ error\ntail -F /var/log/syslog | grep --line-buffered -i 'error'\n\n# Bỏ dòng header của output df\ndf -h | tail -n +2",
    tip: "Khi nối tail -f vào grep, nhớ thêm --line-buffered cho grep để log hiện ra ngay lập tức thay vì bị đệm chờ đủ bộ nhớ.",
    related: ["cat", "grep", "journalctl"]
  },
  {
    id: "tr",
    cmd: "tr",
    cat: "text",
    level: "core",
    shell: "GNU Coreutils",
    short: "Chuyển đổi chữ hoa/thường, xóa ký tự không mong muốn hoặc nén khoảng trắng thừa.",
    explain: "Translate: làm việc cực nhanh theo từng ký tự trên stdin (không nhận tên file trực tiếp). Rất hay dùng để chuẩn hóa chuỗi, xóa ký tự \\r Windows, hoặc lọc chỉ lấy chữ số.",
    syntax: "echo \"$str\" | tr '[:upper:]' '[:lower:]'",
    flags: [
      ["-d 'chars'", "Xóa sạch các ký tự nằm trong danh sách (vd: tr -d '\\r')"],
      ["-c", "Phần bù: kết hợp -dc '0-9' để CHỈ giữ lại chữ số"],
      ["-s ' '", "Nén nhiều khoảng trắng liên tiếp thành 1 khoảng trắng duy nhất"]
    ],
    example: "# Tạo mật khẩu ngẫu nhiên 24 ký tự an toàn trong .sh\nPASS=$(tr -dc 'A-Za-z0-9@#%_' </dev/urandom | head -c 24)\necho \"Mật khẩu mới: $PASS\"\n\n# Chuyển dấu hai chấm PATH thành từng dòng dễ đọc\necho \"$PATH\" | tr ':' '\\n'",
    tip: "tr chỉ đọc từ stdin (dùng pipe | hoặc < file), không viết tr 'a' 'b' file.txt.",
    related: ["sed", "cut", "openssl"]
  },
  {
    id: "diff-comm",
    cmd: "diff / comm",
    cat: "text",
    level: "mid",
    shell: "GNU Diffutils",
    short: "So sánh khác biệt giữa 2 tệp (diff) hoặc tìm phần giao/hiệu của 2 danh sách đã sắp xếp (comm).",
    explain: "diff -u tạo bản so sánh rõ ràng từng dòng thêm/bớt (giống git diff) và trả mã 0 nếu giống hệt nhau. comm so sánh 2 danh sách đã sort để tìm phần chỉ có ở A, chỉ có ở B, hoặc có ở cả hai.",
    syntax: "diff -u old.conf new.conf   |   comm -23 listA.txt listB.txt",
    flags: [
      ["diff -u", "Định dạng unified dễ đọc nhất"],
      ["diff -q", "Chỉ báo khác hay giống (rất tốt để dùng trong if diff -q ...)"],
      ["diff -rq dir1 dir2", "So sánh toàn bộ hai thư mục với nhau"],
      ["comm -23 A B", "In các dòng CHỈ có trong A mà không có trong B (cả 2 đã sort)"],
      ["comm -12 A B", "In các dòng có mặt ở CẢ A và B (phần giao)"]
    ],
    example: "# Chỉ reload Nginx nếu cấu hình mới thực sự thay đổi\nif ! diff -q /etc/nginx/app.conf ./app.conf.new >/dev/null; then\n  sudo cp ./app.conf.new /etc/nginx/app.conf\n  sudo systemctl reload nginx\nfi",
    tip: "Kết hợp diff -u <(cmd1) <(cmd2) để so sánh trực tiếp đầu ra của 2 lệnh mà không cần lưu file trung gian.",
    related: ["proc-sub", "sort-uniq", "sha256sum"]
  },
  {
    id: "jq",
    cmd: "jq",
    cat: "text",
    level: "core",
    shell: "Ubuntu / JSON DSL",
    short: "Đọc, lọc, tạo và chỉnh sửa dữ liệu JSON chuẩn xác 100% trong script .sh.",
    explain: "Khi script gọi API bằng curl, TUYỆT ĐỐI đừng dùng grep/sed cắt chuỗi JSON vì rất dễ hỏng. jq xử lý JSON như awk xử lý bảng: trích xuất trường, lọc mảng, tạo JSON payload không bao giờ sai dấu ngoặc.",
    syntax: "curl -fsSL api/users | jq -r '.[] | select(.active) | .email'",
    flags: [
      ["-r (--raw-output)", "Bỏ dấu ngoặc kép bao quanh chuỗi kết quả để gán vào biến Bash"],
      ["-e", "Trả mã lỗi khác 0 nếu kết quả là null hoặc false (dùng trong if)"],
      ["--arg k \"$val\"", "Truyền biến Bash vào JSON an toàn (tự escape dấu ngoặc/xuống dòng)"],
      ["-n", "Tạo một JSON mới hoàn toàn từ đầu mà không cần đọc đầu vào"]
    ],
    example: "# Trích xuất tên phiên bản release mới nhất từ GitHub API\nTAG=$(curl -fsSL https://api.github.com/repos/jqlang/jq/releases/latest | jq -r '.tag_name')\necho \"Bản mới nhất: $TAG\"\n\n# Tạo payload JSON an toàn để gửi webhook\nPAYLOAD=$(jq -n --arg msg \"Deploy OK\" --arg env \"prod\" '{text: $msg, env: $env}')",
    tip: "Ubuntu mặc định có thể chưa cài sẵn jq — cài cực nhanh bằng sudo apt install -y jq và kiểm tra bằng command -v jq ở đầu script.",
    related: ["curl", "awk", "command-v"]
  },
  {
    id: "paste-column",
    cmd: "paste / column",
    cat: "text",
    level: "mid",
    shell: "GNU Coreutils / util-linux",
    short: "Ghép song song nhiều file theo cột (paste) và căn thẳng bảng dữ liệu đẹp mắt (column).",
    explain: "paste ghép dòng 1 của file A với dòng 1 của file B, hoặc nối tất cả các dòng thành 1 chuỗi ngăn bởi dấu phẩy (-sd,). column -t tự căn thẳng mọi cột theo dấu phân cách để in báo cáo CLI gọn gàng.",
    syntax: "paste -sd',' list.txt   |   column -t -s',' data.csv",
    flags: [
      ["paste -sd','", "Gộp mọi dòng thành 1 dòng duy nhất ngăn bằng dấu phẩy"],
      ["column -t", "Tự căn chỉnh độ rộng các cột thành bảng ngay ngắn"],
      ["column -s','", "Khai báo dấu phân cách đầu vào cho column"]
    ],
    example: "# Gộp danh sách ID từng dòng thành chuỗi '101,102,103'\nIDS=$(paste -sd',' ids.txt)\n\n# Xem /etc/passwd dạng bảng thẳng tắp\nhead -n 8 /etc/passwd | column -t -s':'",
    tip: "paste -sd',' là mẹo ngắn nhất để nối mảng/danh sách dòng thành CSV trong Bash.",
    related: ["printf", "cut", "awk"]
  },

  /* ===================== 6. QUYỀN HẠN & NGƯỜI DÙNG ===================== */
  {
    id: "chmod",
    cmd: "chmod",
    cat: "perms",
    level: "core",
    shell: "GNU Coreutils",
    short: "Thay đổi quyền đọc (r=4), ghi (w=2), thực thi (x=1) cho tệp và file .sh.",
    explain: "Bước đầu tiên sau khi viết xong một file .sh trên Ubuntu là chạy chmod +x script.sh để được phép chạy bằng ./script.sh. Ngoài ra dùng chmod 600 để bảo vệ khóa SSH và file .env chứa mật khẩu.",
    syntax: "chmod +x script.sh   |   chmod 600 ~/.ssh/id_ed25519",
    flags: [
      ["+x", "Cấp quyền thực thi (execute) cho file script .sh"],
      ["755 (rwxr-xr-x)", "Chuẩn cho thư mục và script dùng chung (chủ sửa, mọi người chạy)"],
      ["644 (rw-r--r--)", "Chuẩn cho file cấu hình, HTML, tài liệu thông thường"],
      ["600 (rw-------)", "BẮT BUỘC cho khóa bí mật SSH, file .env chứa mật khẩu"],
      ["-R", "Áp dụng đệ quy cho toàn bộ thư mục con"]
    ],
    example: "chmod +x deploy.sh\nchmod 600 .env ~/.ssh/id_ed25519\nchmod 700 ~/.ssh\n\n# Cấp quyền chuẩn tách biệt cho thư mục (755) và file (644)\nfind /var/www/site -type d -exec chmod 755 {} +\nfind /var/www/site -type f -exec chmod 644 {} +",
    tip: "KHÔNG BAO GIỜ chạy chmod -R 777 để 'sửa tạm lỗi quyền'! Nó mở cửa cho bất kỳ tiến trình nào ghi đè mã độc. Hãy kiểm tra đúng chủ sở hữu bằng chown.",
    related: ["chown", "umask", "ls", "shebang"]
  },
  {
    id: "chown",
    cmd: "chown / chgrp",
    cat: "perms",
    level: "core",
    shell: "GNU Coreutils",
    short: "Đổi chủ sở hữu (user) và nhóm (group) của tệp hoặc thư mục.",
    explain: "Trên Ubuntu Server, các dịch vụ web (như Nginx chạy dưới user www-data) cần sở hữu thư mục upload/cache để ghi dữ liệu. chown user:group giải quyết đúng gốc rễ vấn đề phân quyền.",
    syntax: "sudo chown -R user:group /duong/dan",
    flags: [
      ["user:group", "Đổi đồng thời cả chủ sở hữu và nhóm"],
      ["-R", "Đổi đệ quy cho mọi tệp và thư mục bên trong"],
      ["--reference=fileA", "Sao chép y hệt chủ sở hữu từ fileA sang file đích"]
    ],
    example: "# Trao quyền thư mục web cho Nginx trên Ubuntu\nsudo chown -R www-data:www-data /var/www/myapp/storage\n\n# Lấy lại quyền thư mục cho chính user hiện tại\nsudo chown -R \"$USER:$USER\" ./build",
    tip: "Luôn dùng \"$USER:$USER\" thay vì gõ cứng tên user cá nhân để script chạy được trên máy đồng nghiệp khác.",
    related: ["chmod", "id-whoami", "sudo"]
  },
  {
    id: "umask",
    cmd: "umask",
    cat: "perms",
    level: "mid",
    shell: "Bash / POSIX",
    short: "Đặt mặt nạ quyền mặc định cho mọi file/thư mục mới tạo ra trong suốt script.",
    explain: "Nếu script của bạn tạo ra nhiều file backup hoặc file chứa dữ liệu nhạy cảm, đặt umask 077 ngay đầu script sẽ đảm bảo mọi file tạo ra tự động có quyền 600 (chỉ mình chủ sở hữu đọc được).",
    syntax: "umask 077  (tạo file 600, thư mục 700)  |  umask 022 (644 / 755)",
    flags: [
      ["umask 077", "Riêng tư tối đa: chỉ chủ sở hữu có quyền đọc/ghi"],
      ["umask 027", "Chủ sửa, cùng nhóm chỉ đọc, người ngoài không có quyền"],
      ["umask 022", "Mặc định phổ biến: chủ sửa, mọi người khác chỉ đọc"]
    ],
    example: "# Mọi bản sao lưu DB sinh ra đều riêng tư tuyệt đối (600)\numask 077\npg_dump prod_db | gzip > /var/backups/prod.sql.gz",
    tip: "Cách tính nhanh: File mới = 666 - umask; Thư mục mới = 777 - umask.",
    related: ["chmod", "mktemp"]
  },
  {
    id: "sudo",
    cmd: "sudo",
    cat: "perms",
    level: "core",
    shell: "Ubuntu Admin",
    short: "Thực thi một lệnh với quyền quản trị root (hoặc user khác) một cách có kiểm soát.",
    explain: "Trong script Ubuntu, thay vì bắt người dùng chạy toàn bộ script dưới quyền root (dễ tạo file thuộc sở hữu root trong thư mục cá nhân), tốt hơn là chỉ gọi sudo trước các lệnh hệ thống cần thiết, hoặc kiểm tra sudo -v ở đầu script.",
    syntax: "sudo [-u user] [-E] lenh",
    flags: [
      ["-v", "Làm mới phiên sudo ngay từ đầu script để không bị hỏi mật khẩu giữa chừng"],
      ["-n", "Non-interactive: thất bại ngay nếu cần nhập mật khẩu (tốt cho Cron/CI)"],
      ["-u www-data", "Chạy lệnh dưới danh nghĩa một user cụ thể"],
      ["-E", "Giữ lại các biến môi trường hiện tại khi chuyển sang quyền root"]
    ],
    example: "# Kiểm tra quyền root ở đầu script cần quản trị\nif [[ $EUID -ne 0 ]]; then\n  echo \"Vui lòng chạy lại với: sudo $0\" >&2\n  exit 1\nfi\n\n# Chạy lệnh dưới user postgres\nsudo -u postgres psql -c '\\l'",
    tip: "Biến $EUID của Bash bằng 0 khi chạy dưới quyền root. Dùng [[ $EUID -ne 0 ]] sạch hơn so với chạy lệnh whoami.",
    related: ["chown", "tee", "id-whoami", "apt"]
  },
  {
    id: "id-whoami",
    cmd: "id / whoami / groups",
    cat: "perms",
    level: "core",
    shell: "GNU Coreutils",
    short: "Kiểm tra tên người dùng hiện tại, UID/GID và các nhóm quyền (sudo, docker...).",
    explain: "Dùng trong script cài đặt để xác nhận xem người dùng đã nằm trong nhóm docker hay sudo chưa, hoặc lấy UID/GID để truyền vào Docker container tránh lệch quyền file.",
    syntax: "id -u   |   id -gn   |   whoami",
    flags: [
      ["id -u", "Lấy UID (User ID dạng số, root là 0)"],
      ["id -g", "Lấy GID nhóm chính"],
      ["id -nG", "Liệt kê tất cả các nhóm mà user đang tham gia"],
      ["whoami", "In tên đăng nhập hiện tại"]
    ],
    example: "echo \"Đang chạy bởi: $(whoami) (UID=$(id -u), GID=$(id -g))\"\n\nif id -nG \"$USER\" | grep -qw docker; then\n  echo \"User đã có quyền chạy Docker không cần sudo\"\nfi",
    tip: "Cờ -w của grep (-qw) khớp đúng cả từ 'docker', tránh khớp nhầm vào tên nhóm khác có chứa chữ docker.",
    related: ["sudo", "useradd", "chown"]
  },
  {
    id: "useradd",
    cmd: "useradd / usermod",
    cat: "perms",
    level: "mid",
    shell: "Ubuntu Shadow Utils",
    short: "Tạo tài khoản hệ thống mới (useradd) hoặc thêm user vào nhóm (usermod -aG).",
    explain: "Trên Ubuntu, adduser có hỏi tương tác (dùng cho thao tác tay), còn trong script .sh tự động hãy dùng useradd vì nó chạy non-interactive hoàn toàn.",
    syntax: "sudo useradd -r -s /usr/sbin/nologin appuser   |   sudo usermod -aG docker \"$USER\"",
    flags: [
      ["useradd -m -s /bin/bash", "Tạo user thường có thư mục /home và shell Bash"],
      ["useradd -r -s /usr/sbin/nologin", "Tạo user hệ thống cho dịch vụ (không cho đăng nhập SSH)"],
      ["usermod -aG nhom user", "THÊM user vào nhóm (LUÔN phải có -a, thiếu -a sẽ xóa sạch nhóm cũ!)"]
    ],
    example: "# Tạo user dịch vụ idempotent (không lỗi nếu đã tồn tại)\nif ! id -u myapp >/dev/null 2>&1; then\n  sudo useradd --system --home-dir /srv/myapp --shell /usr/sbin/nologin myapp\nfi\n\n# Thêm user hiện tại vào nhóm docker\nsudo usermod -aG docker \"$USER\"",
    tip: "Bẫy nguy hiểm: usermod -G docker user (THIẾU -a) sẽ đá user ra khỏi nhóm sudo! Luôn kiểm tra kỹ chữ -aG.",
    related: ["id-whoami", "chown", "sudo"]
  }
];
