import { getDb } from "../api/queries/connection";
import {
  members,
  trainingAreas,
  techStacks,
  siteSettings,
  events,
  users,
} from "./schema";
import { hashPassword } from "../api/auth-utils";
import { eq, count } from "drizzle-orm";

async function seed() {
  const db = getDb();
  console.log("Seeding database...");

  // ── Default Admin User ──────────────────────────
  const adminExists = await db
    .select()
    .from(users)
    .where(eq(users.username, "admin"))
    .limit(1);

  if (adminExists.length === 0) {
    const passwordHash = await hashPassword("admin123");
    await db.insert(users).values({
      username: "admin",
      passwordHash,
      name: "管理员",
      role: "admin",
    });
    console.log("  Default admin created (username: admin, password: admin123)");
  } else {
    console.log("  Admin user already exists, skipping.");
  }

  // ── Site Settings ───────────────────────────────
  const siteSettingsCount = await db
    .select({ value: count() })
    .from(siteSettings)
    .then((r) => r[0].value);

  if (siteSettingsCount === 0) {
    await db.insert(siteSettings).values([
      { key: "hero_title_line1", value: "守护网络疆域" },
      { key: "hero_title_line2", value: "构筑安全防线" },
      { key: "hero_slogan", value: "沈阳化工大学网络安全协会 — 以攻促防，以赛代练" },
      { key: "hero_subtitle", value: "EST. 2018 // SYUCT CSA" },
      { key: "about_title", value: "关于协会" },
      { key: "about_description", value: "沈阳化工大学网络安全协会（SYUCT CSA）成立于 2018 年，是校内最具技术深度与实践活力的学生社团之一。协会致力于培养网络安全领域的专业人才，通过技术培训、CTF 竞赛与实战演练，打造一支攻防兼备的技术战队。" },
      { key: "training_title", value: "实战演练：以攻促防" },
      { key: "training_subtitle", value: "从 CTF 竞赛到真实攻防演练，协会覆盖网络安全六大核心方向" },
      { key: "techstack_title", value: "前沿技术栈" },
      { key: "techstack_subtitle", value: "协会覆盖网络安全六大技术支柱，为成员提供系统化的技术成长路径，从 Web 攻防到内核漏洞挖掘，构建完整的安全知识体系。" },
      { key: "members_title", value: "核心极客" },
      { key: "members_subtitle", value: "一群热爱技术、痴迷安全的年轻人，用代码与热爱构筑协会的每一砖每一瓦" },
      { key: "join_title", value: "下一个席位，虚位以待" },
      { key: "join_description", value: "无论你是零基础的安全小白，还是身经百战的 CTF 选手，这里都有属于你的位置。与志同道合的伙伴一起，守护数字世界的安全。" },
      { key: "contact_email", value: "csa@syuct.edu.cn" },
      { key: "contact_github", value: "github.com/syuct-csa" },
      { key: "contact_address", value: "沈阳化工大学 信息工程学院" },
      { key: "stat_members", value: "50+" },
      { key: "stat_shares", value: "30+" },
      { key: "stat_awards", value: "20+" },
      { key: "stat_years", value: "6" },
    ]);
    console.log("  Site settings seeded.");
  } else {
    console.log("  Site settings already exist, skipping.");
  }

  // ── Core Members ────────────────────────────────
  const membersCount = await db
    .select({ value: count() })
    .from(members)
    .then((r) => r[0].value);

  if (membersCount === 0) {
    await db.insert(members).values([
      {
        name: "陈墨白",
        handle: "voidwalker",
        role: "协会会长",
        specialty: "Web 安全 / 渗透测试",
        description:
          "连续三届国赛一等奖获得者，主导协会技术体系搭建与培训体系设计。",
        color: "#00E5FF",
        sortOrder: 1,
      },
      {
        name: "林雨桐",
        handle: "rainfall",
        role: "技术总监",
        specialty: "二进制漏洞 / Pwn",
        description:
          "内核漏洞挖掘专家，曾在多个国际 CTF 赛事中获 Web/Pwn 双料冠军。",
        color: "#F5A623",
        sortOrder: 2,
      },
      {
        name: "赵子轩",
        handle: "zer0day",
        role: "竞赛队长",
        specialty: "逆向工程 / 密码学",
        description:
          "带领战队打入 XCTF 全国八强，擅长逆向分析与密码学协议攻击。",
        color: "#00E5FF",
        sortOrder: 3,
      },
      {
        name: "王思远",
        handle: "sentry",
        role: "培训主管",
        specialty: "网络安全 / 取证",
        description:
          "负责协会新人培训体系，设计从零基础到竞赛入门的完整培养路径。",
        color: "#F5A623",
        sortOrder: 4,
      },
      {
        name: "张子涵",
        handle: "phantom",
        role: "研发负责人",
        specialty: "工具开发 / 自动化",
        description:
          "开源多款 CTF 工具与扫描器，主导协会自动化平台与靶场系统开发。",
        color: "#00E5FF",
        sortOrder: 5,
      },
      {
        name: "刘晨曦",
        handle: "aurora",
        role: "外联部长",
        specialty: "IoT 安全 / 无线",
        description:
          "负责校企合作与赛事联络，组织多场校企联合安全演练与技术交流。",
        color: "#F5A623",
        sortOrder: 6,
      },
    ]);
    console.log("  Members seeded.");
  } else {
    console.log("  Members already exist, skipping.");
  }

  // ── Training Areas ──────────────────────────────
  const trainingCount = await db
    .select({ value: count() })
    .from(trainingAreas)
    .then((r) => r[0].value);

  if (trainingCount === 0) {
    await db.insert(trainingAreas).values([
      {
        title: "CTF 夺旗赛",
        description:
          "Web / Pwn / Reverse / Crypto / Misc 全方向训练，从入门到国赛级别。",
        icon: "Flag",
        color: "#00E5FF",
        tags: ["Web", "Pwn", "Reverse", "Crypto", "Misc"],
        sortOrder: 1,
      },
      {
        title: "渗透测试",
        description:
          "内网渗透、漏洞利用、权限提升，掌握红队核心攻击链路与方法论。",
        icon: "Code",
        color: "#F5A623",
        tags: ["红队", "漏洞利用", "内网渗透"],
        sortOrder: 2,
      },
      {
        title: "二进制安全",
        description:
          "逆向工程、漏洞挖掘、恶意代码分析，深入系统底层的安全攻防。",
        icon: "Lock",
        color: "#00E5FF",
        tags: ["逆向", "漏洞挖掘", "恶意代码"],
        sortOrder: 3,
      },
      {
        title: "网络安全",
        description:
          "协议分析、流量检测、防火墙配置，构建纵深防御体系。",
        icon: "Globe",
        color: "#F5A623",
        tags: ["协议分析", "流量检测", "防火墙"],
        sortOrder: 4,
      },
      {
        title: "竞赛实战",
        description:
          "AWD 攻防赛、靶场演练、红蓝对抗，在高压环境中锤炼实战能力。",
        icon: "Trophy",
        color: "#00E5FF",
        tags: ["AWD", "靶场", "红蓝对抗"],
        sortOrder: 5,
      },
      {
        title: "技术分享",
        description:
          "每周技术沙龙、漏洞分析、工具开发，沉淀知识并传承给新成员。",
        icon: "BookOpen",
        color: "#F5A623",
        tags: ["沙龙", "漏洞分析", "工具开发"],
        sortOrder: 6,
      },
    ]);
    console.log("  Training areas seeded.");
  } else {
    console.log("  Training areas already exist, skipping.");
  }

  // ── Tech Stacks ─────────────────────────────────
  const techStackCount = await db
    .select({ value: count() })
    .from(techStacks)
    .then((r) => r[0].value);

  if (techStackCount === 0) {
    await db.insert(techStacks).values([
      {
        title: "Web 安全",
        description:
          "深入 Web 应用漏洞原理，掌握从代码审计到漏洞利用的完整攻击链。",
        icon: "Server",
        color: "#00E5FF",
        tags: ["SQL 注入", "XSS", "CSRF", "SSRF", "文件上传", "RCE"],
        sortOrder: 1,
      },
      {
        title: "逆向工程",
        description:
          "从二进制层面理解程序行为，分析恶意软件与破解软件保护机制。",
        icon: "FileCode",
        color: "#F5A623",
        tags: ["IDA Pro", "Ghidra", "x86/ARM", "反调试", "壳分析"],
        sortOrder: 2,
      },
      {
        title: "二进制漏洞",
        description:
          "掌握底层内存漏洞利用技术，从 Pwn 入门到内核漏洞挖掘。",
        icon: "Bug",
        color: "#00E5FF",
        tags: ["栈溢出", "堆利用", "ROP", "格式化字符串", "内核漏洞"],
        sortOrder: 3,
      },
      {
        title: "密码学",
        description:
          "理解现代加密体系与攻击方法，从古典密码到后量子密码学。",
        icon: "Key",
        color: "#F5A623",
        tags: ["AES/RSA", "ECC", "哈希碰撞", "侧信道", "量子密码"],
        sortOrder: 4,
      },
      {
        title: "数字取证",
        description:
          "在安全事件发生后，通过数字痕迹还原攻击路径与取证分析。",
        icon: "Database",
        color: "#00E5FF",
        tags: ["磁盘分析", "内存取证", "日志审计", "网络流量分析"],
        sortOrder: 5,
      },
      {
        title: "无线安全",
        description:
          "探索无线网络与物联网设备的安全边界，发现隐形攻击面。",
        icon: "Wifi",
        color: "#F5A623",
        tags: ["Wi-Fi 破解", "蓝牙攻击", "RFID/NFC", "IoT 安全"],
        sortOrder: 6,
      },
    ]);
    console.log("  Tech stacks seeded.");
  } else {
    console.log("  Tech stacks already exist, skipping.");
  }

  // ── Events ──────────────────────────────────────
  const eventsCount = await db
    .select({ value: count() })
    .from(events)
    .then((r) => r[0].value);

  if (eventsCount === 0) {
    await db.insert(events).values([
      {
        title: "2024 全国大学生信息安全竞赛",
        description: "协会派出两支队伍参赛，获得一等奖和三等奖各一项。",
        eventType: "ctf",
        result: "一等奖 / 三等奖",
        tags: ["国赛", "CTF", "获奖"],
      },
      {
        title: "XCTF 分站赛",
        description: "与全国顶尖高校战队同台竞技，打入全国八强。",
        eventType: "ctf",
        result: "全国八强",
        tags: ["XCTF", "八强"],
      },
      {
        title: "企业内部渗透测试实训",
        description: "与某安全公司合作，进行真实企业内网渗透测试演练。",
        eventType: "training",
        location: "校企合作实训基地",
        tags: ["渗透测试", "校企合作"],
      },
      {
        title: "协会技术沙龙第30期",
        description: "主题为「从零开始学 Pwn」，面向新成员的入门培训。",
        eventType: "seminar",
        tags: ["技术沙龙", "Pwn", "入门"],
      },
    ]);
    console.log("  Events seeded.");
  } else {
    console.log("  Events already exist, skipping.");
  }

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
