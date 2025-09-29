'use client'

import { getFirstdappProgram, getFirstdappProgramId } from '@project/anchor'
import { useConnection } from '@solana/wallet-adapter-react'
import { Cluster, Keypair, PublicKey } from '@solana/web3.js'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import toast from 'react-hot-toast'
import { useCluster } from '../cluster/cluster-data-access'
import { useAnchorProvider } from '../solana/solana-provider'
import { useTransactionToast } from '../ui/ui-layout'

export function useFirstdappProgram() {
  const { connection } = useConnection()
  const { cluster } = useCluster()
  const transactionToast = useTransactionToast()
  const provider = useAnchorProvider()
  const programId = useMemo(() => getFirstdappProgramId(cluster.network as Cluster), [cluster])
  const program = useMemo(() => getFirstdappProgram(provider, programId), [provider, programId])

  const accounts = useQuery({
    queryKey: ['firstdapp', 'all', { cluster }],
    queryFn: () => program.account.firstdapp.all(),
  })

  const getProgramAccount = useQuery({
    queryKey: ['get-program-account', { cluster }],
    queryFn: () => connection.getParsedAccountInfo(programId),
  })

  const initialize = useMutation({
    mutationKey: ['firstdapp', 'initialize', { cluster }],
    mutationFn: (keypair: Keypair) =>
      program.methods.initialize().accounts({ firstdapp: keypair.publicKey }).signers([keypair]).rpc(),
    onSuccess: (signature) => {
      transactionToast(signature)
      return accounts.refetch()
    },
    onError: () => toast.error('Failed to initialize account'),
  })

  return {
    program,
    programId,
    accounts,
    getProgramAccount,
    initialize,
  }
}

export function useFirstdappProgramAccount({ account }: { account: PublicKey }) {
  const { cluster } = useCluster()
  const transactionToast = useTransactionToast()
  const { program, accounts } = useFirstdappProgram()

  const accountQuery = useQuery({
    queryKey: ['firstdapp', 'fetch', { cluster, account }],
    queryFn: () => program.account.firstdapp.fetch(account),
  })

  const closeMutation = useMutation({
    mutationKey: ['firstdapp', 'close', { cluster, account }],
    mutationFn: () => program.methods.close().accounts({ firstdapp: account }).rpc(),
    onSuccess: (tx) => {
      transactionToast(tx)
      return accounts.refetch()
    },
  })

  const decrementMutation = useMutation({
    mutationKey: ['firstdapp', 'decrement', { cluster, account }],
    mutationFn: () => program.methods.decrement().accounts({ firstdapp: account }).rpc(),
    onSuccess: (tx) => {
      transactionToast(tx)
      return accountQuery.refetch()
    },
  })

  const incrementMutation = useMutation({
    mutationKey: ['firstdapp', 'increment', { cluster, account }],
    mutationFn: () => program.methods.increment().accounts({ firstdapp: account }).rpc(),
    onSuccess: (tx) => {
      transactionToast(tx)
      return accountQuery.refetch()
    },
  })

  const setMutation = useMutation({
    mutationKey: ['firstdapp', 'set', { cluster, account }],
    mutationFn: (value: number) => program.methods.set(value).accounts({ firstdapp: account }).rpc(),
    onSuccess: (tx) => {
      transactionToast(tx)
      return accountQuery.refetch()
    },
  })

  return {
    accountQuery,
    closeMutation,
    decrementMutation,
    incrementMutation,
    setMutation,
  }
}
