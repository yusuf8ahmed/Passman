// SPDX-License-Identifier: MIT
pragma solidity >=0.4.21 <0.9.0;

contract Protector {

    mapping(address => string) private vault;

    event UpdateDB(string db); 

    function returnDB() public view returns (string memory) {
        return vault[msg.sender];
    }

    function editDB(string memory _db) public {
        vault[msg.sender] =  _db;
        emit UpdateDB(vault[msg.sender]);
    }
}