# PassMan - Decentralized Password Manager

A blockchain-based password manager that securely stores encrypted passwords on the Ethereum blockchain.

## Features

- **Decentralized Storage**: Passwords are stored on the blockchain, ensuring they're always accessible
- **Client-Side Encryption**: All passwords are encrypted locally before being stored
- **Web3 Integration**: Connect with MetaMask or other Web3 wallets
- **Modern UI**: Built with React and Chakra UI for a clean, responsive interface

## Technology Stack

- **Smart Contracts**: Solidity (deployed via Truffle)
- **Frontend**: React with Chakra UI
- **Blockchain**: Ethereum/Polygon
- **Encryption**: AES encryption using crypto-js
- **Web3**: ethers.js and Web3React

## Project Structure

```
passman/
├── contracts/          # Solidity smart contracts
├── migrations/         # Truffle deployment scripts
├── test/              # Smart contract tests
├── client/            # React frontend application
│   ├── src/
│   ├── public/
│   └── package.json   # Client dependencies
├── truffle.config.js  # Truffle configuration
└── package.json       # Root project configuration
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MetaMask or Web3 wallet
- Truffle suite

### Installation

1. Clone the repository
2. Install dependencies (this will also install client dependencies):
   ```bash
   npm install
   ```

3. Configure your environment variables for blockchain deployment

4. Compile and deploy smart contracts:
   ```bash
   npm run truffle:compile
   npm run truffle:migrate
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## Available Scripts

### Root Level
- `npm run dev` - Install client deps and start development server
- `npm run client:install` - Install client dependencies
- `npm run client:start` - Start React development server
- `npm run client:build` - Build React app for production
- `npm run truffle:compile` - Compile smart contracts
- `npm run truffle:migrate` - Deploy contracts to blockchain
- `npm run truffle:test` - Run smart contract tests
- `npm run ganache` - Start local Ganache blockchain

### Client Level (in client/ directory)
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## How It Works

1. **Connect Wallet**: Users connect their Web3 wallet (MetaMask)
2. **Create Vault**: Set up a new password vault or access an existing one
3. **Store Passwords**: Add encrypted password entries to your vault
4. **Access Anywhere**: Your passwords are stored on the blockchain and accessible from any device

## Security

- All passwords are encrypted client-side before storage
- Only the wallet owner can access their password vault
- Blockchain immutability ensures data integrity

## License

MIT License - see LICENSE file for details