const hre = require("hardhat");
const fs = require("node:fs");
const path = require("node:path");
require("dotenv").config();

const REQUIRED_CONFIRMATION = "BTC_HALAL_BSC_MAINNET_CHAIN_56";

async function main() {
  const network = await hre.ethers.provider.getNetwork();
  const chainId = Number(network.chainId);

  if (chainId !== 56) {
    throw new Error(`Refusing deployment: expected BNB Smart Chain Mainnet chainId 56, got ${chainId}`);
  }
  if (process.env.ALLOW_MAINNET_DEPLOY !== "true") {
    throw new Error("Refusing mainnet deployment: ALLOW_MAINNET_DEPLOY must be explicitly set to true.");
  }
  if (process.env.MAINNET_DEPLOYMENT_CONFIRMATION !== REQUIRED_CONFIRMATION) {
    throw new Error(`Refusing mainnet deployment: set MAINNET_DEPLOYMENT_CONFIRMATION=${REQUIRED_CONFIRMATION} only after the final release approval.`);
  }
  if (!process.env.BSC_MAINNET_RPC_URL || !process.env.MAINNET_PRIVATE_KEY) {
    throw new Error("Missing mainnet RPC or deployer key. Set them locally; never put secrets in source control or chat.");
  }

  const [deployer] = await hre.ethers.getSigners();
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Network: BNB Smart Chain Mainnet (56)");
  console.log("Deployer:", deployer.address);
  console.log("Deployer BNB balance:", hre.ethers.formatEther(balance));
  console.log("Supply to be minted to deployer: 100000000 BTC_HALAL");
  console.log("WARNING: this is an irreversible public mainnet deployment.");

  const Token = await hre.ethers.getContractFactory("BTC_HALAL");
  const token = await Token.deploy();
  const deploymentTx = token.deploymentTransaction();
  await token.waitForDeployment();

  const address = await token.getAddress();
  const receipt = await deploymentTx.wait();
  if (!receipt || receipt.status !== 1) {
    throw new Error("Deployment transaction was not confirmed successfully.");
  }
  const totalSupply = await token.totalSupply();
  const deployerBalance = await token.balanceOf(deployer.address);

  if (totalSupply !== hre.ethers.parseUnits("100000000", 18)) {
    throw new Error("Post-deployment invariant failed: totalSupply does not equal 100,000,000 tokens.");
  }
  if (deployerBalance !== totalSupply) {
    throw new Error("Post-deployment invariant failed: deployer does not hold the full initial supply.");
  }

  const record = {
    project: "BTC_HALAL",
    network: "BNB Smart Chain Mainnet",
    chainId,
    contractAddress: address,
    deployer: deployer.address,
    transactionHash: deploymentTx.hash,
    blockNumber: receipt.blockNumber,
    compiler: "0.8.24",
    decimals: 18,
    totalSupply: hre.ethers.formatUnits(totalSupply, 18),
    deployerInitialBalance: hre.ethers.formatUnits(deployerBalance, 18),
    sourceVerification: "PENDING — verify independently on BscScan",
    createdAt: new Date().toISOString()
  };

  const dir = path.join(process.cwd(), "deployments");
  fs.mkdirSync(dir, { recursive: true });
  const output = path.join(dir, `bsc-mainnet-56-${deploymentTx.hash}.json`);
  fs.writeFileSync(output, JSON.stringify(record, null, 2) + "\n", { flag: "wx" });

  console.log("Deployment record:", output);
  console.log(JSON.stringify(record, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
