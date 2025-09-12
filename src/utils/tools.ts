// 生成n位随机字符串
export const generateRandomString = (n: number) => {
    return Math.random().toString(36).substring(2, 2 + n);
}