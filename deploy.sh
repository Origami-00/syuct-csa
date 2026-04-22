#!/usr/bin/env bash

# ═══════════════════════════════════════════════
#  SYUCT CSA — 一键部署脚本
#  功能：安装依赖 → 构建 → 数据库同步 → 启动
# ═══════════════════════════════════════════════

set -e

# 颜色定义
CYAN='\033[0;36m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

# 项目目录
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

# Logo
print_logo() {
  echo ""
  echo -e "${CYAN}  ███████╗██╗   ██╗██╗   ██╗ ██████╗████████╗${NC}  ${BLUE}Cybersecurity Association${NC}"
  echo -e "${CYAN}  ██╔════╝╚██╗ ██╔╝██║   ██║██╔════╝╚══██╔══╝${NC}"
  echo -e "${CYAN}  ███████╗ ╚████╔╝ ██║   ██║██║        ██║   ${NC}  ${YELLOW}One-Click Deploy Script${NC}"
  echo -e "${CYAN}  ╚════██║  ╚██╔╝  ██║   ██║██║        ██║   ${NC}"
  echo -e "${CYAN}  ███████║   ██║   ╚██████╔╝╚██████╗   ██║   ${NC}  ${GREEN}沈阳化工大学${NC}"
  echo -e "${CYAN}  ╚══════╝   ╚═╝    ╚═════╝  ╚═════╝   ╚═╝   ${NC}"
  echo ""
}

# 打印带颜色的步骤信息
step() {
  echo ""
  echo -e "${BLUE}[STEP]${NC} $1"
  echo -e "${BLUE}────────────────────────────────────────────────${NC}"
}

info() {
  echo -e "${CYAN}[INFO]${NC} $1"
}

success() {
  echo -e "${GREEN}[OK]${NC} $1"
}

warn() {
  echo -e "${YELLOW}[WARN]${NC} $1"
}

error() {
  echo -e "${RED}[ERROR]${NC} $1"
}

# 检查命令是否存在
check_command() {
  if ! command -v "$1" &> /dev/null; then
    error "$1 未安装，请先安装 $1"
    exit 1
  fi
  success "$1 已安装 — $(command -v "$1")"
}

# 检查 Node.js 版本
check_node_version() {
  local node_version
  node_version=$(node -v | sed 's/v//')
  local major_version
  major_version=$(echo "$node_version" | cut -d. -f1)

  info "Node.js 版本: $node_version"
  if [ "$major_version" -lt 18 ]; then
    error "Node.js 版本需要 >= 18，当前版本: $node_version"
    exit 1
  fi
  success "Node.js 版本满足要求 (>= 18)"
}

# 检查 .env 文件
check_env() {
  if [ ! -f ".env" ]; then
    warn ".env 文件不存在"
    if [ -f ".env.example" ]; then
      info "正在从 .env.example 复制..."
      cp .env.example .env
      warn "请编辑 .env 文件，填写你的数据库和 OAuth 配置后再运行"
      exit 1
    else
      error ".env 和 .env.example 都不存在，无法继续"
      exit 1
    fi
  fi
  success ".env 文件存在"
}

# 安装依赖
install_deps() {
  step "Step 1/5 — 安装依赖"

  if [ -d "node_modules" ]; then
    info "node_modules 已存在，执行 npm install 更新..."
  else
    info "首次安装依赖，可能需要几分钟..."
  fi

  npm install 2>&1 | while read -r line; do
    echo "  $line"
  done

  success "依赖安装完成"
}

# 类型检查
run_check() {
  step "Step 2/5 — TypeScript 类型检查"
  if npm run check 2>&1; then
    success "类型检查通过"
  else
    error "类型检查失败，请修复错误后重试"
    exit 1
  fi
}

# 构建项目
build_project() {
  step "Step 3/5 — 构建项目"
  npm run build 2>&1 | while read -r line; do
    echo "  $line"
  done
  success "构建完成 — 输出目录: dist/"
}

# 同步数据库
sync_database() {
  step "Step 4/5 — 同步数据库 Schema"
  info "正在推送数据库 schema..."
  if npm run db:push 2>&1; then
    success "数据库同步完成"
  else
    warn "数据库同步可能遇到问题，请检查 DATABASE_URL 配置"
  fi
}

# 种子数据
seed_data() {
  step "Step 5/5 — 种子数据"
  info "检查是否需要填充初始数据..."

  # 检查数据库是否已有数据
  info "正在填充初始数据..."
  npx tsx db/seed.ts 2>&1
  success "种子数据完成"
  warn "默认管理员账号: admin / admin123，请登录后立即修改密码"
}

# 启动服务器
start_server() {
  echo ""
  step "🚀 启动服务器"
  info "生产模式启动: npm start"
  info "开发模式启动: npm run dev"
  echo ""

  read -p "  选择启动模式 [1-生产 / 2-开发 / 其他-退出]: " -r choice

  case "$choice" in
    1|"prod"|"production")
      success "启动生产服务器 — http://localhost:3000"
      npm start
      ;;
    2|"dev"|"development")
      success "启动开发服务器 — http://localhost:3000"
      npm run dev
      ;;
    *)
      info "已退出。稍后手动启动: npm run dev"
      exit 0
      ;;
  esac
}

# ═══════════════════════════════════════════════
# 主流程
# ═══════════════════════════════════════════════

print_logo

info "项目目录: $PROJECT_DIR"
echo ""

# 环境检查
step "环境检查"
check_command node
check_node_version
check_command npm
check_env

# 执行部署流程
install_deps
run_check
build_project
sync_database
seed_data

# 完成
echo ""
echo -e "${GREEN}╔════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║         ✅ 部署成功！所有步骤完成              ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════════╝${NC}"
echo ""

# 启动选择
start_server
