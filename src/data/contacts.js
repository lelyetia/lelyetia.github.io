// 只保存网站上公开展示的联系方式。仓库是公开的，不公开的账号不要写进这里。
export const contactGroups = [
  {
    title: "邮箱",
    items: [
      {
        label: "个人邮箱",
        value: "zhoulyd@126.com",
        href: "mailto:zhoulyd@126.com",
        icon: "/images/contact/126-mail.png",
        iconAlt: "126 邮箱"
      },
      {
        label: "Gmail",
        value: "zhouluoyidi@gmail.com",
        href: "mailto:zhouluoyidi@gmail.com",
        icon: "/images/contact/gmail.png",
        iconAlt: "Gmail"
      }
    ]
  },
  {
    title: "代码平台",
    items: [
      {
        label: "GitHub",
        value: "Lelyetia",
        href: "https://github.com/Lelyetia",
        icon: "/images/contact/github.png",
        iconAlt: "GitHub"
      }
    ]
  }
];
