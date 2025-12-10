import { http, createConfig, createStorage } from 'wagmi';
import { tempo } from 'tempo.ts/chains';
import { metaMask, coinbaseWallet, injected } from 'wagmi/connectors';

// Tempo Testnet configuration
export const tempoTestnet = tempo({ 
  feeToken: '0x20c0000000000000000000000000000000000001' 
});

export const config = createConfig({
  chains: [tempoTestnet],
  connectors: [
    metaMask(),
    coinbaseWallet({ appName: 'Tempo Payment Dashboard' }),
    injected(),
  ],
  storage: createStorage({ storage: window.localStorage }),
  multiInjectedProviderDiscovery: true,
  transports: {
    [tempoTestnet.id]: http('https://rpc.testnet.tempo.xyz'),
  },
});

// Token addresses for testnet
export const TOKENS = {
  pathUSD: '0x20c0000000000000000000000000000000000000' as `0x${string}`,
  AlphaUSD: '0x20c0000000000000000000000000000000000001' as `0x${string}`,
  BetaUSD: '0x20c0000000000000000000000000000000000002' as `0x${string}`,
  ThetaUSD: '0x20c0000000000000000000000000000000000003' as `0x${string}`,
} as const;

export const TOKEN_INFO = {
  [TOKENS.pathUSD]: { symbol: 'pathUSD', name: 'Path USD', color: 'hsl(var(--chart-1))' },
  [TOKENS.AlphaUSD]: { symbol: 'AlphaUSD', name: 'Alpha USD', color: 'hsl(var(--chart-2))' },
  [TOKENS.BetaUSD]: { symbol: 'BetaUSD', name: 'Beta USD', color: 'hsl(var(--chart-3))' },
  [TOKENS.ThetaUSD]: { symbol: 'ThetaUSD', name: 'Theta USD', color: 'hsl(var(--chart-4))' },
} as const;

export const EXPLORER_URL = 'https://explore.tempo.xyz';
