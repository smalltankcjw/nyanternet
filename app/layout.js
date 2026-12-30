import "./style.css";
export const metadata = {
  title: "냥터넷 | 나만의 고양이",
  description: "작은 픽셀 방에서 고양이와 함께 보내는 하루",
};
export default function Layout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
