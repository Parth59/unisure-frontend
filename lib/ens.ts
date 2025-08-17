import { ethers } from "ethers"

export class ENSService {
  private provider: ethers.BrowserProvider | null = null
  private baseProvider: ethers.JsonRpcProvider | null = null
  
  // BaseNames contract address on Base Mainnet
  // To enable BaseNames, replace this with the actual contract address
  // You can find BaseNames contracts on Base network by searching for "BaseNames" or "BNS" contracts
  // Example: "0x1234567890123456789012345678901234567890"
  private readonly BASENAMES_CONTRACT = "0x0000000000000000000000000000000000000000"

  // BaseNames contract ABI (simplified for name resolution)
  private readonly BASENAMES_ABI = [
    "function nameOf(address owner) view returns (string)",
    "function ownerOf(string name) view returns (address)"
  ]

  private async getProvider(): Promise<ethers.BrowserProvider> {
    if (!this.provider) {
      if (typeof window === "undefined" || !window.ethereum) {
        throw new Error("MetaMask is not installed")
      }
      this.provider = new ethers.BrowserProvider(window.ethereum)
    }
    return this.provider
  }

  private async getBaseProvider(): Promise<ethers.JsonRpcProvider> {
    if (!this.baseProvider) {
      // Base Mainnet RPC URL - you can also use public RPC endpoints
      this.baseProvider = new ethers.JsonRpcProvider("https://mainnet.base.org")
    }
    return this.baseProvider
  }

  // Get the appropriate provider based on chainId
  private async getProviderForChain(chainId?: number): Promise<ethers.Provider> {
    console.log("Getting provider for chainId:", chainId)
    
    if (chainId === 8453) {
      // Base Mainnet - Note: Base doesn't have ENS, so we'll use Ethereum mainnet for ENS resolution
      console.log("Using Base network, but ENS resolution will use Ethereum mainnet")
      return await this.getProvider()
    } else if (chainId === 1) {
      // Ethereum Mainnet
      console.log("Using Ethereum mainnet provider")
      return await this.getProvider()
    } else if (chainId === 11155111) {
      // Sepolia Testnet
      console.log("Using Sepolia testnet provider")
      return await this.getProvider()
    } else {
      // Default to connected wallet provider
      console.log("Using default wallet provider")
      return await this.getProvider()
    }
  }

  async resolveENSName(address: string, chainId?: number): Promise<string> {
    try {
      console.log("Resolving name for address:", address, "on chainId:", chainId)
      
      // If on Base network, try BaseNames first
      if (chainId === 8453) {
        console.log("On Base network, attempting BaseNames resolution...")
        const baseName = await this.resolveBaseName(address)
        if (baseName) {
          console.log("BaseName found:", baseName)
          return baseName
        }
        console.log("No BaseName found")
      }
      
      // Try ENS resolution (works on Ethereum mainnet and as fallback)
      const provider = await this.getProviderForChain(chainId)
      console.log("Attempting ENS resolution...")
      const ensName = await provider.lookupAddress(address)
      console.log("ENS resolution result:", ensName)
      
      if (ensName) {
        console.log("ENS name found:", ensName)
        return ensName
      }
      
      console.log("No name found, returning formatted address")
      return this.formatAddress(address)
    } catch (error) {
      console.error("Failed to resolve name:", error)
      return this.formatAddress(address)
    }
  }

  private async resolveBaseName(address: string): Promise<string | null> {
    try {
      console.log("Resolving BaseName for address:", address)
      
      // Check if we have a valid contract address
      if (this.BASENAMES_CONTRACT === "0x0000000000000000000000000000000000000000") {
        console.log("BaseNames contract address not configured, skipping BaseName resolution")
        return null
      }
      
      // Validate the contract address format
      if (!ethers.isAddress(this.BASENAMES_CONTRACT)) {
        console.error("Invalid BaseNames contract address:", this.BASENAMES_CONTRACT)
        return null
      }
      
      const baseProvider = await this.getBaseProvider()
      
      // Create contract instance
      const contract = new ethers.Contract(
        this.BASENAMES_CONTRACT,
        this.BASENAMES_ABI,
        baseProvider
      )
      
      // Try to get the name for this address
      const name = await contract.nameOf(address)
      console.log("BaseName contract response:", name)
      
      // Check if name is valid (not empty string)
      if (name && name !== "" && name !== "0x") {
        return name
      }
      
      return null
    } catch (error) {
      console.error("Failed to resolve BaseName:", error)
      return null
    }
  }

  async resolveAddress(ensName: string, chainId?: number): Promise<string | null> {
    try {
      const provider = await this.getProviderForChain(chainId)
      
      const address = await provider.resolveName(ensName)
      return address
    } catch (error) {
      console.error("Failed to resolve ENS address:", error)
      return null
    }
  }

  private formatAddress(address: string): string {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  // Check if a string is a valid ENS name
  isENSName(name: string): boolean {
    return name.endsWith('.eth') || name.includes('.')
  }

  // Check if a string is a BaseName (not ending in .eth)
  isBaseName(name: string): boolean {
    return Boolean(name && !name.endsWith('.eth') && name !== "" && name !== "0x")
  }

  // Check if a string is a valid Ethereum address
  isAddress(address: string): boolean {
    return /^0x[a-fA-F0-9]{40}$/.test(address)
  }

  // Get network name from chainId
  getNetworkName(chainId?: number): string {
    switch (chainId) {
      case 1:
        return "Ethereum Mainnet"
      case 8453:
        return "Base Mainnet"
      case 11155111:
        return "Sepolia Testnet"
      default:
        return "Unknown Network"
    }
  }

  // Check if the current network supports ENS
  isNetworkENSEnabled(chainId?: number): boolean {
    return chainId === 1 || chainId === 8453 || chainId === 11155111
  }

  // Check if BaseNames are configured and enabled
  isBaseNamesEnabled(): boolean {
    return this.BASENAMES_CONTRACT !== "0x0000000000000000000000000000000000000000" && 
           ethers.isAddress(this.BASENAMES_CONTRACT)
  }
}

export const ensService = new ENSService()
