# TempoPay Demo

<div align="center">

![Tempo](https://img.shields.io/badge/Tempo-000000?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJDMTMuMSAyIDE0IDIuOSAxNCA0VjIwQzE0IDIxLjEgMTMuMSAyMiAxMiAyMkg0QzIuOSAyMiAyIDIxLjEgMiAyMFY0QzIgMi45IDIuOSAyIDQgMkgxMkMxMy4xIDIgMTQgMi45IDE0IDRaIiBmaWxsPSIjZmZmZmZmIi8+Cjwvc3ZnPg==)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Viem](https://img.shields.io/badge/Viem-000000?style=for-the-badge&logo=ethereum&logoColor=white)
![Wagmi](https://img.shields.io/badge/Wagmi-000000?style=for-the-badge&logo=ethereum&logoColor=white)
![Reown](https://img.shields.io/badge/Reown-000000?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJDMTMuMSAyIDE0IDIuOSAxNCA0VjIwQzE0IDIxLjEgMTMuMSAyMiAxMiAyMkg0QzIuOSAyMiAyIDIxLjEgMiAyMFY0QzIgMi45IDIuOSAyIDQgMkgxMkMxMy4xIDIgMTQgMi45IDE0IDRaIiBmaWxsPSIjZmZmZmZmIi8+Cjwvc3ZnPg==)

**A collaborative reference implementation for Tempo blockchain stablecoin payments**

[Live Demo](https://tempopay-demo.vercel.app) • [Documentation](https://docs.tempo.xyz) • [Contribute](https://github.com/tempoxyz/tempopay-demo/blob/main/CONTRIBUTING.md) • [Discord](https://discord.gg/tempo)

</div>

---

## Overview

TempoPay Demo is the official reference implementation showcasing Tempo blockchain's stablecoin payment capabilities. This collaborative project demonstrates best practices for integrating with Tempo's innovative payment infrastructure, serving as a starting point for developers building on Tempo.

## Quick Start

```bash
git clone https://github.com/tempoxyz/tempopay-demo.git
cd tempopay-demo
npm install
npm run dev
```

Visit `http://localhost:8080` to explore the demo.

## Key Features

- 🔐 **Passkey Authentication** - Domain-bound accounts with WebAuthn
- 💰 **Multi-Stablecoin Payments** - Send/receive in AlphaUSD, BetaUSD, ThetaUSD
- 💳 **Flexible Fee System** - Pay fees in any stablecoin
- 🎯 **Fee Sponsorship** - Gasless transactions for better UX
- 📱 **Wallet Integration** - MetaMask and EVM-compatible wallets
- 🔄 **Real-time Balances** - Live balance updates and transaction history

## Architecture

Built with modern web technologies:

- **Frontend**: React 19, TypeScript, Vite
- **Blockchain**: Tempo SDK (@tempo.ts), Wagmi, Viem
- **UI**: shadcn/ui, Tailwind CSS
- **Wallets**: Reown AppKit

## Contributing

We welcome contributions! This is a collaborative project designed to help developers learn and build on Tempo.

### Ways to Contribute

- 🐛 **Bug Reports** - Found an issue? [Open an issue](https://github.com/tempoxyz/tempopay-demo/issues)
- 💡 **Feature Requests** - Have an idea? [Start a discussion](https://github.com/tempoxyz/tempopay-demo/discussions)
- 🛠️ **Code Contributions** - See our [Contributing Guide](https://github.com/tempoxyz/tempopay-demo/blob/main/CONTRIBUTING.md)
- 📖 **Documentation** - Help improve docs and examples
- 🧪 **Testing** - Add test coverage

### Development Setup

```bash
# Fork and clone
git clone https://github.com/your-username/tempopay-demo.git
cd tempopay-demo

# Install dependencies
npm install

# Start development
npm run dev

# Run tests
npm test
```

## Documentation

- **[Tempo Docs](https://docs.tempo.xyz)** - Complete blockchain documentation
- **[SDK Reference](https://tempoxyz.github.io/tempo-ts/)** - API documentation
- **[Integration Guides](https://docs.tempo.xyz/guide)** - Step-by-step tutorials
- **[Community](https://discord.gg/tempo)** - Get help and connect

## Project Structure

```
src/
├── components/       # Reusable UI components
├── pages/           # Application routes
├── hooks/           # Custom React hooks
├── lib/             # Configuration & utilities
└── types/           # TypeScript definitions
```

## License

MIT License - see [LICENSE](LICENSE) for details.

---

<div align="center">

**Built with ❤️ by the Tempo community**

[![GitHub stars](https://img.shields.io/github/stars/tempoxyz/tempopay-demo?style=social)](https://github.com/tempoxyz/tempopay-demo)
[![Discord](https://img.shields.io/discord/1234567890?label=Discord&logo=discord)](https://discord.gg/tempo)

</div>
