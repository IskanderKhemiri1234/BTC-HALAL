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
    const before = await token.balanceOf(alice.address);
    await token.connect(deployer).transfer(alice.address, amount);
    expect(await token.balanceOf(alice.address)).to.equal(before + amount);
  });

  it("supports allowance and transferFrom", async function () {
    const { token, deployer, alice, bob } = await deployToken();
    const amount = ethers.parseUnits("10", 18);
    await token.connect(deployer).approve(alice.address, amount);
    expect(await token.allowance(deployer.address, alice.address)).to.equal(amount);
    const before = await token.balanceOf(bob.address);
    await token.connect(alice).transferFrom(deployer.address, bob.address, amount);
    expect(await token.balanceOf(bob.address)).to.equal(before + amount);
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

  it("fuzzes deterministic transfers while preserving supply and balance conservation", async function () {
    const signers = await ethers.getSigners();
    const wallets = signers.slice(0, 5);
    const { token, deployer } = await deployToken();
    const seedAmount = ethers.parseUnits("10000000", 18);

    for (const recipient of wallets.slice(1)) {
      await token.connect(deployer).transfer(recipient.address, seedAmount);
    }

    // Deterministic pseudo-random sequence: reproducible across CI runs.
    let seed = 0x5eed1234;
    const next = (max) => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed % max;
    };

    for (let i = 0; i < 100; i++) {
      const fromIndex = next(wallets.length);
      let toIndex = next(wallets.length - 1);
      if (toIndex >= fromIndex) toIndex += 1;

      const from = wallets[fromIndex];
      const to = wallets[toIndex];
      const balance = await token.balanceOf(from.address);
      const amount = balance === 0n ? 0n : BigInt(next(1000000)) * balance / 1000000n;

      await token.connect(from).transfer(to.address, amount);

      const balances = await Promise.all(wallets.map(w => token.balanceOf(w.address)));
      const sum = balances.reduce((acc, value) => acc + value, 0n);
      expect(sum).to.equal(EXPECTED_SUPPLY);
      expect(await token.totalSupply()).to.equal(EXPECTED_SUPPLY);
    }
  });

  it("rejects transfers to the zero address and transfers exceeding balance", async function () {
    const { token, deployer, alice } = await deployToken();
    let zeroAddressReverted = false;
    try { await token.transfer(ethers.ZeroAddress, 1n); } catch (_) { zeroAddressReverted = true; }
    expect(zeroAddressReverted).to.equal(true);

    let insufficientBalanceReverted = false;
    try { await token.connect(alice).transfer(deployer.address, 1n); } catch (_) { insufficientBalanceReverted = true; }
    expect(insufficientBalanceReverted).to.equal(true);
  });
});
