// CÀI ĐẶT MẬT KHẨU ADMIN TẠI ĐÂY (Bạn có thể đổi thành số khác tùy ý)
const ADMIN_PIN = "1234"; 

// Lấy dữ liệu chung từ localStorage
let registeredTeams = JSON.parse(localStorage.getItem('lienQuanTeams')) || [];
const adminTeamList = document.getElementById('admin-team-list');

// Hàm kiểm tra mật khẩu PIN
function checkPassword() {
    const inputPassword = document.getElementById('adminPassword').value;
    
    if (inputPassword === ADMIN_PIN) {
        // Nếu đúng mật khẩu: Ẩn màn hình login, Hiện màn hình quản lý
        document.getElementById('login-screen').classList.add('hidden');
        document.getElementById('admin-content').classList.remove('hidden');
        // Vẽ danh sách đội ra màn hình
        renderAdminList();
    } else {
        alert("❌ Mã PIN Admin không chính xác! Vui lòng thử lại.");
    }
}

// Hàm hiển thị danh sách các đội
function renderAdminList() {
    adminTeamList.innerHTML = ""; 

    if (registeredTeams.length === 0) {
        adminTeamList.innerHTML = `<p style="text-align:center; color: #a09e99; font-size: 13px; margin-top:20px;">Chưa có đội nào đăng ký thành công.</p>`;
        return;
    }

    registeredTeams.forEach((team) => {
        const card = document.createElement('div');
        card.className = 'team-item-card';
        card.innerHTML = `
            <div class="team-info-box">
                <h3>🏆 Tên đội: ${team.teamName}</h3>
                <p><strong>Đội trưởng:</strong> ${team.captainName}</p>
                <p><strong>SĐT:</strong> ${team.phone}</p>
                <p><strong>Email:</strong> ${team.email || 'Không có'}</p>
            </div>
            <div class="action-btns">
                <button class="btn-action btn-edit" onclick="editTeam(${team.id})"><i class="fa-solid fa-pen"></i> Sửa</button>
                <button class="btn-action btn-delete" onclick="deleteTeam(${team.id})"><i class="fa-solid fa-trash"></i> Xóa</button>
            </div>
        `;
        adminTeamList.appendChild(card);
    });
}

// Hàm xóa đội dành riêng cho Admin
function deleteTeam(id) {
    if (confirm("Bạn có chắc chắn muốn xóa đội này khỏi danh sách giải đấu?")) {
        registeredTeams = registeredTeams.filter(team => team.id !== id);
        localStorage.setItem('lienQuanTeams', JSON.stringify(registeredTeams));
        renderAdminList();
    }
}

// Hàm sửa thông tin đội dành riêng cho Admin
function editTeam(id) {
    const team = registeredTeams.find(t => t.id === id);
    if (!team) return;

    const newTeamName = prompt("Nhập tên đội mới:", team.teamName);
    if (newTeamName === null) return; 

    const newCaptainName = prompt("Nhập tên đội trưởng mới:", team.captainName);
    const newPhone = prompt("Nhập số điện thoại mới:", team.phone);
    const newEmail = prompt("Nhập email mới:", team.email);

    if (newTeamName.trim() !== "" && newCaptainName.trim() !== "" && newPhone.trim() !== "") {
        team.teamName = newTeamName;
        team.captainName = newCaptainName;
        team.phone = newPhone;
        team.email = newEmail;

        localStorage.setItem('lienQuanTeams', JSON.stringify(registeredTeams));
        renderAdminList();
        alert("Cập nhật thông tin đội thành công!");
    } else {
        alert("Không được để trống các trường thông tin bắt buộc!");
    }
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
}
