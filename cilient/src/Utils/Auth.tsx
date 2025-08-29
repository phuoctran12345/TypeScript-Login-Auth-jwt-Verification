import React, { useState, useEffect } from 'react'
import { Navigate, Outlet } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";

/**
 * Function kiểm tra xem người dùng đã đăng nhập hay chưa
 * @returns {boolean} - true nếu đã đăng nhập và token còn hạn, false nếu chưa đăng nhập hoặc token hết hạn
 */
const isLoggedIn = () => {
    // Lấy token từ localStorage
    const token = localStorage.getItem('token');

    // Nếu không có token thì chưa đăng nhập
    if (!token) {
        return false;
    }

    try {
        // Decode token để lấy thông tin expiration time
        const { exp } = jwtDecode<{ exp?: number }>(token);
        
        // Kiểm tra xem có trường exp trong token không
        if (typeof exp === 'undefined') {
            localStorage.clear(); // Xóa token nếu không có thời gian hết hạn
            return false;
        }
        
        // Log để debug: thời gian hết hạn token vs thời gian hiện tại
        console.log('Thời gian hết hạn token:', exp * 1000, 'Thời gian hiện tại:', Date.now());

        // So sánh thời gian hết hạn với thời gian hiện tại
        // exp * 1000 vì exp trong JWT là timestamp tính bằng giây, còn Date.now() là milliseconds
        if (exp * 1000 > Date.now()) {
            return true; // Token còn hạn
        } else {
            localStorage.clear(); // Xóa token hết hạn
            return false;
        }
    } catch (error) {
        // Xử lý lỗi khi decode token (token không hợp lệ)
        console.error('Lỗi khi decode token:', error);
        localStorage.clear(); // Xóa token không hợp lệ
        return false;
    }
};

/**
 * Component bảo vệ route - chỉ cho phép truy cập khi đã đăng nhập
 * Sử dụng trong React Router để bảo vệ các route cần authentication
 */
const Auth = () => {
    // State lưu trạng thái đã đăng nhập hay chưa
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    // State loading để tránh flash content khi đang kiểm tra authentication
    const [isLoading, setIsLoading] = useState(true);

    // useEffect chạy khi component mount để kiểm tra authentication
    useEffect(() => {
        const checkAuth = () => {
            // Gọi function kiểm tra đăng nhập
            const loggedIn = isLoggedIn();
            // Cập nhật state
            setIsAuthenticated(loggedIn);
            setIsLoading(false);
        };

        // Thực hiện kiểm tra
        checkAuth();
    }, []); // Empty dependency array = chỉ chạy 1 lần khi mount

    // Hiển thị loading khi đang kiểm tra
    if (isLoading) {
        return <div>Đang kiểm tra...</div>;
    }

    // Nếu đã đăng nhập thì render Outlet (cho phép truy cập route con)
    // Nếu chưa đăng nhập thì redirect về trang chủ
    return isAuthenticated ? <Outlet /> : <Navigate to="/" />
}

export default Auth
