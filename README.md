# SYUCT CSA — 沈阳化工大学网络安全协会官网

沈阳化工大学网络安全协会官方网站，包含协会介绍、成员展示、技术培训、活动公告等模块。

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React 19 + TypeScript + Vite + Tailwind CSS |
| 3D 效果 | React Three Fiber + GSAP |
| 后端 | Hono (Node.js) + tRPC |
| 数据库 | SQLite + Drizzle ORM |
| 认证 | 本地账号密码 + JWT Session |
| 部署 | Docker / 一键脚本 |

## 环境要求

- Node.js >= 18
- npm >= 9

## 快速开始

### 1. 克隆仓库并进入目录

```bash
cd app
```

### 2. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env，填写数据库连接和 APP_SECRET
```

### 3. 安装依赖

```bash
npm install
```

### 4. 同步数据库

```bash
npm run db:push
```

### 5. 填充初始数据

```bash
npx tsx db/seed.ts
```

### 6. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

后台管理地址：http://localhost:3000/admin
默认管理员账号：`admin` / `admin123`

---

## 环境变量说明

复制 `.env.example` 为 `.env` 后，按需填写以下配置：

| 变量名 | 说明 | 必填 |
|--------|------|------|
| `APP_SECRET` | 用于签名 session cookie 的密钥，建议至少 32 位随机字符串 | 是 |
| `DATABASE_URL` | SQLite 连接字符串，格式 `file:./dev.db` | 是 |

---

## 常用命令

```bash
# 开发模式启动
npm run dev

# 类型检查
npm run check

# 构建生产版本
npm run build

# 生产模式启动（需先 build）
npm start

# 代码格式化
npm run format

# 代码检查
npm run lint

# 运行测试
npm run test
```

### 数据库命令

```bash
# 生成迁移文件
npm run db:generate

# 执行迁移
npm run db:migrate

# 直接推送 schema 到数据库（开发常用）
npm run db:push
```

---

## 部署方式

### 方式一：一键脚本部署（推荐）

```bash
./deploy.sh
```

脚本会自动执行：环境检查 → 安装依赖 → 类型检查 → 构建 → 数据库同步 → 种子数据 → 启动服务。

### 方式二：Docker 部署

```bash
# 构建镜像
docker build -t syuct-csa .

# 运行容器
docker run -d -p 3000:3000 --env-file .env syuct-csa
```

### 方式三：手动部署

```bash
npm install
npm run check
npm run build
npm run db:push
npx tsx db/seed.ts
npm start
```

---

## 项目目录结构

```
app/
├── api/                  # 后端 API
│   ├── auth-router.ts    # 认证相关接口（登录/注册/登出）
│   ├── auth-utils.ts     # 密码哈希 + JWT 签名验证
│   ├── event-router.ts   # 活动接口
│   ├── member-router.ts  # 成员接口
│   ├── site-router.ts    # 站点设置接口
│   ├── training-router.ts # 培训接口
│   ├── techstack-router.ts # 技术栈接口
│   ├── queries/          # 数据库查询
│   └── lib/              # 工具库
├── db/
│   ├── schema.ts         # 数据库表定义
│   ├── relations.ts      # 表关系
│   └── seed.ts           # 种子数据（含默认 admin）
├── src/
│   ├── components/       # React 组件
│   │   └── ui/           # 基础 UI 组件
│   ├── pages/            # 页面组件
│   ├── hooks/            # 自定义 Hooks
│   └── lib/              # 工具函数
├── public/               # 静态资源
├── contracts/            # 共享类型与常量
├── drizzle.config.ts     # Drizzle 配置
├── Dockerfile            # Docker 构建配置
├── deploy.sh             # 一键部署脚本
└── .env.example          # 环境变量模板
```

---

## 开发注意事项

1. **首次启动前**必须先创建 `.env` 并配置 `DATABASE_URL`，否则数据库无法连接。
2. **管理员账号**：运行 `npx tsx db/seed.ts` 后会自动创建默认管理员 `admin` / `admin123`，首次登录后请尽快修改密码。
3. **数据库变更**：修改 `db/schema.ts` 后，运行 `npm run db:push` 同步到数据库。
4. **注册新用户**：访问 `/login` 页面，点击「没有账号？立即注册」即可创建新账号。新注册的用户默认 role 为 `user`，如需设为 admin 请直接修改数据库中 users 表的 role 字段。

---

## License

MIT
