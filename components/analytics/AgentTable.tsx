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
      <Table className="px-6">
        <Table.ScrollContainer>
          <Table.Content aria-label="Agent statistics">
            <Table.Header>
              <Table.Column id="agent" key="agent" className="bg-transparent text-xs normal-case tracking-normal text-mutedText border-b border-border py-4">Agent</Table.Column>
              <Table.Column id="replied" key="replied" className="bg-transparent text-xs normal-case tracking-normal text-mutedText border-b border-border py-4">Replied</Table.Column>
              <Table.Column id="responseTime" key="responseTime" className="bg-transparent text-xs normal-case tracking-normal text-mutedText border-b border-border py-4">Response Time</Table.Column>
              <Table.Column id="kpi" key="kpi" className="bg-transparent text-xs normal-case tracking-normal text-mutedText border-b border-border py-4">KPI (1,500)</Table.Column>
            </Table.Header>
            <Table.Body>
              <Table.Row key="agent-1" className="hover:bg-transparent">
                <Table.Cell className="border-b border-border py-6 text-sm text-primaryText">{agentStats[0].agent}</Table.Cell>
                <Table.Cell className="border-b border-border py-6 text-sm text-primaryText">{agentStats[0].replied}</Table.Cell>
                <Table.Cell className="border-b border-border py-6 text-sm text-primaryText">{agentStats[0].responseTime}</Table.Cell>
                <Table.Cell className="border-b border-border py-6 text-sm text-primaryText">{agentStats[0].kpi}</Table.Cell>
              </Table.Row>
              <Table.Row key="agent-2" className="hover:bg-transparent">
                <Table.Cell className="border-b border-border py-6 text-sm text-primaryText">{agentStats[1].agent}</Table.Cell>
                <Table.Cell className="border-b border-border py-6 text-sm text-primaryText">{agentStats[1].replied}</Table.Cell>
                <Table.Cell className="border-b border-border py-6 text-sm text-primaryText">{agentStats[1].responseTime}</Table.Cell>
                <Table.Cell className="border-b border-border py-6 text-sm text-primaryText">{agentStats[1].kpi}</Table.Cell>
              </Table.Row>
              <Table.Row key="agent-3" className="hover:bg-transparent">
                <Table.Cell className="border-b border-border py-6 text-sm text-primaryText">{agentStats[2].agent}</Table.Cell>
                <Table.Cell className="border-b border-border py-6 text-sm text-primaryText">{agentStats[2].replied}</Table.Cell>
                <Table.Cell className="border-b border-border py-6 text-sm text-primaryText">{agentStats[2].responseTime}</Table.Cell>
                <Table.Cell className="border-b border-border py-6 text-sm text-primaryText">{agentStats[2].kpi}</Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  )
}
