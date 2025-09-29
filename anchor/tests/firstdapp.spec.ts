import * as anchor from '@coral-xyz/anchor'
import {Program} from '@coral-xyz/anchor'
import {Keypair} from '@solana/web3.js'
import {Firstdapp} from '../target/types/firstdapp'

describe('firstdapp', () => {
  // Configure the client to use the local cluster.
  const provider = anchor.AnchorProvider.env()
  anchor.setProvider(provider)
  const payer = provider.wallet as anchor.Wallet

  const program = anchor.workspace.Firstdapp as Program<Firstdapp>

  const firstdappKeypair = Keypair.generate()

  it('Initialize Firstdapp', async () => {
    await program.methods
      .initialize()
      .accounts({
        firstdapp: firstdappKeypair.publicKey,
        payer: payer.publicKey,
      })
      .signers([firstdappKeypair])
      .rpc()

    const currentCount = await program.account.firstdapp.fetch(firstdappKeypair.publicKey)

    expect(currentCount.count).toEqual(0)
  })

  it('Increment Firstdapp', async () => {
    await program.methods.increment().accounts({ firstdapp: firstdappKeypair.publicKey }).rpc()

    const currentCount = await program.account.firstdapp.fetch(firstdappKeypair.publicKey)

    expect(currentCount.count).toEqual(1)
  })

  it('Increment Firstdapp Again', async () => {
    await program.methods.increment().accounts({ firstdapp: firstdappKeypair.publicKey }).rpc()

    const currentCount = await program.account.firstdapp.fetch(firstdappKeypair.publicKey)

    expect(currentCount.count).toEqual(2)
  })

  it('Decrement Firstdapp', async () => {
    await program.methods.decrement().accounts({ firstdapp: firstdappKeypair.publicKey }).rpc()

    const currentCount = await program.account.firstdapp.fetch(firstdappKeypair.publicKey)

    expect(currentCount.count).toEqual(1)
  })

  it('Set firstdapp value', async () => {
    await program.methods.set(42).accounts({ firstdapp: firstdappKeypair.publicKey }).rpc()

    const currentCount = await program.account.firstdapp.fetch(firstdappKeypair.publicKey)

    expect(currentCount.count).toEqual(42)
  })

  it('Set close the firstdapp account', async () => {
    await program.methods
      .close()
      .accounts({
        payer: payer.publicKey,
        firstdapp: firstdappKeypair.publicKey,
      })
      .rpc()

    // The account should no longer exist, returning null.
    const userAccount = await program.account.firstdapp.fetchNullable(firstdappKeypair.publicKey)
    expect(userAccount).toBeNull()
  })
})
