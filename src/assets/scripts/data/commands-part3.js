/* Shellfolio Ubuntu Terminal & .sh Commands Encyclopedia — Part 3 (48 commands: Terminal Sessions, SSH & Deep Net, Disk/Hardware/Embedded, Admin & Binary Utilities) */
window.SHELL_COMMANDS_PART3 = [
  /* ===================== 13. TERMINAL & PHIÊN LÀM VIỆC ===================== */
  {
    id: "less-more",
    cmd: "less / more",
    cat: "terminal",
    level: "core",
    shell: "GNU / Ubuntu",
    short: "Đọc file lớn và log theo từng trang, hỗ trợ tìm kiếm, cuộn ngược và theo dõi realtime.",
    explain: "Khác với cat in ồ ạt làm trôi màn hình, less chỉ nạp phần nội dung đang hiển thị nên mở file log hàng GB tức thì. more là phiên bản cổ điển chỉ cuộn xuôi, còn less hỗ trợ cả cuộn ngược, tô màu ANSI (-R), tìm bằng / và theo dõi trực tiếp như tail -f.",
    syntax: "less [-RNS] [file]  |  cmd | less -R",
    flags: [
      ["-R", "Giữ nguyên mã màu ANSI (cực hữu ích khi pipe từ grep --color, git diff, journalctl)"],
      ["-N", "Hiển thị số dòng ở lề trái"],
      ["-S", "Không tự xuống dòng (cuộn ngang bằng phím mũi tên khi xem bảng/log rộng)"],
      ["+F", "Mở ở chế độ theo dõi realtime (giống tail -f; bấm Ctrl+C để cuộn lại, Shift+F để theo tiếp)"],
      ["/pattern & n / N", "Phím tắt trong less: tìm xuôi, nhảy tới khớp tiếp theo / trước đó; q để thoát"]
    ],
    example: "# Xem log có màu, giữ nguyên dòng ngang rộng\ngrep --color=always -i \"error\" /var/log/syslog | less -RS\n\n# Mở file cấu hình có số dòng và nhảy thẳng tới dòng 120\nless -N +120 /etc/nginx/nginx.conf\n\n# Theo dõi log mới ghi liên tục nhưng vẫn cuộn ngược được\nless +F /var/log/nginx/error.log",
    tip: "Trong terminal hằng ngày hầu như luôn chọn less thay vì more (câu nói kinh điển: 'less is more'). Nhấn phím g lên đầu file, G xuống cuối file.",
    related: ["cat", "head-tail", "grep", "journalctl"]
  },
  {
    id: "nano",
    cmd: "nano",
    cat: "terminal",
    level: "core",
    shell: "GNU Nano",
    short: "Trình soạn thảo văn bản trực quan ngay trong terminal, có thanh phím tắt ở đáy màn hình.",
    explain: "nano là trình soạn thảo mặc định thân thiện nhất trên Ubuntu Server để sửa nhanh file .sh, /etc/fstab, nginx.conf hoặc ~/.bashrc mà không cần học chế độ modal như Vim. Ký hiệu ^X nghĩa là Ctrl+X, M-U nghĩa là Alt+U.",
    syntax: "nano [-lwc] [+dòng] file",
    flags: [
      ["-l", "Hiển thị số dòng ở lề trái"],
      ["-w (--nowrap)", "Tắt tự động ngắt dòng — rất quan trọng khi sửa file cấu hình hệ thống"],
      ["-B", "Tự tạo bản sao lưu file~ trước khi ghi đè"],
      ["Ctrl+O / Ctrl+X", "Lưu file (Write Out) / Thoát nano"],
      ["Ctrl+W / Ctrl+\\", "Tìm kiếm chuỗi / Tìm và thay thế trực tiếp"]
    ],
    example: "# Sửa file cấu hình hệ thống có số dòng và không bị gãy dòng\nsudo nano -lw /etc/ssh/sshd_config\n\n# Mở thẳng tại dòng 45 của script .sh\nnano -l +45 ./deploy.sh\n\n# Đặt nano làm trình soạn thảo mặc định cho crontab / visudo\nexport EDITOR=nano",
    tip: "Luôn thêm cờ -w khi sửa các file hệ thống nhạy cảm như /etc/fstab hoặc /etc/hosts để tránh nano tự chèn ký tự xuống dòng làm hỏng cấu hình.",
    related: ["vim", "visudo", "crontab", "cat"]
  },
  {
    id: "vim",
    cmd: "vim / vi",
    cat: "terminal",
    level: "mid",
    shell: "Vim / POSIX vi",
    short: "Trình soạn thảo modal mạnh mẽ có mặt trên hầu hết mọi máy chủ Linux/Ubuntu.",
    explain: "Vim chia thành nhiều chế độ: Normal (di chuyển, xóa, copy), Insert (gõ chữ bằng i/a/o), Visual (bôi đen v/V) và Command (:w, :q, :%s). Thành thạo vài lệnh Vim cơ bản giúp bạn xoay xở trên mọi server tối giản hay container không cài nano.",
    syntax: "vim [+dòng] [file]  |  view file (chỉ đọc)",
    flags: [
      ["i / a / o", "Vào chế độ Insert (trước con trỏ / sau con trỏ / mở dòng mới bên dưới)"],
      ["Esc", "Thoát về chế độ Normal để gõ lệnh điều hướng hoặc lưu/thoát"],
      [":wq / :q!", "Lưu và thoát / Thoát bắt buộc bỏ qua mọi thay đổi"],
      ["dd / yy / p / u", "Xóa dòng / Copy dòng / Dán / Hoàn tác (Undo)"],
      [":%s/old/new/gc", "Tìm và thay thế toàn file có hỏi xác nhận từng vị trí"]
    ],
    example: "# Mở file chỉ đọc để tránh lỡ tay sửa trên server production\nvim -R /etc/nginx/nginx.conf\n\n# So sánh trực quan 2 file cấu hình song song\nvimdiff nginx.conf.bak nginx.conf\n\n# Lệnh gõ bên trong Vim (chế độ Normal):\n# :set number        -> bật số dòng\n# /error             -> tìm từ 'error' (n: tiếp, N: lùi)\n# :%s/http:/https:/g -> thay toàn bộ http: thành https:",
    tip: "Nếu lỡ mở file hệ thống bằng vim mà quên sudo, bạn vẫn có thể lưu bằng: :w !sudo tee % >/dev/null rồi bấm :q!.",
    related: ["nano", "visudo", "diff-comm", "sed"]
  },
  {
    id: "history",
    cmd: "history / Ctrl+R",
    cat: "terminal",
    level: "core",
    shell: "Bash Built-in",
    short: "Xem lại lịch sử các lệnh đã gõ trên terminal và tìm ngược nhanh bằng phím Ctrl+R.",
    explain: "Bash lưu các lệnh tương tác trong ~/.bash_history. Lệnh history liệt kê danh sách kèm số thứ tự, giúp gọi lại lệnh cũ bằng !số, !! (lệnh ngay trước đó) hoặc tìm ngược tức thì bằng tổ hợp Ctrl+R.",
    syntax: "history [N]  |  Ctrl+R <từ_khóa>  |  !!  |  !$ ",
    flags: [
      ["history N", "Chỉ hiện N lệnh gần nhất (vd: history 25)"],
      ["!!", "Chạy lại nguyên văn lệnh vừa chạy (rất hay dùng: sudo !!)"],
      ["!$", "Lấy lại đối số cuối cùng của lệnh ngay trước đó (hoặc bấm Alt+.)"],
      ["-d <số>", "Xóa một dòng cụ thể khỏi lịch sử (vd: lỡ gõ mật khẩu dạng plain text)"],
      ["-c / -w", "Xóa lịch sử trong phiên hiện tại / Ghi lịch sử ra ~/.bash_history"]
    ],
    example: "# Chạy lại lệnh trước nhưng thêm sudo khi bị Permission denied\nsudo !!\n\n# Tìm các lệnh docker hoặc rsync từng gõ trước đây\nhistory | grep -E 'docker|rsync'\n\n# Bật dấu thời gian cho history trong ~/.bashrc\nexport HISTTIMEFORMAT='%F %T '\nexport HISTCONTROL=ignoreboth   # Bỏ qua lệnh trùng & lệnh bắt đầu bằng dấu cách",
    tip: "Khi HISTCONTROL=ignoreboth được bật (mặc định trên Ubuntu), thêm 1 dấu cách trước lệnh chứa token/mật khẩu sẽ ngăn lệnh đó bị lưu vào ~/.bash_history.",
    related: ["alias", "env", "grep", "sudo"]
  },
  {
    id: "alias",
    cmd: "alias / unalias",
    cat: "terminal",
    level: "core",
    shell: "Bash Built-in",
    short: "Tạo lệnh viết tắt (bí danh) cho những câu lệnh dài hay gõ hằng ngày trong terminal.",
    explain: "alias giúp rút ngắn các lệnh lặp đi lặp lại trong phiên shell tương tác (ví dụ ll='ls -alF'). Để bền vững qua các lần mở terminal mới, hãy đặt alias trong ~/.bashrc hoặc ~/.bash_aliases (Ubuntu tự nạp file này).",
    syntax: "alias tên='lệnh gốc'  |  unalias tên",
    flags: [
      ["alias", "Không đối số: liệt kê toàn bộ alias đang kích hoạt"],
      ["unalias <tên>", "Xóa một alias trong phiên hiện tại"],
      ["unalias -a", "Xóa toàn bộ alias đang có"],
      ["\\lệnh", "Thêm dấu gạch chéo ngược phía trước (vd: \\ls, \\rm) để chạy lệnh gốc bỏ qua alias"]
    ],
    example: "# Thêm vào ~/.bash_aliases trên Ubuntu\nalias ll='ls -alFh'\nalias gs='git status -sb'\nalias ports='ss -tulpn'\nalias update='sudo apt update && sudo apt upgrade -y'\n\n# Nạp lại alias ngay mà không cần mở terminal mới\nsource ~/.bashrc\n\n# Chạy lệnh rm gốc bỏ qua alias rm -i\n\\rm -f temp.log",
    tip: "Trong file script .sh không tương tác, Bash tắt mở rộng alias theo mặc định — trong script hãy dùng hàm (function) thay vì alias.",
    related: ["function", "source", "command-v", "history"]
  },
  {
    id: "clear-reset",
    cmd: "clear / reset",
    cat: "terminal",
    level: "core",
    shell: "ncurses",
    short: "Làm sạch màn hình terminal (clear / Ctrl+L) hoặc khôi phục terminal bị lỗi font/treo (reset).",
    explain: "clear chỉ cuộn màn hình cho sạch mắt (bạn vẫn cuộn lên xem lịch sử được trừ khi dùng -x). Khi bạn lỡ cat nhầm file nhị phân khiến terminal loạn ký tự hoặc không hiện chữ khi gõ, reset sẽ khởi tạo lại hoàn toàn bộ đệm TTY.",
    syntax: "clear [-x]  |  reset  |  stty sane",
    flags: [
      ["clear", "Xóa màn hình hiển thị và bộ đệm cuộn (tương đương Ctrl+L nhưng Ctrl+L giữ lịch sử cuộn)"],
      ["clear -x", "Chỉ làm trống khung nhìn hiện tại, giữ lại scrollback để cuộn lên xem lại"],
      ["reset", "Khởi tạo lại hoàn toàn cấu hình terminal khi bị hỏng ký tự sau khi cat file nhị phân"],
      ["stty sane", "Khôi phục nhanh chế độ gõ phím/hiển thị chuẩn mà không xóa màn hình"]
    ],
    example: "# Làm sạch màn hình nhanh bằng phím tắt: Ctrl + L\nclear -x\n\n# Khôi phục terminal ngay khi lỡ in file binary làm loạn ký tự\nreset\n\n# Trong script .sh có kiểm tra xem có đang chạy trên terminal thật không\n[[ -t 1 ]] && clear",
    tip: "Trong script chạy qua Cron hoặc redirect ra file log, tránh gọi clear trực tiếp vì không có biến TERM sẽ báo lỗi — hãy kiểm tra [[ -t 1 ]] trước.",
    related: ["echo", "printf", "man-help", "cat"]
  },
  {
    id: "man-help",
    cmd: "man / help / apropos",
    cat: "terminal",
    level: "core",
    shell: "Ubuntu Docs / Built-in",
    short: "Tra cứu tài liệu chính thức ngay trên terminal cho lệnh hệ thống (man) và lệnh nội tại Bash (help).",
    explain: "Mọi lệnh hệ thống trên Ubuntu đều đi kèm trang hướng dẫn offline trong man (chia 8 mục: 1=lệnh user, 2=syscall, 3=hàm C, 5=định dạng config, 8=quản trị). Riêng các lệnh nội tại của Bash (cd, read, test, export) cần tra bằng help thay vì man.",
    syntax: "man [mục] <lệnh>  |  help <builtin>  |  apropos <từ_khóa>",
    flags: [
      ["man <lệnh>", "Mở tài liệu đầy đủ trong trình đọc less (gõ /--flag để tìm cờ nhanh)"],
      ["man 5 <file>", "Xem định dạng file cấu hình (vd: man 5 crontab, man 5 fstab, man 5 ssh_config)"],
      ["help <builtin>", "Xem hướng dẫn ngắn cho lệnh nội tại Bash (vd: help test, help read, help set)"],
      ["apropos <từ>", "Tìm các trang man theo từ khóa mô tả (tương đương man -k)"],
      ["whatis <lệnh>", "In mô tả tóm tắt đúng 1 dòng của lệnh"]
    ],
    example: "# Phân biệt lệnh crontab (mục 1) và định dạng file crontab (mục 5)\nman 1 crontab\nman 5 crontab\n\n# Tra nhanh cờ của lệnh nội tại Bash (man read sẽ ra hàm C hoặc trang bash dài)\nhelp read\nhelp test\n\n# Không nhớ tên lệnh, tìm theo từ khóa liên quan tới phân vùng\napropos partition",
    tip: "Khi cần xem nhanh các cờ cơ bản mà không muốn đọc cả trang man dài, hầu hết tiện ích GNU đều hỗ trợ <lệnh> --help | less.",
    related: ["less-more", "command-v", "test-brackets", "read"]
  },
  {
    id: "jobs-fg-bg",
    cmd: "jobs / fg / bg",
    cat: "terminal",
    level: "mid",
    shell: "Bash Job Control",
    short: "Tạm dừng (Ctrl+Z), đưa xuống nền (bg) và kéo lại ra màn hình chính (fg) các tác vụ trong phiên shell.",
    explain: "Cơ chế Job Control của Bash cho phép bạn chạy nhiều tác vụ song song trên cùng một cửa sổ terminal. Nếu đang chạy một lệnh tốn thời gian mà cần gõ lệnh khác, bấm Ctrl+Z để tạm dừng nó, gõ bg để nó chạy tiếp ở nền, và fg để gọi lại.",
    syntax: "lệnh &  |  jobs [-lp]  |  bg [%số]  |  fg [%số]",
    flags: [
      ["Ctrl+Z", "Gửi tín hiệu SIGTSTP tạm dừng tác vụ đang chạy ở foreground"],
      ["jobs -l", "Liệt kê các job trong phiên hiện tại kèm số job (%1, %2) và PID"],
      ["bg %1", "Cho job số 1 tiếp tục chạy ở chế độ nền (background)"],
      ["fg %1", "Đưa job số 1 trở lại màn hình chính (foreground)"],
      ["lệnh &", "Khởi chạy lệnh ngay lập tức ở chế độ nền"]
    ],
    example: "# Đang chạy bản nén lớn, bấm Ctrl+Z rồi đẩy xuống nền chạy tiếp\ntar -czf backup.tar.gz /var/www\n# [Bấm Ctrl+Z]\nbg %1\n\n# Kiểm tra danh sách job đang chạy trong phiên\njobs -l\n\n# Kéo lại job %1 lên màn hình chính (hoặc dừng bằng kill %1)\nfg %1",
    tip: "Job được tạo bằng & hoặc bg vẫn gắn với terminal hiện tại — nếu bạn đóng cửa sổ SSH, tiến trình sẽ nhận SIGHUP và dừng lại trừ khi dùng disown, nohup hoặc tmux.",
    related: ["disown", "nohup", "tmux", "wait", "kill"]
  },
  {
    id: "disown",
    cmd: "disown",
    cat: "terminal",
    level: "adv",
    shell: "Bash Built-in",
    short: "Gỡ tiến trình chạy nền khỏi bảng job để nó tiếp tục sống sót khi bạn đóng terminal hoặc rớt SSH.",
    explain: "Khác với nohup phải gõ từ trước khi chạy lệnh, disown cứu bạn khi lệnh đã lỡ chạy rồi mà bạn sắp phải tắt máy tính hoặc thoát phiên SSH. Kết hợp Ctrl+Z -> bg -> disown -h giúp tiến trình miễn nhiễm tín hiệu SIGHUP.",
    syntax: "disown [-h] [-a] [-r] [%job]",
    flags: [
      ["-h", "Giữ job trong danh sách jobs nhưng đánh dấu không gửi SIGHUP khi shell thoát"],
      ["-a", "Áp dụng cho toàn bộ job hiện có trong phiên"],
      ["-r", "Chỉ tách các job đang chạy (running), bỏ qua job đang tạm dừng"],
      ["disown %1", "Xóa job %1 khỏi bảng quản lý của shell hiện tại"]
    ],
    example: "# Quy trình cứu lệnh dài lỡ chạy quên nohup/tmux:\npython3 train_model.py > train.log 2>&1\n# 1) Bấm Ctrl+Z để tạm dừng\n# 2) Đẩy chạy tiếp ở nền:\nbg %1\n# 3) Tách khỏi phiên SSH hiện tại:\ndisown -h %1\n\n# Giờ có thể gõ exit thoát SSH mà train_model.py vẫn chạy tiếp",
    tip: "Nếu tiến trình vẫn đang in chữ ra stdout của terminal đã đóng, nó có thể bị lỗi SIGPIPE/EIO — với công việc lâu dài trên server, hãy ưu tiên chạy ngay trong tmux hoặc systemd.",
    related: ["jobs-fg-bg", "nohup", "tmux", "ps"]
  },
  {
    id: "tmux",
    cmd: "tmux",
    cat: "terminal",
    level: "mid",
    shell: "Terminal Multiplexer",
    short: "Chia nhiều cửa sổ/khung terminal trên 1 kết nối SSH và giữ nguyên toàn bộ phiên khi rớt mạng.",
    explain: "tmux chạy theo kiến trúc client–server cục bộ: các cửa sổ, khung chia đôi (pane) và tiến trình sống bên trong tmux server. Khi rớt Wi-Fi hoặc đóng laptop, chỉ cần SSH lại và gõ tmux attach là mọi thứ vẫn đang chạy y nguyên.",
    syntax: "tmux new -s <tên>  |  tmux ls  |  tmux attach -t <tên>",
    flags: [
      ["new -s <tên>", "Tạo phiên làm việc mới có đặt tên (vd: tmux new -s deploy)"],
      ["ls", "Liệt kê tất cả các phiên tmux đang sống trên máy"],
      ["attach -t <tên>", "Kết nối lại vào phiên cũ (viết tắt: tmux a -t <tên>)"],
      ["Ctrl+B rồi d", "Tách (detach) khỏi phiên nhưng để các tiến trình bên trong chạy ngầm tiếp"],
      ["Ctrl+B rồi % / \"", "Chia đôi khung theo chiều dọc (%) hoặc chiều ngang (\"); Ctrl+B c tạo tab mới"]
    ],
    example: "# Tạo phiên làm việc mang tên 'build' trên server Ubuntu\ntmux new -s build\n\n# Chạy biên dịch C++ dài hơi, sau đó bấm Ctrl+B rồi d để thoát tạm\ncmake --build build -j\"$(nproc)\"\n\n# Hôm sau SSH lại kiểm tra tiến độ\ntmux ls\ntmux attach -t build\n\n# Xóa phiên khi xong việc\ntmux kill-session -t build",
    tip: "Mọi thao tác trên server từ xa (upgrade Ubuntu, build C++, chạy script migrate DB) đều nên thực hiện bên trong tmux để không bao giờ bị gãy giữa chừng vì rớt mạng.",
    related: ["screen", "ssh", "disown", "jobs-fg-bg"]
  },
  {
    id: "screen",
    cmd: "screen",
    cat: "terminal",
    level: "mid",
    shell: "GNU Screen",
    short: "Quản lý phiên terminal nền cổ điển và đọc/ghi trực tiếp cổng nối tiếp Serial UART (/dev/ttyUSB0).",
    explain: "Tương tự tmux về khả năng tách/nối phiên từ xa, GNU Screen cực kỳ phổ biến trong giới lập trình nhúng (STM32, ESP32, Raspberry Pi, Renesas) vì có thể mở thẳng cổng Serial USB-UART chỉ với một câu lệnh duy nhất mà không cần cài phần mềm GUI.",
    syntax: "screen -S <tên>  |  screen -r <tên>  |  screen /dev/ttyUSB0 115200",
    flags: [
      ["-S <tên>", "Tạo phiên mới có tên dễ nhớ"],
      ["-ls / -r <tên>", "Liệt kê các phiên đang chạy / Nối lại phiên đã detach"],
      ["-L", "Ghi toàn bộ nội dung hiển thị trên màn hình (kể cả log UART) ra file screenlog.0"],
      ["Ctrl+A rồi d", "Tách khỏi phiên (detach) để tiến trình chạy tiếp ở nền"],
      ["Ctrl+A rồi k, y", "Đóng hẳn phiên screen hiện tại (hoặc thoát cổng Serial UART)"]
    ],
    example: "# Đọc log Serial UART từ ESP32 / STM32 ở tốc độ 115200 baud\nscreen /dev/ttyUSB0 115200\n\n# Đọc UART và tự ghi log ra file để phân tích sau\nscreen -L -Logfile uart_debug.log /dev/ttyACM0 115200\n\n# Tạo phiên chạy nền trên server rồi nối lại sau\nscreen -S sync_job\n# [Ctrl+A rồi d để tách]\nscreen -r sync_job",
    tip: "Để mở /dev/ttyUSB0 hoặc /dev/ttyACM0 mà không cần gõ sudo mỗi lần, hãy thêm user vào nhóm dialout: sudo usermod -aG dialout \"$USER\" rồi đăng xuất vào lại.",
    related: ["tmux", "lsusb-lspci", "udevadm", "groupadd-gpasswd"]
  },
  {
    id: "pushd-popd",
    cmd: "pushd / popd / dirs",
    cat: "terminal",
    level: "mid",
    shell: "Bash Built-in",
    short: "Điều hướng nhiều thư mục theo ngăn xếp (stack) và quay về đúng chỗ cũ an toàn trong script.",
    explain: "cd - chỉ nhớ đúng 1 thư mục gần nhất, trong khi pushd lưu lịch sử thư mục thành ngăn xếp. Khi viết script .sh cần tạm nhảy vào thư mục build rồi quay lại thư mục gốc, dùng pushd ... >/dev/null và popd >/dev/null gọn và rõ ràng hơn lưu biến PWD thủ công.",
    syntax: "pushd <dir>  |  popd  |  dirs [-v]",
    flags: [
      ["pushd <dir>", "Đẩy thư mục hiện tại vào stack và nhảy tới <dir>"],
      ["pushd", "Không đối số: hoán đổi nhanh 2 thư mục ở đỉnh stack"],
      ["popd", "Lấy thư mục trên cùng ra khỏi stack và quay về thư mục trước đó"],
      ["dirs -v", "Hiển thị toàn bộ stack thư mục kèm chỉ số 0, 1, 2..."],
      ["pushd +N", "Xoay stack để nhảy thẳng tới thư mục ở vị trí N"]
    ],
    example: "# Nhảy tạm vào thư mục build trong script .sh rồi quay về nguyên chỗ cũ\npushd /opt/myapp/build >/dev/null\n  cmake --build . -j\"$(nproc)\"\npopd >/dev/null\n\n# Làm việc xoay vòng giữa 3 thư mục trên terminal\npushd /etc/nginx/sites-available\npushd /var/log/nginx\ndirs -v",
    tip: "Trong script .sh, luôn ghép pushd và popd với >/dev/null nếu không muốn Bash in chuỗi đường dẫn ngăn xếp làm nhiễu stdout.",
    related: ["cd-pwd", "realpath", "basename", "ls"]
  },

  /* ===================== 14. SSH KEYS & CHẨN ĐOÁN MẠNG SÂU (cat: network) ===================== */
  {
    id: "ssh-keygen",
    cmd: "ssh-keygen",
    cat: "network",
    level: "core",
    shell: "OpenSSH",
    short: "Tạo cặp khóa mật mã SSH (Ed25519/RSA) để xác thực máy chủ, GitHub và script deploy tự động.",
    explain: "Đăng nhập SSH bằng mật khẩu dễ bị dò vét (brute-force) và không thể tự động hóa an toàn trong file .sh. ssh-keygen tạo ra khóa riêng (~/.ssh/id_ed25519, tuyệt đối giữ bí mật quyền 0600) và khóa công khai (.pub) để cài lên server hoặc GitHub.",
    syntax: "ssh-keygen -t ed25519 -C \"ghi_chu\" [-f đường_dẫn]",
    flags: [
      ["-t ed25519", "Chọn thuật toán Ed25519 hiện đại — ngắn gọn, nhanh và bảo mật hơn RSA"],
      ["-C \"comment\"", "Gắn nhãn nhận diện ở cuối file .pub (thường là email hoặc tên máy)"],
      ["-f <path>", "Chỉ định tên file khóa tùy chỉnh (vd: ~/.ssh/id_ed25519_prod)"],
      ["-N \"\"", "Đặt passphrase rỗng (chỉ dùng cho khóa tự động hóa CI/CD có giới hạn quyền)"],
      ["-R <host>", "Xóa host key cũ khỏi ~/.ssh/known_hosts khi server cài lại OS báo lỗi đổi khóa"]
    ],
    example: "# Tạo cặp khóa SSH chuẩn Ed25519 cho máy làm việc\nssh-keygen -t ed25519 -C \"dev@ubuntu-workstation\"\n\n# Tạo khóa riêng biệt cho máy chủ production\nssh-keygen -t ed25519 -f ~/.ssh/id_prod -C \"deploy-prod\"\n\n# Xử lý lỗi WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED khi rebuild VPS\nssh-keygen -R 192.168.1.50",
    tip: "Không bao giờ chia sẻ hoặc commit file khóa riêng (không có đuôi .pub). Chỉ gửi nội dung file .pub lên GitHub hoặc máy chủ từ xa.",
    related: ["ssh-copy-id", "ssh-agent", "ssh", "chmod"]
  },
  {
    id: "ssh-copy-id",
    cmd: "ssh-copy-id",
    cat: "network",
    level: "core",
    shell: "OpenSSH",
    short: "Chép khóa công khai SSH lên máy chủ từ xa tự động và thiết lập đúng chuẩn quyền thư mục ~/.ssh.",
    explain: "Thay vì chép tay file .pub rồi quên chmod 700 ~/.ssh hay 600 ~/.ssh/authorized_keys (khiến OpenSSH từ chối khóa), ssh-copy-id tự động nối khóa vào authorized_keys, tránh trùng lặp và đặt quyền chính xác chỉ trong 1 lệnh.",
    syntax: "ssh-copy-id [-i ~/.ssh/key.pub] [-p port] user@host",
    flags: [
      ["-i <file.pub>", "Chỉ định chính xác file khóa công khai muốn cài lên server"],
      ["-p <port>", "Chỉ định cổng SSH khác cổng mặc định 22"],
      ["-f", "Ép ghi khóa mà không kiểm tra trùng trước"],
      ["-n", "Chạy thử (dry-run), chỉ in ra thao tác sẽ làm mà không ghi lên server"]
    ],
    example: "# Đẩy khóa công khai Ed25519 lên máy chủ Ubuntu qua cổng 2222\nssh-copy-id -i ~/.ssh/id_ed25519.pub -p 2222 deploy@10.0.0.25\n\n# Kiểm tra ngay khả năng đăng nhập không cần mật khẩu\nssh -p 2222 -o BatchMode=yes deploy@10.0.0.25 'hostname && uptime'",
    tip: "Sau khi ssh-copy-id xong và xác nhận đăng nhập không mật khẩu thành công, bạn mới nên tắt PasswordAuthentication no trong /etc/ssh/sshd_config.",
    related: ["ssh-keygen", "ssh-agent", "ssh", "chmod"]
  },
  {
    id: "ssh-agent",
    cmd: "ssh-agent / ssh-add",
    cat: "network",
    level: "mid",
    shell: "OpenSSH",
    short: "Giữ khóa riêng SSH đã giải mã trong RAM tạm thời để không phải nhập passphrase lặp lại.",
    explain: "Khóa riêng đặt passphrase rất an toàn nếu mất máy, nhưng gõ lại mỗi lần git push hoặc ssh rất bất tiện. ssh-agent chạy ngầm giữ khóa trong bộ nhớ phiên hiện tại, còn ssh-add dùng để nạp, xem hoặc xóa khóa khỏi agent.",
    syntax: "eval \"$(ssh-agent -s)\"  &&  ssh-add [-t giây] ~/.ssh/id_ed25519",
    flags: [
      ["ssh-add <key>", "Nạp khóa riêng vào ssh-agent (chỉ cần nhập passphrase 1 lần)"],
      ["ssh-add -t 3600", "Tự động quên khóa sau 3600 giây (1 giờ) để tăng bảo mật"],
      ["ssh-add -l", "Liệt kê dấu vân tay các khóa đang được nạp trong agent"],
      ["ssh-add -D", "Xóa sạch mọi khóa đang lưu trong RAM của ssh-agent"],
      ["ssh -A host", "Chuyển tiếp agent (chỉ dùng với server tin cậy tuyệt đối)"]
    ],
    example: "# Khởi động ssh-agent trong phiên shell hiện tại và nạp khóa 2 giờ\neval \"$(ssh-agent -s)\"\nssh-add -t 7200 ~/.ssh/id_ed25519\n\n# Kiểm tra danh sách khóa đang hoạt động\nssh-add -l\n\n# Dọn sạch khóa khỏi RAM trước khi rời máy\nssh-add -D",
    tip: "Ưu tiên ProxyJump (ssh -J bastion target) thay vì ssh -A (Agent Forwarding) khi nhảy qua máy chủ trung gian để tránh server trung gian lạm dụng socket agent.",
    related: ["ssh-keygen", "ssh-copy-id", "ssh", "env"]
  },
  {
    id: "traceroute-mtr",
    cmd: "traceroute / mtr",
    cat: "network",
    level: "mid",
    shell: "Ubuntu Net",
    short: "Lần theo từng router trung gian (hop) và đo độ trễ + tỉ lệ rớt gói liên tục tới máy chủ đích.",
    explain: "Khi ping báo chập chờn hoặc rớt gói, bạn chưa biết lỗi ở router nhà mình, ISP hay đầu server. traceroute vẽ ra toàn bộ đường đi qua từng hop, còn mtr kết hợp ping + traceroute trực tiếp theo thời gian thực để chỉ đích danh chặng gây packet loss.",
    syntax: "traceroute [-n] <host>  |  mtr [-r -c 20 -n] <host>",
    flags: [
      ["-n", "Hiển thị IP số trực tiếp, không phân giải DNS ngược (chạy nhanh hơn nhiều)"],
      ["-T / -I", "traceroute: dùng gói TCP (cổng 80/443) hoặc ICMP thay cho UDP hay bị tường lửa chặn"],
      ["-r -c 20", "mtr: chạy chế độ báo cáo (report) 20 chu kỳ rồi in bảng kết quả để đưa vào log/.sh"],
      ["-w", "mtr: in báo cáo rộng, không cắt cụt tên hostname"],
      ["-4 / -6", "Ép dò đường theo IPv4 hoặc IPv6"]
    ],
    example: "# Chạy mtr dạng báo cáo 20 gói không phân giải DNS để gửi cho nhà mạng\nmtr -rwzn -c 20 8.8.8.8\n\n# Dò đường đi bằng gói TCP cổng 443 khi ICMP/UDP bị chặn\nsudo traceroute -n -T -p 443 github.com",
    tip: "Nếu 1 hop giữa đường báo rớt gói cao nhưng các hop phía sau lại 0% loss, đó chỉ là router đó hạn chế tốc độ phản hồi ICMP — đừng nhầm là lỗi mạng thật.",
    related: ["ping-dig", "ip-cmd", "ss", "tcpdump"]
  },
  {
    id: "tcpdump",
    cmd: "tcpdump",
    cat: "network",
    level: "adv",
    shell: "libpcap / Ubuntu",
    short: "Bắt và soi gói tin mạng trực tiếp trên dòng lệnh Ubuntu hoặc xuất file .pcap mở bằng Wireshark.",
    explain: "tcpdump là kính hiển vi mạng số 1 trên máy chủ không có giao diện đồ họa. Bạn có thể lọc chính xác card mạng, IP, cổng TCP/UDP, kiểm tra bắt tay TLS/DNS hay lưu gói thô thành file .pcap mang về máy cá nhân phân tích sâu.",
    syntax: "sudo tcpdump -i <iface> [-nn] [-c N] [-w file.pcap] '<biểu_thức_lọc>'",
    flags: [
      ["-i any / eth0", "Chọn card mạng cần lắng nghe (any nghe đồng thời mọi interface)"],
      ["-nn", "Không phân giải hostname và tên cổng — hiện thẳng IP và số port giúp chạy siêu nhanh"],
      ["-c N", "Tự dừng sau khi bắt đủ N gói tin"],
      ["-w out.pcap / -r", "Ghi gói tin thô ra file .pcap (mở được bằng Wireshark) / Đọc lại file .pcap"],
      ["-A / -X", "In nội dung gói ở dạng ASCII (-A) hoặc cả Hex + ASCII (-X)"]
    ],
    example: "# Bắt 50 gói lưu lượng HTTPS đi qua cổng 443 mà không dịch DNS\nsudo tcpdump -i any -nn -c 50 'tcp port 443'\n\n# Soi truy vấn DNS ra ngoài theo thời gian thực\nsudo tcpdump -i any -nn 'port 53'\n\n# Ghi gói tin giữa server và một IP cụ thể ra file .pcap để mở bằng Wireshark\nsudo tcpdump -i eth0 -nn -w debug.pcap 'host 10.0.0.50 and port 8080'",
    tip: "Khi chạy tcpdump qua SSH, luôn loại trừ lưu lượng SSH của chính bạn bằng bộ lọc 'not port 22' để tránh vòng lặp vô hạn làm ngập màn hình.",
    related: ["ss", "ip-cmd", "nc", "iptables-nft"]
  },
  {
    id: "nmcli",
    cmd: "nmcli",
    cat: "network",
    level: "mid",
    shell: "NetworkManager",
    short: "Quản lý kết nối Wi-Fi, Ethernet, IP tĩnh, DNS và VPN trên Ubuntu trực tiếp từ dòng lệnh.",
    explain: "Trên Ubuntu Desktop và nhiều bản Ubuntu nhúng (Raspberry Pi, Jetson), NetworkManager quản lý toàn bộ cấu hình mạng. nmcli cho phép quét Wi-Fi, kết nối mạng, đổi DNS hoặc thiết lập IP tĩnh bền vững qua khởi động lại mà không cần GUI.",
    syntax: "nmcli <device|connection|general> <hành_động> [tham_số]",
    flags: [
      ["device status", "Xem trạng thái nhanh mọi card mạng (Ethernet, Wi-Fi, bridge)"],
      ["device wifi list", "Quét danh sách các mạng Wi-Fi khả dụng xung quanh"],
      ["device wifi connect", "Kết nối tới SSID Wi-Fi kèm mật khẩu password '...'"],
      ["connection show", "Liệt kê các profile mạng đã lưu cùng UUID"],
      ["-t -f FIELD", "Xuất dạng ngăn cách dấu hai chấm (terse) sạch đẹp để tách bằng awk/cut trong .sh"]
    ],
    example: "# Xem nhanh trạng thái tất cả card mạng và quét Wi-Fi\nnmcli device status\nnmcli device wifi list\n\n# Kết nối Wi-Fi từ terminal không cần giao diện\nnmcli device wifi connect \"Lab_5G\" password \"MatKhauCuaBan\"\n\n# Lấy tên kết nối đang hoạt động trong script .sh\nnmcli -t -f NAME,TYPE,DEVICE connection show --active",
    tip: "Trên Ubuntu Server thuần (không cài NetworkManager), cấu hình mạng tĩnh thường quản lý bằng Netplan (/etc/netplan/*.yaml và lệnh sudo netplan apply).",
    related: ["ip-cmd", "ping-dig", "ss", "arp-neigh"]
  },
  {
    id: "whois",
    cmd: "whois",
    cat: "network",
    level: "core",
    shell: "Ubuntu Net",
    short: "Tra cứu thông tin đăng ký tên miền, ngày hết hạn, nameserver và chủ sở hữu dải địa chỉ IP.",
    explain: "whois truy vấn trực tiếp cơ sở dữ liệu của các nhà đăng ký tên miền và tổ chức cấp phát IP (ARIN, APNIC, RIPE). Rất tiện khi cần kiểm tra tên miền sắp hết hạn, xác minh nguồn gốc một IP lạ đang tấn công server, hay xem ASN.",
    syntax: "whois <domain | IP>",
    flags: [
      ["whois domain.com", "Tra ngày đăng ký, ngày hết hạn, nhà đăng ký và Name Server của tên miền"],
      ["whois 1.1.1.1", "Tra tổ chức sở hữu dải IP, quốc gia và mã mạng tự trị (ASN)"],
      ["-h <server>", "Chỉ định máy chủ WHOIS cụ thể để truy vấn"],
      ["-H", "Ẩn phần văn bản miễn trừ trách nhiệm dài dòng ở đầu/cuối kết quả"]
    ],
    example: "# Kiểm tra ngày hết hạn tên miền và Name Server\nwhois ubuntu.com | grep -iE 'Registrar:|Expiry|Name Server'\n\n# Xác minh một địa chỉ IP nghi vấn trong log Nginx thuộc tổ chức nào\nwhois 185.199.108.153 | grep -iE 'OrgName|NetRange|Country|OriginAS'",
    tip: "Nếu Ubuntu chưa cài sẵn lệnh này, cài nhanh bằng: sudo apt update && sudo apt install -y whois.",
    related: ["ping-dig", "curl", "traceroute-mtr", "ufw"]
  },
  {
    id: "iptables-nft",
    cmd: "iptables / nft",
    cat: "network",
    level: "adv",
    danger: true,
    warn: "Chặn nhầm cổng 22 (SSH) hoặc đặt chính sách DROP trên chain INPUT từ xa sẽ khóa hoàn toàn kết nối vào máy chủ. Luôn mở sẵn cổng SSH và hẹn lệnh rollback trước khi thử nghiệm.",
    shell: "Linux Netfilter",
    short: "Quản lý tường lửa tầng nhân Linux, định tuyến NAT và chuyển tiếp cổng (tầng lõi dưới UFW/Docker).",
    explain: "UFW trên Ubuntu thực chất là lớp giao diện thân thiện sinh luật cho iptables/nftables bên dưới. Khi cần debug luật Docker tự chèn, cấu hình NAT/MASQUERADE cho router Linux hay giới hạn lưu lượng tinh vi, bạn cần dùng trực tiếp iptables hoặc nft (nftables).",
    syntax: "sudo iptables -L -n -v  |  sudo nft list ruleset",
    flags: [
      ["iptables -L -n -v --line-numbers", "Liệt kê luật tường lửa kèm số gói khớp, IP số và chỉ số dòng"],
      ["iptables -t nat -L -n -v", "Xem bảng NAT (PREROUTING/POSTROUTING — rất cần khi debug Docker/VPN)"],
      ["iptables -A / -I / -D", "Thêm vào cuối (-A), chèn lên đầu (-I) hoặc xóa luật (-D) trong chain"],
      ["nft list ruleset", "Xem toàn bộ cấu hình nftables hiện đại trên Ubuntu 22.04/24.04"],
      ["iptables-save / -restore", "Sao lưu và khôi phục toàn bộ luật tường lửa ra file văn bản"]
    ],
    example: "# Xem tất cả luật tường lửa hiện tại kèm bộ đếm gói tin\nsudo iptables -L -n -v --line-numbers\n\n# Xem bảng NAT (Docker, Tailscale, chuyển tiếp cổng)\nsudo iptables -t nat -L -n -v\n\n# Xem toàn bộ luật nftables (thế hệ mới thay thế iptables)\nsudo nft list ruleset\n\n# Sao lưu luật trước khi chỉnh sửa\nsudo iptables-save > ~/iptables.backup.rules",
    tip: "Với nhu cầu mở/đóng cổng thông thường trên Ubuntu, hãy ưu tiên ufw; chỉ đụng trực tiếp iptables/nft khi cần NAT, lọc nâng cao hoặc soi luật Docker.",
    related: ["ufw", "ip-cmd", "tcpdump", "ss"]
  },
  {
    id: "arp-neigh",
    cmd: "ip neigh / arp",
    cat: "network",
    level: "mid",
    shell: "iproute2",
    short: "Xem và quản lý bảng ánh xạ IP ↔ địa chỉ MAC (ARP/NDP) của các thiết bị trong mạng LAN.",
    explain: "Để gửi gói tin trong cùng mạng nội bộ (ví dụ từ máy Ubuntu sang Raspberry Pi hay thiết bị nhúng mới cắm dây LAN), nhân Linux lưu bảng ARP (IPv4) và NDP (IPv6). ip neigh thuộc bộ iproute2 hiện đại thay thế cho lệnh arp cũ.",
    syntax: "ip neigh [show | flush dev <iface>]  |  arp -an",
    flags: [
      ["ip neigh show", "Liệt kê các thiết bị LAN lân cận: IP, card mạng, địa chỉ MAC và trạng thái (REACHABLE/STALE)"],
      ["ip -4 neigh", "Chỉ hiển thị các thiết bị IPv4"],
      ["ip neigh flush dev eth0", "Xóa sạch bộ đệm ARP trên card eth0 khi vừa đổi thiết bị trùng IP"],
      ["arp -an", "Lệnh truyền thống (gói net-tools) xem bảng ARP không phân giải tên miền"]
    ],
    example: "# Tìm địa chỉ IP/MAC của bo mạch nhúng vừa cắm vào mạng LAN\nip -4 neigh show\n\n# Lọc các thiết bị đang phản hồi trực tiếp\nip neigh | grep REACHABLE\n\n# Xóa cache ARP cũ trên card mạng eth0 khi thiết bị đổi card mạng\nsudo ip neigh flush dev eth0",
    tip: "Khi không nhớ IP của Raspberry Pi mới cắm vào mạng nội bộ, hãy quét ping broadcast hoặc nmap -sn rồi kiểm tra ip neigh để tra theo tiền tố MAC.",
    related: ["ip-cmd", "nmcli", "ping-dig", "tcpdump"]
  },

  /* ===================== 15. Ổ ĐĨA, PHÂN VÙNG & PHẦN CỨNG (cat: hardware) ===================== */
  {
    id: "dd",
    cmd: "dd",
    cat: "hardware",
    level: "adv",
    danger: true,
    warn: "dd được mệnh danh là 'Disk Destroyer': gõ nhầm tham số of=/dev/sda thay vì USB /dev/sdb sẽ xóa sạch toàn bộ dữ liệu ổ cứng chính không hỏi xác nhận! Luôn kiểm tra kỹ bằng lsblk trước khi chạy.",
    shell: "GNU Coreutils",
    short: "Sao chép và ghi dữ liệu thô từng khối byte: flash file ISO/ảnh thẻ nhớ SD, tạo file swap hoặc ảnh đĩa.",
    explain: "dd đọc từng khối byte từ nguồn (if=) và ghi thẳng ra đích (of=) kể cả thiết bị khối thô như USB, thẻ nhớ microSD cho Raspberry Pi hay phân vùng ổ cứng. Rất mạnh nhưng tuyệt đối không có rào chắn xác nhận.",
    syntax: "sudo dd if=<nguồn> of=<đích> bs=4M status=progress conv=fsync",
    flags: [
      ["if=<nguồn>", "Input File — tệp ảnh .iso/.img hoặc thiết bị nguồn (/dev/zero, /dev/urandom)"],
      ["of=<đích>", "Output File — tệp đích hoặc thiết bị khối đích (kiểm tra cực kỹ bằng lsblk!)"],
      ["bs=4M", "Kích thước mỗi khối đọc/ghi (4M giúp ghi USB/SD nhanh hơn nhiều so với mặc định 512 byte)"],
      ["status=progress", "Hiển thị tốc độ và dung lượng đã ghi theo thời gian thực"],
      ["conv=fsync", "Đảm bảo toàn bộ dữ liệu từ bộ đệm RAM đã xả xuống đĩa thật trước khi kết thúc"]
    ],
    example: "# 1) LUÔN kiểm tra đúng tên ổ USB/thẻ nhớ trước (vd: /dev/sdb, KHÔNG có số phân vùng sdb1)\nlsblk -o NAME,SIZE,MODEL,TRAN\n\n# 2) Ghi file ảnh Ubuntu ISO ra USB cài đặt\nsudo dd if=ubuntu-24.04-desktop-amd64.iso of=/dev/sdb bs=4M status=progress conv=fsync\n\n# Tạo tệp trống 2GB làm swapfile an toàn (ghi ra file thường)\nsudo dd if=/dev/zero of=/swapfile bs=1M count=2048 status=progress",
    tip: "Khi ghi ISO ra USB/SD, of= phải trỏ vào cả ổ đĩa (/dev/sdb hoặc /dev/mmcblk0), không phải phân vùng (/dev/sdb1), và nhớ umount các phân vùng đang gắn trên USB trước.",
    related: ["lsblk-mount", "fdisk-parted", "swapon-swapoff", "sha256sum"]
  },
  {
    id: "fdisk-parted",
    cmd: "fdisk / parted",
    cat: "hardware",
    level: "adv",
    danger: true,
    warn: "Chỉnh sửa hoặc xóa nhầm bảng phân vùng sẽ làm mất khả năng truy cập toàn bộ dữ liệu trên ổ đĩa. Luôn sao lưu và kiểm tra tên thiết bị bằng lsblk trước khi thao tác ghi.",
    shell: "util-linux / GNU",
    short: "Xem sơ đồ, tạo, xóa và thay đổi bảng phân vùng ổ đĩa MBR hoặc GPT trên Ubuntu.",
    explain: "fdisk rất quen thuộc để xem nhanh toàn bộ ổ đĩa (-l) và thao tác tương tác theo menu phím đơn (n: tạo mới, d: xóa, p: xem trước, w: ghi xuống đĩa). parted mạnh hơn ở chế độ dòng lệnh không tương tác (phù hợp viết file .sh) và mở rộng phân vùng lớn hơn 2TB (GPT).",
    syntax: "sudo fdisk -l [dev]  |  sudo parted -l  |  sudo parted -s <dev> ...",
    flags: [
      ["fdisk -l", "Liệt kê chi tiết mọi ổ đĩa, dung lượng sector và các phân vùng (chỉ đọc, an toàn)"],
      ["fdisk /dev/sdX", "Mở trình chỉnh phân vùng tương tác (mọi thay đổi chỉ ghi khi gõ w, gõ q để hủy)"],
      ["parted -l", "Xem toàn bộ ổ đĩa kèm kiểu bảng phân vùng (gpt / msdos)"],
      ["parted -s", "Chế độ script (không hỏi tương tác) — dùng được trong file .sh tự động"],
      ["partprobe", "Báo nhân Linux đọc lại bảng phân vùng mới mà không cần khởi động lại máy"]
    ],
    example: "# Xem chi tiết toàn bộ ổ cứng và phân vùng hiện có (chỉ đọc)\nsudo fdisk -l\nsudo parted -l\n\n# Tạo tự động bảng GPT và 1 phân vùng ext4 100% trên ổ mới /dev/sdb bằng parted\nsudo parted -s /dev/sdb mklabel gpt\nsudo parted -s /dev/sdb mkpart primary ext4 0% 100%\nsudo partprobe /dev/sdb",
    tip: "Trong fdisk tương tác, chưa bấm 'w' thì chưa có gì bị ghi xuống ổ cứng — nếu lỡ tay gõ sai bước nào, cứ bấm 'q' để thoát sạch sẽ.",
    related: ["lsblk-mount", "mkfs", "blkid", "dd"]
  },
  {
    id: "mkfs",
    cmd: "mkfs.ext4 / mkfs.vfat",
    cat: "hardware",
    level: "adv",
    danger: true,
    warn: "Lệnh mkfs sẽ định dạng (format) và xóa sạch dữ liệu hiện có trên phân vùng đích. Tuyệt đối kiểm tra lsblk để chắc chắn không trỏ vào phân vùng đang mount dữ liệu.",
    shell: "util-linux / e2fsprogs",
    short: "Định dạng (format) một phân vùng ổ đĩa, USB hoặc thẻ nhớ thành ext4, FAT32, exFAT hoặc XFS.",
    explain: "Sau khi tạo phân vùng bằng fdisk/parted, phân vùng đó vẫn là vùng trống chưa có cấu trúc tệp. mkfs.<loại> tạo ra hệ thống tệp mới (ext4 chuẩn cho Linux/Ubuntu, vfat cho phân vùng boot UEFI/USB dùng chung Windows).",
    syntax: "sudo mkfs.ext4 [-L nhãn] /dev/sdXN  |  sudo mkfs.vfat -F 32 /dev/sdXN",
    flags: [
      ["mkfs.ext4 -L <nhãn>", "Định dạng ext4 và gán tên nhãn (LABEL) dễ nhận biết"],
      ["mkfs.vfat -F 32 -n <TÊN>", "Định dạng FAT32 cho USB/thẻ nhớ boot (tên nhãn viết hoa tối đa 11 ký tự)"],
      ["mkfs.exfat", "Định dạng exFAT cho USB lưu file > 4GB dùng chéo Linux/Windows/macOS"],
      ["-m 1", "Với mkfs.ext4: giảm vùng dự trữ cho root từ 5% xuống 1% (hữu ích cho ổ dữ liệu lớn)"]
    ],
    example: "# Đảm bảo phân vùng chưa được mount trước khi format\nsudo umount /dev/sdb1 2>/dev/null || true\n\n# Định dạng phân vùng dữ liệu Linux chuẩn ext4 có nhãn DATA_DISK\nsudo mkfs.ext4 -L DATA_DISK -m 1 /dev/sdb1\n\n# Định dạng USB FAT32 dùng chung Windows & mạch nhúng\nsudo mkfs.vfat -F 32 -n BOOT_SD /dev/sdc1",
    tip: "Chỉ chạy mkfs trên phân vùng (có số đuôi như /dev/sdb1), không chạy thẳng lên cả ổ đĩa (/dev/sdb) trừ khi có chủ đích dùng superfloppy.",
    related: ["fdisk-parted", "blkid", "lsblk-mount", "fsck"]
  },
  {
    id: "blkid",
    cmd: "blkid",
    cat: "hardware",
    level: "mid",
    shell: "util-linux",
    short: "Lấy mã UUID, nhãn LABEL và loại hệ thống tệp của phân vùng để cấu hình mount cố định trong /etc/fstab.",
    explain: "Tên ổ đĩa kiểu /dev/sdb1 có thể bị đảo sang /dev/sdc1 khi bạn cắm thêm ổ cứng hoặc USB mới lúc khởi động. blkid tra ra mã UUID duy nhất gắn liền với từng phân vùng để khai báo vào /etc/fstab không bao giờ bị nhầm ổ.",
    syntax: "sudo blkid [thiết_bị]  |  blkid -s UUID -o value /dev/sdXN",
    flags: [
      ["blkid", "Liệt kê UUID, PARTUUID, LABEL và TYPE của tất cả phân vùng"],
      ["-s UUID", "Chỉ trích xuất đúng trường UUID (hoặc TYPE, LABEL)"],
      ["-o value", "Chỉ in giá trị thuần (không kèm tên thiết bị) — hoàn hảo để gán vào biến .sh"],
      ["-L <LABEL>", "Tìm tên thiết bị /dev/... tương ứng với một nhãn ổ đĩa cụ thể"]
    ],
    example: "# Xem toàn bộ UUID và kiểu định dạng ổ đĩa\nsudo blkid\n\n# Lấy duy nhất chuỗi UUID trong file .sh để ghi vào /etc/fstab\nUUID=\"$(sudo blkid -s UUID -o value /dev/sdb1)\"\necho \"UUID=${UUID}  /mnt/data  ext4  defaults,nofail  0  2\"",
    tip: "Khi thêm ổ đĩa phụ vào /etc/fstab trên Ubuntu, luôn thêm tùy chọn 'nofail' để lỡ rút ổ ra máy vẫn khởi động bình thường không bị treo ở emergency mode.",
    related: ["lsblk-mount", "mkfs", "fdisk-parted", "du-df"]
  },
  {
    id: "fsck",
    cmd: "fsck",
    cat: "hardware",
    level: "adv",
    danger: true,
    warn: "TUYỆT ĐỐI KHÔNG chạy fsck sửa lỗi trên phân vùng đang được mount đọc/ghi (rw) — sẽ gây hỏng nặng hệ thống tệp! Phải umount trước hoặc chạy từ Live USB / chế độ chỉ đọc (-n).",
    shell: "util-linux",
    short: "Kiểm tra và sửa chữa lỗi cấu trúc hệ thống tệp (ext4, FAT) sau khi sập nguồn hoặc lỗi ổ cứng.",
    explain: "fsck (File System Consistency Check) tự gọi công cụ chuyên biệt tương ứng với loại phân vùng (e2fsck cho ext4, fsck.vfat cho FAT32). Dùng để kiểm tra toàn vẹn dữ liệu và phục hồi các inode bị lỗi sau mất điện đột ngột.",
    syntax: "sudo fsck [-n | -y | -f] /dev/sdXN",
    flags: [
      ["-n", "Chế độ chỉ đọc (dry-run): kiểm tra và báo lỗi nhưng KHÔNG ghi sửa gì lên ổ"],
      ["-y", "Tự động trả lời 'yes' cho mọi câu hỏi sửa lỗi (dùng khi đã umount an toàn)"],
      ["-f", "Ép kiểm tra toàn bộ ngay cả khi phân vùng đang đánh dấu là sạch (clean)"],
      ["-p", "Tự sửa các lỗi nhỏ an toàn không cần hỏi người dùng (preen)"]
    ],
    example: "# Kiểm tra tình trạng phân vùng ở chế độ chỉ đọc không rủi ro\nsudo fsck -n /dev/sdb1\n\n# Quy trình sửa lỗi đúng chuẩn cho phân vùng dữ liệu / USB\nsudo umount /dev/sdb1\nsudo fsck -fy /dev/sdb1\nsudo mount /dev/sdb1 /mnt/data",
    tip: "Với phân vùng gốc (/) đang chạy hệ điều hành, không thể umount trực tiếp — hãy thêm 'fsck.mode=force' vào GRUB hoặc khởi động từ Ubuntu Live USB để sửa.",
    related: ["lsblk-mount", "mkfs", "blkid", "dmesg"]
  },
  {
    id: "swapon-swapoff",
    cmd: "swapon / swapoff / mkswap",
    cat: "hardware",
    level: "mid",
    shell: "util-linux",
    short: "Kiểm tra, khởi tạo và bật/tắt vùng bộ nhớ ảo Swap (swapfile) khi biên dịch C++ hoặc VPS thiếu RAM.",
    explain: "Khi biên dịch dự án C++ lớn (CMake/g++ nhiều luồng) hoặc chạy Docker trên VPS ít RAM, nhân Linux có thể giết tiến trình (OOM Killer). Bộ lệnh fallocate + mkswap + swapon cho phép bổ sung thêm swapfile nhanh gọn mà không cần chia lại ổ cứng.",
    syntax: "swapon --show  |  sudo mkswap /swapfile  &&  sudo swapon /swapfile",
    flags: [
      ["swapon --show", "Xem các swapfile/phân vùng swap đang kích hoạt, dung lượng và mức đã dùng"],
      ["mkswap <file>", "Định dạng file trống thành vùng Swap hợp lệ"],
      ["swapon <file>", "Kích hoạt swapfile ngay lập tức không cần khởi động lại"],
      ["swapoff -a", "Tắt toàn bộ vùng swap (bắt buộc làm trước khi xóa/đổi cỡ swapfile hoặc chạy Kubernetes)"]
    ],
    example: "# Kiểm tra swap hiện tại\nswapon --show && free -h\n\n# Tạo thêm swapfile 4GB trên Ubuntu trong 4 dòng\nsudo fallocate -l 4G /swapfile\nsudo chmod 600 /swapfile\nsudo mkswap /swapfile\nsudo swapon /swapfile\n\n# Ghi vào /etc/fstab để giữ nguyên sau khi reboot:\n# /swapfile none swap sw 0 0",
    tip: "Luôn đặt quyền chmod 600 /swapfile để người dùng thường không đọc trộm được dữ liệu nhạy cảm của tiến trình khác từng bị đẩy ra swap.",
    related: ["nproc-free", "dd", "chmod", "dmesg"]
  },
  {
    id: "lsusb-lspci",
    cmd: "lsusb / lspci",
    cat: "hardware",
    level: "core",
    shell: "usbutils / pciutils",
    short: "Liệt kê thiết bị USB (ST-Link, ESP32, camera) và phần cứng PCIe (GPU, Wi-Fi, NVMe) đang gắn trên máy.",
    explain: "Khi cắm mạch nạp STM32, module USB-UART (CP2102/CH340/FTDI), webcam hay gắn card mạng/GPU trên Ubuntu, lsusb và lspci cho biết ngay phần cứng đã nhận điện, mã VID:PID là gì và đang dùng driver nhân nào.",
    syntax: "lsusb [-tv]  |  lspci [-k | -nn]",
    flags: [
      ["lsusb", "Liệt kê Bus, Device, mã VID:PID (vd: 0483:3748 ST-Link) và tên thiết bị USB"],
      ["lsusb -t", "Hiển thị sơ đồ cây USB kèm tốc độ cổng (480M, 5000M) và tên driver đang gắn"],
      ["lspci -nn", "Liệt kê thiết bị PCIe kèm mã số nhà sản xuất [Vendor:Device]"],
      ["lspci -k", "Hiển thị chính xác kernel driver và module đang điều khiển từng thiết bị PCIe"]
    ],
    example: "# Kiểm tra mạch nạp ST-Link / ESP32 USB-UART đã nhận chưa\nlsusb | grep -iE 'stmicro|cp210|ch340|ftdi|arduino'\n\n# Xem sơ đồ cây USB và driver\nlsusb -t\n\n# Kiểm tra card đồ họa GPU và driver nhân đang nạp\nlspci -k | grep -A 3 -iE 'vga|3d|network'",
    tip: "Kết hợp lsusb với dmesg -w (chạy trước khi cắm dây USB) là combo số 1 để biết ngay bo mạch nhúng được gán vào /dev/ttyUSB0 hay /dev/ttyACM0.",
    related: ["dmesg", "udevadm", "lsmod-modprobe", "screen"]
  },
  {
    id: "lscpu",
    cmd: "lscpu",
    cat: "hardware",
    level: "core",
    shell: "util-linux",
    short: "Hiển thị chi tiết kiến trúc CPU, số nhân vật lý/luồng, bộ nhớ đệm L1/L2/L3 và tập lệnh SIMD.",
    explain: "Trong tối ưu hóa hiệu năng C++, biên dịch đa luồng hay đo benchmark, lscpu tóm tắt dễ đọc mọi thông số từ /proc/cpuinfo: x86_64 hay ARM64, số socket/core/thread, kích thước cache và cờ tập lệnh AVX2/AVX-512/NEON.",
    syntax: "lscpu [-e | -J]",
    flags: [
      ["lscpu", "In bảng thông số tổng quan: kiến trúc, model CPU, core/thread, cache, flags"],
      ["-e (--extended)", "In bảng chi tiết từng CPU logic, nhân vật lý, NUMA node và xung nhịp MHz"],
      ["-J", "Xuất định dạng JSON chuẩn để phân tích nhanh bằng jq trong script .sh"],
      ["-p=CPU,CORE", "Xuất định dạng CSV gọn nhẹ dễ tách bằng awk"]
    ],
    example: "# Xem kiến trúc, số nhân, cache L1/L2/L3\nlscpu | grep -E 'Architecture|Model name|CPU\\(s\\)|Core|cache'\n\n# Kiểm tra nhanh CPU có hỗ trợ tập lệnh vector AVX2 / FMA cho C++ không\nlscpu | grep -oE '\\b(avx|avx2|avx512f|fma|sse4_2)\\b' | sort -u\n\n# Trích tên model CPU bằng JSON + jq\nlscpu -J | jq -r '.lscpu[] | select(.field==\"Model name:\") | .data'",
    tip: "Muốn chỉ lấy đúng 1 con số số luồng CPU để truyền vào make -j hoặc cmake --build -j, dùng nproc sẽ gọn hơn lscpu.",
    related: ["nproc-free", "uname-host", "jq", "time-cmd"]
  },
  {
    id: "udevadm",
    cmd: "udevadm",
    cat: "hardware",
    level: "adv",
    shell: "systemd-udev",
    short: "Theo dõi thiết bị cắm nóng, soi thuộc tính phần cứng và nạp lại udev rules cố định tên cổng /dev/.",
    explain: "Khi cắm nhiều thiết bị USB-Serial (LiDAR, IMU, STM32, Arduino) cho ROS2/robot, thứ tự /dev/ttyUSB0 và /dev/ttyUSB1 hay bị đổi ngẫu nhiên sau mỗi lần khởi động. udevadm giúp lấy Serial/VID/PID để viết luật symlink cố định (vd: /dev/lidar) và nạp ngay không cần reboot.",
    syntax: "udevadm info -a -n /dev/ttyUSB0  |  sudo udevadm control --reload-rules && sudo udevadm trigger",
    flags: [
      ["info -a -n <dev>", "In toàn bộ thuộc tính ATTRS{idVendor}, ATTRS{idProduct}, ATTRS{serial} để viết rule"],
      ["monitor --udev", "Theo dõi realtime sự kiện cắm/rút phần cứng từ nhân và udev"],
      ["control --reload-rules", "Nạp lại mọi file luật mới sửa trong /etc/udev/rules.d/*.rules"],
      ["trigger", "Kích hoạt áp dụng ngay luật udev mới mà không cần khởi động lại máy"],
      ["test <syspath>", "Chạy thử giả lập để kiểm tra file rule có khớp thiết bị hay không"]
    ],
    example: "# Lấy mã định danh của thiết bị USB đang gắn ở /dev/ttyUSB0\nudevadm info -a -n /dev/ttyUSB0 | grep -E 'idVendor|idProduct|serial' | head -n 6\n\n# Mẫu rule lưu tại /etc/udev/rules.d/99-robot.rules:\n# SUBSYSTEM==\"tty\", ATTRS{idVendor}==\"10c4\", ATTRS{idProduct}==\"ea60\", SYMLINK+=\"imu_uart\", MODE=\"0666\"\n\n# Áp dụng luật ngay lập tức không cần reboot\nsudo udevadm control --reload-rules && sudo udevadm trigger",
    tip: "File luật tùy chỉnh của người dùng luôn đặt trong /etc/udev/rules.d/ (bắt đầu bằng số ưu tiên như 99-custom.rules), không sửa trong /lib/udev/rules.d/.",
    related: ["lsusb-lspci", "dmesg", "screen", "systemctl"]
  },
  {
    id: "lsmod-modprobe",
    cmd: "lsmod / modprobe",
    cat: "hardware",
    level: "adv",
    danger: true,
    warn: "Gỡ nhầm module nhân đang vận hành ổ đĩa, card mạng hoặc bàn phím (modprobe -r) có thể làm treo máy hoặc mất kết nối server ngay lập tức.",
    shell: "kmod / Linux Kernel",
    short: "Kiểm tra, nạp mới hoặc gỡ driver module của nhân Linux (USB-Serial, CAN, SPI, I2C, WireGuard, GPU).",
    explain: "Nhân Linux cho phép nạp/gỡ trình điều khiển (kernel module) linh hoạt ngay khi máy đang chạy. lsmod liệt kê module đang nạp, modinfo xem thông số của module, còn modprobe tự động nạp module kèm đầy đủ phụ thuộc.",
    syntax: "lsmod  |  modinfo <mod>  |  sudo modprobe [-r] <mod>",
    flags: [
      ["lsmod", "Hiển thị danh sách kernel module đang nạp, dung lượng và số tiến trình đang dùng"],
      ["modinfo <tên>", "Xem đường dẫn file .ko, phiên bản, mô tả và tham số tùy chỉnh của driver"],
      ["modprobe <tên>", "Nạp driver vào nhân (tự giải quyết các module phụ thuộc — tốt hơn insmod)"],
      ["modprobe -r <tên>", "Gỡ sạch driver khỏi nhân nếu không còn tiến trình nào sử dụng"]
    ],
    example: "# Kiểm tra driver USB-Serial (cp210x, ftdi_sio) hoặc CAN bus đã nạp chưa\nlsmod | grep -iE 'cp210x|ftdi|can|i2c|nvidia'\n\n# Xem thông tin chi tiết một kernel module\nmodinfo cp210x\n\n# Nạp driver virtual CAN (vcan) để mô phỏng mạng CAN nhúng trên Ubuntu\nsudo modprobe vcan\nsudo ip link add dev vcan0 type vcan && sudo ip link set up vcan0",
    tip: "Để một kernel module tự động nạp mỗi lần khởi động Ubuntu, chỉ cần ghi tên module đó vào một file mới trong /etc/modules-load.d/<ten>.conf.",
    related: ["lsusb-lspci", "dmesg", "udevadm", "uname-host"]
  },

  /* ===================== 16. BỔ SUNG TỆP, TIẾN TRÌNH, QUYỀN & HỆ THỐNG ===================== */
  {
    id: "truncate",
    cmd: "truncate",
    cat: "files",
    level: "mid",
    shell: "GNU Coreutils",
    short: "Thu gọn hoặc xóa rỗng dung lượng file (đặc biệt là file log khổng lồ đang mở) về 0 byte an toàn.",
    explain: "Nếu bạn dùng rm xóa một file log 20GB mà Nginx hoặc ứng dụng vẫn đang mở ghi, dung lượng đĩa thực tế KHÔNG được giải phóng cho đến khi khởi động lại dịch vụ. truncate -s 0 làm rỗng file ngay lập tức trong khi vẫn giữ nguyên inode và quyền của file.",
    syntax: "truncate -s <kích_thước> <file>",
    flags: [
      ["-s 0", "Cắt kích thước file về đúng 0 byte (giải phóng đĩa ngay lập tức)"],
      ["-s 100M", "Đặt kích thước chính xác 100MB (nếu file nhỏ hơn sẽ đệm byte 0 — sparse file)"],
      ["-s -10M", "Cắt bớt 10MB ở cuối file"],
      ["-c", "Không tự tạo file mới nếu đường dẫn chưa tồn tại"]
    ],
    example: "# Giải phóng ngay file log 15GB đang bị tiến trình giữ mà không cần restart app\nsudo truncate -s 0 /var/log/myapp/app.log\n\n# Cắt rỗng đồng loạt nhiều file log đã tồn tại (không tạo file mới)\ntruncate -c -s 0 /var/log/myapp/*.log\n\n# Tạo file thử nghiệm 50MB tức thì (sparse file)\ntruncate -s 50M test_dummy.bin",
    tip: "Với giải pháp lâu dài cho log trên Ubuntu, hãy cấu hình logrotate (/etc/logrotate.d/) có tùy chọn copytruncate thay vì phải cắt tay.",
    related: ["du-df", "lsof", "rm", "dd"]
  },
  {
    id: "fuser",
    cmd: "fuser",
    cat: "process",
    level: "mid",
    shell: "psmisc",
    short: "Xác định nhanh tiến trình nào đang giữ file, thư mục mount ('target is busy') hoặc cổng TCP/UDP.",
    explain: "Khi umount USB bị báo lỗi 'target is busy' hoặc khởi chạy server báo cổng 8080 đã bị chiếm, fuser chỉ ra ngay danh sách PID đang sử dụng tài nguyên đó và thậm chí có thể gửi tín hiệu dừng trực tiếp.",
    syntax: "fuser [-vmk] <đường_dẫn | cổng/tcp>",
    flags: [
      ["-v", "Hiển thị đầy đủ USER, PID, kiểu truy cập (c=cwd, f=file mở) và tên lệnh"],
      ["-m <mount>", "Tìm mọi tiến trình đang truy cập bất kỳ file nào nằm trên ổ đĩa/mount đó"],
      ["-k", "Gửi tín hiệu SIGKILL dừng mọi tiến trình đang giữ tài nguyên (dùng hết sức cẩn trọng)"],
      ["-i", "Hỏi xác nhận từng tiến trình trước khi -k dừng"],
      ["8080/tcp", "Tra trực tiếp tiến trình đang nghe cổng TCP 8080"]
    ],
    example: "# Tìm nguyên nhân khiến umount /mnt/usb báo 'target is busy'\nsudo fuser -vm /mnt/usb\n\n# Xem tiến trình nào đang chiếm cổng TCP 8080\nsudo fuser -v 8080/tcp\n\n# Dừng có hỏi xác nhận tiến trình đang chiếm cổng 8080\nsudo fuser -ki -TERM 8080/tcp",
    tip: "Dùng fuser -ki -TERM thay vì -k mặc định (SIGKILL) để tiến trình có cơ hội đóng kết nối và lưu dữ liệu gọn gàng trước khi thoát.",
    related: ["lsof", "ss", "kill", "lsblk-mount"]
  },
  {
    id: "killall",
    cmd: "killall",
    cat: "process",
    level: "mid",
    danger: true,
    warn: "killall gửi tín hiệu tới TẤT CẢ các tiến trình trùng tên trên toàn hệ thống (nếu chạy bằng root). Hãy luôn chạy thử với -v hoặc dùng pkill/pgrep kiểm tra trước để tránh tắt nhầm dịch vụ quan trọng.",
    shell: "psmisc",
    short: "Gửi tín hiệu dừng (SIGTERM/SIGHUP/SIGKILL) tới mọi tiến trình khớp chính xác tên trên Linux.",
    explain: "Khác với kill cần biết trước số PID và pkill khớp chuỗi con, killall trên Ubuntu/Linux khớp chính xác tên tiến trình thực thi (tối đa 15 ký tự comm) và rất hay dùng để reload cấu hình (killall -HUP) hoặc dừng nhanh toàn bộ worker cùng tên.",
    syntax: "killall [-iv] [-s TÍN_HIỆU] <tên_tiến_trình>",
    flags: [
      ["-i", "Hỏi xác nhận (interactive) trước khi dừng từng tiến trình"],
      ["-v", "Báo cáo chi tiết đã gửi tín hiệu thành công hay chưa"],
      ["-s HUP / -9", "Gửi tín hiệu cụ thể: HUP (nạp lại config), TERM (mặc định), KILL (-9 ép tắt)"],
      ["-u <user>", "Chỉ giới hạn trong các tiến trình thuộc người dùng cụ thể"],
      ["-w", "Chờ cho đến khi mọi tiến trình mục tiêu thật sự thoát hoàn toàn"]
    ],
    example: "# Dừng nhẹ nhàng mọi phiên bản tiến trình 'my_worker' của user hiện tại\nkillall -v -u \"$USER\" my_worker\n\n# Gửi tín hiệu nạp lại cấu hình và chờ báo cáo\nsudo killall -v -s HUP rsyslogd\n\n# Hỏi xác nhận từng tiến trình trước khi tắt\nkillall -i python3",
    tip: "Trên Linux killall chỉ tắt tiến trình theo tên, nhưng trên hệ thống Unix cổ (Solaris/AIX) killall từng mang nghĩa tắt MỌI tiến trình — trong script .sh đa nền tảng, hãy ưu tiên pkill hoặc lưu PID file.",
    related: ["kill", "pgrep-pkill", "ps", "fuser"]
  },
  {
    id: "su",
    cmd: "su",
    cat: "perms",
    level: "core",
    shell: "util-linux",
    short: "Chuyển phiên shell sang người dùng khác hoặc sang quyền quản trị root (luôn ưu tiên 'su -').",
    explain: "su (Substitute User) mở một shell mới dưới danh nghĩa tài khoản khác. Thêm dấu gạch ngang '-' (login shell) cực kỳ quan trọng vì nó nạp đúng $HOME, $PATH và môi trường của user đích thay vì giữ lại biến môi trường của user cũ.",
    syntax: "su - [username]  |  sudo su - [username]",
    flags: [
      ["- (hoặc -l)", "Khởi tạo Login Shell sạch: đổi cả $HOME, $USER, $PATH và nhảy về thư mục home đích"],
      ["-c 'lệnh'", "Chỉ chạy duy nhất 1 lệnh dưới user đích rồi quay về ngay"],
      ["-s /bin/bash", "Ép dùng shell cụ thể (hữu ích khi tài khoản dịch vụ có shell /usr/sbin/nologin)"]
    ],
    example: "# Chuyển sang người dùng dịch vụ 'postgres' với môi trường sạch\nsudo su - postgres\n\n# Chạy đúng 1 lệnh kiểm tra dưới quyền tài khoản www-data\nsudo su -s /bin/bash -c 'whoami && id' www-data\n\n# Trên Ubuntu nên dùng sudo -i thay cho su - để mở root shell (không cần mật khẩu root)\nsudo -i",
    tip: "Trên Ubuntu mặc định tài khoản root bị khóa mật khẩu nên gõ trực tiếp 'su -' sẽ báo lỗi xác thực — hãy dùng 'sudo -i' hoặc 'sudo -u <user> -i'.",
    related: ["sudo", "id-whoami", "passwd", "useradd"]
  },
  {
    id: "passwd",
    cmd: "passwd",
    cat: "perms",
    level: "core",
    shell: "shadow-utils",
    short: "Đổi mật khẩu người dùng, khóa/mở khóa tài khoản và kiểm tra trạng thái xác thực mật khẩu.",
    explain: "Người dùng thường chạy passwd để tự đổi mật khẩu của mình; quản trị viên dùng sudo passwd để đặt lại mật khẩu, khóa đăng nhập bằng mật khẩu (-l) cho tài khoản chỉ dùng SSH key, hoặc ép đổi mật khẩu ở lần đăng nhập kế tiếp (-e).",
    syntax: "passwd [tùy_chọn] [username]",
    flags: [
      ["passwd", "Đổi mật khẩu cho chính tài khoản đang đăng nhập"],
      ["-S <user>", "Xem trạng thái mật khẩu: P (có mật khẩu), L (bị khóa), NP (không có mật khẩu)"],
      ["-l / -u <user>", "Khóa (Lock) / Mở khóa (Unlock) đăng nhập bằng mật khẩu của tài khoản"],
      ["-e <user>", "Làm hết hạn mật khẩu ngay — ép người dùng đổi mật khẩu mới khi đăng nhập lần tới"],
      ["-d <user>", "Xóa mật khẩu của tài khoản (cẩn trọng: chỉ dùng khi đã khóa truy cập từ xa)"]
    ],
    example: "# Kiểm tra trạng thái mật khẩu của tài khoản deploy và root\nsudo passwd -S deploy\nsudo passwd -S root\n\n# Khóa mật khẩu tài khoản deploy (chỉ cho phép vào qua khóa SSH)\nsudo passwd -l deploy\n\n# Ép người dùng mới đổi mật khẩu ngay lần đầu đăng nhập\nsudo passwd -e dev_intern",
    tip: "Khóa mật khẩu bằng 'passwd -l' vẫn cho phép đăng nhập bằng SSH Key. Nếu muốn khóa hoàn toàn tài khoản không cho vào bằng mọi cách, hãy kết hợp thêm 'usermod -L -e 1 <user>'.",
    related: ["useradd", "userdel", "su", "sudo"]
  },
  {
    id: "userdel",
    cmd: "userdel",
    cat: "perms",
    level: "mid",
    danger: true,
    warn: "Thêm cờ -r sẽ xóa vĩnh viễn toàn bộ thư mục /home/<user> và hộp thư cục bộ của người dùng đó. Luôn sao lưu dữ liệu và kiểm tra tiến trình đang chạy trước khi xóa.",
    shell: "shadow-utils",
    short: "Xóa tài khoản người dùng khỏi hệ thống Ubuntu (tùy chọn giữ lại hoặc xóa luôn thư mục /home).",
    explain: "Khi nhân sự nghỉ việc hoặc dọn bỏ tài khoản dịch vụ cũ, userdel gỡ bỏ thông tin tài khoản khỏi /etc/passwd, /etc/shadow và /etc/group. Mặc định userdel giữ lại /home/<user> để đảm bảo an toàn dữ liệu trừ khi truyền thêm -r.",
    syntax: "sudo userdel [-r] <username>",
    flags: [
      ["-r (--remove)", "Xóa đồng thời thư mục /home/<user> và mail spool"],
      ["-f (--force)", "Ép xóa ngay cả khi người dùng đang đăng nhập (không khuyến khích — nên dừng tiến trình trước)"]
    ],
    example: "# 1) Kiểm tra xem tài khoản còn tiến trình nào đang chạy không\nps -u old_dev || true\n\n# 2) Nén sao lưu thư mục home trước khi dọn\nsudo tar -czf /var/backups/old_dev_home.tar.gz /home/old_dev\n\n# 3) Xóa sạch tài khoản cùng thư mục home\nsudo userdel -r old_dev",
    tip: "Trên Ubuntu, bạn cũng có thể dùng lệnh bậc cao 'sudo deluser --remove-home --backup <user>' để tự động sao lưu thành file .tar.bz2 trước khi xóa.",
    related: ["useradd", "groupadd-gpasswd", "passwd", "ps"]
  },
  {
    id: "groupadd-gpasswd",
    cmd: "groupadd / gpasswd",
    cat: "perms",
    level: "mid",
    shell: "shadow-utils",
    short: "Tạo nhóm người dùng mới và thêm/gỡ thành viên khỏi nhóm (docker, dialout, sudo) an toàn.",
    explain: "Quản lý quyền theo nhóm giúp nhiều người dùng hoặc dịch vụ cùng truy cập một thư mục dự án hay thiết bị phần cứng (như cổng USB /dev/ttyUSB0 thuộc nhóm dialout, Docker thuộc nhóm docker) mà không cần dùng quyền root.",
    syntax: "sudo groupadd <nhóm>  |  sudo gpasswd -a|-d <user> <nhóm>",
    flags: [
      ["groupadd <nhóm>", "Tạo nhóm mới trong /etc/group"],
      ["groupdel <nhóm>", "Xóa nhóm không còn sử dụng"],
      ["gpasswd -a <user> <nhóm>", "Thêm user vào nhóm (an toàn hơn usermod -G vì không bao giờ ghi đè mất nhóm cũ)"],
      ["gpasswd -d <user> <nhóm>", "Gỡ user ra khỏi một nhóm cụ thể"],
      ["newgrp <nhóm>", "Áp dụng ngay nhóm mới trong phiên terminal hiện tại mà chưa cần đăng xuất"]
    ],
    example: "# Tạo nhóm chung cho đội phát triển dự án\nsudo groupadd devteam\n\n# Thêm tài khoản hiện tại vào nhóm docker và dialout (nạp mạch UART)\nsudo gpasswd -a \"$USER\" docker\nsudo gpasswd -a \"$USER\" dialout\n\n# Gỡ thành viên khỏi nhóm\nsudo gpasswd -d intern devteam\n\n# Kích hoạt ngay nhóm docker trong phiên hiện tại\nnewgrp docker",
    tip: "Nhiều người dùng 'usermod -G docker $USER' mà quên cờ -a sẽ vô tình xóa sạch user khỏi nhóm sudo! Dùng 'gpasswd -a' an toàn hơn hẳn vì không bao giờ bị lỗi đó.",
    related: ["useradd", "id-whoami", "chown", "chmod"]
  },
  {
    id: "visudo",
    cmd: "visudo",
    cat: "perms",
    level: "adv",
    danger: true,
    warn: "Không bao giờ sửa trực tiếp /etc/sudoers bằng nano hay vim thường: chỉ 1 lỗi cú pháp nhỏ sẽ làm hỏng lệnh sudo trên toàn hệ thống và tự khóa mình ngoài quyền quản trị!",
    shell: "sudo",
    short: "Chỉnh sửa quyền sudo an toàn nhờ cơ chế tự kiểm tra cú pháp trước khi lưu và khóa chống ghi chồng.",
    explain: "visudo mở tệp cấu hình sudo trong trình soạn thảo, nhưng trước khi ghi đè thật, nó kiểm tra chặt chẽ toàn bộ cú pháp. Chuẩn hiện đại trên Ubuntu là tạo file riêng nhỏ gọn trong /etc/sudoers.d/ bằng cờ -f thay vì sửa trực tiếp file /etc/sudoers gốc.",
    syntax: "sudo visudo [-c] [-f /etc/sudoers.d/<tên>]",
    flags: [
      ["-f <file>", "Tạo/sửa file cấu hình riêng trong /etc/sudoers.d/ (dễ bảo trì và an toàn khi nâng cấp OS)"],
      ["-c", "Chỉ kiểm tra cú pháp (check) toàn bộ /etc/sudoers và /etc/sudoers.d/*"],
      ["EDITOR=nano sudo -E visudo", "Mở visudo bằng trình soạn thảo nano nếu quen dùng nano hơn vim"]
    ],
    example: "# Kiểm tra cú pháp toàn bộ cấu hình sudo hiện tại\nsudo visudo -c\n\n# Cấp quyền cho user 'deploy' chỉ được reload nginx không cần mật khẩu\nsudo visudo -f /etc/sudoers.d/deploy-nginx\n# Nội dung ghi trong file:\n# deploy ALL=(root) NOPASSWD: /usr/bin/systemctl reload nginx, /usr/sbin/nginx -t",
    tip: "Khi cấp NOPASSWD cho script tự động, hãy luôn giới hạn đúng đường dẫn tuyệt đối của 1–2 lệnh cụ thể (nguyên tắc tối thiểu đặc quyền) thay vì NOPASSWD: ALL.",
    related: ["sudo", "nano", "vim", "chmod"]
  },
  {
    id: "w-who-last",
    cmd: "w / who / last",
    cat: "system",
    level: "core",
    shell: "procps / util-linux",
    short: "Xem ai đang đăng nhập vào máy chủ Ubuntu lúc này, họ đang chạy lệnh gì và lịch sử đăng nhập/reboot.",
    explain: "Bộ ba lệnh giám sát phiên đăng nhập thiết yếu cho quản trị viên: who liệt kê nhanh phiên đang mở, w cho biết thêm tải hệ thống (load average), IP nguồn và chính xác lệnh từng người đang chạy, còn last truy xuất nhật ký đăng nhập và các lần máy khởi động lại.",
    syntax: "w  |  who [-b]  |  last [-n 15] [reboot]",
    flags: [
      ["w", "Hiện thời gian uptime, tải CPU, danh sách user đang online, IP nguồn và lệnh đang chạy (WHAT)"],
      ["who -b", "Xem chính xác ngày giờ hệ thống khởi động gần nhất"],
      ["last -n 15", "Xem 15 lượt đăng nhập thành công gần nhất (từ /var/log/wtmp)"],
      ["last reboot", "Xem lịch sử tất cả các lần máy chủ khởi động lại hoặc sập nguồn"],
      ["sudo lastb -n 15", "Xem 15 lượt đăng nhập THẤT BẠI gần nhất để phát hiện dò mật khẩu SSH"]
    ],
    example: "# Kiểm tra nhanh ai đang SSH vào server và đang chạy gì\nw\n\n# Xem 10 lần đăng nhập và khởi động máy gần nhất\nlast -n 10\nlast reboot | head -n 5\n\n# Kiểm tra các IP đang thử đăng nhập sai mật khẩu\nsudo lastb -n 10",
    tip: "Nếu thấy lượt đăng nhập lạ trong 'w' hoặc 'last', hãy kiểm tra ngay ~/.ssh/authorized_keys và nhật ký SSH bằng journalctl -u ssh.",
    related: ["id-whoami", "journalctl", "ssh", "top-htop"]
  },
  {
    id: "reboot-shutdown",
    cmd: "reboot / shutdown / poweroff",
    cat: "system",
    level: "core",
    danger: true,
    warn: "Chạy nhầm shutdown hoặc reboot trên máy chủ production đang phục vụ người dùng sẽ gây gián đoạn dịch vụ lập tức. Luôn kiểm tra tên máy (hostname) và người đang kết nối (w) trước khi thực hiện.",
    shell: "systemd",
    short: "Khởi động lại, tắt máy hoặc hẹn giờ tắt Ubuntu Server an toàn kèm thông báo gửi tới các phiên SSH.",
    explain: "Trên Ubuntu dùng systemd, các lệnh shutdown, reboot và poweroff đều thông báo cho systemd dừng tuần tự từng dịch vụ, xả bộ đệm đĩa (sync) rồi mới ngắt nguồn. shutdown linh hoạt nhất vì cho phép hẹn giờ trễ và hủy lệnh nếu đổi ý.",
    syntax: "sudo shutdown [-r|-h] <now|+phút|HH:MM> [thông_báo]  |  sudo shutdown -c",
    flags: [
      ["shutdown -r now", "Khởi động lại (reboot) ngay lập tức"],
      ["shutdown -h +10 \"...\"", "Hẹn tắt máy sau 10 phút và phát thông báo cảnh báo lên mọi terminal đang mở"],
      ["shutdown -c", "Hủy bỏ lịch tắt máy/khởi động lại đã hẹn trước đó"],
      ["sudo reboot", "Khởi động lại máy ngay (tương đương systemctl reboot)"],
      ["sudo poweroff", "Tắt hẳn nguồn hệ thống ngay (tương đương systemctl poweroff)"]
    ],
    example: "# Hẹn khởi động lại máy chủ sau 5 phút sau khi nâng cấp kernel\nsudo shutdown -r +5 \"Cap nhat kernel Ubuntu — vui long luu cong viec\"\n\n# Đổi ý, hủy lịch hẹn ngay lập tức\nsudo shutdown -c\n\n# Kiểm tra xem Ubuntu có đang yêu cầu reboot sau apt upgrade không\n[[ -f /var/run/reboot-required ]] && cat /var/run/reboot-required",
    tip: "Mẹo cực hay trên Ubuntu: sau khi chạy apt upgrade, kiểm tra sự tồn tại của tệp /var/run/reboot-required để biết chính xác có cần reboot cho bản vá kernel mới hay không.",
    related: ["systemctl", "w-who-last", "apt", "uname-host"]
  },

  /* ===================== 17. NHỊ PHÂN, PATCH & VĂN BẢN NÂNG CAO (cat: binary) ===================== */
  {
    id: "hexdump-xxd",
    cmd: "hexdump / xxd",
    cat: "binary",
    level: "mid",
    shell: "util-linux / vim-common",
    short: "Xem nội dung mã thập lục phân (Hex + ASCII) của file nhị phân, firmware hoặc soi ký tự ẩn \\r\\n/BOM.",
    explain: "Khi debug giao thức nhị phân, file firmware .bin, gói tin mạng hay tìm lỗi file .sh có ký tự ẩn CRLF (0d 0a) hoặc UTF-8 BOM (ef bb bf), hexdump -C và xxd mở toang từng byte thật nằm trên đĩa. xxd còn xuất thẳng thành mảng byte C/C++ (xxd -i).",
    syntax: "hexdump -C [-n N] <file>  |  xxd [-l N | -i | -r] <file>",
    flags: [
      ["hexdump -C", "Định dạng kinh điển: địa chỉ offset, 16 byte hex và cột ký tự ASCII tương ứng"],
      ["-n N / -l N", "Chỉ đọc N byte đầu tiên (vd: soi header ELF/PNG mà không in hết file)"],
      ["xxd -i <file>", "Chuyển trực tiếp file nhị phân thành mảng `unsigned char[]` dùng ngay trong C/C++"],
      ["xxd -r", "Chuyển ngược bản dump hex thành lại file nhị phân gốc"],
      ["xxd -p", "Xuất chuỗi hex liền mạch không có offset (tiện truyền vào biến .sh)"]
    ],
    example: "# Soi 64 byte đầu của file .sh để phát hiện BOM (ef bb bf) hoặc CRLF (0d 0a)\nhexdump -C -n 64 script.sh\n\n# Kiểm tra magic header 7f 45 4c 46 của file thực thi C++ (ELF)\nxxd -l 32 ./build/app\n\n# Nhúng file firmware/icon thành header mảng byte C/C++\nxxd -i splash.bin > splash_data.h",
    tip: "Nếu Ubuntu tối giản chưa có xxd, nó nằm trong gói 'xxd' (hoặc 'vim-common'), còn hexdump -C luôn có sẵn mặc định trên mọi bản Ubuntu.",
    related: ["strings", "dos2unix", "ldd", "base64-openssl"]
  },
  {
    id: "strings",
    cmd: "strings",
    cat: "binary",
    level: "mid",
    shell: "GNU Binutils",
    short: "Trích xuất mọi chuỗi văn bản đọc được bên trong file thực thi C/C++, thư viện .so hoặc ảnh firmware.",
    explain: "strings quét qua file nhị phân và lọc ra các chuỗi ký tự in được dài tối thiểu 4 ký tự (mặc định). Cực kỳ hữu ích để kiểm tra nhanh phiên bản biên dịch (GCC/Clang), đường dẫn hardcode, thông báo lỗi hoặc xem thư viện nhị phân hỗ trợ GLIBC phiên bản nào.",
    syntax: "strings [-n độ_dài] [-t x] <file_nhị_phân>",
    flags: [
      ["-n N", "Chỉ in chuỗi có độ dài tối thiểu N ký tự (vd: -n 8 giúp lọc bớt nhiễu)"],
      ["-t x", "In kèm địa chỉ byte (offset dạng hex) nơi tìm thấy chuỗi trong file"],
      ["-a", "Quét toàn bộ file thay vì chỉ các section đã khởi tạo của file đối tượng"],
      ["-e l", "Tìm thêm chuỗi mã hóa UTF-16LE (thường gặp trong file nhị phân Windows)"]
    ],
    example: "# Kiểm tra phiên bản GLIBC mà file thực thi C++ yêu cầu\nstrings ./build/app | grep '^GLIBC_' | sort -uV\n\n# Tìm chuỗi phiên bản trình biên dịch hoặc thông báo lỗi bên trong thư viện .so\nstrings -n 6 /usr/lib/x86_64-linux-gnu/libz.so.1 | grep -iE 'gcc|version'\n\n# Soi các chuỗi URL hoặc cấu hình nhúng trong file firmware .bin\nstrings -t x -n 8 firmware.bin | head -n 30",
    tip: "Kết hợp strings với grep -i giúp bạn kiểm tra nhanh một binary đã biên dịch có lỡ nhúng nhầm đường dẫn cục bộ hay khóa bí mật nào không trước khi phát hành.",
    related: ["hexdump-xxd", "ldd", "grep", "stat"]
  },
  {
    id: "patch",
    cmd: "patch",
    cat: "binary",
    level: "mid",
    shell: "GNU Patch",
    short: "Áp dụng trực tiếp tệp vá (.patch / .diff) vào mã nguồn hoặc file cấu hình và hỗ trợ hoàn tác.",
    explain: "Đi cặp hoàn hảo với lệnh diff -u: khi có tệp chênh lệch .patch (từ git diff, bản vá nhân Linux hay hotfix config), lệnh patch tự động cập nhật đúng những dòng thay đổi và có thể chạy thử (--dry-run) hoặc gỡ vá (-R) cực sạch.",
    syntax: "patch [-pN] [--dry-run] [-R] < fix.patch",
    flags: [
      ["-pN", "Bỏ qua N thành phần đường dẫn đầu tiên trong tiêu đề file patch (git diff thường dùng -p1)"],
      ["--dry-run", "Chạy thử để kiểm tra bản vá có áp khớp hay xung đột không, không sửa file thật"],
      ["-R (--reverse)", "Hoàn tác — gỡ bỏ bản vá đã áp trước đó"],
      ["-b", "Tự động tạo file sao lưu .orig trước khi ghi đè"],
      ["-i <file.patch>", "Chỉ định file patch bằng tham số thay vì dùng chuyển hướng <"]
    ],
    example: "# 1) Tạo tệp vá chuẩn unified diff từ 2 phiên bản cấu hình\ndiff -u app.conf.orig app.conf.new > fix.patch\n\n# 2) Chạy thử trên server trước để đảm bảo không xung đột\npatch --dry-run -p0 -i fix.patch\n\n# 3) Áp dụng bản vá thật (có sao lưu .orig)\npatch -b -p0 -i fix.patch\n\n# 4) Áp bản vá sinh từ git diff (bỏ tiền tố a/ b/ bằng -p1)\npatch -p1 < feature.patch",
    tip: "Luôn chạy kèm --dry-run trước khi áp bản vá lên thư mục mã nguồn hoặc /etc trên máy chủ production.",
    related: ["diff-comm", "cp", "sha256sum", "vim"]
  },
  {
    id: "nl-rev",
    cmd: "nl / rev",
    cat: "binary",
    level: "core",
    shell: "GNU Coreutils / util-linux",
    short: "Đánh số thứ tự dòng linh hoạt (nl) và đảo ngược ký tự từng dòng (rev) để cắt chuỗi từ phía cuối.",
    explain: "nl đánh số dòng thông minh hơn cat -n vì mặc định bỏ qua dòng trống và tùy biến được kiểu căn lề/ký tự phân cách. rev đảo ngược ký tự trên từng dòng — nghe đơn giản nhưng ghép rev | cut -d/ -f1 | rev là mẹo cực nhanh để lấy trường cuối cùng khi số cột không cố định.",
    syntax: "nl [-ba -w 3 -s ': '] <file>  |  rev [file]",
    flags: [
      ["nl -ba", "Đánh số tất cả mọi dòng kể cả dòng trống (mặc định -bt chỉ đánh số dòng có chữ)"],
      ["nl -w N -s 'sep'", "Đặt độ rộng cột số là N ký tự và chuỗi ngăn cách tùy chọn"],
      ["nl -v N", "Bắt đầu đánh số từ số N thay vì 1"],
      ["rev", "Đảo ngược thứ tự ký tự trên từng dòng (hỗ trợ tốt Unicode/UTF-8)"]
    ],
    example: "# Đánh số các dòng có nội dung trong file cấu hình kèm dấu ': '\nnl -w 3 -s ': ' /etc/hosts\n\n# Mẹo kinh điển dùng rev để lấy đúng tên file cuối cùng trong danh sách đường dẫn bất kỳ độ dài\necho '/home/dev/projects/cpp/main.cpp' | rev | cut -d'/' -f1 | rev\n# Kết quả: main.cpp\n\n# Lấy phần mở rộng (extension) của danh sách tên file có nhiều dấu chấm\nprintf 'app.v2.tar.gz\\nmain.cpp\\n' | rev | cut -d'.' -f1 | rev",
    tip: "Để đảo ngược thứ tự các DÒNG (dòng cuối lên đầu), hãy dùng lệnh tac (ngược của cat); còn rev là đảo ngược KÝ TỰ bên trong từng dòng.",
    related: ["cut", "cat", "awk", "basename"]
  },
  {
    id: "join",
    cmd: "join",
    cat: "binary",
    level: "mid",
    shell: "GNU Coreutils",
    short: "Ghép hai tệp văn bản/CSV theo cột khóa chung giống câu lệnh SQL INNER/LEFT JOIN ngay trong Bash.",
    explain: "Khác với paste chỉ ghép mù theo số thứ tự dòng, join so khớp giá trị khóa (ID, username, mã gói) giữa 2 file và hợp nhất thông tin liên quan thành 1 bảng. Điều kiện tiên quyết là cả 2 file phải được sắp xếp (sort) theo đúng cột khóa trước.",
    syntax: "join [-t ','] [-1 cộtA] [-2 cộtB] [-a 1|2] file1 file2",
    flags: [
      ["-t ','", "Chỉ định ký tự phân cách cột (mặc định là khoảng trắng)"],
      ["-1 M -2 N", "Khớp theo cột thứ M của file 1 và cột thứ N của file 2"],
      ["-a 1 / -a 2", "Giữ lại cả các dòng không khớp của file 1 (LEFT JOIN) hoặc file 2 (RIGHT JOIN)"],
      ["-e 'N/A'", "Điền giá trị thay thế cho các ô bị trống khi dùng kèm -o và -a"],
      ["-i", "So khớp khóa không phân biệt chữ hoa/thường"]
    ],
    example: "# Ghép danh sách nhân viên (id,ten) với bảng phòng ban (id,phong) dùng Process Substitution\njoin -t ',' -1 1 -2 1 <(sort -t',' -k1,1 users.csv) <(sort -t',' -k1,1 depts.csv)\n\n# LEFT JOIN giữ cả user chưa có phòng ban và điền 'NONE'\njoin -t ',' -a 1 -e 'NONE' -o 0,1.2,2.2 \\\n  <(sort -t',' -k1,1 users.csv) <(sort -t',' -k1,1 depts.csv)",
    tip: "Luôn đảm bảo sắp xếp hai file bằng cùng quy tắc LC_ALL=C sort trước khi gọi join (kết hợp Process Substitution <(...) cực gọn mà không cần tạo file tạm).",
    related: ["paste-column", "sort-uniq", "proc-sub", "awk"]
  },
  {
    id: "fold-fmt",
    cmd: "fold / fmt",
    cat: "binary",
    level: "core",
    shell: "GNU Coreutils",
    short: "Ngắt dòng cố định theo độ rộng cột (fold) hoặc căn đều đoạn văn bản/email/README (fmt).",
    explain: "Khi xuất báo cáo terminal, định dạng chuỗi base64 dài thành từng hàng 64 ký tự hay tự động bọc ghi chú mô tả cho vừa khổ 80 cột, fold cắt cứng chính xác số ký tự còn fmt ghép và căn lại từng đoạn văn bản thông minh theo khoảng trắng.",
    syntax: "fold [-s] -w <rộng> [file]  |  fmt [-u] -w <rộng> [file]",
    flags: [
      ["fold -w 80", "Ngắt mọi dòng dài quá 80 cột xuống dòng mới"],
      ["fold -s -w 80", "Ưu tiên ngắt tại dấu cách (spaces) để không cắt đứt giữa chừng một từ"],
      ["fmt -w 72", "Tự ghép dòng ngắn và ngắt dòng dài thành đoạn văn đẹp vừa khổ 72 cột"],
      ["fmt -u", "Chuẩn hóa khoảng trắng: 1 dấu cách giữa các từ, 2 dấu cách sau dấu chấm câu"]
    ],
    example: "# Bọc văn bản hướng dẫn trợ giúp trong CLI script gọn trong 76 cột\nfmt -w 76 README_help.txt\n\n# Chia chuỗi khóa/token dài thành từng dòng chuẩn 64 ký tự\nopenssl rand -base64 96 | tr -d '\\n' | fold -w 64\n\n# Ngắt dòng file log dài mà không chặt đứt chữ\nfold -s -w 100 long_message.txt",
    tip: "Dùng fold -w N cho dữ liệu mã hóa/chuỗi không có khoảng trắng (như hash, base64), và dùng fmt -w N cho đoạn văn bản tự nhiên.",
    related: ["tr", "cut", "paste-column", "base64-openssl"]
  },
  {
    id: "ldd",
    cmd: "ldd",
    cat: "binary",
    level: "mid",
    shell: "glibc / GNU C Library",
    short: "Kiểm tra danh sách thư viện động (.so) mà file nhị phân C/C++ yêu cầu và phát hiện thư viện bị thiếu.",
    explain: "Khi biên dịch chương trình C++ hoặc chép binary sang máy Ubuntu khác rồi gặp lỗi 'error while loading shared libraries: libxxx.so: cannot open shared object file', ldd cho thấy ngay từng thư viện động đang trỏ về đâu và thư viện nào báo 'not found'.",
    syntax: "ldd [-u -r] <đường_dẫn_binary_hoặc_.so>",
    flags: [
      ["ldd <binary>", "Liệt kê tất cả thư viện động .so phụ thuộc cùng đường dẫn thực tế trên hệ thống"],
      ["-u", "Hiển thị các thư viện liên kết thừa (unused direct dependencies) khi tối ưu CMake"],
      ["-v", "In chi tiết cả thông tin phiên bản symbol yêu cầu của từng thư viện"]
    ],
    example: "# Kiểm tra nhanh xem file thực thi C++ có thiếu thư viện .so nào không\nldd ./build/my_app | grep 'not found' || echo \"Đủ toàn bộ thư viện .so!\"\n\n# Kiểm tra một thư viện động liên kết thừa khi tối ưu build CMake\nldd -u ./build/my_app\n\n# Kiểm tra thư viện động mà chính Bash đang sử dụng\nldd \"$(command -v bash)\"",
    tip: "Không chạy ldd lên file thực thi KHÔNG RÕ NGUỒN GỐC từ bên ngoài vì trên một số hệ thống ldd có thể thực thi loader — với binary lạ, hãy dùng 'objdump -p <bin> | grep NEEDED' hoặc 'readelf -d <bin>' an toàn hơn.",
    related: ["strings", "hexdump-xxd", "command-v", "dpkg"]
  }
];
