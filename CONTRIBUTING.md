# Contributing to Backend Boilerplate

We appreciate your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others succeed

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Create a feature branch
4. Make your changes
5. Submit a pull request

## Development Setup

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Run migrations
npm run db:migrate

# Start development server
npm run dev
```

## Commit Guidelines

Use clear, descriptive commit messages:

```bash
git commit -m "feat: add user profile endpoint"
git commit -m "fix: resolve JWT token validation issue"
git commit -m "docs: update README setup instructions"
git commit -m "refactor: simplify error handling middleware"
```

### Commit Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **refactor**: Code refactoring
- **test**: Test additions/updates
- **chore**: Build, dependencies, tooling
- **style**: Code style (formatting, missing semicolons, etc.)

## Code Style

This project uses ESLint and Prettier for code quality:

```bash
# Check for linting issues
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

## Testing

Before submitting a PR, ensure:
- Code follows ESLint rules
- Code is formatted with Prettier
- All changes are well-commented
- Documentation is updated if needed

## Pull Request Process

1. Update relevant documentation (README, comments, etc.)
2. Follow the commit guidelines above
3. Ensure no unnecessary dependencies are added
4. Request review from maintainers
5. Address feedback promptly

## Adding New Features

### Adding a New Route

1. Create controller in `src/controllers/`
2. Create route file in `src/routes/`
3. Add route import in `src/routes/index.js`
4. Add Swagger documentation
5. Update README if necessary

### Adding a New Model

1. Create model file in `src/models/`
2. Add associations in `src/models/index.js`
3. Create migration: `npx sequelize migration:create --name your-migration`
4. Run migration: `npm run db:migrate`

### Adding Dependencies

Only add dependencies if:
- They solve a real problem
- No internal solution exists
- They're well-maintained
- They're production-ready

Discuss major dependency additions in an issue first.

## Reporting Issues

When reporting bugs, include:
- Description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment (Node version, OS, etc.)
- Error messages/logs

## Questions?

Open an issue with the question label or contact the maintainers.

Thank you for contributing! 🎉
