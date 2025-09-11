// 验证手机号是否合规
export const validatePhone = (phone: string) => {
    return /^1[3-9]\d{9}$/.test(phone);
};

// 验证邮箱是否合规
export const validateEmail = (email: string) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
};