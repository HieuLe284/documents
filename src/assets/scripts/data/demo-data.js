/* Inline mirror of assets/data/demo.json so index.html works seamlessly via both ./run.sh AND direct file:// open */
window.SHELLFOLIO_DEMO_DATA = {
  "config": {
    "brandName": "Shellfolio",
    "wordmark": "SHELLFOLIO",
    "handle": "@shellfolio.sh",
    "imageDir": "assets/img/items/",
    "imageMode": "svg",
    "demoQuery": "rsync",
    "demoTargetKey": "item-09-yellow",
    "defaultDuel": ["item-03-yellow", "item-04-crimson"],
    "criteria": [
      { "key": "power", "label": "Sức mạnh",    "unit": "/100", "lowerWins": false },
      { "key": "flags", "label": "Tùy chọn",    "unit": "cờ",   "lowerWins": false },
      { "key": "lat",   "label": "Khởi chạy",   "unit": "ms",   "lowerWins": true,  "decimals": 1 },
      { "key": "thru",  "label": "Thông lượng", "unit": "MB/s", "lowerWins": false },
      { "key": "mem",   "label": "RAM dùng",    "unit": "MB",   "lowerWins": true,  "decimals": 1 },
      { "key": "curve", "label": "Độ khó học",  "unit": "/10",  "lowerWins": true,  "decimals": 1 },
      { "key": "ops",   "label": "Hàm xử lý",   "unit": "hàm",  "lowerWins": false, "specialZeroLabel": "Hệ thống" },
      { "key": "lines", "label": "Độ cô đọng",  "unit": "dòng", "lowerWins": true }
    ],
    "specTiles": [
      { "key": "power", "label": "Sức mạnh",    "unit": "/100", "icon": "bolt" },
      { "key": "flags", "label": "Số cờ CLI",   "unit": "cờ",   "icon": "torque" },
      { "key": "lat",   "label": "Khởi chạy",   "unit": "ms",   "icon": "stopwatch", "decimals": 1 },
      { "key": "thru",  "label": "Thông lượng", "unit": "MB/s", "icon": "speed" },
      { "key": "ops",   "label": "Hàm tích hợp","unit": "hàm",  "icon": "gauge",     "specialZeroLabel": "Hệ thống" },
      { "key": "arch",  "label": "Chuẩn chạy",  "unit": "",     "icon": "engine" },
      { "key": "ctrl",  "label": "Cách gọi",    "unit": "",     "icon": "gear" },
      { "key": "mem",   "label": "RAM tiêu thụ","unit": "MB",   "icon": "weight",    "decimals": 1 },
      { "key": "lines", "label": "Độ cô đọng",  "unit": "dòng", "icon": "seal" }
    ],
    "brandColors": {
      "gnu project": "#dcc590",
      "delta sync": "#e8b838",
      "bell labs": "#e04850",
      "gnu / posix": "#e8b838",
      "stream editor": "#db4248",
      "coreutils": "#44b371",
      "http engine": "#578cff",
      "gnu findutils": "#c5c8ce",
      "openssh": "#c9a961",
      "systemd": "#b8bcc4",
      "gnu archive": "#d13f47",
      "json filter": "#4f84ff",
      "ubuntu cron": "#c9a961",
      "debian / apt": "#e3b544"
    }
  },
  "battle": [
    "item-01-ivory", "item-02-satin", "item-03-yellow", "item-04-crimson", "item-05-red",
    "item-06-green", "item-07-blue", "item-08-silver", "item-09-yellow", "item-10-black",
    "item-11-ruby", "item-12-sapphire", "item-13-chrome", "item-14-gunmetal", "item-15-gold"
  ],
  "demoRows": [
    { "id": "item-08-silver-1974", "k": "item-08-silver", "b": "GNU Findutils", "m": "find", "sn": ["find", "Tree"], "y": 1974, "r": [1974, 2026], "o": "US", "pl": "Ubuntu Core · /usr/bin/find", "cat": "Tệp & Thư mục", "arch": "POSIX.1", "ctrl": "Predicate", "paint": "#a7a9ad", "tags": ["POSIX", "Quét tệp", "-print0"], "power": 92, "flags": 58, "lat": 2.4, "thru": 620, "mem": 4.2, "curve": 5.5, "ops": 32, "lines": 2 },
    { "id": "item-03-yellow-1974", "k": "item-03-yellow", "b": "GNU / POSIX", "m": "grep", "sn": ["grep", "Regex"], "y": 1974, "r": [1974, 2026], "o": "US", "pl": "Ubuntu Core · /usr/bin/grep", "cat": "Lọc văn bản", "arch": "POSIX.1", "ctrl": "Pipeline", "paint": "#d7a205", "tags": ["POSIX", "Regex", "Siêu nhanh"], "power": 74, "flags": 48, "lat": 1.4, "thru": 1850, "mem": 3.8, "curve": 3.5, "ops": 12, "lines": 6 },
    { "id": "item-09-yellow-1996", "k": "item-09-yellow", "b": "Delta Sync", "m": "rsync", "sn": ["rsync", "Delta"], "y": 1996, "r": [1996, 2026], "o": "AU", "pl": "Ubuntu Server · /usr/bin/rsync", "cat": "Đồng bộ tệp", "arch": "Delta / SSH", "ctrl": "Daemon / CLI", "paint": "#d7a205", "tags": ["Deploy", "Backup", "Tiết kiệm băng thông"], "power": 95, "flags": 112, "lat": 4.2, "thru": 980, "mem": 11.5, "curve": 4.8, "ops": 24, "lines": 1 },
    { "id": "item-04-crimson-1977", "k": "item-04-crimson", "b": "Bell Labs", "m": "awk", "sn": ["awk", "Maître"], "y": 1977, "r": [1977, 2026], "o": "US", "pl": "Ubuntu Core · /usr/bin/awk", "cat": "Xử lý cột", "arch": "POSIX / Turing", "ctrl": "Pattern-Action", "paint": "#b8141a", "tags": ["POSIX", "Tính cột", "Báo cáo"], "power": 98, "flags": 64, "lat": 2.1, "thru": 420, "mem": 2.9, "curve": 7.2, "ops": 56, "lines": 1 },
    { "id": "item-07-blue-1998", "k": "item-07-blue", "b": "HTTP Engine", "m": "curl", "sn": ["curl", "HTTP"], "y": 1998, "r": [1998, 2026], "o": "SE", "pl": "Ubuntu Net · /usr/bin/curl", "cat": "Mạng & API", "arch": "libcurl / TLS", "ctrl": "CLI Stream", "paint": "#1240c4", "tags": ["REST API", "Webhook", "-fsSL"], "power": 96, "flags": 265, "lat": 5.8, "thru": 850, "mem": 9.4, "curve": 4.2, "ops": 44, "lines": 1 }
  ],
  "items": [
    { "id": "item-01-ivory-1989", "k": "item-01-ivory", "b": "GNU Project", "m": "bash", "sn": ["bash", "5.2"], "y": 1989, "r": [1989, 2026], "o": "US", "pl": "Ubuntu Shell · /usr/bin/bash", "cat": "Trình thông dịch", "arch": "POSIX + Ext", "ctrl": "Script / REPL", "paint": "#d9d2c0", "tags": ["Mặc định Ubuntu", "Mảng", "[[ ]]"], "power": 99, "flags": 72, "lat": 2.6, "thru": 310, "mem": 4.6, "curve": 5.0, "ops": 68, "lines": 1 },
    { "id": "item-02-satin-2010", "k": "item-02-satin", "b": "systemd", "m": "systemctl", "sn": ["systemctl", "Unit"], "y": 2010, "r": [2010, 2026], "o": "DE", "pl": "Ubuntu Init · /usr/bin/systemctl", "cat": "Dịch vụ nền", "arch": "systemd D-Bus", "ctrl": "Subcommand", "paint": "#a9abae", "tags": ["Ubuntu 16+", "Daemon", "Service"], "power": 93, "flags": 84, "lat": 6.4, "thru": 240, "mem": 7.8, "curve": 3.8, "ops": 0, "lines": 1 },
    { "id": "item-03-yellow-1974", "k": "item-03-yellow", "b": "GNU / POSIX", "m": "grep", "sn": ["grep", "Regex"], "y": 1974, "r": [1974, 2026], "o": "US", "pl": "Ubuntu Core · /usr/bin/grep", "cat": "Lọc văn bản", "arch": "POSIX.1", "ctrl": "Pipeline", "paint": "#d7a205", "tags": ["POSIX", "Regex", "Siêu nhanh"], "power": 74, "flags": 48, "lat": 1.4, "thru": 1850, "mem": 3.8, "curve": 3.5, "ops": 12, "lines": 6 },
    { "id": "item-04-crimson-1977", "k": "item-04-crimson", "b": "Bell Labs", "m": "awk", "sn": ["awk", "Maître"], "y": 1977, "r": [1977, 2026], "o": "US", "pl": "Ubuntu Core · /usr/bin/awk", "cat": "Xử lý cột", "arch": "POSIX / Turing", "ctrl": "Pattern-Action", "paint": "#b8141a", "tags": ["POSIX", "Tính cột", "Báo cáo"], "power": 98, "flags": 64, "lat": 2.1, "thru": 420, "mem": 2.9, "curve": 7.2, "ops": 56, "lines": 1 },
    { "id": "item-05-red-1974", "k": "item-05-red", "b": "Stream Editor", "m": "sed", "sn": ["sed", "Stream"], "y": 1974, "r": [1974, 2026], "o": "US", "pl": "Ubuntu Core · /usr/bin/sed", "cat": "Sửa dòng", "arch": "POSIX.1", "ctrl": "Stream / -i", "paint": "#b5161a", "tags": ["In-place", "Regex", "Sửa config"], "power": 88, "flags": 34, "lat": 1.6, "thru": 960, "mem": 2.4, "curve": 6.2, "ops": 28, "lines": 1 },
    { "id": "item-06-green-1971", "k": "item-06-green", "b": "Coreutils", "m": "chmod", "sn": ["chmod", "0755"], "y": 1971, "r": [1971, 2026], "o": "US", "pl": "Ubuntu Core · /usr/bin/chmod", "cat": "Phân quyền", "arch": "POSIX.1", "ctrl": "Octal / Sym", "paint": "#1f6b3f", "tags": ["chmod +x", "Bảo mật", "POSIX"], "power": 82, "flags": 18, "lat": 1.1, "thru": 1200, "mem": 1.8, "curve": 2.4, "ops": 0, "lines": 1 },
    { "id": "item-07-blue-1998", "k": "item-07-blue", "b": "HTTP Engine", "m": "curl", "sn": ["curl", "HTTP"], "y": 1998, "r": [1998, 2026], "o": "SE", "pl": "Ubuntu Net · /usr/bin/curl", "cat": "Mạng & API", "arch": "libcurl / TLS", "ctrl": "CLI Stream", "paint": "#1240c4", "tags": ["REST API", "Webhook", "-fsSL"], "power": 96, "flags": 265, "lat": 5.8, "thru": 850, "mem": 9.4, "curve": 4.2, "ops": 44, "lines": 1 },
    { "id": "item-08-silver-1974", "k": "item-08-silver", "b": "GNU Findutils", "m": "find", "sn": ["find", "Tree"], "y": 1974, "r": [1974, 2026], "o": "US", "pl": "Ubuntu Core · /usr/bin/find", "cat": "Tệp & Thư mục", "arch": "POSIX.1", "ctrl": "Predicate", "paint": "#a7a9ad", "tags": ["POSIX", "Quét tệp", "-print0"], "power": 92, "flags": 58, "lat": 2.4, "thru": 620, "mem": 4.2, "curve": 5.5, "ops": 32, "lines": 2 },
    { "id": "item-09-yellow-1996", "k": "item-09-yellow", "b": "Delta Sync", "m": "rsync", "sn": ["rsync", "Delta"], "y": 1996, "r": [1996, 2026], "o": "AU", "pl": "Ubuntu Server · /usr/bin/rsync", "cat": "Đồng bộ tệp", "arch": "Delta / SSH", "ctrl": "Daemon / CLI", "paint": "#d7a205", "tags": ["Deploy", "Backup", "Tiết kiệm băng thông"], "power": 95, "flags": 112, "lat": 4.2, "thru": 980, "mem": 11.5, "curve": 4.8, "ops": 24, "lines": 1 },
    { "id": "item-10-black-1995", "k": "item-10-black", "b": "OpenSSH", "m": "ssh", "sn": ["ssh", "Ed25519"], "y": 1995, "r": [1995, 2026], "o": "FI", "pl": "Ubuntu Remote · /usr/bin/ssh", "cat": "Kết nối từ xa", "arch": "SSH-2 Crypto", "ctrl": "Tunnel / Exec", "paint": "#3c3c3c", "tags": ["Mã hóa", "Remote .sh", "Port Forward"], "power": 97, "flags": 66, "lat": 12.5, "thru": 540, "mem": 8.6, "curve": 4.4, "ops": 0, "lines": 1 },
    { "id": "item-11-ruby-1979", "k": "item-11-ruby", "b": "GNU Archive", "m": "tar", "sn": ["tar", "Archive"], "y": 1979, "r": [1979, 2026], "o": "US", "pl": "Ubuntu Core · /usr/bin/tar", "cat": "Nén & Đóng gói", "arch": "POSIX / GNU", "ctrl": "Stream / File", "paint": "#9b1015", "tags": ["Backup", "gzip/xz", "Giữ quyền"], "power": 89, "flags": 132, "lat": 2.8, "thru": 740, "mem": 6.4, "curve": 4.5, "ops": 18, "lines": 1 },
    { "id": "item-12-sapphire-2012", "k": "item-12-sapphire", "b": "JSON Filter", "m": "jq", "sn": ["jq", "JSON"], "y": 2012, "r": [2012, 2026], "o": "GB", "pl": "Ubuntu DevOps · /usr/bin/jq", "cat": "Dữ liệu JSON", "arch": "C Bytecode", "ctrl": "Filter DSL", "paint": "#1442b8", "tags": ["API", "JSON", "Không cần regex"], "power": 96, "flags": 38, "lat": 3.6, "thru": 340, "mem": 7.2, "curve": 6.0, "ops": 85, "lines": 1 },
    { "id": "item-13-chrome-1978", "k": "item-13-chrome", "b": "GNU Findutils", "m": "xargs", "sn": ["xargs", "Parallel"], "y": 1978, "r": [1978, 2026], "o": "US", "pl": "Ubuntu Core · /usr/bin/xargs", "cat": "Luồng song song", "arch": "POSIX.1", "ctrl": "Batch / -P", "paint": "#b6b7b9", "tags": ["Đa luồng -P", "An toàn -0", "Pipeline"], "power": 86, "flags": 29, "lat": 1.3, "thru": 1450, "mem": 2.1, "curve": 4.9, "ops": 14, "lines": 2 },
    { "id": "item-14-gunmetal-1975", "k": "item-14-gunmetal", "b": "Ubuntu Cron", "m": "crontab", "sn": ["crontab", "Daemon"], "y": 1975, "r": [1975, 2026], "o": "US", "pl": "Ubuntu Cron · /usr/bin/crontab", "cat": "Lập lịch chạy", "arch": "Vixie Cron", "ctrl": "5-Field Spec", "paint": "#343638", "tags": ["Định kỳ", "Tự động", "Server"], "power": 84, "flags": 12, "lat": 1.5, "thru": 180, "mem": 1.9, "curve": 3.2, "ops": 0, "lines": 1 },
    { "id": "item-15-gold-1998", "k": "item-15-gold", "b": "Debian / APT", "m": "apt", "sn": ["apt", "Ubuntu"], "y": 1998, "r": [1998, 2026], "o": "DE", "pl": "Ubuntu Pkg · /usr/bin/apt", "cat": "Quản lý gói", "arch": "DPKG / Deb", "ctrl": "Subcommand", "paint": "#c8961e", "tags": ["Cài đặt", "Ubuntu", "-y noninteractive"], "power": 91, "flags": 42, "lat": 18.0, "thru": 290, "mem": 42.0, "curve": 2.2, "ops": 0, "lines": 2 }
  ]
};
