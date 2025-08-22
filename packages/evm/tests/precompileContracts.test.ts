import { ethers } from 'ethers';
import { 
  getBankPrecompileEthersV6Contract,
  getBech32PrecompileEthersV6Contract,
  getDistributionPrecompileEthersV6Contract,
  getEvidencePrecompileEthersV6Contract,
  getGovernancePrecompileEthersV6Contract,
  getIBCPrecompileEthersV6Contract,
  getIcs20PrecompileEthersV6Contract,
  getSlashingPrecompileEthersV6Contract,
  getStakingPrecompileEthersV6Contract,
  getWASMPrecompileEthersV6Contract
} from '../src/ethers';

import {
  BANK_PRECOMPILE_ADDRESS,
  BECH32_PRECOMPILE_ADDRESS,
  DISTRIBUTION_PRECOMPILE_ADDRESS,
  EVIDENCE_PRECOMPILE_ADDRESS,
  GOVERNANCE_PRECOMPILE_ADDRESS,
  IBC_PRECOMPILE_ADDRESS,
  ICS20_PRECOMPILE_ADDRESS,
  SLASHING_PRECOMPILE_ADDRESS,
  STAKING_PRECOMPILE_ADDRESS,
  WASM_PRECOMPILE_ADDRESS
} from '../src/precompiles';

describe('Precompile Contract Factory Tests', () => {
  let provider: ethers.JsonRpcProvider;
  let signer: ethers.Signer;

  beforeEach(() => {
    // Create a mock provider and signer
    provider = new ethers.JsonRpcProvider('http://localhost:8545');
    signer = ethers.Wallet.createRandom().connect(provider);
  });

  describe('Bank Precompile Contract', () => {
    it('should create a Bank precompile contract with correct address', () => {
      const contract = getBankPrecompileEthersV6Contract(signer);
      
      expect(contract).toBeDefined();
      expect(contract.target).toEqual(BANK_PRECOMPILE_ADDRESS);
    });

    it('should create a Bank precompile contract with provider', () => {
      const contract = getBankPrecompileEthersV6Contract(provider);
      
      expect(contract).toBeDefined();
      expect(contract.target).toEqual(BANK_PRECOMPILE_ADDRESS);
    });

    it('should have expected functions', () => {
      const contract = getBankPrecompileEthersV6Contract(signer);
      
      // Check for some expected functions
      expect(contract.interface.getFunction('balance')).toBeDefined();
      expect(contract.interface.getFunction('allBalances')).toBeDefined();
      expect(contract.interface.getFunction('totalSupply')).toBeDefined();
      expect(contract.interface.getFunction('send')).toBeDefined();
    });
  });

  describe('Bech32 Precompile Contract', () => {
    it('should create a Bech32 precompile contract with correct address', () => {
      const contract = getBech32PrecompileEthersV6Contract(signer);
      
      expect(contract).toBeDefined();
      expect(contract.target).toEqual(BECH32_PRECOMPILE_ADDRESS);
    });

    it('should have expected functions', () => {
      const contract = getBech32PrecompileEthersV6Contract(signer);
      
      // Check for expected functions
      expect(contract.interface.getFunction('hexToBech32')).toBeDefined();
      expect(contract.interface.getFunction('bech32ToHex')).toBeDefined();
    });
  });

  describe('Distribution Precompile Contract', () => {
    it('should create a Distribution precompile contract with correct address', () => {
      const contract = getDistributionPrecompileEthersV6Contract(signer);
      
      expect(contract).toBeDefined();
      expect(contract.target).toEqual(DISTRIBUTION_PRECOMPILE_ADDRESS);
    });

    it('should have expected functions', () => {
      const contract = getDistributionPrecompileEthersV6Contract(signer);
      
      // Check for expected functions
      expect(contract.interface.getFunction('claimRewards')).toBeDefined();
      expect(contract.interface.getFunction('delegationRewards')).toBeDefined();
      expect(contract.interface.getFunction('delegationTotalRewards')).toBeDefined();
      expect(contract.interface.getFunction('setWithdrawAddress')).toBeDefined();
      expect(contract.interface.getFunction('withdrawDelegatorRewards')).toBeDefined();
    });
  });

  describe('Evidence Precompile Contract', () => {
    it('should create an Evidence precompile contract with correct address', () => {
      const contract = getEvidencePrecompileEthersV6Contract(signer);
      
      expect(contract).toBeDefined();
      expect(contract.target).toEqual(EVIDENCE_PRECOMPILE_ADDRESS);
    });

    it('should have expected functions', () => {
      const contract = getEvidencePrecompileEthersV6Contract(signer);
      
      // Check for expected functions
      expect(contract.interface.getFunction('submitEvidence')).toBeDefined();
    });
  });

  describe('Governance Precompile Contract', () => {
    it('should create a Governance precompile contract with correct address', () => {
      const contract = getGovernancePrecompileEthersV6Contract(signer);
      
      expect(contract).toBeDefined();
      expect(contract.target).toEqual(GOVERNANCE_PRECOMPILE_ADDRESS);
    });

    it('should have expected functions', () => {
      const contract = getGovernancePrecompileEthersV6Contract(signer);
      
      // Check for expected functions
      expect(contract.interface.getFunction('submitProposal')).toBeDefined();
      expect(contract.interface.getFunction('vote')).toBeDefined();
      expect(contract.interface.getFunction('getProposal')).toBeDefined();
      expect(contract.interface.getFunction('getProposals')).toBeDefined();
    });
  });

  describe('IBC Precompile Contract', () => {
    it('should create an IBC precompile contract with correct address', () => {
      const contract = getIBCPrecompileEthersV6Contract(signer);
      
      expect(contract).toBeDefined();
      expect(contract.target).toEqual(IBC_PRECOMPILE_ADDRESS);
    });

    it('should have expected functions', () => {
      const contract = getIBCPrecompileEthersV6Contract(signer);
      
      // Check for expected functions
      expect(contract.interface.getFunction('channel')).toBeDefined();
      expect(contract.interface.getFunction('channelClientState')).toBeDefined();
      expect(contract.interface.getFunction('channelConsensusState')).toBeDefined();
    });
  });

  describe('ICS20 Precompile Contract', () => {
    it('should create an ICS20 precompile contract with correct address', () => {
      const contract = getIcs20PrecompileEthersV6Contract(signer);
      
      expect(contract).toBeDefined();
      expect(contract.target).toEqual(ICS20_PRECOMPILE_ADDRESS);
    });

    it('should have expected functions', () => {
      const contract = getIcs20PrecompileEthersV6Contract(signer);
      
      // Check for expected functions
      expect(contract.interface.getFunction('transfer')).toBeDefined();
      expect(contract.interface.getFunction('denomTrace')).toBeDefined();
      expect(contract.interface.getFunction('denomTraces')).toBeDefined();
    });
  });

  describe('Slashing Precompile Contract', () => {
    it('should create a Slashing precompile contract with correct address', () => {
      const contract = getSlashingPrecompileEthersV6Contract(signer);
      
      expect(contract).toBeDefined();
      expect(contract.target).toEqual(SLASHING_PRECOMPILE_ADDRESS);
    });

    it('should have expected functions', () => {
      const contract = getSlashingPrecompileEthersV6Contract(signer);
      
      // Check for expected functions
      expect(contract.interface.getFunction('unjail')).toBeDefined();
      expect(contract.interface.getFunction('params')).toBeDefined();
      expect(contract.interface.getFunction('signingInfo')).toBeDefined();
    });
  });

  describe('Staking Precompile Contract', () => {
    it('should create a Staking precompile contract with correct address', () => {
      const contract = getStakingPrecompileEthersV6Contract(signer);
      
      expect(contract).toBeDefined();
      expect(contract.target).toEqual(STAKING_PRECOMPILE_ADDRESS);
    });

    it('should have expected functions', () => {
      const contract = getStakingPrecompileEthersV6Contract(signer);
      
      // Check for expected functions
      expect(contract.interface.getFunction('delegate')).toBeDefined();
      expect(contract.interface.getFunction('undelegate')).toBeDefined();
      expect(contract.interface.getFunction('redelegate')).toBeDefined();
      expect(contract.interface.getFunction('delegation')).toBeDefined();
      expect(contract.interface.getFunction('validators')).toBeDefined();
    });
  });

  describe('Wasm Precompile Contract', () => {
    it('should create a Wasm precompile contract with correct address', () => {
      const contract = getWASMPrecompileEthersV6Contract(signer);
      
      expect(contract).toBeDefined();
      expect(contract.target).toEqual(WASM_PRECOMPILE_ADDRESS);
    });

    it('should have expected functions', () => {
      const contract = getWASMPrecompileEthersV6Contract(signer);
      
      // Check for expected functions
      expect(contract.interface.getFunction('instantiate')).toBeDefined();
      expect(contract.interface.getFunction('execute')).toBeDefined();
      expect(contract.interface.getFunction('query')).toBeDefined();
    });
  });

  describe('Contract Interface Consistency', () => {
    it('should create contracts with consistent ethers.Contract type', () => {
      const bankContract = getBankPrecompileEthersV6Contract(signer);
      const bech32Contract = getBech32PrecompileEthersV6Contract(signer);
      const distributionContract = getDistributionPrecompileEthersV6Contract(signer);
      
      // All should be instances of ethers.Contract
      expect(bankContract).toBeInstanceOf(ethers.Contract);
      expect(bech32Contract).toBeInstanceOf(ethers.Contract);
      expect(distributionContract).toBeInstanceOf(ethers.Contract);
    });

    it('should allow switching runners', () => {
      const contractWithSigner = getBankPrecompileEthersV6Contract(signer);
      const contractWithProvider = getBankPrecompileEthersV6Contract(provider);
      
      expect(contractWithSigner.runner).toBe(signer);
      expect(contractWithProvider.runner).toBe(provider);
    });
  });

  describe('Address Constants', () => {
    it('should have unique addresses for each precompile', () => {
      const addresses = [
        BANK_PRECOMPILE_ADDRESS,
        BECH32_PRECOMPILE_ADDRESS,
        DISTRIBUTION_PRECOMPILE_ADDRESS,
        EVIDENCE_PRECOMPILE_ADDRESS,
        GOVERNANCE_PRECOMPILE_ADDRESS,
        IBC_PRECOMPILE_ADDRESS,
        ICS20_PRECOMPILE_ADDRESS,
        SLASHING_PRECOMPILE_ADDRESS,
        STAKING_PRECOMPILE_ADDRESS,
        WASM_PRECOMPILE_ADDRESS
      ];

      const uniqueAddresses = new Set(addresses);
      expect(uniqueAddresses.size).toEqual(addresses.length);
    });

    it('should have valid ethereum addresses', () => {
      const addresses = [
        BANK_PRECOMPILE_ADDRESS,
        BECH32_PRECOMPILE_ADDRESS,
        DISTRIBUTION_PRECOMPILE_ADDRESS,
        EVIDENCE_PRECOMPILE_ADDRESS,
        GOVERNANCE_PRECOMPILE_ADDRESS,
        IBC_PRECOMPILE_ADDRESS,
        ICS20_PRECOMPILE_ADDRESS,
        SLASHING_PRECOMPILE_ADDRESS,
        STAKING_PRECOMPILE_ADDRESS,
        WASM_PRECOMPILE_ADDRESS
      ];

      addresses.forEach(address => {
        expect(ethers.isAddress(address)).toBe(true);
        expect(address).toMatch(/^0x[0-9a-fA-F]{40}$/);
      });
    });

    it('should follow precompile address convention', () => {
      // Precompile addresses typically start with many zeros
      const addresses = [
        BANK_PRECOMPILE_ADDRESS,
        BECH32_PRECOMPILE_ADDRESS,
        DISTRIBUTION_PRECOMPILE_ADDRESS,
        EVIDENCE_PRECOMPILE_ADDRESS,
        GOVERNANCE_PRECOMPILE_ADDRESS,
        IBC_PRECOMPILE_ADDRESS,
        ICS20_PRECOMPILE_ADDRESS,
        SLASHING_PRECOMPILE_ADDRESS,
        STAKING_PRECOMPILE_ADDRESS,
        WASM_PRECOMPILE_ADDRESS
      ];

      addresses.forEach(address => {
        // Check that addresses follow the precompile convention (many leading zeros)
        expect(address.startsWith('0x00000000000000000000000000000000')).toBe(true);
      });
    });
  });
});