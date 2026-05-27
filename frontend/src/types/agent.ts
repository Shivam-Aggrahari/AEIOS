export interface Agent {
  id: number
  name: string
  status: "active" | "warning" | "offline"
  cpu: number
  memory: number
  tasks: string
  queue: number
}