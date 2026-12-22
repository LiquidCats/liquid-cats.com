export interface Project {
  id: string
  name: string
  vessel: 'hexagon' | 'coin' | 'brick' | 'crate' | 'card'
  summary: string
  description: string[]
  facts: Record<string, string>
  repository: string
}

export const hive: Project = {
  id: 'hive',
  name: 'hive',
  vessel: 'hexagon',
  summary: 'GitOps for Docker Swarm',
  description: [
    'A web console for a Swarm cluster. It lists the nodes, hands out join tokens, promotes and drains machines, and removes the ones you no longer need. It also keeps the list of Git repositories to deploy from, and connects to each one before saving it.',
    'You sign in with a passkey, so there are no passwords to store. What you can do next depends on your role.',
  ],
  facts: {
    'Status': 'In development. Application deploys and secrets are next.',
    'Built with': 'Go, Vue, SQLite, WebAuthn',
  },
  repository: 'https://github.com/LiquidCats/hive',
}

export const paw: Project = {
  id: 'paw',
  name: 'paw',
  vessel: 'coin',
  summary: 'Cryptocurrency services in one repository',
  description: [
    'Rater is the first service here. Ask it for a currency pair over gRPC and it returns the price, taken from the exchanges and price APIs you enable. It caches current rates in Redis and stores them in PostgreSQL, so you can also ask about a past date.',
    'Watcher, which follows on-chain events, is moving in from its own repository.',
  ],
  facts: {
    'Status': 'Rater works. Watcher is in development.',
    'Built with': 'Go, gRPC, PostgreSQL, Redis',
    'License': 'All rights reserved',
  },
  repository: 'https://github.com/LiquidCats/paw',
}

export const libraries: Project = {
  id: 'libraries',
  name: 'libraries',
  vessel: 'brick',
  summary: 'The Go modules my services share',
  description: [
    'Six small modules for the parts every service needs, and two for working with blockchain data. Each has its own version, so a service pulls in only what it uses.',
  ],
  facts: {
    'Status': 'Released, versioned per module',
    'Built with': 'Go',
    'License': 'All rights reserved',
  },
  repository: 'https://github.com/LiquidCats/libraries',
}

export const sidecar: Project = {
  id: 'sidecar',
  name: 'sidecar',
  vessel: 'crate',
  summary: 'A dev container that starts with one command',
  description: [
    'Set up a new machine without installing toolchains on it. The container has Go, Node.js and Rust with their linters and debuggers, a fish shell and the usual terminal tools. PostgreSQL, MySQL, Redis and Kafka start alongside it when you need them.',
    'Connect from Zed, VS Code or JetBrains as a dev container, or over SSH.',
  ],
  facts: {
    'Status': 'Ready to use',
    'Built with': 'Docker, Shell',
    'Runs on': 'amd64 and arm64',
    'License': 'MIT',
  },
  repository: 'https://github.com/LiquidCats/sidecar',
}

export const scrumPoker: Project = {
  id: 'scrum-poker',
  name: 'Scrum Poker',
  vessel: 'card',
  summary: 'Planning poker for remote teams',
  description: [
    'Create a room, share its six-character code and vote on estimates together. Votes stay hidden until the host reveals them, or until everyone has voted if you turn on auto-reveal. Then the room sees the average, the median and whether the team agrees.',
    'You can refresh the page without losing your seat. Inactive rooms are removed after two hours.',
  ],
  facts: {
    'Status': 'Ready to self-host with Docker Compose',
    'Built with': 'Go, WebSocket, Nuxt',
    'License': 'AGPL-3.0',
  },
  repository: 'https://github.com/LiquidCats/scrum-poker-web',
}

export const projects = [hive, paw, libraries, sidecar, scrumPoker]
