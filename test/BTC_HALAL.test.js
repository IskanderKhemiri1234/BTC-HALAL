const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("BTC_HALAL", function () {
  const EXPECTED_SUPPLY = ethers.parseUnits("100000000", 18);

  async function deployToken() {
    const [deployer, alice, bob] = await ethers.getSigners();
    const Token = await ethers.getContractFactory("BTC_HALAL");
    const token = await Token.deploy();
    await token.waitForDeployment();
    return { token, deployer, alice, bob };
  }

  it("sets the approved name and symbol", async function () {
    const { token } = await deployToken();
    expect(await token.name()).to.equal("BTC_HALAL");
    expect(await token.symbol()).to.equal("BTC_HALAL");
  });

  it("uses 18 decimals", async function () {
    const { token } = await deployToken();
    expect(await token.decimals()).to.equal(18n);
  });

  it("mints exactly 100 million tokens once at deployment", async function () {
    const { token, deployer } = await deployToken();
    expect(await token.totalSupply()).to.equal(EXPECTED_SUPPLY);
    expect(await token.balanceOf(deployer.address)).to.equal(EXPECTED_SUPPLY);
  });

  it("transfers tokens using the standard ERC-20 interface", async function () {
    const { token, deployer, alice } = await deployToken();
    const amount = ethers.parseUnits("125", 18);
    await expect(token.connect(deployer).transfer(alice.address, amount))
      .to.changeTokenBalance(token, alice, amount);
  });

  it("supports allowance and transferFrom", async function () {
    const { token, deployer, alice, bob } = await deployToken();
    const amount = ethers.parseUnits("10", 18);
    await token.connect(deployer).approve(alice.address, amount);
    expect(await token.allowance(deployer.address, alice.address)).to.equal(amount);
    await expect(token.connect(alice).transferFrom(deployer.address, bob.address, amount))
      .to.changeTokenBalance(token, bob, amount);
    expect(await token.allowance(deployer.address, alice.address)).to.equal(0n);
  });

  it("does not expose privileged mint, pause, or owner methods", async function () {
    const { token } = await deployToken();
    expect(token.mint).to.equal(undefined);
    expect(token.pause).to.equal(undefined);
    expect(token.owner).to.equal(undefined);
  });

  it("does not change total supply after ordinary transfers", async function () {
    const { token, alice } = await deployToken();
    await token.transfer(alice.address, ethers.parseUnits("1", 18));
    expect(await token.totalSupply()).to.equal(EXPECTED_SUPPLY);
  });
});
