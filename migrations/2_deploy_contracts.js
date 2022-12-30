var Protector = artifacts.require("./Protector.sol");

module.exports = function(deployer) {
  deployer.deploy(Protector);
};
