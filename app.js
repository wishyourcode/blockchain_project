// Contract details
const contractAddress = "0xc3F62A8243f69b71F6488098736D30A7659057EF";
const contractABI = [
  {
    inputs: [],
    stateMutability: "nonpayable",
    type: "constructor",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: "uint256",
        name: "id",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "string",
        name: "location",
        type: "string",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "area",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "address",
        name: "owner",
        type: "address",
      },
    ],
    name: "LandRegistered",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: "uint256",
        name: "id",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "address",
        name: "previousOwner",
        type: "address",
      },
      {
        indexed: false,
        internalType: "address",
        name: "newOwner",
        type: "address",
      },
    ],
    name: "OwnershipTransferred",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: "uint256",
        name: "id",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "price",
        type: "uint256",
      },
    ],
    name: "LandForSale",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: "uint256",
        name: "id",
        type: "uint256",
      },
      {
        indexed: false,
        internalType: "address",
        name: "buyer",
        type: "address",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "price",
        type: "uint256",
      },
    ],
    name: "LandSold",
    type: "event",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "_id",
        type: "uint256",
      },
    ],
    name: "buyLand",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "_id",
        type: "uint256",
      },
    ],
    name: "getLandDetails",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
      {
        internalType: "string",
        name: "",
        type: "string",
      },
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
      {
        internalType: "address",
        name: "",
        type: "address",
      },
      {
        internalType: "bool",
        name: "",
        type: "bool",
      },
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "landCount",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    name: "lands",
    outputs: [
      {
        internalType: "uint256",
        name: "id",
        type: "uint256",
      },
      {
        internalType: "string",
        name: "location",
        type: "string",
      },
      {
        internalType: "uint256",
        name: "area",
        type: "uint256",
      },
      {
        internalType: "address",
        name: "owner",
        type: "address",
      },
      {
        internalType: "bool",
        name: "isForSale",
        type: "bool",
      },
      {
        internalType: "uint256",
        name: "price",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "_id",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "_price",
        type: "uint256",
      },
    ],
    name: "putLandForSale",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "_location",
        type: "string",
      },
      {
        internalType: "uint256",
        name: "_area",
        type: "uint256",
      },
    ],
    name: "registerLand",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "_id",
        type: "uint256",
      },
      {
        internalType: "address",
        name: "_newOwner",
        type: "address",
      },
    ],
    name: "transferOwnership",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
];

let landRegistry;
let accounts = [];
let currentAccount = null;

// Initialize the application
window.addEventListener("load", async () => {
  // Set up the connect wallet button
  document
    .getElementById("connectWallet")
    .addEventListener("click", connectWallet);

  // Check if Web3 is injected
  if (typeof window.ethereum !== "undefined") {
    window.web3 = new Web3(window.ethereum);

    // Listen for account changes
    window.ethereum.on("accountsChanged", (newAccounts) => {
      accounts = newAccounts;
      currentAccount = accounts[0];
      updateAccountInfo();
      loadLands();
    });

    // Try to connect automatically
    await connectWallet();
  } else {
    alert("Please install MetaMask to use this application!");
  }
});

async function connectWallet() {
  try {
    // Request account access
    accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    currentAccount = accounts[0];
    console.log("Connected account:", currentAccount);

    // Update UI
    updateAccountInfo();

    // Initialize contract
    landRegistry = new window.web3.eth.Contract(contractABI, contractAddress);

    // Test contract connection
    try {
      const networkId = await window.web3.eth.net.getId();
      console.log("Current network ID:", networkId);

      // Check if there's any code at the contract address
      const contractCode = await window.web3.eth.getCode(contractAddress);
      console.log("Contract code at address:", contractCode);

      if (contractCode === "0x") {
        console.error("No contract code found at address:", contractAddress);
        alert(
          `No contract found at address ${contractAddress} on network ${networkId}.\n\nTo fix this:\n1. Deploy the LandRegistry.sol contract to Sepolia testnet\n2. Update the contractAddress in app.js with the deployed address\n\nContract deployment steps:\n1. Use Remix IDE or Hardhat\n2. Select Sepolia testnet in MetaMask\n3. Deploy LandRegistry.sol\n4. Copy the deployed contract address\n5. Replace contractAddress in app.js`,
        );
        return;
      }

      // Test if contract exists by calling landCount
      const testLandCount = await landRegistry.methods.landCount().call();
      console.log(
        "Contract connection successful. Current land count:",
        testLandCount,
      );
    } catch (contractError) {
      console.error("Contract connection failed:", contractError);
      alert(
        `Contract connection failed: ${contractError.message}\n\nPlease check:\n1. Contract address is correct\n2. You're on the correct network (Sepolia testnet)\n3. Contract is deployed`,
      );
      return;
    }

    // Load all lands
    await loadLands();

    // Set up event listeners for forms
    setupEventListeners();
  } catch (error) {
    console.error("User denied account access:", error);
    alert("Please connect your wallet to continue");
  }
}

function updateAccountInfo() {
  if (currentAccount) {
    document.getElementById("accountAddress").textContent = currentAccount;
    document.getElementById("connectWallet").textContent = "Connected";
    document.getElementById("connectWallet").classList.remove("btn-primary");
    document.getElementById("connectWallet").classList.add("btn-success");
  }
}

function setupEventListeners() {
  // Register Land
  document
    .getElementById("registerForm")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      const location = document.getElementById("location").value;
      const area = document.getElementById("area").value;

      try {
        // Get current land count before registering
        const currentCount = await landRegistry.methods.landCount().call();
        console.log("Current land count:", currentCount);

        // Estimate gas for the transaction
        const gasEstimate = await landRegistry.methods
          .registerLand(location, area)
          .estimateGas({ from: currentAccount });
        console.log("Estimated gas:", gasEstimate);

        // Register the new land with gas limit
        await landRegistry.methods.registerLand(location, area).send({
          from: currentAccount,
          gas: Math.floor(gasEstimate * 1.2), // Add 20% buffer
        });

        // The new ID will be currentCount + 1
        const newLandId = Number(currentCount) + 1;

        alert(`Land registered successfully! Land ID: ${newLandId}`);
        await loadLands();
      } catch (error) {
        console.error("Error registering land:", error);
        alert("Error registering land: " + error.message);
      }
    });

  // Get Land Details
  document
    .getElementById("detailsForm")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      const landId = document.getElementById("landId").value;

      try {
        const land = await landRegistry.methods.getLandDetails(landId).call();
        const detailsDiv = document.getElementById("landDetails");

        detailsDiv.innerHTML = `
                <div class="card">
                    <div class="card-body">
                        <h5 class="card-title">Land #${land[0]}</h5>
                        <p class="card-text"><strong>Location:</strong> ${land[1]}</p>
                        <p class="card-text"><strong>Area:</strong> ${land[2]} sq ft</p>
                        <p class="card-text"><strong>Owner:</strong> ${land[3]}</p>
                        <p class="card-text"><strong>For Sale:</strong> ${land[4] ? "Yes" : "No"}</p>
                        ${land[4] ? `<p class="card-text"><strong>Price:</strong> ${window.web3.utils.fromWei(land[5], "ether")} ETH</p>` : ""}
                    </div>
                </div>
            `;
      } catch (error) {
        console.error("Error fetching land details:", error);
        alert("Error fetching land details: " + error.message);
      }
    });

  // Transfer Ownership
  document
    .getElementById("transferForm")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      const landId = document.getElementById("transferId").value;
      const newOwner = document.getElementById("newOwner").value;

      try {
        await landRegistry.methods
          .transferOwnership(landId, newOwner)
          .send({ from: currentAccount });
        alert("Ownership transferred successfully!");
        await loadLands();
      } catch (error) {
        console.error("Error transferring ownership:", error);
        alert("Error transferring ownership: " + error.message);
      }
    });

  // Put Land for Sale
  document.getElementById("saleForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const landId = document.getElementById("saleId").value;
    const price = document.getElementById("price").value;
    const priceInWei = window.web3.utils.toWei(price, "ether");

    try {
      await landRegistry.methods
        .putLandForSale(landId, priceInWei)
        .send({ from: currentAccount });
      alert("Land put for sale successfully!");
      await loadLands();
    } catch (error) {
      console.error("Error putting land for sale:", error);
      alert("Error putting land for sale: " + error.message);
    }
  });

  // Buy Land
  document.getElementById("buyForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const landId = document.getElementById("buyId").value;
    const price = document.getElementById("buyPrice").value;
    const priceInWei = window.web3.utils.toWei(price, "ether");

    try {
      await landRegistry.methods
        .buyLand(landId)
        .send({ from: currentAccount, value: priceInWei });
      alert("Land purchased successfully!");
      await loadLands();
    } catch (error) {
      console.error("Error buying land:", error);
      alert("Error buying land: " + error.message);
    }
  });
}

async function loadLands() {
  try {
    const landCount = await landRegistry.methods.landCount().call();
    const landsList = document.getElementById("landsList");
    landsList.innerHTML = "";

    if (landCount == 0) {
      landsList.innerHTML = "<p>No lands registered yet.</p>";
      return;
    }

    for (let i = 1; i <= landCount; i++) {
      const land = await landRegistry.methods.lands(i).call();
      const landCard = document.createElement("div");
      landCard.className = "land-card";

      landCard.innerHTML = `
                <h4>Land #${land.id}</h4>
                <p><strong>Location:</strong> ${land.location}</p>
                <p><strong>Area:</strong> ${land.area} sq ft</p>
                <p><strong>Owner:</strong> ${land.owner}</p>
                <p><strong>For Sale:</strong> ${land.isForSale ? "Yes" : "No"}</p>
                ${land.isForSale ? `<p><strong>Price:</strong> ${window.web3.utils.fromWei(land.price, "ether")} ETH</p>` : ""}
                ${
                  land.owner.toLowerCase() === currentAccount.toLowerCase()
                    ? `<p class="text-success"><strong>You own this land</strong></p>`
                    : ""
                }
                <hr>
            `;

      landsList.appendChild(landCard);
    }
  } catch (error) {
    console.error("Error loading lands:", error);
  }
}
