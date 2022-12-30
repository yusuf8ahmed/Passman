const Protector = artifacts.require("./Protector.sol");

/*
  Compile:              truffle compile
  truffle compile --network develop
  Migrate:              truffle migrate
  truffle migrate --network develop
  Test contracts:       truffle test
  Test dapp:            cd client && npm test
  Run dev server:       cd client && npm run start
  Build for production: cd client && npm run build
*/

contract("Protector", accounts => {
  it("...should store insta account", async () => {
    const protectorInstance = await Protector.deployed();

    await protectorInstance.editdb("{'insta':'ppv'}")
    // Get stored value
    const db = await protectorInstance.returnDb.call();

    protectorInstance.on("Update", (db) => {
      console.log(db)
    });

    console.log(db)
    // assert.equal(db.indexOf("insta") > -1, true, "The key wasnt able to be opened");
    // assert.equal(db.indexOf("12345") > -1, true, "The value wasnt able to be opened");
  });
});
