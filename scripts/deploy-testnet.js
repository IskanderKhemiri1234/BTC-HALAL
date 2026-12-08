const hre = require("hardhat");
require("dotenv").config();

async function main() {
  const network = await hre.ethers.provider.getNetwork();
  const chainId = Number(network.chainId);

  if (chainId !== 97) {
    throw new Error(`Refusing deployment: expected BNB Smart Chain Testnet chainId 97, got ${chainId}`);
  }
  if (process.env.ALLOW_TESTNET_DEPLOY !== "true") {
    throw new Error("Refusing deployment: set ALLOW_TESTNET_DEPLOY=true only after reviewing the testnet checklist.");
  }
  if (!process.env.TESTNET_PRIVATE_KEY || !process.env.BSC_TESTNET_RPC_URL) {
    throw new Error("Missing testnet-only environment variables. See .env.example.");
  }

  const [deployer] = await hre.ethers.getSigners();
  console.log("Testnet deployer:", deployer.address);

  const Token = await hre.ethers.getContractFactory("BTC_HALAL");
  const token = await Token.deploy();
  await token.waitForDeployment();

  console.log("BTC_HALAL testnet contract:", await token.getAddress());
  console.log("Total supply:", hre.ethers.formatUnits(await token.totalSupply(), 18));
  console.log("Network chain ID:", chainId);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
