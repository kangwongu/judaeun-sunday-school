export default function Footer() {
  return (
    <footer className="bg-dark text-center py-8 px-6">
      <a
        href="https://www.judaeun.kr/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/60 text-[15px] font-semibold hover:text-white/90 transition-colors"
      >
        ⛪ 주다은교회 홈페이지
      </a>
      <p className="text-white/30 text-[13px] mt-3">
        © {new Date().getFullYear()} JUDA KIDS
      </p>
    </footer>
  );
}
