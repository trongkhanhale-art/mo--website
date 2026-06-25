const MAX_TEAMS = 20;
let registeredTeams = JSON.parse(localStorage.getItem('lienQuanTeams')) || [];

const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const progressFill = document.getElementById('progress-fill');

// Hàm chỉ cập nhật tiến trình và số lượng đội, KHÔNG hiển thị danh sách sửa xóa
function updateUI() {
    const currentCount = registeredTeams.length;
    
    // Cập nhật text số đội đã đăng ký
    const statusText = document.getElementById('registration-status');
    if (statusText) {
        statusText.innerHTML = `Số đội đã đăng ký: <span>${currentCount}/${MAX_TEAMS}</span>`;
    }
    
    // Cập nhật thanh tiến trình (progress bar)
    if (progressFill) {
        const percentage = (currentCount / MAX_TEAMS) * 100;
        progressFill.style.width = percentage + '%';
    }

    // Khóa hoặc mở khóa Form nếu đã đủ 20 đội
    if (currentCount >= MAX_TEAMS) {
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = "🔒 ĐÃ ĐỦ SỐ LƯỢNG ĐỘI";
        }
        form.querySelectorAll('input').forEach(input => input.disabled = true);
    } else {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> ĐĂNG KÝ NGAY';
        }
        form.querySelectorAll('input').forEach(input => input.disabled = false);
    }
}

// Chạy cập nhật giao diện khi tải trang
updateUI();

// Xử lý khi người dùng ấn nút Đăng Ký
form.addEventListener('submit', function(event) {
    event.preventDefault();

    if (registeredTeams.length >= MAX_TEAMS) {
        alert("Rất tiếc, giải đấu đã đủ số lượng đội đăng ký!");
        return;
    }

    const newTeam = {
        id: Date.now(), 
        teamName: document.getElementById('teamName').value,
        captainName: document.getElementById('captainName').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value
    };

    registeredTeams.push(newTeam);
    localStorage.setItem('lienQuanTeams', JSON.stringify(registeredTeams));

    alert(`Đăng ký thành công đội: ${newTeam.teamName}!`);
    form.reset(); 
    updateUI(); 
});
document.addEventListener('DOMContentLoaded', function() {
    const openBtn = document.getElementById('openMenuBtn');
    const closeBtn = document.getElementById('closeMenuBtn');
    const sideMenu = document.getElementById('sideMenu');
    const overlay = document.getElementById('menuOverlay');

    // Bấm dấu 3 vạch để mở menu ra
    openBtn.addEventListener('click', function() {
        sideMenu.classList.add('active');
        overlay.classList.add('active');
    });

    // Bấm dấu X để đóng menu lại
    closeBtn.addEventListener('click', function() {
        sideMenu.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Bấm ra vùng đen mờ phía ngoài để đóng menu nhanh
    overlay.addEventListener('click', function() {
        sideMenu.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Tự động tìm trang đang mở để sáng đèn
    const currentUrl = window.location.pathname;
    if (currentUrl.includes('index.html') || currentUrl.endsWith('/')) {
        document.getElementById('side-home').classList.add('active');
    } else if (currentUrl.includes('giai-dau.html')) {
        document.getElementById('side-match').classList.add('active');
    } else if (currentUrl.includes('the-le.html')) {
        document.getElementById('side-rule').classList.add('active');
    } else if (currentUrl.includes('lien-he.html')) {
        document.getElementById('side-contact').classList.add('active');
    }
});