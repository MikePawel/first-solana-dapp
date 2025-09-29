// Here we export some useful types and functions for interacting with the Anchor program.
import { AnchorProvider, Program } from "@coral-xyz/anchor";
import { Cluster, PublicKey } from "@solana/web3.js";
import FirstdappIDL from "../target/idl/firstdapp.json";
import type { Firstdapp } from "../target/types/firstdapp";

// Re-export the generated IDL and type
export { Firstdapp, FirstdappIDL };

// The programId is imported from the program IDL.
export const FIRSTDAPP_PROGRAM_ID = new PublicKey(FirstdappIDL.address);

// This is a helper function to get the Firstdapp Anchor program.
export function getFirstdappProgram(
  provider: AnchorProvider,
  address?: PublicKey
) {
  return new Program(
    {
      ...FirstdappIDL,
      address: address ? address.toBase58() : FirstdappIDL.address,
    } as Firstdapp,
    provider
  );
}

// This is a helper function to get the program ID for the Firstdapp program depending on the cluster.
export function getFirstdappProgramId(cluster: Cluster) {
  switch (cluster) {
    case "devnet":
    case "testnet":
      // This is the program ID for the Firstdapp program on devnet and testnet.
      return new PublicKey("Fc5DJdD671iUeeU9KnzdKm4PuBNz1SeuR976KSNqwgka");
    case "mainnet-beta":
    default:
      return FIRSTDAPP_PROGRAM_ID;
  }
}
