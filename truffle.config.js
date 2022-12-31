require("dotenv").config();
const HDWalletProvider = require("@truffle/hdwallet-provider");

const privateKeys = [
  process.env.PRIVATE_KEY_ONE,
  process.env.PRIVATE_KEY_TWO,
];

module.exports = {
  networks: {
    polygon: {
      provider: () =>
        new HDWalletProvider({
          privateKeys,
          providerOrUrl: process.env.POLYGON_RPC,
        }),
      network_id: 137,       // Polygon mainnet
      confirmations: 2,
      timeoutBlocks: 200,
      skipDryRun: true,
    },
  },

  compilers: {
    solc: {
      version: "0.8.20",     // or your version
    },
  },
};