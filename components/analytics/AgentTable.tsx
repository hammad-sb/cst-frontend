import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow
} from "@heroui/react"
import { agentStats } from "@/lib/data"

export default function AgentTable() {
  return (
    <div className="border-t border-border px-0 pb-6">
      <Table
        removeWrapper
        aria-label="Agent statistics"
        classNames={{
          base: "px-6",
          th: "bg-transparent text-xs normal-case tracking-normal text-mutedText border-b border-border py-4",
          td: "border-b border-border py-6 text-sm text-primaryText",
          tr: "hover:bg-transparent"
        }}
      >
        <TableHeader>
          <TableColumn>Agent</TableColumn>
          <TableColumn>Replied</TableColumn>
          <TableColumn>Response Time</TableColumn>
          <TableColumn>KPI (1,500)</TableColumn>
        </TableHeader>
        <TableBody>
          {agentStats.map((row) => (
            <TableRow key={row.agent}>
              <TableCell>{row.agent}</TableCell>
              <TableCell>{row.replied}</TableCell>
              <TableCell>{row.responseTime}</TableCell>
              <TableCell>{row.kpi}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
