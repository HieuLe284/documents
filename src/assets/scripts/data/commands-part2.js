/* Shellfolio Ubuntu .sh Commands Encyclopedia — Part 2 (Categories 7–12 + 6 Complete .sh Blueprints) */
window.SHELL_COMMANDS_PART2 = [
  /* ===================== 7. TIẾN TRÌNH & TÁC VỤ NỀN ===================== */
  {
    id: "ps",
    cmd: "ps",
    cat: "process",
    level: "core",
    shell: "procps-ng",
    short: "Liệt kê các tiến trình đang chạy kèm PID, %CPU, %RAM và dòng lệnh đầy đủ.",
    explain: "Process Status: ảnh chụp tức thời mọi tiến trình đang hoạt động trên Ubuntu. Dùng ps aux để xem toàn hệ thống, hoặc ps -o để lấy đúng cột PID/CMD sạch sẽ trong script.",
    syntax: "ps aux   |   ps -eo pid,ppid,cmd,%mem,%cpu --sort=-%mem",
    flags: [
      ["aux", "Hiện toàn bộ tiến trình của mọi user kèm %CPU, %MEM và lệnh"],
      ["-ef", "Kiểu POSIX hiện cả PPID (tiến trình cha)"],
      ["-eo col1,col2", "Tùy chỉnh chính xác các cột muốn lấy trong script"],
      ["--sort=-%mem", "Sắp xếp tiến trình ngốn RAM nhiều nhất lên đầu"]
    ],
    example: "# Top 5 tiến trình tiêu tốn RAM nhiều nhất trên máy chủ\nps -eo pid,comm,%mem,%cpu --sort=-%mem | head -n 6\n\n# Xem tiến trình cha-con dạng cây\nps -ef --forest | head -n 20",
    tip: "Để tìm PID của 1 chương trình trong script .sh, dùng pgrep gọn và chính xác hơn ps aux | grep (vì không bị dính chính tiến trình grep).",
    related: ["pgrep-pkill", "kill", "lsof", "top-htop"]
  },
  {
    id: "pgrep-pkill",
    cmd: "pgrep / pkill",
    cat: "process",
    level: "core",
    shell: "procps-ng",
    short: "Tìm PID (pgrep) hoặc gửi tín hiệu dừng (pkill) trực tiếp theo tên tiến trình.",
    explain: "Sạch sẽ hơn gấp bội so với chuỗi ps aux | grep | awk | xargs kill. pgrep trả về đúng PID (và exit 0 nếu tìm thấy, 1 nếu không), còn pkill gửi thẳng tín hiệu SIGTERM/SIGHUP tới tiến trình khớp tên.",
    syntax: "pgrep -f \"worker.py\"   |   pkill -TERM -f \"worker.py\"",
    flags: [
      ["-f", "Khớp trên toàn bộ dòng lệnh đầy đủ (không chỉ 15 ký tự tên lệnh)"],
      ["-x", "Khớp CHÍNH XÁC tên tiến trình (tránh giết nhầm tên gần giống)"],
      ["-a", "Hiển thị cả PID lẫn dòng lệnh đầy đủ (pgrep)"],
      ["-u user", "Chỉ lọc tiến trình của user chỉ định"]
    ],
    example: "# Kiểm tra dịch vụ worker đã chạy chưa trước khi bật thêm\nif pgrep -f \"python3 worker.py\" >/dev/null; then\n  echo \"Worker đang chạy rồi!\"\nelse\n  nohup python3 worker.py >/var/log/worker.log 2>&1 &\nfi",
    tip: "Cẩn thận khi dùng pkill -f bên trong file .sh có tên trùng với từ khóa tìm kiếm (ví dụ file tên restart-worker.sh chạy pkill -f worker sẽ tự giết chính nó!). Dùng -x hoặc kiểm tra PID.",
    related: ["ps", "kill", "nohup", "flock"]
  },
  {
    id: "kill",
    cmd: "kill",
    cat: "process",
    level: "core",
    danger: true,
    warn: "Hạn chế dùng kill -9 (SIGKILL) trừ khi tiến trình bị treo cứng, vì -9 ngắt ngang lập tức khiến app không kịp lưu dữ liệu hay đóng kết nối database.",
    shell: "Bash / procps-ng",
    short: "Gửi tín hiệu điều khiển tới tiến trình theo PID (dừng êm -15, nạp lại cấu hình -HUP, ép buộc -9).",
    explain: "Mặc định kill PID gửi tín hiệu SIGTERM (15) để chương trình tự dọn dẹp và thoát êm. Chỉ dùng kill -9 (SIGKILL) khi chờ vài giây mà tiến trình vẫn không chịu tắt.",
    syntax: "kill -TERM \"$PID\"   |   kill -0 \"$PID\"   |   kill -9 \"$PID\"",
    flags: [
      ["-TERM (-15)", "Mặc định: yêu cầu thoát êm để app kịp đóng file/DB"],
      ["-HUP (-1)", "Yêu cầu dịch vụ đọc lại file cấu hình không cần tắt"],
      ["-KILL (-9)", "Ép dừng ngay lập tức ở mức nhân Linux (biện pháp cuối cùng)"],
      ["-0", "Không gửi tín hiệu gì — chỉ kiểm tra xem PID có còn sống không!"]
    ],
    example: "# Mẫu dừng tiến trình chuẩn mực: thử TERM trước, đợi 5s rồi mới KILL\nPID=$(cat /var/run/myapp.pid)\nif kill -0 \"$PID\" 2>/dev/null; then\n  kill -TERM \"$PID\"\n  sleep 5\n  kill -0 \"$PID\" 2>/dev/null && kill -KILL \"$PID\"\nfi",
    tip: "kill -0 \"$PID\" 2>/dev/null là cách chuẩn nhất để kiểm tra một PID còn tồn tại hay đã chết trong Bash.",
    related: ["pgrep-pkill", "trap", "wait", "ps"]
  },
  {
    id: "nohup",
    cmd: "nohup ... &",
    cat: "process",
    level: "core",
    shell: "GNU Coreutils",
    short: "Chạy lệnh nền không bị tắt khi bạn đóng cửa sổ SSH hoặc thoát Terminal.",
    explain: "Khi bạn chạy lệnh nặng trên máy chủ Ubuntu qua SSH rồi bị rớt mạng, shell gửi tín hiệu SIGHUP làm tắt mọi tiến trình con. nohup chặn SIGHUP để tiến trình tiếp tục chạy nền cho đến khi xong.",
    syntax: "nohup ./train.sh > train.log 2>&1 &",
    flags: [
      ["& (ở cuối)", "Đẩy tiến trình chạy ở chế độ nền (background)"],
      ["$!", "Biến đặc biệt chứa PID của tiến trình nền vừa chạy bằng &"],
      ["disown", "Gỡ một job đang chạy nền ra khỏi danh sách quản lý của shell hiện tại"]
    ],
    example: "nohup ./sync-large-data.sh > /var/log/sync.log 2>&1 &\nBG_PID=$!\necho \"$BG_PID\" > /tmp/sync.pid\necho \"Đã chạy nền với PID: $BG_PID\"",
    tip: "Nếu là dịch vụ chạy lâu dài 24/7 trên Ubuntu, hãy dùng systemd service thay cho nohup để tự khởi động lại khi crash hoặc reboot máy.",
    related: ["wait", "systemctl", "kill"]
  },
  {
    id: "wait",
    cmd: "wait",
    cat: "process",
    level: "mid",
    shell: "Bash / POSIX",
    short: "Chờ một hoặc nhiều tác vụ chạy nền (&) hoàn tất song song rồi mới chạy tiếp.",
    explain: "Giúp tăng tốc file .sh bằng cách chạy nhiều tác vụ độc lập song song (như build 3 module hoặc backup 3 database cùng lúc), sau đó gọi wait để gom kết quả và kiểm tra mã lỗi từng tiến trình.",
    syntax: "cmd1 & pid1=$!; cmd2 & pid2=$!; wait \"$pid1\" \"$pid2\"",
    flags: [
      ["wait", "Chờ toàn bộ tiến trình nền hiện tại hoàn tất"],
      ["wait $pid", "Chờ đúng PID cụ thể và trả về đúng exit code của tiến trình đó"],
      ["wait -n", "Chờ bất kỳ tác vụ nền nào hoàn tất sớm nhất (Bash 4.3+)"]
    ],
    example: "# Chạy song song 3 bước kiểm thử và bắt lỗi chuẩn xác\n./test-unit.sh & p1=$!\n./test-lint.sh & p2=$!\n./test-api.sh  & p3=$!\n\nwait \"$p1\" && wait \"$p2\" && wait \"$p3\"\necho \"Cả 3 bộ kiểm thử đều PASS!\"",
    tip: "Gọi wait không có tham số luôn trả về 0 kể cả khi tiến trình con bị lỗi! Muốn giữ mã lỗi của từng tiến trình con, hãy truyền từng PID vào wait \"$p1\".",
    related: ["nohup", "xargs", "timeout"]
  },
  {
    id: "timeout",
    cmd: "timeout",
    cat: "process",
    level: "mid",
    shell: "GNU Coreutils",
    short: "Giới hạn thời gian chạy tối đa cho một lệnh — tự động ngắt nếu bị treo quá lâu.",
    explain: "Bắt buộc dùng trong các script tự động hoặc Cron gọi mạng/SSH/DB: tránh trường hợp một kết nối bị treo vô hạn khiến cả hệ thống bị nghẽn.",
    syntax: "timeout [-k 5s] 30s lenh_can_chay",
    flags: [
      ["30s / 5m / 1h", "Thời hạn tối đa (giây, phút, giờ)"],
      ["-k 5s", "Nếu sau SIGTERM 5 giây lệnh vẫn ngoan cố chưa tắt, gửi tiếp SIGKILL"],
      ["--foreground", "Cho phép lệnh đọc input từ Terminal nếu cần"]
    ],
    example: "# Dừng lệnh curl nếu quá 15 giây không xong (mã lỗi timeout là 124)\nif ! timeout -k 5s 15s curl -fsS https://api.example.com/export > out.json; then\n  echo \"Lệnh bị lỗi hoặc quá thời gian 15s!\" >&2\n  exit 1\nfi",
    tip: "Khi một lệnh bị timeout cắt ngang, mã thoát ($?) luôn bằng 124 — bạn có thể kiểm tra riêng trường hợp này để retry.",
    related: ["until-loop", "kill", "sleep"]
  },
  {
    id: "flock",
    cmd: "flock",
    cat: "process",
    level: "adv",
    shell: "util-linux",
    short: "Khóa tệp (file lock) đảm bảo một script Cron không bao giờ bị chạy chồng 2 bản cùng lúc.",
    explain: "Ví dụ Cron chạy script backup mỗi 5 phút, nhưng lỡ lần chạy trước tốn 7 phút chưa xong thì lần mới nhảy vào gây xung đột dữ liệu! flock đặt khóa độc quyền trên 1 file và tự mở khóa khi script kết thúc.",
    syntax: "flock -n /tmp/myjob.lock /path/to/script.sh",
    flags: [
      ["-n (--nonblock)", "Thoát ngay lập tức nếu đang có 1 bản khác chạy (không chờ)"],
      ["-w 30", "Chờ tối đa 30 giây lấy khóa, quá hạn thì thoát lỗi"],
      ["-x", "Khóa độc quyền (mặc định)"]
    ],
    example: "# Đặt ngay đầu file .sh để tự chống chạy song song\nexec 9>/var/lock/sync-job.lock\nif ! flock -n 9; then\n  echo \"Một phiên sync khác đang chạy — bỏ qua lượt này.\"\n  exit 0\nfi\n# Khóa tự động được giải phóng khi script kết thúc!",
    tip: "Khác với việc tự tạo file .pid thủ công (dễ kẹt nếu máy mất điện), khóa của flock do nhân Linux giữ nên tự động nhả ngay cả khi script bị kill -9!",
    related: ["crontab", "exec", "trap"]
  },
  {
    id: "lsof",
    cmd: "lsof",
    cat: "process",
    level: "mid",
    shell: "Ubuntu Diagnostics",
    short: "Xem tiến trình nào đang chiếm cổng mạng (port 8080) hoặc đang giữ mở một tệp tin.",
    explain: "List Open Files: câu cứu cánh tức thì khi bạn gặp lỗi 'Address already in use' hoặc không thể umount ổ đĩa vì 'target is busy'.",
    syntax: "sudo lsof -i :8080   |   lsof +D /mnt/usb",
    flags: [
      ["-i :8080", "Tìm tiến trình đang dùng cổng TCP/UDP 8080"],
      ["-P -n", "Hiện thẳng số port và IP thay vì tra tên dịch vụ (chạy nhanh hơn nhiều)"],
      ["-t", "Chỉ in ra PID (tiện truyền thẳng vào kill)"],
      ["+D /path", "Liệt kê mọi tiến trình đang mở file bên trong thư mục /path"]
    ],
    example: "# Kiểm tra cổng 3000 đang bị ứng dụng nào chiếm\nsudo lsof -nP -iTCP:3000 -sTCP:LISTEN\n\n# Lấy PID tiến trình chiếm cổng 8080 để dừng\nPID=$(lsof -t -i :8080 || true)\n[[ -n \"$PID\" ]] && kill \"$PID\"",
    tip: "Kết hợp -nP giúp lsof phản hồi trong tích tắc thay vì chờ phân giải DNS chậm chạp.",
    related: ["ss", "ps", "kill"]
  },
  {
    id: "nice-watch",
    cmd: "nice / ionice / watch",
    cat: "process",
    level: "mid",
    shell: "GNU Coreutils / procps",
    short: "Hạ độ ưu tiên CPU/đĩa cho tác vụ nặng (nice/ionice) hoặc lặp quan sát lệnh mỗi N giây (watch).",
    explain: "Khi chạy script nén backup hàng chục GB trên server production đang có khách truy cập, bọc lệnh trong nice -n 19 ionice -c3 giúp backup chạy êm ở nền mà không làm giật web hay API.",
    syntax: "nice -n 19 ionice -c3 tar -czf bak.tgz /data   |   watch -n 2 df -h",
    flags: [
      ["nice -n 19", "Độ ưu tiên CPU thấp nhất (từ -20 cao nhất đến 19 thấp nhất)"],
      ["ionice -c3", "Chế độ Idle I/O: chỉ đọc/ghi đĩa khi không có dịch vụ khác cần đĩa"],
      ["watch -n 2 -d", "Chạy lại lệnh mỗi 2 giây và tô sáng chỗ thay đổi (-d)"]
    ],
    example: "# Nén backup dữ liệu lớn không ảnh hưởng hiệu năng server\nnice -n 19 ionice -c3 tar -czf /backups/media.tgz /srv/media\n\n# Theo dõi dung lượng RAM và đĩa cập nhật mỗi 2 giây\nwatch -n 2 -d 'free -h && echo && df -h /'",
    tip: "Dùng nice + ionice trong mọi cronjob backup nặng trên Ubuntu Server để bảo vệ độ trễ cho ứng dụng chính.",
    related: ["crontab", "tar", "top-htop"]
  },
  {
    id: "top-htop",
    cmd: "top / htop",
    cat: "process",
    level: "core",
    shell: "procps-ng / htop",
    short: "Giám sát CPU, RAM, load average và tiến trình trực tiếp (dùng top -bn1 trong script).",
    explain: "htop đẹp và dễ thao tác bằng tay, còn trong file .sh tự động hãy dùng top -b -n 1 (chế độ batch 1 khung hình) để lấy nhanh thông số CPU/load ghi vào log.",
    syntax: "top -bn1 | head -n 12   |   htop",
    flags: [
      ["-b", "Batch mode: xuất văn bản thuần để đưa vào pipe/file log trong .sh"],
      ["-n 1", "Chỉ chụp 1 lần rồi thoát ngay"],
      ["-o %CPU", "Sắp xếp theo phần trăm CPU"]
    ],
    example: "# Ghi nhanh ảnh chụp CPU + Top 5 tiến trình vào log sự cố\ntop -b -n 1 -o %CPU | head -n 12 >> /var/log/cpu-alert.log",
    tip: "Trên Ubuntu cài thêm htop bằng sudo apt install -y htop để theo dõi từng lõi CPU trực quan khi vận hành.",
    related: ["ps", "nproc-free", "dmesg"]
  },

  /* ===================== 8. HỆ THỐNG, DỊCH VỤ & LẬP LỊCH ===================== */
  {
    id: "systemctl",
    cmd: "systemctl",
    cat: "system",
    level: "core",
    shell: "Ubuntu / systemd",
    short: "Bật, tắt, khởi động lại, reload và kiểm tra trạng thái mọi dịch vụ (daemon) trên Ubuntu.",
    explain: "Ubuntu quản lý mọi dịch vụ (nginx, postgresql, docker, ssh, app của bạn) qua systemd. Trong script deploy, luôn dùng is-active --quiet để kiểm tra trạng thái và daemon-reload sau khi sửa file .service.",
    syntax: "sudo systemctl {start|stop|restart|reload|status|enable} <service>",
    flags: [
      ["reload", "Nạp lại cấu hình mới KHÔNG làm gián đoạn kết nối (Zero-Downtime)"],
      ["enable --now", "Vừa bật tự chạy khi khởi động Ubuntu vừa khởi chạy ngay lập tức"],
      ["daemon-reload", "Bắt buộc chạy sau khi tạo hoặc sửa file trong /etc/systemd/system/"],
      ["is-active --quiet", "Kiểm tra nhanh dịch vụ còn sống không trong câu lệnh if (exit 0/3)"],
      ["--no-pager", "In thẳng ra stdout không mở trình duyệt trang less (dùng trong .sh)"]
    ],
    example: "# Deploy xong: kiểm tra cấu hình nginx rồi reload an toàn\nsudo nginx -t && sudo systemctl reload nginx\n\nif ! systemctl is-active --quiet myapp.service; then\n  echo \"Cảnh báo: myapp đang dừng, tự khởi động lại...\"\n  sudo systemctl restart myapp.service\nfi",
    tip: "Dùng reload trước restart bất cứ khi nào dịch vụ hỗ trợ (như nginx, haproxy) để không làm rớt request người dùng.",
    related: ["journalctl", "crontab", "sudo"]
  },
  {
    id: "journalctl",
    cmd: "journalctl",
    cat: "system",
    level: "core",
    shell: "Ubuntu / systemd",
    short: "Đọc, lọc theo thời gian và theo dõi nhật ký (log) của hệ thống và mọi systemd service.",
    explain: "Mọi log chuẩn của Ubuntu và các service systemd đều đổ vào journald. journalctl cho phép lọc chính xác theo tên dịch vụ (-u), mốc thời gian (--since), và mức độ nghiêm trọng (-p err).",
    syntax: "journalctl -u nginx --since \"1 hour ago\" -p err --no-pager",
    flags: [
      ["-u <service>", "Chỉ xem log của một dịch vụ cụ thể (vd: -u myapp)"],
      ["-f", "Theo dõi log trực tiếp như tail -f"],
      ["-n 100", "Xem 100 dòng gần nhất"],
      ["--since \"today\" / \"10 min ago\"", "Lọc theo mốc thời gian cực tự nhiên"],
      ["-p err", "Chỉ lấy log từ mức Error trở lên (err, crit, alert, emerg)"],
      ["--vacuum-size=500M", "Dọn dẹp log journal cũ giữ dung lượng tối đa 500 MB"]
    ],
    example: "# Xuất toàn bộ lỗi của myapp trong 30 phút qua gửi báo cáo\njournalctl -u myapp --since \"30 min ago\" -p err --no-pager > recent-errors.log",
    tip: "Trong script .sh, luôn thêm --no-pager để journalctl không đứng chờ nhấn phím 'q'.",
    related: ["systemctl", "head-tail", "dmesg"]
  },
  {
    id: "crontab",
    cmd: "crontab",
    cat: "system",
    level: "core",
    shell: "Ubuntu Cron",
    short: "Lập lịch tự động chạy file .sh theo phút, giờ, ngày, thứ trong tuần.",
    explain: "Cron chạy ngầm 24/7 trên Ubuntu. Mỗi dòng gồm 5 cột thời gian (Phút Giờ Ngày Tháng Thứ) theo sau là đường dẫn tuyệt đối tới file .sh. Rất lý tưởng cho backup đêm, dọn rác, gia hạn SSL.",
    syntax: "PHÚT GIỜ NGÀY THÁNG THỨ /duong/dan/tuyet/doi/script.sh >> /var/log/job.log 2>&1",
    flags: [
      ["crontab -e", "Mở chỉnh sửa lịch cron của người dùng hiện tại"],
      ["crontab -l", "Liệt kê toàn bộ lịch cron đang cài đặt"],
      ["0 3 * * *", "Chạy lúc 03:00 sáng mỗi ngày"],
      ["*/15 * * * *", "Chạy lặp lại mỗi 15 phút một lần"],
      ["@reboot", "Chạy tự động một lần mỗi khi máy Ubuntu khởi động"]
    ],
    example: "# Cài lịch cron tự động ngay từ file .sh (không ghi trùng)\nJOB=\"0 3 * * * /usr/bin/flock -n /tmp/bak.lock /srv/scripts/backup.sh >> /var/log/bak.log 2>&1\"\n(crontab -l 2>/dev/null | grep -Fv '/srv/scripts/backup.sh'; echo \"$JOB\") | crontab -",
    tip: "LỖI KINH ĐIỂN CỦA CRON: Biến $PATH trong Cron rất nghèo nàn! Trong script chạy bằng Cron, hãy luôn khai báo PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin và dùng đường dẫn tuyệt đối.",
    related: ["flock", "systemctl", "date"]
  },
  {
    id: "date",
    cmd: "date",
    cat: "system",
    level: "core",
    shell: "GNU Coreutils",
    short: "Lấy ngày giờ hiện tại theo mọi định dạng, tạo timestamp đặt tên file và tính ngày quá khứ/tương lai.",
    explain: "Dùng liên tục trong .sh để đặt tên file backup (2026-12-29_030000), ghi mốc thời gian cho log, tính thời lượng chạy script (epoch giây %s), hoặc tính ngày hôm qua (-d 'yesterday').",
    syntax: "date '+%Y-%m-%d_%H%M%S'   |   date -u '+%FT%TZ'",
    flags: [
      ["+%Y-%m-%d (hoặc +%F)", "Định dạng ISO chuẩn sắp xếp được theo tên (2026-12-29)"],
      ["+%s", "Unix timestamp tính bằng giây (dùng đo thời gian chạy script)"],
      ["-u", "Lấy giờ chuẩn quốc tế UTC (khuyên dùng cho log server)"],
      ["-d '7 days ago'", "Tính ngày trong quá khứ hoặc tương lai ('tomorrow', '+2 hours')"]
    ],
    example: "START=$(date +%s)\nSTAMP=$(date '+%Y%m%d_%H%M%S')\ntar -czf \"backup_${STAMP}.tar.gz\" ./data\n\nEND=$(date +%s)\necho \"Hoàn tất trong $((END - START)) giây (ngày hôm qua là $(date -d 'yesterday' +%F))\"",
    tip: "Đặt tên file bằng định dạng YYYY-MM-DD (%F) giúp lệnh ls hoặc sort tự động xếp đúng theo trình tự thời gian!",
    related: ["sleep", "crontab", "time-cmd"]
  },
  {
    id: "sleep",
    cmd: "sleep",
    cat: "system",
    level: "core",
    shell: "GNU Coreutils",
    short: "Tạm dừng script trong N giây (hỗ trợ cả số thập phân 0.5s, phút m, giờ h).",
    explain: "Dùng trong vòng lặp retry/healthcheck để chờ dịch vụ khởi động hoặc giảm tải khi gọi API theo từng đợt (rate limiting).",
    syntax: "sleep 2   |   sleep 0.5   |   sleep 5m",
    flags: [
      ["0.5", "GNU sleep trên Ubuntu hỗ trợ cả số thực (nửa giây)"],
      ["s / m / h / d", "Đơn vị giây (mặc định), phút, giờ, ngày"]
    ],
    example: "for i in {1..5}; do\n  curl -fsS http://localhost:8080/health && break\n  echo \"Thử lại lần $i sau 3 giây...\"\n  sleep 3\ndone",
    tip: "Nên kết hợp backoff tăng dần (sleep $((i * 2))) khi retry gọi API mạng để thân thiện với server đích.",
    related: ["until-loop", "timeout", "date"]
  },
  {
    id: "uname-host",
    cmd: "uname / hostnamectl / lsb_release",
    cat: "system",
    level: "core",
    shell: "Ubuntu System Info",
    short: "Kiểm tra phiên bản Ubuntu, kiến trúc CPU (amd64/arm64), phiên bản kernel và tên máy chủ.",
    explain: "Cực kỳ hữu ích trong script cài đặt đa nền tảng để tự động chọn đúng link tải binary cho x86_64 (amd64) hay aarch64 (arm64), hoặc kiểm tra đúng phiên bản Ubuntu 22.04/24.04.",
    syntax: "uname -m   |   source /etc/os-release && echo \"$PRETTY_NAME\"",
    flags: [
      ["uname -m", "Kiến trúc CPU: x86_64 hoặc aarch64"],
      ["uname -r", "Phiên bản nhân Linux Kernel"],
      ["/etc/os-release", "File chuẩn chứa ID=ubuntu, VERSION_ID=\"24.04\", VERSION_CODENAME=noble"],
      ["hostnamectl", "Xem/đổi hostname, OS và kernel trên Ubuntu"]
    ],
    example: "source /etc/os-release\nARCH=\"$(uname -m)\"\necho \"Hệ điều hành: $PRETTY_NAME | Kiến trúc: $ARCH\"\n\ncase \"$ARCH\" in\n  x86_64)  DL_ARCH=\"amd64\" ;;\n  aarch64) DL_ARCH=\"arm64\" ;;\n  *) echo \"Không hỗ trợ kiến trúc $ARCH\" >&2; exit 1 ;;\nesac",
    tip: "Đọc trực tiếp /etc/os-release nhanh và ổn định hơn lsb_release (vốn đôi khi không có sẵn trong Docker image Ubuntu tối giản).",
    related: ["nproc-free", "env"]
  },
  {
    id: "nproc-free",
    cmd: "nproc / free / uptime",
    cat: "system",
    level: "core",
    shell: "GNU Coreutils / procps",
    short: "Lấy số lõi CPU (nproc), dung lượng RAM trống (free) và tải hệ thống (uptime).",
    explain: "Trong script build C++/Rust hoặc chạy xargs -P, gọi $(nproc) tự động điều chỉnh đúng số luồng theo máy chủ hiện tại mà không cần gõ cứng. free -m dùng để kiểm tra RAM còn trống trước khi chạy tác vụ nặng.",
    syntax: "make -j\"$(nproc)\"   |   free -h   |   uptime",
    flags: [
      ["nproc", "Trả về đúng số lõi CPU khả dụng (rất chuẩn kể cả trong Docker/cgroups)"],
      ["free -h / -m", "Xem RAM & Swap theo đơn vị dễ đọc (-h) hoặc MB (-m)"],
      ["uptime -p", "Hiển thị thời gian máy đã bật gọn gàng (vd: up 12 days, 4 hours)"]
    ],
    example: "CORES=$(nproc)\nAVAIL_MB=$(free -m | awk '/^Mem:/ {print $7}')\necho \"CPU: $CORES lõi | RAM khả dụng: ${AVAIL_MB} MB\"\n\n# Tự động build đa luồng đúng theo số nhân máy\ncmake --build build -j\"$CORES\"",
    tip: "Khi xem RAM trên Linux bằng free, luôn nhìn cột 'available' (cột $7), KHÔNG nhìn cột 'free' (vì Linux tận dụng RAM nhàn rỗi làm disk cache).",
    related: ["du-df", "top-htop", "xargs"]
  },
  {
    id: "lsblk-mount",
    cmd: "lsblk / mount / umount",
    cat: "system",
    level: "mid",
    shell: "util-linux",
    short: "Liệt kê ổ đĩa & phân vùng (lsblk), gắn (mount) và tháo ổ đĩa/NFS an toàn (umount).",
    explain: "Dùng trong script khởi tạo máy chủ cloud (gắn thêm ổ EBS/Volume) hoặc kiểm tra xem ổ backup ngoài đã được mount chưa trước khi chạy rsync (tránh ghi tràn ổ gốc /!).",
    syntax: "lsblk -f   |   mountpoint -q /mnt/backup",
    flags: [
      ["lsblk -f", "Xem toàn bộ ổ đĩa, phân vùng, hệ thống file (ext4) và UUID"],
      ["mountpoint -q /dir", "Kiểm tra nhanh trong if xem /dir đã thực sự được mount ổ đĩa chưa"],
      ["sudo mount /dev/sdb1 /mnt/data", "Gắn phân vùng ổ đĩa vào thư mục"],
      ["sudo umount /mnt/data", "Tháo gắn ổ đĩa an toàn sau khi ghi xong"]
    ],
    example: "# BẮT BUỘC kiểm tra ổ backup đã mount trước khi rsync\nif ! mountpoint -q /mnt/backup; then\n  echo \"Lỗi: Ổ /mnt/backup chưa được gắn! Hủy sao lưu.\" >&2\n  exit 1\nfi\nrsync -a /srv/data/ /mnt/backup/data/",
    tip: "Kiểm tra mountpoint -q trước khi backup giúp bạn tránh thảm họa ổ rời bị rớt mà script vẫn ghi 100GB thẳng vào thư mục /mnt/backup làm đầy cứng phân vùng hệ điều hành!",
    related: ["du-df", "rsync", "lsof"]
  },
  {
    id: "env",
    cmd: "env / printenv",
    cat: "system",
    level: "core",
    shell: "GNU Coreutils",
    short: "Xem biến môi trường hiện tại hoặc chạy một lệnh trong môi trường biến tạm/sạch.",
    explain: "Ngoài việc đứng trong dòng shebang #!/usr/bin/env bash, env cho phép bạn chạy 1 lệnh với bộ biến môi trường riêng (hoặc sạch tinh bằng env -i) mà không ảnh hưởng tới phần còn lại của script.",
    syntax: "printenv PATH   |   env -i HOME=\"$HOME\" PATH=\"$PATH\" ./clean.sh",
    flags: [
      ["printenv VAR", "In giá trị 1 biến môi trường (trả lỗi nếu không tồn tại)"],
      ["env -i", "Xóa sạch mọi biến môi trường cũ trước khi chạy lệnh (test môi trường sạch như Cron!)"],
      ["env -u VAR cmd", "Tạm gỡ biến VAR riêng cho lệnh cmd"]
    ],
    example: "# Mô phỏng chạy script trong môi trường sạch giống Cron để test trước\nenv -i PATH=\"/usr/bin:/bin\" HOME=\"$HOME\" /srv/scripts/backup.sh",
    tip: "env -i PATH=/usr/bin:/bin ./job.sh là bí quyết số 1 để kiểm tra chắc chắn script của bạn có chạy ổn trong Cron hay không!",
    related: ["export", "crontab", "shebang"]
  },
  {
    id: "dmesg",
    cmd: "dmesg",
    cat: "system",
    level: "mid",
    shell: "util-linux",
    short: "Xem thông báo nhân Linux (phát hiện OOM Killer giết app, lỗi ổ cứng, thiết bị USB).",
    explain: "Khi một ứng dụng trên Ubuntu tự nhiên biến mất không để lại log, chạy sudo dmesg -T | grep -i oom sẽ cho bạn biết ngay xem nhân Linux có vừa giết tiến trình vì hết RAM hay không.",
    syntax: "sudo dmesg -T --level=err,warn",
    flags: [
      ["-T", "Hiển thị ngày giờ đọc được của con người thay vì số giây từ lúc boot"],
      ["--level=err,warn", "Chỉ lọc các cảnh báo và lỗi nghiêm trọng"],
      ["-w", "Theo dõi sự kiện phần cứng/kernel theo thời gian thực"]
    ],
    example: "# Kiểm tra nhanh xem hệ thống có từng bị OOM Killer giết tiến trình không\nsudo dmesg -T | grep -iE 'killed process|out of memory' | tail -n 10",
    tip: "Trên Ubuntu mới, dmesg yêu cầu quyền sudo hoặc user nằm trong nhóm adm.",
    related: ["journalctl", "nproc-free", "lsblk-mount"]
  },

  /* ===================== 9. MẠNG, SSH & TRUYỀN TẢI ===================== */
  {
    id: "curl",
    cmd: "curl",
    cat: "network",
    level: "core",
    shell: "libcurl / Ubuntu",
    short: "Gọi REST API (GET/POST/JSON), tải tệp tin, kiểm tra healthcheck và gửi webhook.",
    explain: "Công cụ mạng quan trọng nhất trong mọi script DevOps/Ubuntu. Bộ cờ vàng -fsSL đảm bảo tải mượt (tự theo redirect -L, ẩn thanh tiến độ -sS) và đặc biệt báo mã lỗi chuẩn nếu server trả HTTP 404/500 (-f).",
    syntax: "curl -fsSL [-X POST] [-H \"Header: val\"] [-d '{...}'] <URL>",
    flags: [
      ["-f (--fail)", "QUAN TRỌNG! Trả mã lỗi khác 0 nếu gặp HTTP 4xx/5xx (nếu thiếu -f, curl vẫn exit 0 khi 404!)"],
      ["-sS", "Ẩn thanh tiến độ (-s) nhưng VẪN in lỗi khi sự cố (-S)"],
      ["-L", "Tự động đi theo chuyển hướng HTTP 301/302"],
      ["-o file / -O", "Lưu kết quả ra tệp chỉ định (-o) hoặc giữ tên file gốc (-O)"],
      ["--retry 3 --max-time 15", "Tự thử lại 3 lần và giới hạn tối đa 15 giây cho script bền bỉ"],
      ["-w '%{http_code}'", "Chỉ in mã trạng thái HTTP (200, 404, 502...) để kiểm tra healthcheck"]
    ],
    example: "# Tải tệp an toàn với tự động retry\ncurl -fsSL --retry 3 --max-time 20 \"https://example.com/release.tar.gz\" -o release.tar.gz\n\n# Gửi thông báo JSON qua Webhook\ncurl -fsS -X POST \"https://hooks.example.com/notify\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"status\":\"ok\",\"host\":\"ubuntu-01\"}'",
    tip: "Trong file .sh, LUÔN thêm -f (hoặc --fail-with-body) cùng --max-time để script không tải nhầm trang HTML 404 lưu thành file .tar.gz rồi giải nén lỗi!",
    related: ["wget", "jq", "until-loop", "timeout"]
  },
  {
    id: "wget",
    cmd: "wget",
    cat: "network",
    level: "core",
    shell: "GNU Wget",
    short: "Tải tệp tin ổn định, hỗ trợ tải tiếp khi đứt mạng (-c) và tải nguyên thư mục/mirror.",
    explain: "Sẵn có trên hầu hết Ubuntu Server, mạnh hơn curl ở tác vụ tải tệp lớn có thể đứt kết nối (tự thử lại tốt, tải tiếp bằng -c) và tự đặt tên file không cần cờ bổ sung.",
    syntax: "wget -q --show-progress -c -O dich.tgz https://...",
    flags: [
      ["-q", "Chế độ im lặng (dùng trong script .sh)"],
      ["-c", "Continue: tải tiếp phần còn lại nếu lần trước bị ngắt quãng"],
      ["-O file", "Lưu với tên tệp chỉ định (dùng -O - để xuất thẳng ra stdout/pipe)"],
      ["-P /dir", "Lưu file tải về vào thư mục /dir"],
      ["--tries=3 --timeout=15", "Giới hạn số lần thử và timeout kết nối"]
    ],
    example: "wget -q --tries=3 --timeout=15 -O /tmp/app.deb \\\n  \"https://example.com/downloads/app_1.2_amd64.deb\"",
    tip: "Dùng curl khi làm việc với API/Headers/POST; dùng wget khi tải tệp nhị phân lớn cần tiếp tục (-c).",
    related: ["curl", "sha256sum", "dpkg"]
  },
  {
    id: "ssh",
    cmd: "ssh",
    cat: "network",
    level: "core",
    shell: "OpenSSH",
    short: "Kết nối bảo mật tới máy chủ Ubuntu từ xa và thực thi lệnh hoặc cả file .sh qua SSH.",
    explain: "Trong script tự động hóa đa máy chủ, bạn có thể gửi nguyên 1 file .sh từ máy local chạy trực tiếp trên máy chủ từ xa mà không cần copy file lên trước bằng cú pháp ssh user@host 'bash -s' < local.sh!",
    syntax: "ssh -i ~/.ssh/key -o BatchMode=yes user@host 'lenh_tu_xa'",
    flags: [
      ["-i ~/.ssh/key", "Chỉ định khóa riêng tư (Ed25519 / RSA)"],
      ["-p 2222", "Kết nối cổng SSH tùy chỉnh"],
      ["-o BatchMode=yes", "Tuyệt vời cho .sh: không bao giờ đứng chờ hỏi mật khẩu (lỗi ngay nếu sai key)"],
      ["-o ConnectTimeout=10", "Hủy kết nối nếu máy chủ không phản hồi sau 10 giây"],
      ["-L 5432:127.0.0.1:5432 -N", "Tạo đường hầm Port Forwarding truy cập DB nội bộ an toàn"]
    ],
    example: "# Chạy nguyên script cục bộ trên server Ubuntu từ xa\nssh -o BatchMode=yes -o ConnectTimeout=10 ubuntu@10.0.1.20 'bash -s' < ./server-check.sh\n\n# Thực thi nhiều lệnh bằng Here-Doc qua SSH\nssh ubuntu@10.0.1.20 'bash -se' <<'EOF'\n  uptime\n  df -h /\n  systemctl is-active nginx\nEOF",
    tip: "Trong vòng lặp while read host mà bên trong có gọi ssh, LUÔN thêm cờ ssh -n (hoặc < /dev/null) để ssh không nuốt sạch các dòng còn lại của vòng while!",
    related: ["scp", "rsync", "while-loop"]
  },
  {
    id: "scp",
    cmd: "scp",
    cat: "network",
    level: "core",
    shell: "OpenSSH",
    short: "Sao chép nhanh một vài tệp tin giữa máy cục bộ và máy chủ từ xa qua giao thức SSH.",
    explain: "Cú pháp giống hệt cp nhưng thêm tiền tố user@host: cho đầu xa. Tiện nhất khi gửi nhanh 1–2 file cấu hình hoặc tải 1 bản dump DB về máy. (Nếu đồng bộ nhiều file/thư mục, ưu tiên rsync).",
    syntax: "scp [-r] [-P 2222] file.tgz ubuntu@host:/tmp/",
    flags: [
      ["-r", "Sao chép đệ quy cả thư mục"],
      ["-P 2222", "Chỉ định cổng SSH (CHÚ Ý: chữ P viết HOA, khác -p của ssh!)"],
      ["-i ~/.ssh/key", "Chỉ định file khóa SSH"],
      ["-C", "Bật nén dữ liệu trên đường truyền"]
    ],
    example: "# Tải bản backup từ máy chủ Ubuntu về máy cá nhân\nscp -i ~/.ssh/prod_ed25519 ubuntu@prod.example.com:/var/backups/db.sql.gz ./backups/",
    tip: "Nhớ mẹo phân biệt: ssh dùng -p (thường), còn scp dùng -P (HOA) cho số cổng!",
    related: ["ssh", "rsync", "cp"]
  },
  {
    id: "ss",
    cmd: "ss",
    cat: "network",
    level: "mid",
    shell: "iproute2 / Ubuntu",
    short: "Kiểm tra các cổng mạng đang mở lắng nghe (LISTEN) và kết nối TCP/UDP (thay thế netstat).",
    explain: "Socket Statistics: nhanh hơn netstat rất nhiều và có sẵn trên mọi Ubuntu hiện đại. Bộ cờ -tulnp cho thấy ngay mọi cổng đang mở cùng tên tiến trình sở hữu.",
    syntax: "sudo ss -tulnp",
    flags: [
      ["-t / -u", "Hiển thị socket TCP (-t) và UDP (-u)"],
      ["-l", "Chỉ hiện các cổng đang lắng nghe (LISTENING)"],
      ["-n", "Hiện số port (80, 443) thay vì chữ (http, https)"],
      ["-p", "Hiện tên tiến trình và PID đang mở cổng đó (cần sudo để thấy hết)"]
    ],
    example: "# Kiểm tra cổng 8080 đã thực sự mở lắng nghe chưa trong script deploy\nif ss -tln | grep -q ':8080 '; then\n  echo \"Cổng 8080 đang lắng nghe\"\nfi\n\n# Xem toàn bộ cổng đang mở trên server\nsudo ss -tulnp",
    tip: "Trên Ubuntu 22.04/24.04 netstat không còn cài sẵn nữa — hãy chuyển hẳn sang dùng ss -tulnp.",
    related: ["lsof", "nc", "ufw", "ip-cmd"]
  },
  {
    id: "ping-dig",
    cmd: "ping / dig / nslookup",
    cat: "network",
    level: "core",
    shell: "iputils / dnsutils",
    short: "Kiểm tra kết nối mạng (ping) và tra cứu bản ghi DNS tên miền (dig +short).",
    explain: "ping kiểm tra máy đích có thông mạng không (trong .sh LUÔN đặt -c để giới hạn số gói, nếu không ping chạy vô hạn!). dig +short trả về đúng địa chỉ IP sạch gọn để gán thẳng vào biến.",
    syntax: "ping -c 2 -W 2 1.1.1.1   |   dig +short example.com A",
    flags: [
      ["ping -c 3", "Chỉ gửi đúng 3 gói rồi tự dừng (bắt buộc trong .sh!)"],
      ["ping -W 2", "Timeout tối đa 2 giây cho mỗi gói"],
      ["dig +short", "Chỉ trả về đúng kết quả IP/TXT, bỏ mọi phần rườm rà"],
      ["dig @8.8.8.8", "Hỏi thẳng máy chủ DNS cụ thể (bỏ qua cache cục bộ)"]
    ],
    example: "# Kiểm tra có internet trước khi chạy apt update\nping -c 1 -W 2 1.1.1.1 >/dev/null 2>&1 || { echo \"Mất kết nối mạng!\"; exit 1; }\n\n# Lấy địa chỉ IP hiện tại của tên miền\nDOMAIN_IP=$(dig +short example.com A | head -n 1)\necho \"IP tên miền: $DOMAIN_IP\"",
    tip: "Nhiều máy chủ đám mây chặn gói ICMP (ping) nhưng vẫn mở web — khi kiểm tra dịch vụ web hãy ưu tiên nc -zv hoặc curl.",
    related: ["nc", "curl", "ip-cmd"]
  },
  {
    id: "nc",
    cmd: "nc (netcat)",
    cat: "network",
    level: "mid",
    shell: "netcat-openbsd",
    short: "Kiểm tra nhanh một cổng TCP/UDP cụ thể ở máy đích có thông hay bị tường lửa chặn.",
    explain: "Cực gọn để viết hàm wait-for-it chờ PostgreSQL (5432), Redis (6379) hay MySQL (3306) sẵn sàng trước khi khởi chạy ứng dụng trong script Docker/Ubuntu.",
    syntax: "nc -zv -w 3 127.0.0.1 5432",
    flags: [
      ["-z", "Zero-I/O mode: chỉ quét thử xem cổng có mở không, không gửi dữ liệu"],
      ["-v", "In kết quả rõ ràng (succeeded / refused)"],
      ["-w 3", "Giới hạn timeout 3 giây"],
      ["-u", "Kiểm tra cổng UDP thay vì TCP"]
    ],
    example: "# Chờ Redis sẵn sàng trên cổng 6379 trước khi chạy app\nuntil nc -z -w 2 127.0.0.1 6379 2>/dev/null; do\n  echo \"Đang đợi Redis...\"\n  sleep 1\ndone\necho \"Redis đã mở cổng!\"",
    tip: "Nếu máy tối giản không cài nc, Bash có mẹo tích hợp kiểm tra cổng TCP không cần cài gì: timeout 2 bash -c '</dev/tcp/127.0.0.1/5432'!",
    related: ["ss", "until-loop", "curl"]
  },
  {
    id: "ip-cmd",
    cmd: "ip / hostname -I",
    cat: "network",
    level: "core",
    shell: "iproute2",
    short: "Xem địa chỉ IP, card mạng và bảng định tuyến (thay thế ifconfig trên Ubuntu hiện đại).",
    explain: "ip -br a (brief address) hiển thị toàn bộ card mạng và địa chỉ IP chỉ trong vài dòng gọn gàng. Để lấy nhanh IP nội bộ gán vào biến .sh, dùng hostname -I | awk '{print $1}'.",
    syntax: "ip -br a   |   ip route   |   hostname -I",
    flags: [
      ["ip -br a", "Liệt kê nhanh tên card mạng, trạng thái UP/DOWN và IP"],
      ["ip -j a", "Xuất định dạng JSON chuẩn — ghép cực ngon với jq!"],
      ["ip route", "Xem default gateway (cổng ra internet)"],
      ["hostname -I", "Trả về nhanh danh sách các địa chỉ IP cục bộ của máy"]
    ],
    example: "LOCAL_IP=$(hostname -I | awk '{print $1}')\necho \"Địa chỉ IP máy chủ: $LOCAL_IP\"\n\n# Lấy tên card mạng mặc định ra Internet\nIFACE=$(ip route show default | awk '{print $5; exit}')\necho \"Card mạng chính: $IFACE\"",
    tip: "ip -j a | jq -r '.[].addr_info[].local' là cách lấy IP sạch và chống vỡ định dạng nhất trong các script Ubuntu hiện đại.",
    related: ["ss", "ufw", "ping-dig"]
  },
  {
    id: "ufw",
    cmd: "ufw",
    cat: "network",
    level: "mid",
    shell: "Ubuntu Firewall",
    short: "Cấu hình tường lửa Ubuntu đơn giản, an toàn ngay trong script cài đặt server.",
    explain: "Uncomplicated Firewall là tường lửa mặc định của Ubuntu. Trong script cài máy chủ mới, LUÔN mở cổng SSH (ufw allow OpenSSH) TRƯỚC KHI chạy ufw --force enable để tránh tự khóa mình ngoài máy chủ!",
    syntax: "sudo ufw allow OpenSSH && sudo ufw allow 80,443/tcp && sudo ufw --force enable",
    flags: [
      ["allow 80,443/tcp", "Mở cổng HTTP/HTTPS"],
      ["limit OpenSSH", "Mở SSH kèm giới hạn tốc độ chống dò mật khẩu brute-force"],
      ["--force enable", "Bật tường lửa không hỏi xác nhận (dùng trong file .sh)"],
      ["status numbered", "Xem danh sách quy tắc kèm số thứ tự để dễ xóa"]
    ],
    example: "# Thiết lập tường lửa cơ bản cho Ubuntu Web Server\nsudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw limit OpenSSH\nsudo ufw allow 80,443/tcp\nsudo ufw --force enable",
    tip: "NHỚ KỸ: Nếu chạy ufw enable qua SSH mà quên mở cổng 22 (OpenSSH) trước, bạn sẽ bị ngắt khỏi máy chủ ngay lập tức!",
    related: ["ss", "ssh", "sudo"]
  },

  /* ===================== 10. NÉN, GIẢI NÉN & MÃ HÓA ===================== */
  {
    id: "tar",
    cmd: "tar",
    cat: "archive",
    level: "core",
    shell: "GNU Tar",
    short: "Đóng gói & nén (.tar.gz, .tar.xz, .tar.zst) đồng thời bảo toàn nguyên vẹn quyền Linux.",
    explain: "Tiêu chuẩn vàng của Linux để sao lưu và đóng gói phát hành phần mềm. Khác với zip thường làm mất quyền thực thi/symlink, tar giữ trọn quyền hạn, chủ sở hữu và cấu trúc thư mục.",
    syntax: "tar -czvf archive.tar.gz thu_muc/   |   tar -xzvf archive.tar.gz -C /dich/",
    flags: [
      ["-c / -x / -t", "Tạo gói mới (-c), Giải nén (-x), Xem danh sách file bên trong (-t)"],
      ["-z / -J", "Nén bằng gzip (.tar.gz, nhanh) hoặc xz (.tar.xz, nén siêu nhỏ)"],
      ["-f file", "Chỉ định tên tệp gói (luôn đặt ngay trước tên file)"],
      ["-C /dir", "Chuyển vào thư mục /dir trước khi đóng gói hoặc giải nén"],
      ["--exclude='...'", "Bỏ qua các thư mục rác (.git, node_modules, build)"],
      ["--strip-components=1", "Bỏ bớt 1 cấp thư mục gốc thừa khi giải nén gói tải từ GitHub"]
    ],
    example: "# Đóng gói thư mục dự án, loại trừ .git và build\ntar -czf \"app_$(date +%F).tar.gz\" \\\n  --exclude='.git' --exclude='build' ./my-app\n\n# Giải nén trực tiếp vào /opt/app và bỏ cấp thư mục thừa\ntar -xzf release.tar.gz -C /opt/app --strip-components=1",
    tip: "GNU tar trên Ubuntu tự động nhận diện thuật toán nén khi giải nén — bạn chỉ cần nhớ tar -xf file.tar.* là mở được cả .gz, .bz2, .xz và .zst!",
    related: ["gzip-zip", "sha256sum", "rsync"]
  },
  {
    id: "gzip-zip",
    cmd: "gzip / zip / unzip",
    cat: "archive",
    level: "core",
    shell: "GNU Gzip / Info-ZIP",
    short: "Nén nhanh từng tệp/luồng pipe (gzip) hoặc tạo tệp .zip tương thích Windows/macOS.",
    explain: "gzip chuyên nén từng file đơn hoặc nén trực tiếp dòng dữ liệu pipe (như pg_dump | gzip > db.sql.gz). zip/unzip dùng khi cần chia sẻ file với người dùng Windows.",
    syntax: "gzip -k app.log   |   gunzip app.log.gz   |   unzip -q -o pkg.zip -d ./out",
    flags: [
      ["gzip -k", "Giữ lại file gốc sau khi nén (mặc định gzip xóa file gốc!)"],
      ["zcat / zgrep", "Đọc hoặc tìm kiếm TRỰC TIẾP bên trong file .gz không cần giải nén!"],
      ["zip -rq out.zip dir/", "Nén đệ quy thư mục (-r) ở chế độ im lặng (-q)"],
      ["unzip -q -o file.zip -d dir", "Giải nén im lặng, tự ghi đè (-o) vào thư mục chỉ định (-d)"]
    ],
    example: "# Nén thẳng bản sao lưu database qua pipe tiết kiệm ổ cứng\npg_dump mydb | gzip -9 > \"mydb_$(date +%F).sql.gz\"\n\n# Tìm chuỗi lỗi ngay trong log đã nén .gz mà không cần giải nén\nzgrep -i 'timeout' /var/log/nginx/error.log.*.gz",
    tip: "Cần nén song song tận dụng toàn bộ nhân CPU cho file hàng chục GB? Cài pigz (sudo apt install pigz) và dùng giống hệt gzip!",
    related: ["tar", "grep", "sha256sum"]
  },
  {
    id: "sha256sum",
    cmd: "sha256sum / md5sum",
    cat: "archive",
    level: "mid",
    shell: "GNU Coreutils",
    short: "Tính và xác minh mã băm toàn vẹn (checksum) cho file tải về hoặc bản backup.",
    explain: "Trong script cài đặt bảo mật trên Ubuntu, luôn kiểm tra sha256sum -c sau khi tải tệp nhị phân từ Internet để đảm bảo file không bị hỏng hay bị chỉnh sửa trên đường truyền.",
    syntax: "sha256sum app.tar.gz > app.sha256   |   sha256sum -c app.sha256",
    flags: [
      ["-c (--check)", "Đọc file checksum và đối chiếu tự động (exit 0 nếu khớp 100%)"],
      ["--ignore-missing", "Bỏ qua các dòng file không có trong thư mục khi kiểm tra 1 file duy nhất"]
    ],
    example: "# Xác minh toàn vẹn gói vừa tải trước khi giải nén\necho \"e3b0c44298fc1c149afbf4c8996fb924...  app.tar.gz\" | sha256sum -c -\ntar -xzf app.tar.gz",
    tip: "Dùng sha256sum cho bảo mật & xác minh file; chỉ dùng md5sum khi cần kiểm tra thay đổi nhanh không mang tính bảo mật.",
    related: ["curl", "tar", "openssl"]
  },
  {
    id: "base64-openssl",
    cmd: "base64 / openssl",
    cat: "archive",
    level: "mid",
    shell: "Coreutils / OpenSSL",
    short: "Mã hóa/giải mã Base64, sinh chuỗi khóa ngẫu nhiên chuẩn mật mã và kiểm tra hạn chứng chỉ SSL.",
    explain: "openssl rand là cách sinh JWT secret, API key và mật khẩu mạnh chuẩn mật mã ngay trong file .sh. base64 -w 0 mã hóa chuỗi thành 1 dòng liền mạch để gắn vào header HTTP Basic Auth hoặc Kubernetes Secret.",
    syntax: "openssl rand -hex 32   |   printf '%s' \"$txt\" | base64 -w 0",
    flags: [
      ["base64 -w 0", "Mã hóa Base64 KHÔNG tự ngắt dòng ở cột 76 (cực quan trọng trên Ubuntu!)"],
      ["base64 -d", "Giải mã chuỗi Base64 về nguyên bản"],
      ["openssl rand -hex 32", "Sinh khóa bí mật ngẫu nhiên 64 ký tự hex (256-bit)"],
      ["openssl x509 -enddate", "Đọc ngày hết hạn chứng chỉ SSL/TLS của website"]
    ],
    example: "# Sinh JWT Secret 256-bit ghi vào .env\necho \"JWT_SECRET=$(openssl rand -hex 32)\" >> .env\n\n# Tạo chuỗi Basic Auth 1 dòng không bị ngắt dòng\nAUTH=$(printf '%s:%s' \"$USER\" \"$PASS\" | base64 -w 0)\n\n# Kiểm tra ngày hết hạn SSL của tên miền\necho | openssl s_client -servername example.com -connect example.com:443 2>/dev/null | openssl x509 -noout -dates",
    tip: "Trên Ubuntu (GNU base64), mặc định base64 tự chèn dấu xuống dòng mỗi 76 ký tự! Hãy luôn thêm -w 0 khi gán vào biến hoặc HTTP header.",
    related: ["tr", "sha256sum", "curl"]
  },

  /* ===================== 11. QUẢN LÝ GÓI UBUNTU (APT / DPKG / SNAP) ===================== */
  {
    id: "apt",
    cmd: "apt / apt-get",
    cat: "apt",
    level: "core",
    shell: "Ubuntu Packaging",
    short: "Cập nhật danh sách gói, cài đặt và dọn dẹp phần mềm trên Ubuntu trong script tự động.",
    explain: "Khi gõ tay bạn dùng apt cho đẹp, nhưng BÊN TRONG FILE .SH hãy ưu tiên apt-get kèm DEBIAN_FRONTEND=noninteractive và -y để giao diện ổn định 100% và không bao giờ đứng hỏi chọn múi giờ hay xác nhận y/n.",
    syntax: "sudo DEBIAN_FRONTEND=noninteractive apt-get update && sudo apt-get install -y --no-install-recommends curl jq",
    flags: [
      ["update", "Cập nhật chỉ mục gói mới nhất (luôn chạy trước install)"],
      ["install -y", "Cài đặt tự động trả lời Yes cho mọi câu hỏi"],
      ["--no-install-recommends", "Chỉ cài gói cần thiết, tiết kiệm hàng trăm MB đĩa (chuẩn Docker/CI)"],
      ["autoremove -y / clean", "Gỡ bỏ các thư viện thừa không còn gói nào dùng và xóa cache .deb"],
      ["apt-cache policy pkg", "Xem phiên bản đang cài và phiên bản có sẵn trong kho"]
    ],
    example: "# Chuẩn cài đặt gói hoàn toàn không tương tác trong script Ubuntu\nexport DEBIAN_FRONTEND=noninteractive\nsudo -E apt-get update -qq\nsudo -E apt-get install -y -qq --no-install-recommends \\\n  ca-certificates curl gnupg jq rsync git\nsudo apt-get autoremove -y -qq",
    tip: "Nếu chạy apt trên máy Ubuntu mới khởi động bị báo 'Could not get lock /var/lib/dpkg/lock', hãy thêm -o DPkg::Lock::Timeout=60 để apt-get tự đợi khóa nhả ra!",
    related: ["dpkg", "command-v", "sudo"]
  },
  {
    id: "dpkg",
    cmd: "dpkg",
    cat: "apt",
    level: "mid",
    shell: "Debian / Ubuntu",
    short: "Kiểm tra gói đã cài đặt chưa, liệt kê tệp trong gói và cài đặt tệp .deb cục bộ.",
    explain: "Công cụ tầng thấp nằm dưới apt. Trong script .sh, dpkg -s <pkg> là cách chuẩn và nhanh nhất để kiểm tra xem một gói Ubuntu đã được cài đặt chưa trước khi tải về.",
    syntax: "dpkg -s nginx >/dev/null 2>&1   |   sudo apt-get install -y ./package.deb",
    flags: [
      ["dpkg -s pkg", "Kiểm tra trạng thái cài đặt của gói (exit 0 nếu đã cài)"],
      ["dpkg -L pkg", "Liệt kê toàn bộ đường dẫn tệp mà gói đó đã cài lên hệ thống"],
      ["dpkg -S /usr/bin/jq", "Truy ngược xem file này thuộc về gói Ubuntu nào"],
      ["dpkg --print-architecture", "Trả về chuẩn kiến trúc Debian (amd64 / arm64)"]
    ],
    example: "# Chỉ cài các gói còn thiếu trên hệ thống\nfor pkg in curl jq rsync unzip; do\n  if ! dpkg -s \"$pkg\" >/dev/null 2>&1; then\n    sudo apt-get install -y \"$pkg\"\n  fi\ndone",
    tip: "Để cài file .deb tải về mà tự động kéo luôn các gói phụ thuộc còn thiếu, dùng sudo apt-get install -y ./file.deb (nhớ có ./ ở đầu) tốt hơn dpkg -i!",
    related: ["apt", "command-v", "wget"]
  },
  {
    id: "snap",
    cmd: "snap",
    cat: "apt",
    level: "core",
    shell: "Ubuntu Snapd",
    short: "Quản lý các gói ứng dụng Snap đóng gói sẵn trên Ubuntu (Certbot, Docker, Go, VS Code).",
    explain: "Ubuntu phân phối nhiều công cụ mới nhất (như certbot, kubectl, microk8s) qua Snap. Hỗ trợ cài đặt tự động, chuyển kênh phiên bản (--channel) và quay lại bản cũ (revert).",
    syntax: "sudo snap install certbot --classic",
    flags: [
      ["install pkg --classic", "Cài gói Snap yêu cầu quyền truy cập hệ thống đầy đủ"],
      ["list", "Liệt kê mọi gói Snap đang cài và phiên bản"],
      ["refresh", "Cập nhật các gói Snap lên bản mới nhất"],
      ["remove --purge pkg", "Gỡ sạch gói Snap không lưu ảnh chụp snapshot"]
    ],
    example: "# Cài Certbot bản mới nhất trên Ubuntu để tự động cấp SSL\nsudo snap install --classic certbot\nsudo ln -sfn /snap/bin/certbot /usr/bin/certbot",
    tip: "File chạy của Snap nằm trong /snap/bin — nhớ kiểm tra $PATH nếu gọi lệnh Snap từ Cron.",
    related: ["apt", "ln", "command-v"]
  },
  {
    id: "command-v",
    cmd: "command -v / type / which",
    cat: "apt",
    level: "core",
    shell: "Bash / POSIX",
    short: "Kiểm tra một lệnh/công cụ có sẵn trên máy chưa trước khi chạy phần thân script.",
    explain: "Luôn dùng command -v (tích hợp sẵn chuẩn POSIX trong Bash/Dash) thay cho which để kiểm tra các công cụ phụ thuộc ngay đầu script — giúp báo lỗi rõ ràng 'Thiếu jq, vui lòng cài đặt!' thay vì chạy nửa chừng mới crash.",
    syntax: "command -v jq >/dev/null 2>&1 || { echo 'Thiếu jq!' >&2; exit 1; }",
    flags: [
      ["command -v cmd", "Chuẩn POSIX, cực nhanh, hoạt động với cả built-in, hàm và binary"],
      ["type -a cmd", "Cho biết cmd là alias, hàm, built-in hay đường dẫn binary nào"],
      ["which cmd", "Tiện gõ tay xem đường dẫn binary (nhưng tránh dùng trong .sh)"]
    ],
    example: "# Hàm kiểm tra toàn bộ công cụ bắt buộc ở đầu file .sh\nrequire_cmds() {\n  for c in \"$@\"; do\n    if ! command -v \"$c\" >/dev/null 2>&1; then\n      echo \"Lỗi: Chưa cài đặt '$c'. Chạy: sudo apt install -y $c\" >&2\n      exit 1\n    fi\n  done\n}\nrequire_cmds curl jq rsync tar",
    tip: "command -v là built-in của shell nên không cần mở tiến trình phụ và hoạt động đồng nhất 100% trên mọi bản Ubuntu.",
    related: ["dpkg", "apt", "return"]
  },

  /* ===================== 12. DEBUG, KIỂM TRA & THỰC THI AN TOÀN ===================== */
  {
    id: "bash-n",
    cmd: "bash -n",
    cat: "debug",
    level: "core",
    shell: "GNU Bash",
    short: "Kiểm tra lỗi cú pháp toàn bộ file .sh MÀ KHÔNG thực thi bất kỳ lệnh nào bên trong.",
    explain: "No-exec mode: trước khi chạy một script quan trọng trên server, chạy bash -n script.sh để phát hiện ngay lỗi thiếu fi, thiếu done, quên đóng ngoặc kép mà không gây bất kỳ tác động nào lên hệ thống.",
    syntax: "bash -n script.sh",
    flags: [
      ["bash -n file.sh", "Kiểm tra cú pháp Bash (exit 0 = không có lỗi cú pháp)"],
      ["sh -n file.sh", "Kiểm tra cú pháp chuẩn POSIX Dash"]
    ],
    example: "# Kiểm tra cú pháp toàn bộ script trước khi commit / deploy\nfor f in scripts/*.sh; do\n  bash -n \"$f\" && echo \"[OK] $f\"\ndone",
    tip: "Đưa bash -n và shellcheck vào bước kiểm tra tự động của bạn để bắt 95% lỗi trước khi script kịp chạy.",
    related: ["bash-x", "shellcheck", "set-strict"]
  },
  {
    id: "bash-x",
    cmd: "bash -x (Debug Trace)",
    cat: "debug",
    level: "core",
    shell: "GNU Bash",
    short: "Chạy script ở chế độ vết (trace): in từng dòng lệnh sau khi đã điền biến trước khi thực thi.",
    explain: "Công cụ debug mạnh nhất của Bash! Khi script chạy ra kết quả lạ, chạy bash -x script.sh sẽ in từng bước kèm giá trị thực tế của mọi biến (bắt đầu bằng dấu +), giúp bạn nhìn ra lỗi trong vài giây.",
    syntax: "bash -x script.sh   |   set -x ... set +x",
    flags: [
      ["bash -x script.sh", "Bật trace cho toàn bộ script từ ngoài mà không cần sửa code"],
      ["set -x ... set +x", "Chỉ bật trace đúng cho 1 đoạn hàm nghi ngờ lỗi"],
      ["PS4='+ L${LINENO}: '", "Mẹo cực xịn: hiển thị thêm đúng số dòng code bên cạnh mỗi lệnh trace!"]
    ],
    example: "# Bật trace kèm số dòng và thời gian cho một đoạn code\nexport PS4='+(${BASH_SOURCE}:${LINENO}): ${FUNCNAME[0]:+${FUNCNAME[0]}(): }'\nset -x\nRESULT=$((10 + 20))\nset +x",
    tip: "CẨN THẬN bảo mật: KHÔNG bật set -x ở đoạn code có chứa biến mật khẩu/API token vì bash -x sẽ in lộ giá trị thật ra màn hình và file log!",
    related: ["bash-n", "set-strict", "shellcheck"]
  },
  {
    id: "shellcheck",
    cmd: "shellcheck",
    cat: "debug",
    level: "core",
    shell: "Static Analyzer",
    short: "Trình phân tích tĩnh hàng đầu cho .sh — phát hiện bug tiềm ẩn, biến thiếu ngoặc và lỗi POSIX.",
    explain: "Giống như ESLint cho JavaScript hay clang-tidy cho C++. ShellCheck đọc file .sh của bạn và chỉ rõ từng lỗi tinh vi (như SC2086 quên bọc ngoặc kép biến, lỗi cd, bẫy subshell) kèm cách sửa chi tiết.",
    syntax: "shellcheck -S warning script.sh",
    flags: [
      ["-S warning", "Chỉ báo lỗi từ mức cảnh báo trở lên (error, warning, info, style)"],
      ["-x", "Cho phép đi theo kiểm tra cả các file được nạp bằng source"],
      ["# shellcheck disable=SC2034", "Tắt có chủ đích 1 cảnh báo cụ thể ngay trên dòng code"]
    ],
    example: "# Cài đặt một lần trên Ubuntu:\nsudo apt-get install -y shellcheck\n\n# Quét toàn bộ script trong dự án\nfind . -name '*.sh' -exec shellcheck -x {} +",
    tip: "Mọi kỹ sư Linux/DevOps chuyên nghiệp đều chạy shellcheck trên 100% file .sh trước khi đưa lên máy chủ.",
    related: ["bash-n", "bash-x", "set-strict"]
  },
  {
    id: "getopts",
    cmd: "getopts",
    cat: "debug",
    level: "mid",
    shell: "Bash / POSIX",
    short: "Bộ phân tích cờ dòng lệnh chuẩn (-e prod -p 8080 -v -h) tích hợp sẵn trong Shell.",
    explain: "Thay vì tự cắt chuỗi $1, $2 rời rạc, getopts xử lý mượt cả cờ gộp (-vh), cờ kèm giá trị (-p 8080) và báo lỗi rõ ràng khi truyền thiếu tham số.",
    syntax: "while getopts ':e:p:vh' opt; do case \"$opt\" in ... esac; done",
    flags: [
      [": ở đầu chuỗi", "Bật chế độ tự xử lý thông báo lỗi đẹp hơn (vào nhánh ? và :)"],
      ["e: (có dấu :)", "Cờ -e BẮT BUỘC có tham số theo sau (lưu trong $OPTARG)"],
      ["v (không dấu :)", "Cờ bật/tắt (boolean flag) không cần giá trị"],
      ["shift $((OPTIND - 1))", "Sau vòng while, đẩy các tham số vị trí còn lại về $1, $2"]
    ],
    example: "ENV=\"dev\"; PORT=8080; VERBOSE=0\nwhile getopts ':e:p:vh' opt; do\n  case \"$opt\" in\n    e) ENV=\"$OPTARG\" ;;\n    p) PORT=\"$OPTARG\" ;;\n    v) VERBOSE=1 ;;\n    h) echo \"Dùng: $0 -e <env> -p <port> [-v]\"; exit 0 ;;\n    :) echo \"Thiếu giá trị cho -$OPTARG\" >&2; exit 2 ;;\n    ?) echo \"Cờ không hợp lệ: -$OPTARG\" >&2; exit 2 ;;\n  esac\ndone\nshift $((OPTIND - 1))",
    tip: "getopts hỗ trợ cờ ngắn (-p). Nếu bạn muốn cả cờ dài (--port=8080), hãy dùng vòng lặp while [[ $# -gt 0 ]] kết hợp case và shift!",
    related: ["shift", "case", "special-vars"]
  },
  {
    id: "time-cmd",
    cmd: "time",
    cat: "debug",
    level: "core",
    shell: "Bash Built-in",
    short: "Đo chính xác thời gian thực thi (real, user, sys) của một lệnh hoặc toàn bộ script .sh.",
    explain: "Giúp bạn đo hiệu năng và tìm nút thắt cổ chai khi tối ưu script: 'real' là tổng thời gian đồng hồ thực, 'user' là thời gian CPU chạy code, 'sys' là thời gian nhân Linux xử lý I/O.",
    syntax: "time ./backup.sh",
    flags: [
      ["real", "Tổng thời gian chờ từ lúc bấm chạy đến lúc xong (gồm cả chờ mạng/đĩa)"],
      ["user / sys", "Thời gian CPU thực sự tiêu tốn ở user-space và kernel-space"],
      ["/usr/bin/time -v", "Bản đầy đủ hiển thị cả đỉnh RAM tiêu thụ (Maximum resident set size)!"]
    ],
    example: "# Đo nhanh thời gian chạy 1 script\ntime ./build.sh\n\n# Đo chi tiết cả RAM tối đa tiêu thụ (nếu cài gói time)\n/usr/bin/time -f \"Thời gian: %es | Peak RAM: %M KB\" ./process.sh",
    tip: "Nếu 'real' rất lớn nhưng 'user + sys' rất nhỏ, script của bạn đang chờ I/O ổ đĩa, mạng hoặc sleep — không phải do CPU chậm.",
    related: ["date", "bash-x"]
  },
  {
    id: "logger",
    cmd: "logger",
    cat: "debug",
    level: "mid",
    shell: "util-linux",
    short: "Gửi dòng nhật ký từ file .sh thẳng vào hệ thống Syslog / Journald của Ubuntu.",
    explain: "Thay vì tự quản lý xoay vòng file log thủ công, logger đẩy log của script Cron thẳng vào systemd journald kèm tag riêng (-t) và mức ưu tiên (-p), sau đó xem dễ dàng bằng journalctl -t ten-script.",
    syntax: "logger -t my-backup -p local0.info \"Sao lưu hoàn tất\"",
    flags: [
      ["-t tag", "Gắn nhãn tên script để lọc bằng journalctl -t tag"],
      ["-p user.err", "Gắn mức độ ưu tiên (info, warning, err)"],
      ["-s", "Vừa ghi vào syslog vừa in ra stderr"]
    ],
    example: "log_sys() { logger -t \"db-backup\" -p user.info -- \"$*\"; }\n\nlog_sys \"Bắt đầu sao lưu lúc $(date +%T)\"\n# Xem lại log bất kỳ lúc nào bằng:\n# journalctl -t db-backup --since today",
    tip: "Kết hợp logger cho các script chạy bằng Cron giúp mọi log tập trung một chỗ trong journalctl và tự động được hệ điều hành dọn dẹp theo dung lượng.",
    related: ["journalctl", "crontab", "tee"]
  },
  {
    id: "bc",
    cmd: "bc",
    cat: "debug",
    level: "mid",
    shell: "GNU bc",
    short: "Tính toán số thập phân (dấu phẩy động) chính xác trong Bash (vốn chỉ tính được số nguyên).",
    explain: "Phép toán $(( 5 / 2 )) trong Bash luôn làm tròn thành 2! Khi cần tính phần trăm RAM, tỷ lệ tăng trưởng hay số thực, hãy truyền biểu thức vào bc -l hoặc awk.",
    syntax: "echo \"scale=2; 100 * 37 / 128\" | bc",
    flags: [
      ["scale=2", "Quy định số chữ số thập phân sau dấu chấm"],
      ["-l", "Nạp thư viện toán học chuẩn (sin, cos, sqrt, log, scale mặc định 20)"]
    ],
    example: "USED=3420\nTOTAL=8192\nPCT=$(echo \"scale=1; $USED * 100 / $TOTAL\" | bc)\necho \"RAM đang dùng: ${PCT}%\"",
    tip: "Nếu máy tối giản chưa cài bc, bạn có thể dùng awk sẵn có: awk -v u=3420 -v t=8192 'BEGIN {printf \"%.1f\", u*100/t}'.",
    related: ["arithmetic", "awk"]
  },
  {
    id: "eval-warn",
    cmd: "eval (Cảnh báo tránh dùng)",
    cat: "debug",
    level: "adv",
    danger: true,
    warn: "NGUY HIỂM BẢO MẬT (Command Injection): Nếu biến truyền vào eval chứa dữ liệu từ người dùng hoặc mạng (vd: ; rm -rf ~), eval sẽ chạy mã độc ngay lập tức!",
    shell: "Bash / POSIX",
    short: "Thực thi một chuỗi như lệnh shell — chỉ dùng trường hợp bất khả kháng như ssh-agent.",
    explain: "eval ghép các đối số thành chuỗi rồi phân tích lại lần nữa như câu lệnh Bash. 99% trường hợp người mới định dùng eval đều có cách thay thế an toàn hơn hẳn bằng mảng (\"${cmd[@]}\") hoặc nameref (declare -n).",
    syntax: "eval \"$(ssh-agent -s)\"   # Ví dụ hiếm hoi an toàn từ lệnh tin cậy",
    flags: [
      ["Mảng thay thế", "cmd=(rsync -avz \"$src\" \"$dst\"); \"${cmd[@]}\" — AN TOÀN 100%!"],
      ["declare -n ref=var", "Truy cập biến gián tiếp bằng nameref thay cho eval (Bash 4.3+)"]
    ],
    example: "# ĐỪNG DÙNG eval để chạy lệnh động — HÃY DÙNG MẢNG:\nARGS=(-avz --delete)\n[[ \"$DRY_RUN\" == \"1\" ]] && ARGS+=(--dry-run)\nrsync \"${ARGS[@]}\" ./src/ ./dst/",
    tip: "Mỗi khi bạn định viết chữ eval trong file .sh, hãy dừng lại 5 giây và đổi sang dùng mảng Bash \"${ARGS[@]}\"!",
    related: ["declare", "shellcheck", "ssh"]
  },
  {
    id: "mapfile",
    cmd: "mapfile / readarray",
    cat: "structure",
    level: "mid",
    shell: "Bash 4+ Built-in",
    short: "Đọc toàn bộ từng dòng của file hoặc output lệnh vào một mảng Bash gọn gàng trong 1 dòng.",
    explain: "Thay vì viết vòng lặp while read dài dòng chỉ để nạp file vào mảng, mapfile -t tự động đọc từng dòng (cắt luôn ký tự xuống dòng -t) vào mảng cực nhanh và an toàn với khoảng trắng.",
    syntax: "mapfile -t LINES < file.txt   |   mapfile -t FILES < <(find . -name '*.sh')",
    flags: [
      ["-t", "Xóa ký tự xuống dòng \\n ở cuối mỗi phần tử (luôn nên dùng!)"],
      ["-d ''", "Tách phần tử bằng ký tự NULL (kết hợp find -print0)"]
    ],
    example: "# Nạp toàn bộ danh sách server vào mảng trong 1 dòng\nmapfile -t SERVERS < hosts.txt\necho \"Tổng số server: ${#SERVERS[@]}\"\nfor s in \"${SERVERS[@]}\"; do\n  echo \"-> $s\"\ndone",
    tip: "readarray là bí danh (alias) y hệt của mapfile — cả hai hoạt động giống nhau 100% trên Ubuntu.",
    related: ["declare", "while-loop", "proc-sub"]
  },
  {
    id: "shopt",
    cmd: "shopt",
    cat: "structure",
    level: "mid",
    shell: "Bash Built-in",
    short: "Bật/tắt các hành vi nâng cao của Bash như nullglob, globstar (**) và dotglob.",
    explain: "Mặc định nếu thư mục trống mà bạn viết for f in *.log, Bash sẽ lặp 1 lần với chữ '*.log' nguyên văn! Bật shopt -s nullglob khắc phục hoàn toàn lỗi này; shopt -s globstar mở khóa ký tự ** quét mọi thư mục con.",
    syntax: "shopt -s nullglob globstar",
    flags: [
      ["-s nullglob", "Mẫu *.log không khớp file nào sẽ thành rỗng thay vì giữ nguyên chữ '*.log'"],
      ["-s globstar", "Cho phép dùng **/*.sh để quét đệ quy mọi cấp thư mục con"],
      ["-s dotglob", "Cho phép dấu * khớp cả các file ẩn bắt đầu bằng dấu chấm"],
      ["-u opt", "Tắt lại tùy chọn đã bật"]
    ],
    example: "shopt -s nullglob globstar\nfor f in ./scripts/**/*.sh; do\n  echo \"Tìm thấy script: $f\"\ndone",
    tip: "Đặt shopt -s nullglob ngay gần đầu script nếu bạn có vòng lặp duyệt glob *.txt / *.log.",
    related: ["for-loop", "set-strict", "find"]
  },
  {
    id: "envsubst",
    cmd: "envsubst",
    cat: "text",
    level: "mid",
    shell: "gettext-base / Ubuntu",
    short: "Điền tự động biến môi trường vào tệp mẫu cấu hình (Nginx, YAML, JSON) sạch sẽ.",
    explain: "Cực kỳ hữu ích trong CI/CD và Docker trên Ubuntu: thay vì dùng 10 lệnh sed chằng chịt để điền DOMAIN, PORT vào file nginx.conf.template, envsubst thay thế đúng các biến bạn chỉ định trong 1 lệnh.",
    syntax: "envsubst '$DOMAIN $PORT' < nginx.tmpl > /etc/nginx/sites-available/app.conf",
    flags: [
      ["'$VAR1 $VAR2'", "QUAN TRỌNG! Chỉ thay đúng biến liệt kê, giữ nguyên các biến Nginx như $host, $uri!"]
    ],
    example: "export APP_DOMAIN=\"api.example.com\" APP_PORT=8080\n# Chỉ điền $APP_DOMAIN và $APP_PORT, KHÔNG làm hỏng $remote_addr của Nginx\nenvsubst '$APP_DOMAIN $APP_PORT' < deploy/nginx.conf.tmpl > /etc/nginx/conf.d/app.conf",
    tip: "Luôn truyền danh sách biến trong ngoặc đơn '$A $B' cho envsubst khi render cấu hình Nginx, nếu không mọi $host, $uri của Nginx sẽ bị thay thành chuỗi rỗng!",
    related: ["export", "sed", "heredoc"]
  },
  {
    id: "seq-yes",
    cmd: "seq / yes",
    cat: "control",
    level: "core",
    shell: "GNU Coreutils",
    short: "Sinh dãy số tự động kể cả khi có biến giới hạn (seq) hoặc tự động trả lời 'y' (yes).",
    explain: "Cú pháp {1..$N} KHÔNG chạy được với biến $N trong Bash! Khi cần dãy số từ 1 đến biến $N (hoặc có định dạng số 001, 002), dùng seq -w. Còn yes dùng để cấp câu trả lời tự động cho lệnh cũ không có cờ -y.",
    syntax: "seq -w 1 \"$COUNT\"   |   yes | legacy-installer",
    flags: [
      ["seq 1 2 10", "Tạo dãy từ 1 đến 10, bước nhảy 2 (1, 3, 5, 7, 9)"],
      ["seq -w 1 100", "Thêm số 0 đệm đầu cho đều độ rộng (001, 002... 100)"],
      ["yes \"no\"", "Lặp vô hạn chuỗi 'no' đưa vào pipe"]
    ],
    example: "# Tạo 10 file mẫu đánh số đều 01..10\nfor i in $(seq -w 1 10); do\n  touch \"part_${i}.dat\"\ndone",
    tip: "Dùng seq -w khi tạo tên file số thứ tự để khi sắp xếp bằng ls luôn đúng thứ tự 01, 02... 10 thay vì 1, 10, 2.",
    related: ["for-loop", "arithmetic"]
  },
  {
    id: "tree",
    cmd: "tree",
    cat: "files",
    level: "core",
    shell: "Ubuntu Utility",
    short: "Hiển thị cấu trúc thư mục và tệp tin trực quan dạng sơ đồ cây.",
    explain: "Cực tiện để kiểm tra bố cục dự án, sản phẩm thư mục build/ hoặc sinh sơ đồ cây đưa vào tài liệu README.md.",
    syntax: "tree -L 3 -I 'node_modules|.git|build'",
    flags: [
      ["-L 3", "Chỉ hiển thị sâu tối đa 3 cấp thư mục"],
      ["-I 'pat1|pat2'", "Bỏ qua các thư mục rác như .git, node_modules, build"],
      ["-d", "Chỉ hiển thị thư mục, ẩn các file bên trong"],
      ["-h / --du", "Hiển thị thêm dung lượng tệp và thư mục"]
    ],
    example: "# In sơ đồ thư mục dự án sâu 2 cấp bỏ qua .git và build\ntree -L 2 -I '.git|build' --dirsfirst",
    tip: "Nếu Ubuntu chưa có sẵn tree, cài nhanh bằng sudo apt install -y tree.",
    related: ["ls", "find", "du-df"]
  },
  {
    id: "split",
    cmd: "split",
    cat: "text",
    level: "mid",
    shell: "GNU Coreutils",
    short: "Chia nhỏ tệp log hoặc tệp backup khổng lồ thành nhiều phần đều nhau theo dòng hoặc dung lượng.",
    explain: "Khi cần chia một file CSV 10 triệu dòng thành các mảnh 100.000 dòng để nạp song song vào database, hoặc cắt file nén 5GB thành các phần 500MB để tải lên dễ dàng.",
    syntax: "split -l 100000 -d data.csv chunk_   |   split -b 500M big.tar.gz part_",
    flags: [
      ["-l 100000", "Chia mỗi tệp con đúng 100.000 dòng"],
      ["-b 500M", "Chia theo dung lượng byte (K, M, G)"],
      ["-d", "Đánh số đuôi bằng chữ số (00, 01, 02) thay vì chữ cái (aa, ab)"]
    ],
    example: "# Chia file lớn thành các phần 200MB rồi ghép lại sau bằng cat\nsplit -b 200M -d backup.tar.gz backup.part_\n# Ghép lại y nguyên:\n# cat backup.part_* > backup_restored.tar.gz",
    tip: "Thêm --additional-suffix=.csv để mọi tệp chia ra vẫn giữ đúng phần mở rộng .csv.",
    related: ["cat", "wc", "tar"]
  },
  {
    id: "dos2unix",
    cmd: "dos2unix / iconv",
    cat: "text",
    level: "core",
    shell: "Ubuntu Text Tools",
    short: "Sửa lỗi xuống dòng Windows (CRLF -> LF) làm hỏng file .sh và chuyển đổi bảng mã UTF-8.",
    explain: "Lỗi cực kỳ phổ biến khi chép file .sh từ Windows sang Ubuntu là thông báo '/usr/bin/env: bash\\r: No such file or directory'. dos2unix (hoặc sed -i 's/\\r$//') xử lý triệt để trong 1 giây.",
    syntax: "dos2unix deploy.sh   |   iconv -f ISO-8859-1 -t UTF-8 in.txt > out.txt",
    flags: [
      ["dos2unix file.sh", "Chuyển sạch ký tự cuối dòng CRLF (\\r\\n) thành LF (\\n) chuẩn Linux"],
      ["iconv -f A -t UTF-8", "Chuyển đổi bảng mã tệp văn bản sang chuẩn UTF-8"]
    ],
    example: "# Sửa nhanh nếu không cài dos2unix:\nsed -i 's/\\r$//' scripts/*.sh\n\n# Chuyển đổi bảng mã file CSV xuất từ Excel sang UTF-8 chuẩn\niconv -f WINDOWS-1258 -t UTF-8 report.csv -o report_utf8.csv",
    tip: "Kiểm tra nhanh file có dính CRLF không bằng: grep -l $'\\r' scripts/*.sh.",
    related: ["sed", "stat", "shebang"]
  },
  {
    id: "timedatectl",
    cmd: "timedatectl",
    cat: "system",
    level: "core",
    shell: "Ubuntu / systemd",
    short: "Xem và đặt múi giờ hệ thống (Asia/Ho_Chi_Minh / UTC) và đồng bộ giờ NTP.",
    explain: "Cron và timestamp file log phụ thuộc trực tiếp vào múi giờ của máy chủ Ubuntu. Dùng timedatectl trong script khởi tạo server để đồng nhất múi giờ trên toàn bộ hệ thống.",
    syntax: "sudo timedatectl set-timezone Asia/Ho_Chi_Minh",
    flags: [
      ["status", "Xem giờ hiện tại, múi giờ và trạng thái đồng bộ NTP"],
      ["set-timezone TZ", "Đặt múi giờ chuẩn (vd: UTC hoặc Asia/Ho_Chi_Minh)"],
      ["set-ntp true", "Bật đồng bộ giờ tự động qua mạng NTP"]
    ],
    example: "timedatectl status\nsudo timedatectl set-timezone Asia/Ho_Chi_Minh\nsudo timedatectl set-ntp true",
    tip: "Với cụm server đa quốc gia, đặt giờ hệ thống là UTC giúp log từ mọi máy chủ khớp nhau hoàn toàn không bị lệch múi giờ.",
    related: ["date", "crontab", "systemctl"]
  },
  {
    id: "gpg",
    cmd: "gpg",
    cat: "archive",
    level: "adv",
    shell: "GnuPG / Ubuntu",
    short: "Mã hóa/giải mã file backup bí mật và xác minh chữ ký khóa kho gói APT bên thứ ba.",
    explain: "Trên Ubuntu 22.04/24.04 (khi apt-key đã bị bỏ), gpg --dearmor là lệnh chuẩn để nhập khóa GPG chính thức khi thêm kho Docker, NodeSource, PostgreSQL; đồng thời dùng để mã hóa bản backup trước khi đẩy lên cloud.",
    syntax: "curl -fsSL https://.../gpg | sudo gpg --dearmor -o /etc/apt/keyrings/app.gpg",
    flags: [
      ["--dearmor", "Chuyển khóa ASCII (.asc) sang nhị phân (.gpg) cho kho APT Ubuntu hiện đại"],
      ["-c --cipher-algo AES256", "Mã hóa đối xứng 1 file backup bằng AES-256"],
      ["--batch --yes", "Chạy không tương tác trong script tự động"]
    ],
    example: "# Thêm khóa kho Docker chuẩn Ubuntu 24.04 (thay thế apt-key cũ)\nsudo install -m 0755 -d /etc/apt/keyrings\ncurl -fsSL https://download.docker.com/linux/ubuntu/gpg \\\n  | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg\nsudo chmod a+r /etc/apt/keyrings/docker.gpg",
    tip: "Thay vì apt-key (đã deprecated trên Ubuntu mới), luôn lưu khóa vào /etc/apt/keyrings/*.gpg và trỏ signed-by= trong sources.list.d.",
    related: ["base64-openssl", "apt", "curl"]
  },
  {
    id: "add-apt-repo",
    cmd: "add-apt-repository / install",
    cat: "apt",
    level: "mid",
    shell: "Ubuntu / Coreutils",
    short: "Thêm kho PPA Ubuntu (add-apt-repository) và sao chép + cấp quyền trong 1 lệnh (install).",
    explain: "Lệnh install (thuộc GNU Coreutils) là bí kíp ít người biết nhưng cực gọn trong file .sh: chỉ 1 lệnh vừa tạo thư mục cha (-D), vừa copy file, vừa gán quyền (-m 755) và chủ sở hữu (-o/-g)!",
    syntax: "sudo install -Dm755 ./mycli /usr/local/bin/mycli",
    flags: [
      ["install -D", "Tự tạo mọi thư mục cha còn thiếu trước khi copy"],
      ["install -m 755", "Gán luôn quyền thực thi 0755 (hoặc 644 cho config)"],
      ["install -d -m 700 /dir", "Tạo thư mục với quyền cụ thể"],
      ["add-apt-repository -y ppa:...", "Thêm kho PPA không hỏi xác nhận trên Ubuntu"]
    ],
    example: "# Thay 3 lệnh mkdir + cp + chmod bằng ĐÚNG 1 lệnh install:\nsudo install -D -m 0755 -o root -g root ./dist/mytool /usr/local/bin/mytool\n\n# Thêm kho PPA trên Ubuntu tự động\nsudo add-apt-repository -y ppa:git-core/ppa && sudo apt-get update",
    tip: "install -Dm755 gọn, nguyên tử và sạch hơn nhiều so với viết riêng lẻ mkdir -p + cp + chmod!",
    related: ["apt", "chmod", "cp"]
  },
  {
    id: "mkfifo",
    cmd: "mkfifo (Named Pipe)",
    cat: "debug",
    level: "adv",
    shell: "GNU Coreutils",
    short: "Tạo ống dẫn có tên (FIFO) trên đĩa để 2 script hoặc tiến trình truyền dữ liệu trực tiếp không tốn ổ cứng.",
    explain: "Named Pipe hoạt động như dấu | nhưng có tên đường dẫn như một file thật (ví dụ /tmp/stream.fifo). Dữ liệu đi thẳng qua RAM từ tiến trình ghi sang tiến trình đọc — lý tưởng cho xử lý stream lớn.",
    syntax: "mkfifo /tmp/pipe.fifo",
    flags: [
      ["-m 600", "Đặt quyền riêng tư ngay khi tạo ống FIFO"]
    ],
    example: "FIFO=\"$(mktemp -u)\"\nmkfifo -m 600 \"$FIFO\"\ntrap 'rm -f \"$FIFO\"' EXIT\n\n# Tiến trình nền đọc & tính tổng dòng trong khi lệnh chính ghi vào\nwc -l < \"$FIFO\" &\ngenerate_logs > \"$FIFO\"\nwait",
    tip: "Nhớ rằng tiến trình ghi vào FIFO sẽ tạm đứng chờ cho đến khi có tiến trình khác mở FIFO để đọc (và ngược lại).",
    related: ["pipe", "proc-sub", "trap"]
  }
];

/* 6 Complete, Production-Ready Ubuntu .sh Script Blueprints */
window.SHELL_TEMPLATES = [
  {
    id: "tpl-strict-skeleton",
    kicker: "MẪU 01 · NỀN TẢNG MỌI SCRIPT",
    filename: "strict-skeleton.sh",
    title: "Khung chuẩn an toàn cho mọi file .sh",
    desc: "Mọi script Ubuntu chất lượng đều bắt đầu bằng cấu trúc này: chế độ nghiêm ngặt, tự tìm đường dẫn gốc, tự dọn file tạm khi thoát/Ctrl+C và kiểm tra công cụ phụ thuộc.",
    tags: ["#!/usr/bin/env bash", "set -euo pipefail", "trap cleanup EXIT", "mktemp -d", "command -v"],
    code: [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      "",
      "# Đường dẫn thư mục thật chứa file .sh (an toàn dù gọi từ đâu)",
      "readonly SCRIPT_DIR=\"$(cd -- \"$(dirname -- \"${BASH_SOURCE[0]}\")\" && pwd -P)\"",
      "readonly TMP_DIR=\"$(mktemp -d)\"",
      "",
      "# Tự động dọn rác dù script xong bình thường, gặp lỗi hay nhấn Ctrl+C",
      "cleanup() {",
      "  rm -rf \"$TMP_DIR\"",
      "}",
      "trap cleanup EXIT INT TERM",
      "",
      "log() { printf '[%s] [INFO] %s\\n' \"$(date '+%H:%M:%S')\" \"$*\"; }",
      "err() { printf '[%s] [ERR ] %s\\n' \"$(date '+%H:%M:%S')\" \"$*\" >&2; }",
      "",
      "require_cmd() {",
      "  command -v \"$1\" >/dev/null 2>&1 || { err \"Thiếu lệnh '$1'\"; exit 1; }",
      "}",
      "",
      "main() {",
      "  require_cmd curl",
      "  require_cmd jq",
      "  log \"Đang chạy từ: $SCRIPT_DIR\"",
      "  log \"Thư mục tạm an toàn: $TMP_DIR\"",
      "}",
      "",
      "main \"$@\""
    ].join("\n")
  },
  {
    id: "tpl-cli-getopts",
    kicker: "MẪU 02 · CÔNG CỤ CLI CHUYÊN NGHIỆP",
    filename: "cli-getopts.sh",
    title: "Nhận tham số dòng lệnh (--flag & -h)",
    desc: "Cách viết CLI hỗ trợ cả cờ ngắn (-e, -p, -v) lẫn cờ dài (--env, --port, --help), kiểm tra đầu vào hợp lệ và in hướng dẫn tự động.",
    tags: ["while [[ $# -gt 0 ]]", "case ... esac", "shift 2", "usage() Here-Doc"],
    code: [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      "",
      "ENV=\"dev\"",
      "PORT=8080",
      "DRY_RUN=0",
      "",
      "usage() {",
      "  cat <<EOF",
      "Cách dùng: $(basename \"$0\") [tuy_chon]",
      "  -e, --env <ten>    Môi trường: dev | staging | prod (mặc định: dev)",
      "  -p, --port <so>    Cổng dịch vụ (mặc định: 8080)",
      "  -n, --dry-run      Chạy thử không ghi thay đổi",
      "  -h, --help         Hiện trợ giúp này",
      "EOF",
      "}",
      "",
      "while [[ $# -gt 0 ]]; do",
      "  case \"$1\" in",
      "    -e|--env)     [[ $# -ge 2 ]] || { echo \"Thiếu giá trị --env\" >&2; exit 2; }; ENV=\"$2\"; shift 2 ;;",
      "    -p|--port)    [[ $# -ge 2 ]] || { echo \"Thiếu giá trị --port\" >&2; exit 2; }; PORT=\"$2\"; shift 2 ;;",
      "    -n|--dry-run) DRY_RUN=1; shift ;;",
      "    -h|--help)    usage; exit 0 ;;",
      "    *)            echo \"Tham số không hợp lệ: $1\" >&2; usage; exit 2 ;;",
      "  esac",
      "done",
      "",
      "[[ \"$PORT\" =~ ^[0-9]+$ ]] || { echo \"Port phải là số nguyên!\" >&2; exit 2; }",
      "printf 'Khởi chạy: env=%s | port=%d | dry_run=%d\\n' \"$ENV\" \"$PORT\" \"$DRY_RUN\""
    ].join("\n")
  },
  {
    id: "tpl-backup-rotate",
    kicker: "MẪU 03 · SAO LƯU & CRON TỰ ĐỘNG",
    filename: "backup-rotate.sh",
    title: "Backup nén .tar.gz, SHA256 & tự xóa bản cũ",
    desc: "Sẵn sàng gắn vào crontab 3 giờ sáng hằng ngày: dùng flock chống chạy chồng, nice/ionice không làm lag server, tạo mã băm SHA256 và giữ đúng 14 ngày gần nhất.",
    tags: ["flock -n", "umask 077", "nice + ionice", "tar -czf", "sha256sum", "find -mtime +14"],
    code: [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      "export PATH=\"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin\"",
      "umask 077",
      "",
      "readonly SRC_DIR=\"/srv/myapp/data\"",
      "readonly BAK_DIR=\"/var/backups/myapp\"",
      "readonly KEEP_DAYS=14",
      "readonly STAMP=\"$(date '+%Y-%m-%d_%H%M%S')\"",
      "readonly OUT_FILE=\"$BAK_DIR/myapp_${STAMP}.tar.gz\"",
      "",
      "# Chống chạy chồng 2 bản cùng lúc nếu Cron gọi trùng",
      "exec 9>/var/lock/myapp-backup.lock",
      "flock -n 9 || { echo \"Backup đang chạy ở phiên khác — bỏ qua.\"; exit 0; }",
      "",
      "mkdir -p \"$BAK_DIR\"",
      "",
      "# Nén ở mức ưu tiên CPU/đĩa thấp nhất để không ảnh hưởng ứng dụng",
      "nice -n 19 ionice -c3 tar -czf \"$OUT_FILE\" -C \"$(dirname \"$SRC_DIR\")\" \"$(basename \"$SRC_DIR\")\"",
      "sha256sum \"$OUT_FILE\" > \"${OUT_FILE}.sha256\"",
      "",
      "# Xóa bản backup cũ hơn 14 ngày",
      "find \"$BAK_DIR\" -type f -name 'myapp_*.tar.gz*' -mtime +\"$KEEP_DAYS\" -delete",
      "logger -t myapp-backup \"Sao lưu thành công: $OUT_FILE\""
    ].join("\n")
  },
  {
    id: "tpl-deploy-rsync",
    kicker: "MẪU 04 · DEPLOY SERVER UBUNTU",
    filename: "deploy-rsync.sh",
    title: "Deploy qua SSH + rsync + Healthcheck",
    desc: "Đồng bộ bản build sang máy chủ Ubuntu chỉ truyền phần thay đổi, reload Nginx không gián đoạn và tự kiểm tra API trả về HTTP 200.",
    tags: ["rsync -avz --delete", "ssh -o BatchMode=yes", "systemctl reload", "curl healthcheck"],
    code: [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      "",
      "readonly REMOTE_HOST=\"${1:?Dùng: $0 user@server-ip}\"",
      "readonly REMOTE_DIR=\"/var/www/myapp\"",
      "readonly HEALTH_URL=\"https://example.com/health\"",
      "",
      "echo \"==> [1/3] Đồng bộ bản build qua rsync...\"",
      "rsync -avz --delete \\",
      "  --exclude='.git' --exclude='.env' --exclude='*.log' \\",
      "  ./build/ \"${REMOTE_HOST}:${REMOTE_DIR}/\"",
      "",
      "echo \"==> [2/3] Kiểm tra cấu hình & reload Nginx từ xa...\"",
      "ssh -o BatchMode=yes -o ConnectTimeout=10 \"$REMOTE_HOST\" \\",
      "  'sudo nginx -t && sudo systemctl reload nginx'",
      "",
      "echo \"==> [3/3] Kiểm tra sức khỏe dịch vụ (Healthcheck)...\"",
      "for i in {1..5}; do",
      "  if curl -fsS --max-time 5 \"$HEALTH_URL\" >/dev/null; then",
      "    echo \"✓ Deploy hoàn tất & dịch vụ phản hồi 200 OK!\"",
      "    exit 0",
      "  fi",
      "  sleep 2",
      "done",
      "echo \"✗ Cảnh báo: Healthcheck thất bại sau 5 lần thử!\" >&2",
      "exit 1"
    ].join("\n")
  },
  {
    id: "tpl-log-analyzer",
    kicker: "MẪU 05 · PHÂN TÍCH LOG & BÁO CÁO",
    filename: "log-analyzer.sh",
    title: "Phân tích access.log Nginx bằng AWK & Pipe",
    desc: "Tổng hợp nhanh tình hình máy chủ chỉ bằng các công cụ có sẵn trên Ubuntu: đếm mã HTTP 2xx/4xx/5xx, tìm top 10 IP truy cập nhiều nhất và các URL lỗi 500.",
    tags: ["awk", "sort | uniq -c", "head -n 10", "printf bảng"],
    code: [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      "",
      "readonly LOG=\"${1:-/var/log/nginx/access.log}\"",
      "[[ -r \"$LOG\" ]] || { echo \"Không đọc được file log: $LOG\" >&2; exit 1; }",
      "",
      "echo \"=== TỔNG QUAN MÃ PHẢN HỒI HTTP ===\"",
      "awk '{count[$9]++} END {for (c in count) printf \"HTTP %-4s : %8d requests\\n\", c, count[c]}' \"$LOG\" | sort",
      "",
      "echo \"\"",
      "echo \"=== TOP 10 IP TRUY CẬP NHIỀU NHẤT ===\"",
      "awk '{print $1}' \"$LOG\" | sort | uniq -c | sort -nr | head -n 10",
      "",
      "echo \"\"",
      "echo \"=== TOP 10 URL GẶP LỖI 5xx ===\"",
      "awk '$9 ~ /^5[0-9][0-9]$/ {print $9, $7}' \"$LOG\" | sort | uniq -c | sort -nr | head -n 10"
    ].join("\n")
  },
  {
    id: "tpl-ubuntu-bootstrap",
    kicker: "MẪU 06 · KHỞI TẠO MÁY CHỦ MỚI",
    filename: "ubuntu-bootstrap.sh",
    title: "Tự động thiết lập Ubuntu Server chuẩn bảo mật",
    desc: "Chạy 1 lần trên VPS Ubuntu mới tinh: cập nhật APT không tương tác, cài bộ công cụ cốt lõi, thiết lập múi giờ, mở tường lửa UFW an toàn và tạo tài khoản dịch vụ.",
    tags: ["DEBIAN_FRONTEND", "apt-get install", "ufw limit OpenSSH", "useradd", "timedatectl"],
    code: [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      "",
      "[[ $EUID -eq 0 ]] || { echo \"Hãy chạy bằng: sudo $0\" >&2; exit 1; }",
      "export DEBIAN_FRONTEND=noninteractive",
      "",
      "echo \"==> [1/4] Cập nhật gói & cài đặt bộ công cụ cốt lõi...\"",
      "apt-get update -qq",
      "apt-get install -y -qq --no-install-recommends \\",
      "  ca-certificates curl git jq rsync ufw htop unzip shellcheck",
      "",
      "echo \"==> [2/4] Đặt múi giờ hệ thống Asia/Ho_Chi_Minh...\"",
      "timedatectl set-timezone Asia/Ho_Chi_Minh",
      "",
      "echo \"==> [3/4] Bật tường lửa UFW (mở SSH trước khi kích hoạt!)...\"",
      "ufw default deny incoming",
      "ufw default allow outgoing",
      "ufw limit OpenSSH",
      "ufw allow 80,443/tcp",
      "ufw --force enable",
      "",
      "echo \"==> [4/4] Tạo tài khoản hệ thống chạy dịch vụ...\"",
      "id -u appuser >/dev/null 2>&1 || useradd -r -m -s /usr/sbin/nologin appuser",
      "echo \"✓ Thiết lập máy chủ Ubuntu hoàn tất!\""
    ].join("\n")
  }
];
