// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract LandRegistry {
    struct Land {
        uint256 id;
        string location;
        uint256 area;
        address owner;
        bool isForSale;
        uint256 price;
    }
    
    mapping(uint256 => Land) public lands;
    uint256 public landCount;
    
    event LandRegistered(uint256 id, string location, uint256 area, address owner);
    event OwnershipTransferred(uint256 id, address previousOwner, address newOwner);
    event LandForSale(uint256 id, uint256 price);
    event LandSold(uint256 id, address buyer, uint256 price);
    
    constructor() {
        landCount = 0;
    }
    
    function registerLand(string memory _location, uint256 _area) public {
        landCount++;
        lands[landCount] = Land(landCount, _location, _area, msg.sender, false, 0);
        emit LandRegistered(landCount, _location, _area, msg.sender);
    }
    
    function transferOwnership(uint256 _id, address _newOwner) public {
        require(lands[_id].owner == msg.sender, "Only the owner can transfer ownership");
        address previousOwner = lands[_id].owner;
        lands[_id].owner = _newOwner;
        lands[_id].isForSale = false;
        lands[_id].price = 0;
        emit OwnershipTransferred(_id, previousOwner, _newOwner);
    }
    
    function putLandForSale(uint256 _id, uint256 _price) public {
        require(lands[_id].owner == msg.sender, "Only the owner can put land for sale");
        lands[_id].isForSale = true;
        lands[_id].price = _price;
        emit LandForSale(_id, _price);
    }
    
    function buyLand(uint256 _id) public payable {
        require(lands[_id].isForSale, "Land is not for sale");
        require(msg.value >= lands[_id].price, "Insufficient funds");
        
        address payable previousOwner = payable(lands[_id].owner);
        previousOwner.transfer(msg.value);
        
        lands[_id].owner = msg.sender;
        lands[_id].isForSale = false;
        lands[_id].price = 0;
        
        emit LandSold(_id, msg.sender, msg.value);
        emit OwnershipTransferred(_id, previousOwner, msg.sender);
    }
    
    function getLandDetails(uint256 _id) public view returns (
        uint256, string memory, uint256, address, bool, uint256
    ) {
        Land memory land = lands[_id];
        return (
            land.id,
            land.location,
            land.area,
            land.owner,
            land.isForSale,
            land.price
        );
    }
}