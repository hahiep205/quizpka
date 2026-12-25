/** Các khung dùng chung của /tadv, lấy đúng theo thẻ và banner của dashboard Quizpka. */

/** Thẻ trắng viền 2px có đế bóng (giống CatalogExamCard, bảng Lịch sử). */
export const tadvCardClass =
  "rounded-[16px] border-2 border-[#E5E5E5] bg-white shadow-[0_4px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_4px_0_rgba(0,0,0,0.35)] sm:rounded-[20px]"

/** Banner xanh (giống trang Đã mua, Tải tài liệu). */
export const tadvBannerClass =
  "relative overflow-hidden rounded-[16px] bg-gradient-to-br from-[#1CB0F6] via-[#1593d6] to-[#0B5ED7] text-white shadow-[0_4px_0_#0b6cb8] dark:shadow-[0_4px_0_rgba(0,0,0,0.45)] sm:rounded-[20px]"

/** Khung gợi ý nền xanh nhạt. */
export const tadvTintClass =
  "rounded-[16px] border-2 border-sky-100 bg-[#F4FBFF] dark:border-sky-500/15 dark:bg-sky-500/[0.06]"

/** Tiêu đề trang chữ chuyển màu (giống tiêu đề trên thanh đầu dashboard). */
export const tadvPageTitleClass =
  "w-fit bg-gradient-to-r from-[#7DD3FC] via-[#1CB0F6] to-[#0B7BC9] bg-clip-text pb-0.5 text-[27px] leading-[1.3] text-transparent sm:text-[32px] lg:text-[36px]"

/** Thẻ nội dung, cùng kiểu với thẻ thông báo. */
export const tadvInfoCardClass =
  "rounded-[16px] border-2 border-slate-200 bg-white p-4 shadow-[0_3px_0_#DCDCDC] dark:border-white/10 dark:bg-slate-900 dark:shadow-none"
