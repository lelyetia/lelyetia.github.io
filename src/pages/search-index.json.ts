import { awardItems } from "../data/awards.js";
import { linkCategories } from "../data/links.js";

export async function GET() {
  const items = [
    ...linkCategories.flatMap((category) => category.items.map((item) => ({
      title: item.name,
      href: item.url,
      category: `收藏网站 · ${category.title}`,
      keywords: category.title
    }))),
    ...awardItems.map((award) => ({
      title: award.title,
      href: `/awards/#${award.slug}`,
      category: `获奖 · ${award.levelLabel}`,
      keywords: `${award.dateLabel} ${award.levelLabel} 获奖`
    })),
    {
      title: "关于我",
      href: "/",
      category: "主页",
      keywords: "简介 研究兴趣 计算机科学 人工智能 计算机视觉 计算机图形学 Minecraft 城市天际线"
    },
    {
      title: "联系方式与微信公众号",
      href: "/contact/",
      category: "联系方式",
      keywords: "邮箱 Gmail 126 GitHub 微信公众号 Lelyetia的小作坊"
    }
  ];

  return new Response(JSON.stringify(items), {
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}
