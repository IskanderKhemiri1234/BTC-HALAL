require("@nomicfoundation/hardhat-ethers");
require("@nomicfoundation/hardhat-chai-matchers");
require("dotenv").config();

const testnetUrl = process.env.BSC_TESTNET_RPC_URL;
const testnetKey = process.env.TESTNET_PRIVATE_KEY;

module.exports = {
  solidity: {
    version: "0.8.24",
    settings: { optimizer: { enabled: true, runs: 200 } }
  },
  networks: {
    hardhat: { chainId: 31337 },
    ...(testnetUrl && testnetKey ? {
      bscTestnet: { url: testnetUrl, chainId: 97, accounts: [testnetKey] }
    } : {})
  }
};
