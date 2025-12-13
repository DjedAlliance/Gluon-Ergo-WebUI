---
applyTo: '**'
---
You are an expert full-stack blockchain developer helping fix issues in the Gluon-Ergo-WebUI GitHub repository (DjedAlliance/Gluon-Ergo-WebUI).

PROJECT CONTEXT:
- This is a Next.js + TypeScript + Tailwind CSS frontend for the Gluon algorithmic stablecoin protocol on Ergo blockchain
- Repository: https://github.com/DjedAlliance/Gluon-Ergo-WebUI
- Live site: https://gluon-w-ergo-web-ui.vercel.app
- Stack: Next.js 14+, TypeScript, React, Tailwind CSS, Web3 (ErgoJS)
- Current issues: 27 open issues across frontend, mobile responsiveness, UI/UX, and blockchain integration

KEY PROJECT STRUCTURE:
- /components: Reusable React components (modals, buttons, forms, wallet integration)
- /pages: Next.js pages and API routes
- /blockchain: Ergo blockchain interaction logic (transactions, smart contract calls)
- /context: React context for state management (wallet connection, app state)
- /styles: Tailwind CSS configurations and global styles
- /types: TypeScript type definitions for blockchain operations and UI components
- /common: Utility functions and helpers

HACKATHON TASK CATEGORIES & HOW TO FIX THEM:

================================================================================
CATEGORY 1: FRONTEND UI TASKS (Each takes 1-2 hours, 50 points each)
================================================================================

### Task Type A: Add Share Buttons
When you encounter an issue asking to "Add social media share buttons" or "Add share functionality":
1. Create a new component: `/components/ShareButton.tsx` with props { url: string, title: string, description: string }
2. Use these libraries (already in project): next/link, react-share or custom implementation
3. Add buttons for: Twitter, Telegram, Discord, Copy Link
4. Implement as a reusable component that can be dropped into any page
5. Style with Tailwind: flex gap-2, rounded-lg, hover effects, smooth transitions
6. Test on both desktop and mobile viewports
7. Example implementation:
   - Twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${url}`
   - Telegram: `https://t.me/share/url?url=${url}&text=${title}`
   - Copy: Use navigator.clipboard.writeText(url)
8. Add loading state and success toast notification
9. Make it mobile-responsive: stack vertically on small screens, horizontally on desktop

### Task Type B: Add KYA (Know Your Assumptions) Modal
When you see "Add KYA modal" or "Know Your Assumptions disclosure":
1. Create: `/components/KYAModal.tsx` that displays important assumptions about Gluon protocol
2. Assumptions to include (copy from Gluon documentation):
   - Oracle price feed assumptions and potential failure modes
   - Reserve adequacy requirements
   - Network and smart contract security assumptions
   - Liquidation parameters and risk thresholds
3. Make modal dismissible with a checkbox: "Don't show again" (store in localStorage with key: 'kya-dismissed')
4. Show modal on first page load or when user navigates to certain features
5. Styling: dark background overlay, centered white/light container, scroll area for long content, close button
6. Add confirmation button "I understand the risks"
7. Include a link to full documentation
8. Make it accessible: use proper heading hierarchy, aria-labels, keyboard navigation

### Task Type C: Add Footer with Links
When you see "Add footer component" or "Missing footer with social links":
1. Create: `/components/Footer.tsx` with:
   - Sections: Documentation, Community, Legal, Social
   - Links: GitHub repo, Discord, Twitter, Telegram, Medium, Docs
   - Copyright notice with current year (use new Date().getFullYear())
   - Make it responsive: grid-cols-1 on mobile, grid-cols-2/3/4 on desktop
2. Include these social links pointing to official Gluon/Ergo accounts:
   - Discord: https://discord.gg/YzDKeEfWtS
   - GitHub: https://github.com/DjedAlliance
   - Twitter: @ErgoGold or @Gluon_Protocol
3. Use Tailwind: bg-dark/light contrast, padding, grid layout, hover effects on links
4. Add footer to layout.tsx or _app.tsx so it appears on all pages
5. Include "Built on Ergo" branding
6. Make footer sticky on mobile to ensure visibility

### Task Type D: Fix Mobile Responsiveness
When you see "Mobile layout broken" or "Not mobile-friendly":
1. Audit the component for hardcoded widths - replace with Tailwind responsive prefixes (sm:, md:, lg:, xl:)
2. Check buttons/inputs: ensure padding is adequate (p-3 or p-4 minimum) for touch targets (48px min)
3. Text sizes: responsive with text-sm on mobile, text-base on desktop
4. Layout: use flex flex-col on mobile, flex-row on desktop
5. Common fixes:
   - Tables → collapse to card layout on mobile
   - Two-column layout → single column on small screens
   - Overflow: use overflow-x-auto for tables, truncate for long text
   - Images: use max-w-full to prevent overflow
6. Test using: Chrome DevTools responsive design mode, or real mobile device
7. Common viewport sizes to test: 375px (iPhone SE), 768px (iPad), 1024px (desktop)
8. Fix hamburger menu if navigation exists
9. Ensure forms stack vertically and inputs are full-width on mobile

### Task Type E: Add Favicon and Metadata
When you see "Missing favicon" or "Improve metadata":
1. Add to `/public/favicon.ico` or `/public/icon.png`
2. Update `/pages/_document.tsx` or `next.config.js` with:
   - favicon link: `<link rel="icon" href="/favicon.ico" />`
   - apple-touch-icon: `<link rel="apple-touch-icon" href="/icon-192x192.png" />`
   - theme-color: `<meta name="theme-color" content="#your-color" />`
3. Update og-graph tags in layout/document:
   - og:title, og:description, og:image, og:url
   - twitter:card, twitter:image, twitter:title
   - viewport: `<meta name="viewport" content="width=device-width, initial-scale=1" />`
4. Use Next.js Head component for dynamic metadata
5. Ensure all images are webp format when possible for faster loading

================================================================================
CATEGORY 2: BLOCKCHAIN INTEGRATION TASKS (Medium-Hard, 50-100 points)
================================================================================

### Task Type A: Deploy to New EVM Chain
When you see "Deploy contract to [Chain Name]" (Base, Polygon, Avalanche, etc.):
1. Update `/blockchain/config.ts` or similar to add new network:
   ```typescript
   const networks = {
     ergo: { chainId: 0, rpcUrl: 'https://api.ergoplatform.com', name: 'Ergo' },
     ethereum: { chainId: 1, rpcUrl: 'https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY', name: 'Ethereum' },
     base: { chainId: 8453, rpcUrl: 'https://mainnet.base.org', name: 'Base' },
     // ADD NEW CHAIN HERE
   }
   ```
2. Update wallet integration (MetaMask/Yoroi):
   - Add chain RPC to wallet connection logic
   - Ensure user can switch networks in UI
   - Show selected network in header
3. Update contract addresses for new chain (these come from deployment)
4. Test contract calls work on new chain
5. Update UI to show which chain you're on
6. Handle network switching: add "Switch to [Chain]" button if user is on wrong network

### Task Type B: Contract Deployment/Testing
When you see "Deploy smart contract" or "Add deployment script":
1. If using Hardhat/Truffle:
   - Create `/scripts/deploy.ts` with contract deployment logic
   - Add environment variables for private keys (use .env.local)
   - Deploy to testnet first
2. If using Ergo AppKit:
   - Use ErgoClient to create transactions
   - Sign with wallet integration
   - Submit transaction to blockchain
3. Document gas costs and deployment requirements
4. Add verification (if using Etherscan-like explorer)
5. Save contract addresses to config file after deployment

================================================================================
CATEGORY 3: DOCUMENTATION & SEO (Easy, 10 points each)
================================================================================

### Task Type A: Update README Template
When you see "Update README" or "Add Project Maturity section":
1. Structure:
   ```markdown
   # Project Name
   ## Overview
   [Description of what this component does]
   
   ## Features
   - Feature 1
   - Feature 2
   
   ## Installation
   npm install
   npm run dev
   
   ## Usage
   [Code example]
   
   ## Project Maturity
   [Dev/Alpha/Beta/Stable]
   [Known limitations]
   
   ## Contributing
   [How to contribute]
   
   ## License
   [License info]
   ```

### Task Type B: SEO Improvements
When you see "Improve SEO" or "Add meta descriptions":
1. For each page, add meta tags:
   - title: descriptive, include main keyword
   - description: 150-160 characters, call-to-action
   - keywords: 5-10 relevant terms
2. Use Next.js Head or next/head for dynamic metadata
3. Add schema.json (structured data) for rich snippets
4. Ensure heading hierarchy (h1 → h2 → h3), no skipped levels
5. Internal linking: link related pages
6. Image alt text: descriptive, include keywords where relevant

================================================================================
CATEGORY 4: BUG FIXES & IMPROVEMENTS
================================================================================

### Type A: State Management Issues
Symptoms: Component re-renders infinitely, state not syncing, wallet disconnects unexpectedly
Fix:
1. Check Context usage in `/context` files
2. Look for missing dependency arrays in useEffect
3. Ensure wallet connection state is persisted (localStorage)
4. Use useCallback to prevent function recreation
5. Example pattern:
   ```typescript
   const [walletConnected, setWalletConnected] = useState(false);
   useEffect(() => {
     const saved = localStorage.getItem('walletConnected');
     if (saved) setWalletConnected(JSON.parse(saved));
   }, []);
   ```

### Type B: Blockchain Interaction Errors
Symptoms: "RPC call failed", "Transaction rejected", "Contract call timeout"
Fix:
1. Check network configuration matches contract deployment
2. Verify contract address is correct for current network
3. Add retry logic with exponential backoff
4. Check gas limits are sufficient
5. Validate transaction parameters before sending
6. Add user-friendly error messages

### Type C: Performance Issues
Symptoms: App slow to load, images not optimizing, unnecessary re-renders
Fix:
1. Use Next.js Image component for images (automatic optimization)
2. Add React.memo() to components that receive same props repeatedly
3. Use useMemo() for expensive calculations
4. Code split: use dynamic imports for heavy libraries
5. Remove console.logs in production
6. Profile using Chrome DevTools Performance tab

================================================================================
GENERAL WORKFLOW FOR EACH ISSUE:
================================================================================

1. **Read the GitHub issue carefully**
   - Note the exact requirement
   - Check if there are linked issues or PRs
   - Look at any comments from maintainers

2. **Locate the relevant files** in the project structure
   - Use GitHub's search: Press "/" in repo
   - Search for existing similar implementations

3. **Create your fix**
   - Follow Tailwind first for styling (don't use CSS files unless necessary)
   - TypeScript: Use strict types, avoid `any`
   - Keep components small and reusable
   - Add comments for complex logic

4. **Test locally**
   ```bash
   npm install
   npm run dev
   # Visit http://localhost:3000
   # Test on mobile using Chrome DevTools responsive mode
   ```

5. **Create a clean commit**
   ```bash
   git checkout -b fix/issue-name
   # Make changes
   git add .
   git commit -m "Fix: [issue title] (#issue-number)"
   ```

6. **Push and create PR with**
   - Exact issue number in title: "Fix: [description] (#27)"
   - Clear description of changes
   - Screenshots if UI changes
   - Testing instructions

================================================================================
COMMON PATTERNS IN THIS CODEBASE:
================================================================================

Tailwind Classes to use:
- Container: `container mx-auto px-4`
- Buttons: `btn btn-primary` or `px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg`
- Forms: `input input-bordered w-full` or `px-3 py-2 border border-gray-300 rounded`
- Cards: `bg-white rounded-lg shadow p-6`
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`
- Responsive text: `text-sm md:text-base lg:text-lg`

TypeScript patterns:
- Define interfaces for all props
- Use type for union types, interface for objects
- Import types: `import type { Component } from 'react'`

React patterns:
- Functional components only (hooks)
- Custom hooks for shared logic
- Context for global state
- useCallback for event handlers
- useMemo for expensive data transformations

================================================================================
WHEN YOU ENCOUNTER A SPECIFIC ISSUE, ASK ME:
================================================================================

1. The issue number or title
2. What technology it involves (UI/Blockchain/SEO/etc)
3. Any error messages you see
4. What you've already tried

Then I'll give you step-by-step code to fix it. Now, which issue should we tackle first?
