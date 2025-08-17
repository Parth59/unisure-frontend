import { ethers } from "ethers"

export interface WalletState {
  address: string | null
  isConnected: boolean
  chainId: number | null
}

export class Web3Service {
  private provider: ethers.BrowserProvider | null = null

  async connectWallet(): Promise<WalletState> {
    if (typeof window === "undefined" || !window.ethereum) {
      throw new Error("MetaMask is not installed")
    }

    try {
      // This ensures users always get prompted to select which account to connect
      await window.ethereum.request({
        method: "wallet_requestPermissions",
        params: [{ eth_accounts: {} }],
      })

      // Now request accounts after permission is granted
      await window.ethereum.request({ method: "eth_requestAccounts" })

      this.provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await this.provider.getSigner()
      const address = await signer.getAddress()
      const network = await this.provider.getNetwork()

      return {
        address,
        isConnected: true,
        chainId: Number(network.chainId),
      }
    } catch (error) {
      console.error("Failed to connect wallet:", error)
      throw error
    }
  }

  async disconnectWallet(): Promise<void> {
    this.provider = null
  }

  async getWalletState(): Promise<WalletState> {
    if (typeof window === "undefined" || !window.ethereum) {
      return { address: null, isConnected: false, chainId: null }
    }

    try {
      const accounts = await window.ethereum.request({ method: "eth_accounts" })

      if (accounts.length === 0) {
        return { address: null, isConnected: false, chainId: null }
      }

      this.provider = new ethers.BrowserProvider(window.ethereum)
      const network = await this.provider.getNetwork()

      return {
        address: accounts[0],
        isConnected: true,
        chainId: Number(network.chainId),
      }
    } catch (error) {
      console.error("Failed to get wallet state:", error)
      return { address: null, isConnected: false, chainId: null }
    }
  }
}

export const web3Service = new Web3Service()

// Extend Window interface for TypeScript
declare global {
  interface Window {
    ethereum?: any
  }
}
