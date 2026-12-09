/** Thông tin trung tâm. Ô để trống = chưa có → phần tử tương ứng tự ẩn trên trang. */
export const site = {
  name: "GENCO Academy",
  /** Domain thật khi deploy, ví dụ "https://gencoacademy.vn" (dùng cho canonical, sitemap). */
  url: (import.meta.env.VITE_SITE_URL as string | undefined) ?? "",
  apiUrl: (import.meta.env.VITE_API_URL as string | undefined) ?? "http://localhost:8000",
  /** Access key Web3Forms (công khai theo thiết kế của Web3Forms). Có key → form gửi về email qua Web3Forms, không cần backend. */
  web3formsKey: (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) ?? "",
  phone: "", // TODO: số điện thoại / hotline
  zalo: "", // TODO: link Zalo, ví dụ https://zalo.me/09xxxxxxxx
  facebook: "", // TODO: link fanpage
  address: "", // TODO: tên đường, quận (không ghi số nhà nếu chưa muốn công khai)
  email: "",
  sessionMinutes: 90,
};
