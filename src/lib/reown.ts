import { createAppKit } from '@reown/appkit/react';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { tempoTestnet } from './wagmi';

const projectId = import.meta.env.VITE_REOWN_PROJECT_ID || '';

const metadata = {
  name: 'Tempo Payment Dashboard',
  description: 'A comprehensive payment simulation dashboard for Tempo blockchain',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://localhost:5173',
  icons: ['https://tempo.xyz/favicon.ico'],
};

// Define Tempo testnet for Reown
const tempoTestnetNetwork = {
  id: 42429,
  name: 'Tempo Testnet',
  nativeCurrency: {
    name: 'USD',
    symbol: 'USD',
    decimals: 18,
  },
  rpcUrls: {
    default: { http: ['https://rpc.testnet.tempo.xyz'] },
  },
  blockExplorers: {
    default: { name: 'Tempo Explorer', url: 'https://explore.tempo.xyz' },
  },
  testnet: true,
} as const;

// Create wagmi adapter for Reown
export const wagmiAdapter = new WagmiAdapter({
  networks: [tempoTestnetNetwork],
  projectId,
});

// Initialize AppKit
export const appKit = createAppKit({
  adapters: [wagmiAdapter],
  networks: [tempoTestnetNetwork],
  projectId,
  metadata,
  features: {
    analytics: false,
    email: false,
    socials: false,
  },
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': 'hsl(142 76% 36%)',
    '--w3m-border-radius-master': '2px',
  },
});

export { projectId };
