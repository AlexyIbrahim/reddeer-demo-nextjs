# RedDeer Website - Makefile
# Static informative website for RedDeer tech company

.PHONY: help dev build start lint clean install export preview type-check format health

ifeq ($(OS),Windows_NT)
    DETECTED_OS := Windows
    NPM_CMD = "C:\Program Files\nodejs\npm.cmd"
    GREEN := 
    YELLOW := 
    RED := 
    NC := 
    BOLD := 
else
    UNAME_S := $(shell uname -s)
    ifeq ($(UNAME_S),Darwin)
        DETECTED_OS := macOS
        NPM_CMD = source /opt/homebrew/opt/nvm/nvm.sh && npm
    else
        DETECTED_OS := Linux
        NPM_CMD = ([ -s "$$HOME/.nvm/nvm.sh" ] && source $$HOME/.nvm/nvm.sh || true) && npm
    endif
    GREEN := \033[0;32m
    YELLOW := \033[1;33m
    RED := \033[0;31m
    NC := \033[0m
    BOLD := \033[1m
endif

help: ## Show this help message
ifeq ($(OS),Windows_NT)
	@echo "RedDeer Website - Available Commands"
	@echo "Detected OS: Windows"
	@echo ""
	@echo "Development:"
	@echo "  dev             Start development server (port 3002)"
	@echo "  build           Build for production"
	@echo "  export          Build and export static site"
	@echo "  start           Start production server"
	@echo "  install         Install dependencies"
	@echo ""
	@echo "Code Quality:"
	@echo "  lint            Run ESLint"
	@echo "  lint-fix        Run ESLint with auto-fix"
	@echo "  type-check      Run TypeScript type checking"
	@echo "  format          Format code with Prettier"
	@echo ""
	@echo "Utilities:"
	@echo "  clean           Clean build artifacts"
	@echo "  health          Check project health"
else
	@echo "$(BOLD)RedDeer Website - Available Commands$(NC)"
	@echo "🦌 Detected OS: $(shell uname -s)"
	@echo ""
	@echo "$(BOLD)Development:$(NC)"
	@echo "  $(GREEN)dev$(NC)             Start development server (port 3002)"
	@echo "  $(GREEN)build$(NC)           Build for production"
	@echo "  $(GREEN)export$(NC)          Build and export static site"
	@echo "  $(GREEN)start$(NC)           Start production server"
	@echo "  $(GREEN)install$(NC)         Install dependencies"
	@echo ""
	@echo "$(BOLD)Code Quality:$(NC)"
	@echo "  $(GREEN)lint$(NC)            Run ESLint"
	@echo "  $(GREEN)lint-fix$(NC)        Run ESLint with auto-fix"
	@echo "  $(GREEN)type-check$(NC)      Run TypeScript type checking"
	@echo "  $(GREEN)format$(NC)          Format code with Prettier"
	@echo ""
	@echo "$(BOLD)Utilities:$(NC)"
	@echo "  $(GREEN)clean$(NC)           Clean build artifacts"
	@echo "  $(GREEN)health$(NC)          Check project health"
endif

install: ## Install dependencies
ifeq ($(OS),Windows_NT)
	@echo "Installing dependencies..."
	@set "PATH=C:\Program Files\nodejs;%PATH%" && $(NPM_CMD) install
	@echo "Dependencies installed successfully!"
else
	@echo "$(YELLOW)📦 Installing dependencies...$(NC)"
	$(NPM_CMD) install
	@echo "$(GREEN)✅ Dependencies installed successfully!$(NC)"
endif

dev: ## Start development server (port 3002)
ifeq ($(OS),Windows_NT)
	@echo "Starting RedDeer website..."
	@echo "Website: http://localhost:3002"
	@set "PATH=C:\Program Files\nodejs;%PATH%" && $(NPM_CMD) run dev
else
	@echo "$(YELLOW)🦌 Starting RedDeer website...$(NC)"
	@echo "$(BOLD)🌐 Website: http://localhost:3002$(NC)"
	$(NPM_CMD) run dev
endif

build: ## Build for production
ifeq ($(OS),Windows_NT)
	@echo "Building RedDeer website..."
	@set "PATH=C:\Program Files\nodejs;%PATH%" && $(NPM_CMD) run build
	@echo "Build completed successfully!"
else
	@echo "$(YELLOW)🏗️  Building RedDeer website...$(NC)"
	$(NPM_CMD) run build
	@echo "$(GREEN)✅ Build completed successfully!$(NC)"
endif

export: ## Build and export static site
ifeq ($(OS),Windows_NT)
	@echo "Building and exporting static site..."
	@set "PATH=C:\Program Files\nodejs;%PATH%" && $(NPM_CMD) run build
	@echo "Static site exported to 'out' directory!"
else
	@echo "$(YELLOW)📦 Building and exporting static site...$(NC)"
	$(NPM_CMD) run build
	@echo "$(GREEN)✅ Static site exported to 'out' directory!$(NC)"
endif

start: ## Start production server
ifeq ($(OS),Windows_NT)
	@echo "Starting production server..."
	@set "PATH=C:\Program Files\nodejs;%PATH%" && $(NPM_CMD) run start
else
	@echo "$(YELLOW)🚀 Starting production server...$(NC)"
	$(NPM_CMD) run start
endif

lint: ## Run ESLint
	@echo "$(YELLOW)🔍 Running ESLint...$(NC)"
	$(NPM_CMD) run lint

lint-fix: ## Run ESLint with auto-fix
	@echo "$(YELLOW)🔧 Running ESLint with auto-fix...$(NC)"
	$(NPM_CMD) run lint -- --fix

type-check: ## Run TypeScript type checking
	@echo "$(YELLOW)📝 Running TypeScript type checking...$(NC)"
	$(NPM_CMD) run type-check

clean: ## Clean build artifacts
	@echo "$(YELLOW)🧹 Cleaning build artifacts...$(NC)"
	rm -rf .next
	rm -rf out
	rm -rf node_modules
	rm -rf .turbo
	@echo "$(GREEN)✅ Clean completed!$(NC)"

health: ## Check project health
	@echo "$(BOLD)🏥 RedDeer Website Health Check$(NC)"
	@echo ""
	@echo "$(YELLOW)📋 Project Information:$(NC)"
	@node -e "const pkg = require('./package.json'); console.log('  Name:', pkg.name); console.log('  Version:', pkg.version); console.log('  Next.js:', pkg.dependencies.next);"
	@echo ""
	@echo "$(YELLOW)🌐 Development URL:$(NC)"
	@echo "  🦌 Website: http://localhost:3002"
	@echo ""
	@echo "$(YELLOW)📧 Contact Information:$(NC)"
	@echo "  Email:  admin@reddeer.ai"
	@echo "  Phone:  +96176355466"
	@echo ""

quick-start: install dev ## Quick setup and start development

reset: clean install ## Reset project (clean + install)
