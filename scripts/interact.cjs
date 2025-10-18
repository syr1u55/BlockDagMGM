const { ethers } = require("hardhat");

async function main() {
  const fs = require("fs");
  const contractAddress = fs.readFileSync("deployed-address.txt", "utf8");
  const lock = await ethers.getContractAt("Lock", contractAddress);

  const unlockTime = await lock.unlockTime();
  const owner = await lock.owner();

  console.log(`Unlock time: ${new Date(unlockTime * 1000)}`);
  console.log(`Owner: ${owner}`);

  // You can also call the withdraw function, but it will fail because the unlock time has not been reached yet.
  // try {
  //   await lock.withdraw();
  // } catch (error) {
  //   console.error("Withdrawal failed:", error.message);
  // }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
