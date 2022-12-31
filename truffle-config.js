const path = require("path");
const HDWalletProvider = require("@truffle/hdwallet-provider");

const pk_keys = [
  "303b4cd8ba29d1d34e0d8346105bc52e9629eeb255e344445628f47e5d45257e",
  "e926bb63a69a8abe43eabea596405d25029ad61d8959ad44a3d8be650b1ad7b5"
]

const pk_keys_polygon = [
  "5abee3bf31bb5b66fff64833a7651b292d4722df63198251ddfba46746ccc5fa"
]

module.exports = {
  // See <http://truffleframework.com/docs/advanced/configuration>
  // to customize your Truffle configuration!
  contracts_build_directory: path.join(__dirname, "client/src/contracts"),
  networks: {
    develop: {
      host: '127.0.0.1', 
      port: 8545, 
      network_id: '1337'
    },
    matic: {
      provider: () => new HDWalletProvider({
        privateKeys: pk_keys_polygon,
        providerOrUrl: "https://polygon-mainnet.g.alchemy.com/v2/AWh14DttW0FOECwT2Z6vS4BP8z_a3LlF",
        numberOfAddresses: 1
      }),
      network_id: 137,
      confirmations: 2,
      timeoutBlocks: 200,
      skipDryRun: true,
      gasPrice: 48100000000
    },
    mumbai: {
      provider: () => new HDWalletProvider({
        privateKeys: pk_keys_polygon,
        providerOrUrl: `https://polygon-mumbai.g.alchemy.com/v2/xuJzIYY0NH_5FFSuKlRTgx_I8Y1HakGT`,
        numberOfAddresses: 1
      }),
      network_id: 80001,
      confirmations: 2,
      timeoutBlocks: 200,
      skipDryRun: true
    },
  }
};
