
function kiemtra() {
    var p = document.phieu;

    if(p.hoten.value == "") {
        alert("Vui lòng nhập Họ và tên");
        p.hoten.focus();
        return false;
    }

    if(p.diachi.value == "") {
        alert("Vui lòng nhập Địa chỉ");
        p.diachi.focus();
        return false;
    }

    if(p.dienthoai.value == "") {
        alert("Vui lòng nhập Điện thoại");
        p.dienthoai.focus();
        return false;
    }

    if(p.songuoi.value == "") {
        alert("Vui lòng nhập Số người dự đoán tham gia");
        p.songuoi.focus();
        return false;
    }

    return true;
}

function dongy() {
    document.querySelector(".thongbao").innerHTML = "Đăng ký thành công!!!";
}

function kiemtra() {
    var p = document.phieu;

    if(p.hoten.value == "") {
        alert("Vui lòng nhập Họ và tên");
        p.hoten.focus();
        return false;
    }

    if(p.diachi.value == "") {
        alert("Vui lòng nhập Địa chỉ");
        p.diachi.focus();
        return false;
    }

    if(p.dienthoai.value == "") {
        alert("Vui lòng nhập Điện thoại");
        p.dienthoai.focus();
        return false;
    }

    if(p.songuoi.value == "") {
        alert("Vui lòng nhập Số người dự đoán tham gia");
        p.songuoi.focus();
        return false;
    }

    return true;
}

function dongy(){
    document.querySelector(".thongbao").innerHTML = "Đăng ký thành công!!!";
}
